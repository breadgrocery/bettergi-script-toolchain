// 来源：上游 Core/Script/Dependence/Http.cs（转发至 System.Net.Http.HttpMethod）
/**
 * HTTP 请求方法
 * @since 0.52.0
 */
export type HttpMethod =
  "GET" | "POST" | "PUT" | "DELETE" | "PATCH" | "HEAD" | "OPTIONS" | (string & {});
