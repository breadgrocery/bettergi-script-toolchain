import type { ClrDictionary } from "../../../../Microsoft/ClearScript/collections";
import type { ClrObject } from "../../../../Microsoft/ClearScript/primitives";
import type { HttpMethod } from "../../../../domains/network";

/**
 * HTTP 响应结果（C# 类名为 `Http.HttpReponse`）
 * @since 0.52.0
 */
export interface HttpResponse extends ClrObject {
  /**
   * HTTP 状态码
   * @since 0.52.0
   */
  status_code: number;
  /**
   * 响应头字典（每项取首值，须用 `.item(key)` 访问）
   * @since 0.52.0
   */
  headers: ClrDictionary<string, string>;
  /**
   * 响应体文本，默认 `""`
   * @since 0.52.0
   */
  body: string;
}

/**
 * `HttpResponse` 别名（兼容 C# 拼写 `HttpReponse`）
 * @since 0.52.0
 */
export type HttpReponse = HttpResponse;

/**
 * 脚本 HTTP 客户端
 * @since 0.52.0
 */
export interface Http extends ClrObject {
  /**
   * 发送 HTTP 请求（需启用 JS HTTP 权限并在 manifest 配置 `http_allowed_urls`）
   * @param method HTTP 方法
   * @param url 请求 URL
   * @param body 请求体文本，默认 `null`
   * @param headersJson 请求头 JSON（未设 `Content-Type` 时默认 `application/json`），默认 `null`
   * @since 0.52.0
   */
  request(
    method: HttpMethod,
    url: string,
    body?: string | null,
    headersJson?: string | null
  ): Promise<HttpResponse>;
}
