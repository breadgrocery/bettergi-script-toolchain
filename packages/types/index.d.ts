// sort-imports-ignore

// BetterGI / ClearScript / OpenCvSharp / .NET 宿主全局绑定
import "./src/globals";

// HTML 遮罩脚本侧全局（WebView 侧见 "@bettergi/types/htmlMask/webview"）
import "./src/html-mask/host";

// 运行时全局 settings 对象与扩展点
import "./src/settings";

// 公开类型再导出
export type * from "./src/Microsoft/ClearScript";
export type * from "./src/System/DateTime";
export type * from "./src/System/Threading/Tasks/ValueTask";
export type * from "./src/System/Threading/Tasks/Task";
export type * from "./src/System/Threading/CancellationToken";
export type * from "./src/domains/index";
export type * from "./src/html-mask/host";
export type * from "./src/settings";
