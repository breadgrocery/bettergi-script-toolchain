// HTML 遮罩页（WebView2）通信桥类型（@bettergi/types/htmlMask/webview）

/**
 * 遮罩页与脚本之间的消息信封
 * @since 0.61.0
 */
export interface HtmlMaskWebViewMessage {
  /** 消息路径 */
  url?: string;
  /** 业务载荷 */
  data?: unknown;
  /** 请求-应答关联 ID */
  requestId?: string;
}

/**
 * 注入到遮罩页的 `window.htmlMask` 通信助手
 * @since 0.61.0
 */
export interface HtmlMaskWebView {
  /**
   * 向脚本侧发起请求并等待响应（无内置超时，等待 `htmlMask.respond()` 返回匹配 `requestId` 的响应）
   * @param url 消息路径
   * @param data 请求载荷，省略或为 falsy 值时按 `{}` 发送
   * @since 0.61.0
   */
  request(url: string, data?: unknown): Promise<HtmlMaskWebViewMessage>;

  /**
   * 接收脚本推送的消息回调（非 JSON 时传原始字符串；当 `msg.requestId` 存在且返回值不为 `undefined` 时，自动等待 `Promise.resolve(result)` 并回传 `/__response__`）
   * @since 0.61.0
   */
  onMessage: ((msg: HtmlMaskWebViewMessage | string) => unknown) | null;
}

/**
 * WebView2 `chrome.webview` 子集
 * @since 0.61.0
 */
export interface ChromeWebView {
  /**
   * 向宿主发送 JSON 字符串消息
   * @param message JSON 文本消息
   * @since 0.61.0
   */
  postMessage(message: string): void;
  /**
   * 监听宿主推送的消息事件
   * @param type 事件类型（固定 `"message"`）
   * @param listener 消息事件回调
   * @since 0.61.0
   */
  addEventListener(type: "message", listener: (event: { data: string }) => void): void;
  /**
   * 移除宿主推送的消息事件监听
   * @param type 事件类型（固定 `"message"`）
   * @param listener 注册时的消息事件回调
   * @since 0.61.0
   */
  removeEventListener(type: "message", listener: (event: { data: string }) => void): void;
}

declare global {
  interface Window {
    /**
     * HTML 遮罩页通信桥（仅宿主内注入）
     * @since 0.61.0
     */
    htmlMask?: HtmlMaskWebView;
    /**
     * WebView2 宿主对象（仅 WebView 内可用）
     * @since 0.61.0
     */
    chrome?: {
      webview?: ChromeWebView;
    };
  }
}

export {};
