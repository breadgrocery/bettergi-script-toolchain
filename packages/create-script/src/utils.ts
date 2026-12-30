import { kebabCase, uniq } from "es-toolkit";
import filenamify from "filenamify";
import { execFileSync } from "node:child_process";
import os from "node:os";
import path from "node:path";
import { type Agent, getUserAgent, resolveCommand } from "package-manager-detector";

export type TemplatePreset = "ts-eslint" | "ts" | "js";

export const DEFAULT_PRESET: TemplatePreset = "ts-eslint";
export const DEFAULT_NAME = "MyScript";
export const DEFAULT_VERSION = "0.1.0";
export const DEFAULT_DESCRIPTION = "我的脚本";

export const PRESETS = [
  { id: "ts-eslint", label: "TypeScript + ESLint", hint: "推荐，CLI 构建 + 代码检查" },
  { id: "ts", label: "TypeScript", hint: "仅 CLI 构建" },
  { id: "js", label: "JavaScript", hint: "原生 BetterGI 目录结构，零构建 + 类型提示" }
] as const;

export interface ProjectConfig {
  targetRoot: string;
  packageName: string;
  scriptName: string;
  bettergiOutDir: string;
  template: TemplatePreset;
  includeDemos: boolean;
  version: string;
  description: string;
  tags: string[];
  author: string;
  authorLink?: string;
}

export const isTsPreset = (template: TemplatePreset) => template !== "js";

export const normalizeName = (s: string) => s.trim().replace(/[\\/]+$/, "") || s.trim();

export const toPackageName = (name: string) =>
  kebabCase(name)
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "") || "bettergi-script";

export const sanitizeFolderName = (name: string) =>
  filenamify(name.trim(), { replacement: "" }).replace(/\s+/g, " ").trim() || "bettergi-script";

export const parseTags = (raw?: string) =>
  raw
    ? uniq(
        raw
          .replaceAll("，", ",")
          .split(",")
          .map(t => t.trim())
          .filter(Boolean)
      )
    : [];

export const isGitHubHandle = (s: string) =>
  /^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/.test(s);

export const validateUrl = (value?: string) => {
  const s = value?.trim();
  if (!s) return undefined;
  try {
    const u = new URL(s);
    if ((u.protocol === "http:" || u.protocol === "https:") && u.hostname && !/\s/.test(s)) {
      return undefined;
    }
  } catch {
    // invalid URL
  }
  return "请输入以 http:// 或 https:// 开头的有效链接！";
};

export const detectGitAuthor = (): string => {
  try {
    const name = execFileSync("git", ["config", "user.name"], {
      encoding: "utf-8",
      stdio: ["ignore", "pipe", "ignore"]
    }).trim();
    if (name) return name;
  } catch {}
  try {
    const { username } = os.userInfo();
    if (username) return username;
  } catch {}
  return "Anonymous";
};

const resolveCmd = (agent: Agent, cmd: "install" | "run", args: string[] = []) => {
  const resolved = resolveCommand(agent, cmd, args);
  return resolved ? [resolved.command, ...resolved.args].join(" ") : `${agent} ${cmd}`;
};

export const formatNextSteps = (cwd: string, targetRoot: string, template: TemplatePreset) => {
  const agent: Agent = getUserAgent() ?? "npm";
  const lines: string[] = [];
  if (path.resolve(targetRoot) !== path.resolve(cwd)) {
    const rel = path.relative(cwd, targetRoot);
    lines.push(`cd ${rel.includes(" ") ? `"${rel}"` : rel}`);
  }
  lines.push(resolveCmd(agent, "install"));
  if (isTsPreset(template)) lines.push(resolveCmd(agent, "run", ["dev"]));
  return lines.join("\n");
};
