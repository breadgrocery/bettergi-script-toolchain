// 来源：上游 Core/Script/Dependence/Http.cs（转发至 System.Net.Http.HttpMethod）
/**
 * HTTP 请求方法
 * @since 0.52.0
 */
export type HttpMethod =
  "GET" | "POST" | "PUT" | "DELETE" | "PATCH" | "HEAD" | "OPTIONS" | (string & {});

// 来源：上游 Core/Script/Dependence/LimitedFile.cs 的 ReadImageMatWithResizeSync
/**
 * 图像缩放插值算法（`0` 最近邻 / `1` 双线性 / `2` 双三次 / `3` 区域 / `4` Lanczos / `5` 精确双线性）
 * @since 0.54.0
 */
export type ImageResizeInterpolation =
  | 0 // 最近邻
  | 1 // 双线性
  | 2 // 双三次
  | 3 // 区域
  | 4 // Lanczos
  | 5 // 精确双线性
  | (number & {});
