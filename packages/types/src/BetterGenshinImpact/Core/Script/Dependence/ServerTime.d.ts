import type { ClrHostType, ClrObject } from "../../../../Microsoft/ClearScript/primitives";

/**
 * 服务器时间工具（C# 静态类，不可实例化）
 * @since 0.52.0
 */
export interface ServerTime extends ClrObject {}

/**
 * `ServerTime` HostType
 * @since 0.52.0
 */
export interface ServerTimeHost extends ClrHostType<ServerTime> {
  /**
   * 获取服务器时区偏移量
   * @returns 偏移量（毫秒），可直接用于 `new Date(Date.now() + offset)`
   * @since 0.52.0
   */
  getServerTimeZoneOffset(): number;
}
