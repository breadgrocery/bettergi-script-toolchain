import { mergeWith, uniq } from "es-toolkit";
import fs from "fs-extra";
import { Buffer } from "node:buffer";
import path from "node:path";
import url from "node:url";
import { type ProjectConfig, type TemplatePreset, isTsPreset } from "./utils.js";

const TEMPLATE_ROOT = path.resolve(
  path.dirname(url.fileURLToPath(import.meta.url)),
  "..",
  "template"
);

const SPECIAL_FILES: Record<string, string> = {
  _gitignore: ".gitignore",
  _gitattributes: ".gitattributes"
};

export const isDirNonEmpty = (dir: string) =>
  fs.pathExistsSync(dir) && fs.readdirSync(dir).some(entry => entry !== ".git");

export const emptyDirPreservingGit = (dir: string) => {
  if (!fs.pathExistsSync(dir)) return;
  for (const entry of fs.readdirSync(dir)) {
    if (entry !== ".git") fs.removeSync(path.join(dir, entry));
  }
};

const resolveLayers = (template: TemplatePreset, includeDemos: boolean) => {
  const isTs = isTsPreset(template);
  return [
    { dir: "common", renameJsToTs: isTs },
    { dir: isTs ? "presets/ts" : "presets/js", renameJsToTs: false },
    ...(template === "ts-eslint" ? [{ dir: "addons/eslint", renameJsToTs: false }] : []),
    ...(includeDemos
      ? [
          { dir: "demos/shared", renameJsToTs: isTs },
          { dir: isTs ? "demos/ts" : "demos/js", renameJsToTs: false }
        ]
      : [])
  ];
};

const composeLayer = (
  srcDir: string,
  prefix: string,
  renameJsToTs: boolean,
  files: Map<string, Buffer>
) => {
  if (!fs.pathExistsSync(srcDir)) return;
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name);
    if (entry.isDirectory()) {
      composeLayer(srcPath, prefix ? `${prefix}/${entry.name}` : entry.name, renameJsToTs, files);
      continue;
    }

    let name = SPECIAL_FILES[entry.name] ?? entry.name;
    if (renameJsToTs && name.endsWith(".js")) name = `${name.slice(0, -3)}.ts`;

    const rel = prefix ? `${prefix}/${name}` : name;
    const incoming = fs.readFileSync(srcPath);
    const existing = files.get(rel);

    if (existing && name.endsWith(".json")) {
      const merged = mergeWith(
        JSON.parse(existing.toString("utf-8")) as Record<string, unknown>,
        JSON.parse(incoming.toString("utf-8")) as Record<string, unknown>,
        (a, b) => (Array.isArray(a) && Array.isArray(b) ? uniq([...a, ...b]) : undefined)
      );
      files.set(rel, Buffer.from(`${JSON.stringify(merged, null, 2)}\n`, "utf-8"));
    } else if (existing && name === ".gitignore") {
      const lines = uniq(
        [...existing.toString("utf-8").split(/\r?\n/), ...incoming.toString("utf-8").split(/\r?\n/)]
          .map(l => l.trimEnd())
          .filter(Boolean)
      );
      files.set(rel, Buffer.from(`${lines.join("\n")}\n`, "utf-8"));
    } else {
      files.set(rel, incoming);
    }
  }
};

const editJson = (
  files: Map<string, Buffer>,
  rel: string,
  fn: (obj: Record<string, unknown>) => void
) => {
  const buf = files.get(rel);
  if (!buf) return;
  const obj = JSON.parse(buf.toString("utf-8")) as Record<string, unknown>;
  fn(obj);
  files.set(rel, Buffer.from(`${JSON.stringify(obj, null, 2)}\n`, "utf-8"));
};

const editText = (files: Map<string, Buffer>, rel: string, fn: (text: string) => string) => {
  const buf = files.get(rel);
  if (buf) files.set(rel, Buffer.from(fn(buf.toString("utf-8")), "utf-8"));
};

export const renderProject = (config: ProjectConfig) => {
  const files = new Map<string, Buffer>();
  for (const layer of resolveLayers(config.template, config.includeDemos)) {
    composeLayer(path.join(TEMPLATE_ROOT, layer.dir), "", layer.renameJsToTs, files);
  }

  editJson(files, "package.json", pkg => {
    pkg.name = config.packageName;
    if (isTsPreset(config.template)) {
      pkg.version = config.version;
      pkg.description = config.description;
      if (config.tags.length > 0) pkg.keywords = config.tags;
      else delete pkg.keywords;
      pkg.author = config.authorLink
        ? { name: config.author, url: config.authorLink }
        : config.author;
    }
  });

  editJson(files, "manifest.json", manifest => {
    manifest.name = config.scriptName;
    manifest.version = config.version;
    manifest.description = config.description;
    manifest.authors = [
      { name: config.author, ...(config.authorLink ? { link: config.authorLink } : {}) }
    ];
    if (config.tags.length > 0) manifest.tags = config.tags;
    else delete manifest.tags;
  });

  editText(files, "README.md", text => {
    const vars: Record<string, string> = {
      name: config.scriptName,
      version: config.version,
      description: config.description,
      author: config.author,
      authorLink: config.authorLink ?? "",
      authorText: config.authorLink ? `[${config.author}](${config.authorLink})` : config.author
    };
    return text.replace(/\{\{(\w+)\}\}/g, (m, k: string) => (Object.hasOwn(vars, k) ? vars[k] : m));
  });

  editText(files, "bettergi.config.ts", text =>
    text
      .replaceAll('"__MANIFEST_NAME__"', () => JSON.stringify(config.scriptName))
      .replaceAll('"__BETTERGI_OUT_DIR__"', () => JSON.stringify(config.bettergiOutDir))
  );

  fs.ensureDirSync(config.targetRoot);
  for (const [rel, content] of files) {
    fs.outputFileSync(path.join(config.targetRoot, ...rel.split("/")), content);
  }
};
