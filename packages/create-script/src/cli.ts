import * as prompts from "@clack/prompts";
import { Command, InvalidArgumentError, Option } from "commander";
import fs from "fs-extra";
import path from "node:path";
import process from "node:process";
import url from "node:url";
import { emptyDirPreservingGit, isDirNonEmpty } from "./render.js";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_NAME,
  DEFAULT_PRESET,
  DEFAULT_VERSION,
  PRESETS,
  type ProjectConfig,
  type TemplatePreset,
  detectGitAuthor,
  isGitHubHandle,
  normalizeName,
  parseTags,
  sanitizeFolderName,
  toPackageName,
  validateUrl
} from "./utils.js";

const guard = <T>(value: T): Exclude<T, symbol> => {
  if (prompts.isCancel(value)) {
    prompts.cancel("操作已取消");
    process.exit(0);
  }
  return value as Exclude<T, symbol>;
};

const nonEmpty = (label: string) => (v?: string) => (v?.trim() ? undefined : `${label}不能为空！`);

const toParser =
  (validate: (v: string) => string | undefined, transform: (v: string) => string = v => v.trim()) =>
  (value: string) => {
    const err = validate(value);
    if (err) throw new InvalidArgumentError(err);
    return transform(value);
  };

export const parseCli = () => {
  const pkgPath = path.resolve(
    path.dirname(url.fileURLToPath(import.meta.url)),
    "..",
    "package.json"
  );
  const { version } = fs.readJsonSync(pkgPath) as { version: string };

  const program = new Command("create-script")
    .usage("[name] [options]")
    .description("搭建您的第一个 BetterGI 脚本项目")
    .version(version, "-v, --version", "显示 CLI 版本号")
    .helpOption("-h, --help", "显示帮助信息")
    .argument(
      "[name]",
      '脚本名称（同时作为目标目录，支持 "."）',
      toParser(v => (normalizeName(v) ? undefined : "脚本名称不能为空！"), normalizeName)
    )
    .addOption(new Option("-t, --template <preset>", "项目模板").choices(PRESETS.map(p => p.id)))
    .option("--demos", "包含示例代码和资源 (默认)")
    .option("--no-demos", "不包含示例代码和资源")
    .option("--script-version <ver>", "脚本初始版本 (默认: 0.1.0)", toParser(nonEmpty("脚本版本")))
    .option("--description <text>", "脚本描述 (默认: 我的脚本)", toParser(nonEmpty("脚本描述")))
    .option("--tags <a,b>", "脚本标签，多个标签用逗号分隔")
    .option("--author <name>", "脚本作者", toParser(nonEmpty("脚本作者")))
    .option(
      "--author-link <url>",
      "作者主页链接 (需以 http:// 或 https:// 开头)",
      toParser(validateUrl)
    )
    .option("--overwrite", "非空目标目录时直接清空后继续 (保留 .git)")
    .option("-y, --yes", "跳过交互提示并使用默认值")
    .parse(process.argv);

  const opts = program.opts<{
    template?: TemplatePreset;
    demos?: boolean;
    scriptVersion?: string;
    description?: string;
    tags?: string;
    author?: string;
    authorLink?: string;
    overwrite?: boolean;
    yes?: boolean;
  }>();

  return {
    ...opts,
    name: program.processedArgs[0] as string | undefined,
    includeDemos: program.getOptionValueSource("demos") === "cli" ? Boolean(opts.demos) : undefined,
    overwrite: Boolean(opts.overwrite),
    yes: Boolean(opts.yes)
  };
};

