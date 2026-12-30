import type { ClrArray } from "../../../../Microsoft/ClearScript/collections";
import type { ClrDisposable, ClrObject } from "../../../../Microsoft/ClearScript/primitives";
import type { ClrJsonElement } from "../../../../System/Text/Json/JsonElement";

/**
 * HTML 遮罩通信消息结构（对应宿主侧 `HtmlMask.Message`）
 *
 * `receive` / `poll` 返回其序列化后的 `{ url, data, requestId? }` JSON 字符串，`pollAll` 返回对应的 JSON 数组字符串；`requestId` 为 `null` 时序列化会省略该字段（`JsonIgnoreCondition.WhenWritingNull`）
 * @since 0.61.0
 */
export interface HtmlMaskMessage extends ClrObject {
  /**
   * 消息路径，默认 `""`
   * @since 0.61.0
   */
  url: string;
  /**
   * 消息数据，默认 `null`
   * @since 0.61.0
   */
  data: ClrJsonElement | null;
  /**
   * 请求 ID，用于 `request` / `respond` 匹配，默认 `null`
   * @since 0.61.0
   */
  requestId: string | null;
}

/**
 * HTML 遮罩层，提供窗口管理与消息通信
 * @since 0.61.0
 */
export interface HtmlMask extends ClrObject, ClrDisposable {
  /**
   * 显示 HTML 遮罩窗口（支持 `http(s)` 或脚本相对路径，禁 `file://`）
   * @param url 页面 URL 或相对路径
   * @param id 窗口 ID，默认 `null`（由宿主生成）
   * @returns 窗口 ID
   * @since 0.61.0
   */
  show(url: string, id?: string | null): string;

  /**
   * 关闭指定窗口
   * @param id 窗口 ID
   * @since 0.61.0
   */
  close(id: string): boolean;

  /**
   * 关闭本实例打开的全部窗口
   * @since 0.61.0
   */
  closeAll(): void;

  /**
   * 获取全部窗口 ID
   * @since 0.61.0
   */
  getWindowIds(): ClrArray<string>;

  /**
   * 检查窗口是否存在
   * @param id 窗口 ID
   * @since 0.61.0
   */
  exists(id: string): boolean;

  /**
   * 设置窗口点击穿透模式
   * @param windowId 窗口 ID
   * @param enabled `true` 为穿透，`false` 为可交互
   * @since 0.61.0
   */
  setClickThrough(windowId: string, enabled: boolean): void;

  /**
   * 获取窗口点击穿透状态（`true` 为穿透）
   * @param windowId 窗口 ID
   * @since 0.61.0
   */
  getClickThrough(windowId: string): boolean;

  /**
   * 切换窗口点击穿透模式
   * @param windowId 窗口 ID
   * @since 0.61.0
   */
  toggleClickThrough(windowId: string): void;

  /**
   * 单向推送消息到 HTML
   * @param windowId 目标窗口 ID
   * @param url 消息路径
   * @param jsonData JSON 数据字符串（空白串按 `null` 处理，非合法 JSON 按纯文本字符串包装）
   * @since 0.61.0
   */
  send(windowId: string, url: string, jsonData: string): void;

  /**
   * 响应 HTML 发起的 `window.htmlMask.request` 请求
   * @param windowId 窗口 ID
   * @param requestId 来自 `receive` / `poll` / `pollAll` 消息信封中的请求 ID
   * @param jsonData JSON 数据字符串（空白串按 `null` 处理，非合法 JSON 按纯文本字符串包装）
   * @since 0.62.0
   */
  respond(windowId: string, requestId: string, jsonData: string): void;

  /**
   * 发送请求到 HTML 并等待响应（脚本停止时抛出取消异常）
   * @param windowId 目标窗口 ID
   * @param url 接口路径
   * @param jsonData JSON 数据字符串（空白串按 `null` 处理，非合法 JSON 按纯文本字符串包装）
   * @param timeoutMs 超时时间（毫秒），默认 `0`（无限等待）
   * @returns 响应 `data` 的 JSON 字符串（无数据时为 `"null"`），超时或窗口关闭时为 `null`
   * @since 0.61.0
   */
  request(
    windowId: string,
    url: string,
    jsonData: string,
    timeoutMs?: number
  ): Promise<string | null>;

  /**
   * 等待接收来自 HTML 的一条消息（脚本停止时抛出取消异常）
   * @param windowId 窗口 ID
   * @param timeoutMs 超时时间（毫秒），默认 `0`（无限等待）
   * @returns `{ url, data, requestId? }` 信封 JSON 字符串，超时或窗口关闭时为 `null`
   * @since 0.61.0
   */
  receive(windowId: string, timeoutMs?: number): Promise<string | null>;

  /**
   * 非阻塞轮询来自 HTML 的一条消息
   * @param windowId 窗口 ID
   * @returns `{ url, data, requestId? }` 信封 JSON 字符串，队列为空时为 `null`
   * @since 0.61.0
   */
  poll(windowId: string): string | null;

  /**
   * 批量获取来自 HTML 的全部消息
   * @param windowId 窗口 ID
   * @returns `{ url, data, requestId? }` 信封数组的 JSON 字符串，队列为空时为 `"[]"`
   * @since 0.61.0
   */
  pollAll(windowId: string): string;

  /**
   * 释放资源并关闭本实例打开的窗口
   * @since 0.61.0
   */
  dispose(): void;
}
