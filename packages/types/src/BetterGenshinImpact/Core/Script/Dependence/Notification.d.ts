import type { ClrObject } from "../../../../Microsoft/ClearScript/primitives";

/**
 * 脚本通知推送（每分钟限 5 条，限 500 字符，禁含 URL/`<script>`）
 * @since 0.44.3
 */
export interface Notification extends ClrObject {
  /**
   * 发送成功通知
   * @param message 通知正文（不超 500 字符）
   * @since 0.44.3
   */
  send(message: string): void;
  /**
   * 发送错误通知
   * @param message 错误通知正文（不超 500 字符）
   * @since 0.44.3
   */
  error(message: string): void;
}