export const collectConfig = async (
  cli: ReturnType<typeof parseCli>,
  cwd: string,
  interactive: boolean
): Promise<ProjectConfig> => {
  if (interactive) prompts.intro("创建您的第一个 BetterGI 脚本！");

  const ask = async <T>(
    provided: T | undefined,
    fallback: () => T,
    runPrompt: () => Promise<T | symbol>
  ): Promise<Exclude<T, symbol>> =>
    provided !== undefined
      ? (provided as Exclude<T, symbol>)
      : interactive
        ? guard(await runPrompt())
        : (fallback() as Exclude<T, symbol>);

  const askText = (
    provided: string | undefined,
    message: string,
    getFallback: () => string,
    label: string
  ) =>
    ask(provided, getFallback, () => {
      const def = getFallback();
      return prompts.text({
        message,
        initialValue: def,
        placeholder: def,
        validate: nonEmpty(label)
      });
    });

  const rawName = normalizeName(
    await ask(
      cli.name,
      () => DEFAULT_NAME,
      () =>
        prompts.text({
          message: "脚本名称:",
          initialValue: DEFAULT_NAME,
          placeholder: DEFAULT_NAME,
          validate: v => (normalizeName(v ?? "") ? undefined : "脚本名称不能为空！")
        })
    )
  );

  const targetRoot = path.resolve(cwd, rawName);
  if (fs.pathExistsSync(targetRoot) && !fs.statSync(targetRoot).isDirectory()) {
    console.error(`错误: 路径 "${rawName}" 已存在且不是目录。`);
    process.exit(1);
  }

  if (isDirNonEmpty(targetRoot)) {
    if (cli.overwrite) {
      emptyDirPreservingGit(targetRoot);
    } else if (!interactive) {
      console.error(`错误: 目录 "${rawName}" 不为空，请使用 --overwrite 清空目录后继续。`);
      process.exit(1);
    } else {
      const action = guard(
        await prompts.select({
          message: `目录 "${rawName}" 不为空，请选择如何处理:`,
          initialValue: "cancel",
          options: [
            { value: "cancel", label: "取消操作" },
            { value: "empty", label: "清空目录并继续", hint: "保留 .git 目录" },
            { value: "merge", label: "直接覆盖并继续", hint: "仅覆盖同名文件，保留其余文件" }
          ]
        })
      );
      if (action === "cancel") {
        prompts.cancel("操作已取消");
        process.exit(0);
      }
      if (action === "empty") emptyDirPreservingGit(targetRoot);
    }
  }

  const template = await ask(
    cli.template,
    () => DEFAULT_PRESET,
    () =>
      prompts.select<TemplatePreset>({
        message: "选择项目模板:",
        initialValue: DEFAULT_PRESET,
        options: PRESETS.map(p => ({ value: p.id, label: p.label, hint: p.hint }))
      })
  );

  const includeDemos = await ask(
    cli.includeDemos,
    () => true,
    () => prompts.confirm({ message: "是否包含示例代码?", initialValue: true })
  );

  const version = await askText(cli.scriptVersion, "脚本版本:", () => DEFAULT_VERSION, "脚本版本");
  const description = await askText(
    cli.description,
    "脚本描述:",
    () => DEFAULT_DESCRIPTION,
    "脚本描述"
  );
  const tags = parseTags(
    await ask(
      cli.tags,
      () => "",
      () =>
        prompts.text({
          message: "脚本标签（分类）:",
          placeholder: "可选，多个标签用逗号分隔",
          defaultValue: ""
        })
    )
  );
  const author = await askText(cli.author, "脚本作者:", detectGitAuthor, "脚本作者");

  const authorLink =
    (
      await ask<string | undefined>(
        cli.authorLink,
        () => undefined,
        () => {
          const suggested = isGitHubHandle(author) ? `https://github.com/${author}` : undefined;
          return prompts.text({
            message: "作者主页:",
            ...(suggested
              ? { initialValue: suggested, placeholder: suggested }
              : { placeholder: "可选，例如 https://github.com/..." }),
            defaultValue: "",
            validate: validateUrl
          });
        }
      )
    )?.trim() || undefined;

  const scriptName = path.basename(targetRoot);
  return {
    targetRoot,
    packageName: toPackageName(scriptName),
    scriptName,
    bettergiOutDir: sanitizeFolderName(scriptName),
    template,
    includeDemos,
    version: version.trim() || DEFAULT_VERSION,
    description: description.trim() || DEFAULT_DESCRIPTION,
    tags,
    author: author.trim() || "Anonymous",
    authorLink
  };
};
