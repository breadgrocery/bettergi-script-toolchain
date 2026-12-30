import { type ExtractSettingsMap, defineSettings } from "@bettergi/cli";

const settings = defineSettings([
  {
    type: "checkbox",
    name: "welcome",
    label: "是否打印欢迎语",
    default: true
  },
  {
    type: "input-text",
    name: "username",
    label: "用户名",
    default: "开发者"
  }
]);

/** 定义脚本设置类型 */
declare global {
  interface ScriptSettingsRegistry {
    settings: ExtractSettingsMap<typeof settings>;
  }
}

export default settings;
