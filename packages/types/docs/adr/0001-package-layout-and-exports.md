# ADR 0001：物理 C# 命名空间模块布局与三入口导出契约

## 状态

已采纳（替代旧 ADR 0001 / ADR 0003）

## 背景

旧版 `@bettergi/types` 采用 `bindings/`（75 个单符号包装文件）+ `types/`（1,301 个按 C# 类型拆分的微文件）的双层布局，共计 **1,377 个 `.d.ts` 文件 / 112,509 行 / 3.64 MB**，并在 1,299 个文件中生成了 **1,522 个 `declare global { namespace ... }` 块**与 **1,621 处 `import(...)` 全限定类型查询**。这种结构带来了三重维护成本：

1. **高耦合、低可读性**：任意新增类型都需要同步维护模块接口、`*HostType`、ambient namespace 别名、独立 `bindings/<Name>.d.ts` 与 `index.d.ts` 副作用加载序列。
2. **命名空间污染与零消费收益**：对整个 monorepo（`packages/utils`、`packages/cli`、`packages/create-script`、`playground`）的检索表明，消费方仅依赖运行时全局符号、顶层同名类型别名（如 `Region`、`ImageRegion`、`Mat`）以及 ES 模块类型导出，没有任何业务代码书写 `BetterGenshinImpact.Core.Script.Dependence.*` 等深层 ambient 命名空间。
3. **极端合并亦不可取**：若将全部声明压缩进 20–30 个巨型聚合文件（例如 `vision.d.ts`、`auto-params.d.ts`），虽然文件数更少，但会破坏与上游 BetterGI C# 源码目录的 1:1 映射，大幅提高增量同步与 `git diff` 溯源成本。

因此，重构需要在保持对外 `package.json` 导出契约 100% 兼容的前提下，兼顾**清晰的物理 C# 目录溯源**、**纯 ES 模块化**与**严格的全局作用域收敛**。

## 决策

### 1. 稳定三入口 `exports` 契约与发布白名单

`@bettergi/types` 保持 types-only 纯声明包定位（无 JS 运行时入口），`package.json` 对外仅暴露且稳定保留以下三个 `exports` 入口：

| 导出入口               | 目标文件                       | 目标运行时                    | 导出形态                                                                                                   |
| ---------------------- | ------------------------------ | ----------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `.`（及 `types` 字段） | `./index.d.ts`                 | ClearScript.V8 7.4.5 脚本宿主 | 副作用激活全部宿主全局 + `export type *` 公开类型再导出                                                    |
| `./htmlMask/host`      | `./src/html-mask/host.d.ts`    | ClearScript.V8 7.4.5 脚本宿主 | 声明全局 `const htmlMask: HtmlMask` + 导出 `HtmlMask`、`HtmlMaskMessage`                                   |
| `./htmlMask/webview`   | `./src/html-mask/webview.d.ts` | WebView2 浏览器遮罩页         | 扩展 `Window`（`htmlMask?`、`chrome?`）+ 导出 `HtmlMaskWebViewMessage`、`HtmlMaskWebView`、`ChromeWebView` |

- `package.json` 的 `files` 字段严格限定为 `["index.d.ts", "src"]`（`README.md` 与 `package.json` 由 npm 自动包含）；内部维护文档（`AGENTS.md`、`CONTEXT.md`、`docs/adr/`）均不打入 npm tarball。
- 主入口 `index.d.ts` 仅加载 `./src/globals`、`./src/html-mask/host`、`./src/settings`，并对以下 8 个核心公开模块提供 `export type *` 再导出，支持消费者按需显式 `import type { ... } from "@bettergi/types"`：
  - `./src/Microsoft/ClearScript`
  - `./src/System/DateTime`
  - `./src/System/Threading/Tasks/ValueTask`
  - `./src/System/Threading/Tasks/Task`
  - `./src/System/Threading/CancellationToken`
  - `./src/domains/index`
  - `./src/html-mask/host`
  - `./src/settings`

### 2. 物理 C# 命名空间目录 + 纯 ES 模块

`src/` 下的声明文件镜像上游 C# 物理命名空间与源文件组织，全部采用标准 ES 模块（`import type` / `export`），**禁止**使用 `/// <reference>` 与 ambient C# `namespace` 树：

