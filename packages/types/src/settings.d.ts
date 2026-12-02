import type { ClrKeyValuePair } from "./Microsoft/ClearScript";

/**
 * 运行时 `settings` 动态配置面类型，未注册自定义类型时退回 `Record<string, unknown>`，并支持按 `.NET ExpandoObject` 迭代键值对
 * @since 0.43.1
 */
export type ScriptSettings = (ScriptSettingsRegistry extends { settings: infer T }
  ? T & Record<string, unknown>
  : Record<string, unknown>) &
  Iterable<ClrKeyValuePair<string, unknown>>;

declare global {
  /**
   * 消费脚本扩展自定义 `settings` 字段的全局接口注册点
   * @since 0.43.1
   */
  interface ScriptSettingsRegistry {}

  /**
   * 宿主注入的脚本配置对象（.NET `ExpandoObject`，键名严格区分大小写），可通过 `ScriptSettingsRegistry` 扩展字段类型
   * @since 0.43.1
   */
  var settings: ScriptSettings;
}
