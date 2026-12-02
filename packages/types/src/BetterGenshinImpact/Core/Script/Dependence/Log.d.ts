import type { ClrObject } from "../../../../Microsoft/ClearScript/primitives";

/**
 * 脚本日志输出（支持结构化占位符，直接传 JS 数组不展开）
 * @since 0.43.1
 */
export interface Log extends ClrObject {
  /**
   * 写入调试日志
   * @param message 日志模板或正文
   * @param args 格式化参数
   * @since 0.43.1
   */
  debug(message: string | null, ...args: unknown[]): void;
  /**
   * 写入信息日志
   * @param message 日志模板或正文
   * @param args 格式化参数
   * @since 0.43.1
   */
  info(message: string | null, ...args: unknown[]): void;
  /**
   * 写入警告日志
   * @param message 日志模板或正文
   * @param args 格式化参数
   * @since 0.43.1
   */
  warn(message: string | null, ...args: unknown[]): void;
  /**
   * 写入错误日志
   * @param message 日志模板或正文
   * @param args 格式化参数
   * @since 0.43.1
   */
  error(message: string | null, ...args: unknown[]): void;
}