| 目录 / 文件                             | 文件数 | 职责                                                                                                                                                                                                                                                                                                     |
| --------------------------------------- | -----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/BetterGenshinImpact/**`            |     50 | 与上游 BetterGI C# 源码目录 1:1 对应的宿主对象与业务模型声明                                                                                                                                                                                                                                             |
| `src/OpenCvSharp/**`                    |     28 | OpenCvSharp 4.11 顶层核心模块 + 20 个物理子命名空间目录（`Aruco`、`Detail`、`Dnn`、`DnnSuperres`、`Face`、`Features2D`、`Flann`、`ImgHash`、`Internal`、`LineDescriptor`、`ML`、`OptFlow`、`Quality`、`Segmentation`、`Text`、`Tracking`、`XFeatures2D`、`XImgProc`、`XImgProc/Segmentation`、`XPhoto`） |
| `src/System/**`                         |      9 | 经方案 A 裁剪的 .NET 核心与绘图/IO/JSON/异步/WinForms 类型                                                                                                                                                                                                                                               |
| `src/Microsoft/ClearScript/**`          |      5 | ClearScript.V8 7.4.5 互操作原语、集合、元组与 `CustomHostFunctions`                                                                                                                                                                                                                                      |
| `src/domains/**`                        |      5 | 集中维护的 42 个脚本字符串域（`input`、`genshin`、`tasks`、`network` + `index` 汇总）                                                                                                                                                                                                                    |
| `src/html-mask/**`                      |      2 | HTML 遮罩脚本侧（`host.d.ts`）与 WebView2 侧（`webview.d.ts`）声明                                                                                                                                                                                                                                       |
| `src/Vanara/PInvoke/User32.d.ts`        |      1 | `PostMessage` 引用的 Win32 几何结构与 `User32.VK` 虚拟键枚举                                                                                                                                                                                                                                             |
| `src/Compunet/YoloSharp/YoloSharp.d.ts` |      1 | `yolo` 预测器引用的 YoloSharp 配置与元数据模型                                                                                                                                                                                                                                                           |
| `src/SixLabors/ImageSharp/Image.d.ts`   |      1 | `ImageRegion.cacheImage` 的轻量跨库截断接口                                                                                                                                                                                                                                                              |
| `src/globals.d.ts`                      |      1 | 单一集中式运行时全局注册表                                                                                                                                                                                                                                                                               |
| `src/settings.d.ts`                     |      1 | 全局 `interface ScriptSettingsRegistry`、`var settings: ScriptSettings` 与 `export type ScriptSettings`                                                                                                                                                                                                  |

连同根目录 `index.d.ts`，发布面总计 **105 个 `.d.ts` 文件**（约 26,264 行），较旧版 1,377 文件 / 112,509 行缩减 **92.4% 文件数**与 **76.7% 行数**（且保留了完整 OpenCvSharp 4.11 可调用表面）。

### 3. `declare global` 严格收敛至 4 个边界文件

全包仅允许以下 4 个文件出现 `declare global` 块，其余 100 个 `src/**/*.d.ts` 文件必须保持零 `declare global`：

1. **`src/globals.d.ts`**：按上游 `EngineExtend.InitHost` 与 `AddAllGlobalMethod` 注册顺序集中声明全部运行时全局对象（11 个 BetterGI 单例 + `host` + `OpenCvSharp`）、31 个 `AddHostType` 宿主类型常量及 30 个对应全局类型别名（`Task` 仅暴露静态常量，不定义 `type Task`）、23 个全局函数、`BetterGI.Host` 与 `Error.hostException`。
2. **`src/html-mask/host.d.ts`**：独立声明 `const htmlMask: HtmlMask`（第 12 个 BetterGI 单例），确保消费者单独导入 `@bettergi/types/htmlMask/host` 时即可激活 `htmlMask` 全局。
3. **`src/html-mask/webview.d.ts`**：仅扩展浏览器全局 `interface Window`（`htmlMask?: HtmlMaskWebView`、`chrome?: { webview?: ChromeWebView }`）。
4. **`src/settings.d.ts`**：声明全局扩展点 `interface ScriptSettingsRegistry {}`、全局 `var settings: ScriptSettings` 并导出 `type ScriptSettings`，匹配运行时 `globalThis.settings` 可写属性语义，支持消费脚本开箱即用并通过 `declare global { interface ScriptSettingsRegistry { settings: GlobalSettings; } }` 注册强类型字段（见 [ADR 0004](./0004-script-settings-and-domains.md)）。

### 4. WebView2 DOM 严格隔离与零孤立文件不变量

- **DOM 隔离**：主入口 `.` 绝不导入 `src/html-mask/webview.d.ts`，亦不引用任何 `DOM` 库类型（`Window`、`Document`、`HTMLElement` 等）；包自检 `tsconfig.json` 仅启用 `lib: ["ES2022"]` 且 `skipLibCheck: false`。
- **零孤立文件（0 Orphans）**：`src/` 下全部 104 个 `.d.ts` 文件必须可从 `package.json` 的 3 个 `exports` 入口沿 ES `import` / `export` 图静态可达，禁止遗留任何未被引用的死文件（例如历史上的 `GlobalMethod.d.ts` 或 `src/Microsoft/ML/` 均已清理）。

## 理由与实测依据

1. **宿主全局表面精确对齐**：对上游 `D:\projects\better-genshin-impact\BetterGenshinImpact\Core\Script\EngineExtend.cs`（`HEAD 1d5bba0`）的审计确认，无条件全局暴露共 **68 项**（12 个 BetterGI 单例 + `host` + `OpenCvSharp` + 31 个 `AddHostType` + 23 个 `AddAllGlobalMethod` 全局函数）。将其中 67 项收束到单一 `src/globals.d.ts`、1 项（`htmlMask`）独立到 `src/html-mask/host.d.ts`，既与 C# 注册顺序 1:1 对应，又满足 `./htmlMask/host` 独立入口需求。
2. **下游消费契约实测验证**：检查本仓库 `packages/utils`、`packages/cli`、`packages/create-script/template` 与 `playground` 确认，下游均通过 `tsconfig.json` 的 `"types": ["@bettergi/types"]` 激活全局，并依赖 `InstanceType<typeof RecognitionObject>`、顶层全局类型 `Region` / `ImageRegion` / `Mat`、`Parameters<typeof http.request>[0]`、`Error.hostException` 以及通过 `declare global { interface ScriptSettingsRegistry { settings: GlobalSettings; } }` 扩展脚本设置；三入口与 `src/globals.d.ts` / `src/settings.d.ts` 完整兼容上述全部模式。
3. **无 Web/DOM 运行时实测证据**：在真实 `Microsoft.ClearScript.V8` 7.4.5 引擎中执行的 76 项 ESNext 与全局环境实测探针证实，ClearScript V8 全局环境缺少 40/40 个 Web/Node API（`window`、`fetch`、`setTimeout`、`URL`、`TextEncoder`、`crypto` 等均为 `undefined`），因此主入口 `.` 与 WebView2 浏览器环境必须在类型层面彻底隔离。
4. **消费端 `lib` 向下兼容**：包自检 `tsconfig.json` 将 `target` 设为 `"ES2024"`、`lib` 保持为 `["ES2022"]` 且 `skipLibCheck: false`，确保声明文件本身不引用 ES2025+ 库符号，无论下游脚本使用 `ES2022` 还是推荐的 `ES2024` 均可零报错通过检查。

## 约束与后果

- **正面后果**：
  - 按上游 C# 命名空间路径即可秒级定位对应 `.d.ts` 文件，增量同步与代码评审成本显著下降。
  - 删除 1,522 个 ambient namespace 块后，IDE 自动补全与类型检查速度大幅改善，且完全避免全局命名空间污染。
  - 严格的三入口与 DOM 隔离消除了脚本侧误用 `window` / `fetch` 等运行时不存在 API 的风险。
- **需要遵守的维护约束**：
  - 任何新增类型若需作为全局值/类型暴露，只能在 `src/globals.d.ts`（或 `./htmlMask/*`）中注册，不得在业务模型文件里散落 `declare global`。
  - 删除某个类型引用时必须同步清理不再可达的 `.d.ts` 文件，维持 0 孤立文件不变量。
  - 破坏性放弃了旧版 `BetterGenshinImpact.*` / `System.*` 等全局 ambient namespace 写法；消费者如需显式引用未挂载为全局的辅助类型，应改用 `import type { ... } from "@bettergi/types"`。

## 否决方案

1. **保留旧版 1,377 个微文件 + ambient namespace 树**：每个 C# 类型都维护独立文件、`bindings/` 薄包装与全局 `namespace`，导致 112k LOC 与 1,500+ 个 `import(...)` 类型查询，日常修改和上游同步维护成本过高，已否决。
2. **按业务主题合并为 25–30 个巨型文件（如 `vision.d.ts`、`auto-params.d.ts`、`opencv.d.ts`）**：虽然文件数最少，但将数十个不相关的 C# 类塞进同一文件会破坏 C# 物理路径溯源、扩大 `git diff` 冲突面，且 OpenCvSharp 完整表面塞入单文件超过 16,000 行难以阅读和维护，已否决。
3. **仅通过 `export` 导出而不提供 `declare global`**：BetterGI 宿主在运行时直接向 V8 全局对象注入 `genshin`、`log`、`file`、`sleep`、`Mat` 等标识符，脚本无需 `import` 即可直接调用；放弃全局声明会与真实运行时模型脱节并破坏全部现有脚本，已否决。
