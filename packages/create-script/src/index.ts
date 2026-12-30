import * as prompts from "@clack/prompts";
import process from "node:process";
import { collectConfig, parseCli } from "./cli.js";
import { renderProject } from "./render.js";
import { formatNextSteps } from "./utils.js";

const cli = parseCli();
const cwd = process.cwd();
const isTTY = Boolean(process.stdin.isTTY);

const config = await collectConfig(cli, cwd, !cli.yes && isTTY);
renderProject(config);

const nextSteps = formatNextSteps(cwd, config.targetRoot, config.template);
if (isTTY) {
  prompts.note(nextSteps, "构建完成，现在运行：");
} else {
  console.log(`构建完成，现在运行：\n${nextSteps}`);
}
