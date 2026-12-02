# ADR 0003：ClearScript.V8 7.4.5 实测互操作模型、ESNext 基线与命名规范

## 状态

已采纳（替代旧 ADR 0004 / ADR 0005）

## 背景

旧版 `@bettergi/types` 试图在 TypeScript 中 1:1 复刻 CLR 名义类型系统，引入了 **1,488 个 `unique symbol`**、**2,974 处 `*Brand`**、**2,973 处零消费者的 `*Trait`**、**9,725 处 `StrongNumeric<*Host>`**、**3,794 处 `VoidResult`**、**372 处 `*Input`/`ClrInterfaceView` 拆分**与 **355 处 `FamilyArgumentOmitted` 条件分发**。不仅造成声明极度臃肿，还引发了多处实际可用性缺陷：

- `unique symbol` 品牌泄漏进 `keyof T`，污染了 `packages/utils/src/ocr.ts` 中的 `ROConfig` 映射类型。
- `HostFunctions.toInt32` 要求传入带品牌的 `System.IConvertible` 且返回 `unknown`，导致全包 9,725 处 `StrongNumeric` 根本无法在不强转的情况下构造。
- `HostFunctions.newVar` 返回 `unknown`，导致全包 2,405 处 `HostVariableOut` / `HostVariableRef` 同样无法正常使用。
- 缺少基于真实运行时的实测校准，导致 `Task(T)`、`List` 迭代、`ValueTask`、`host.toInt32` 装箱返回值等关键行为与真实引擎存在偏差。

本次重构以真实 `Microsoft.ClearScript.V8` 7.4.5（`.NET 8.0`，win-x64）在 BetterGI 精确宿主标志下运行的 **242 项实测探针**（76 项 ESNext + 166 项 CLR↔JS 互操作）为唯一设计依据。

## 决策

### 1. BetterGI 精确宿主配置与 ESNext 基线

对照 `D:\projects\better-genshin-impact`（`BetterGenshinImpact.csproj`、`Core/Script/Project/ScriptProject.cs:81`、`Core/Script/EngineExtend.cs`）确认，BetterGI 脚本引擎的精确配置如下：

- **运行时与包版本**：`net8.0-windows10.0.22621.0`（x64），`Microsoft.ClearScript.V8` `7.4.5`（内嵌 **`V8 12.3.219.12`** 与 **`icudt73l`** / ICU 73）。
- **已启用标志（仅此 2 项）**：
  - `V8ScriptEngineFlags.UseCaseInsensitiveMemberBinding`
  - `V8ScriptEngineFlags.EnableTaskPromiseConversion`
- **保持默认 `false` 的关键标志**：`EnableValueTaskPromiseConversion`、`EnableDateTimeConversion`、`EnableNullResultWrapping`、`EnableDynamicModuleImports`、`MarshalUnsafeLongAsBigInt`、`MarshalAllLongAsBigInt`、`EnableAutoHostVariables`、`ExposeHostObjectStaticMembers`、`AllowReflection`、`UseReflectionBindFallback`、`DisableGlobalMembers`。
- **执行模式**：当 `Manifest.Library` 非空或源码包含 `"import "` / `"export "` 时以 ES Module（`ModuleCategory.Standard`）求值，否则以 Classic Script 求值；两种模式下宿主均通过 `if (evaluation is Task task) await task;` 等待顶层返回的 Promise/Task。
- **ESNext 能力矩阵与 TypeScript `target` / `lib` 基线**：
  - **100% 支持**：ES2015–ES2024 全部语言特性与标准库（注意 `Atomics.waitAsync` 有限超时在无宿主定时器泵时会永久挂起；顶层 `await` 仅在 ES Module 模式下可用）。
  - **部分支持（ES2025+）**：`Iterator` 全局与全部 helper 方法、7 个 `Set.prototype` 集合方法、静态 Import Attributes `with { type: "json" }`、`Array.fromAsync`、`JSON.rawJSON` / `isRawJSON`。
  - **不支持（运行时报错）**：`using` / `await using` / `Symbol.dispose` / `DisposableStack`、装饰器、`Promise.try`、`RegExp.escape`、RegExp 重复命名捕获组与 `(?i:...)` 修饰符、`Float16Array` / `Math.f16round`、`Intl.DurationFormat`、`Error.isError`、`Temporal`、`Uint8Array.*Base64/Hex`、动态 `import()`（抛出 `Error: Not supported`）、以及 40/40 个 Web/Node 宿主全局（`fetch`、`setTimeout`、`URL`、`TextEncoder`、`crypto` 等；`console` 仅为 V8 Inspector 空操作桩）。
  - **推荐 `tsconfig.json`**：
    - 下游 BetterGI 脚本项目推荐 `target: "ES2024"`、`lib: ["ES2024"]`（或精确最大集 `["ES2024", "ES2025.Collection", "ES2025.Iterator", "ESNext.Array"]`，均 0 误报）；**切勿**对脚本主入口使用 `"ES2025"`、`"ESNext"` 或 `"DOM"`。
    - `@bettergi/types` 自身自检保持 `target: "ES2024"`、`lib: ["ES2022"]`、`strict: true`、`skipLibCheck: false`，确保向下兼容 `ES2022` 消费项目。

### 2. 完整 CLR ↔ JS 类型投影规则

1. **名义隔离使用 `declare class` 私有字段，全面禁用 `unique symbol` 品牌与 `*Trait`**：
   - 需要名义区分的 CLR 概念（`ClrEnum<Name>`、`ClrChar`、`ClrDecimal`、`ClrBoxedNumber`、`HostRef<T>`、`HostOut<T>`、`ClrHostType<T>`、`ClrDelegate`、`ClrAction`、`ClrFunc`、`ClrPredicate`、`ClrComparison`、`ClrDateTime`、`ClrDateTimeOffset`、`ClrTimeSpan`、`ValueTask<T>`）均通过 `export declare class X { private readonly _tag: ... }` 建模。
   - 私有字段严格阻断跨类型/原始值误传，同时**绝不泄漏**进 `keyof T`、映射类型或 IDE 自动补全。
2. **数值、`char`、`decimal` 与 `void` 回归标准 TypeScript**：
   - 全部 CLR 整型与浮点参数/返回值统一为 `number`（彻底移除 `StrongNumeric`）；不接受 JS `bigint`（实测全部 CLR 数值参数拒绝 `BigInt`）。
   - 同步 CLR `void` 方法直接返回 `void`（彻底移除 `VoidResult`）。
   - `host.toSByte`..`host.toDouble` 接受 `HostConvertibleValue`（`number | string | boolean | ClrEnum | ClrBoxedNumber | ClrChar | ClrDecimal`），返回不透明 `ClrBoxedNumber`（防止误将装箱对象用于 JS 算术运算）；`host.toChar` 返回 `ClrChar`（C# `char` 参数必需，返回侧为 UTF-16 码元 `number`）；`host.toDecimal` 返回 `ClrDecimal`（小数 `decimal` 参数必需，整数 `number` 可直接传入）。
3. **枚举与 `[Flags]`**：
   - 每个 CLR 枚举声明为 `export type MyEnum = ClrEnum<"MyEnum">;` 配合继承 `ClrHostType<MyEnum>` 的静态值接口。
   - 严禁建模为 TS 数字/字符串 `enum`；组合 `[Flags]` 枚举必须使用 `host.flags<T>(...)`（禁止 JS 按位 `|`）。
4. **`Task`、`ValueTask` 与全局 `Task` 静态面**：
   - C# `Task` / `Task<T>` 返回值一律投影为 `Promise<void>` / `Promise<T>`。
   - 全局 `Task` 仅声明静态类型 `TaskStatic`（无 `Task(T)` 泛型工厂）；可变参数 `Task.whenAll(...tasks)` 返回 `Promise<ClrArray<unknown>>`；`Task.whenAny` 返回展平后的 `Promise<void>` / `Promise<T>` / `Promise<unknown>`（无双层 `Promise<Promise<T>>`）。
   - `ValueTask<T>` 保留原宿主对象，必须通过 `.asTask(): Promise<T>` 转为 `Promise` 后再 `await`。
5. **CLR 委托、`ClrRefArg` 逆变、`@deprecated` 与事件**：
   - CLR 委托参数使用 `ClrDelegate` / `ClrAction` / `ClrFunc` / `ClrPredicate` / `ClrComparison`，拒绝普通 JS 箭头函数。
   - `host.proc(n >= 1)` 与 `host.func(Ret, n >= 1)` 在运行时生成 `Action<object, ...>` / `Func<object, ..., Ret>`；类型层以 `ClrRefArg = object | string | null | undefined` 建模参数，借由函数参数逆变允许绑定 `Action<Region>`、`Action<List<Region>>` 等引用类型委托，同时在编译期拒绝 `Action<number>`、`Action<boolean>` 等值类型委托。
   - `host.del<T>(delegateType, scriptFunc)` 使用单一条件签名将委托类型映射为精准的 JS 回调签名。
   - `ClrEvent<Fn>.connect(fn)` 以及 C# 侧直接接收 `ScriptObject` / `dynamic` 的回调（如 `KeyMouseHook`、`BvLocator.withRetryAction`、`BvFlow.do`）允许直接传入普通 JS 函数。
   - 对 BetterGI 当前无法从 JS 构造委托的公开 CLR 方法，保留签名并标记 `@deprecated` 注明替代用法（见 [ADR 0002](./0002-scheme-a-surface-and-truncation.md)）。
6. **`ref` / `out` / `in` 与宿主变量**：
   - `ref T` 与 `in T` 参数映射为 `HostRef<T>`（来自 `host.newVar(...).ref`）；`out T` 参数映射为 `HostOut<T>`（来自 `host.newVar(...).out`）。
   - `host.newVar<T>` 精确返回 `HostVariable<T>`；BetterGI 扩展的 `host.newVarOfArr<T>(type, dimensions)` 为 1/2/3 维提供精确交错数组 `HostVariable<ClrArray<...>>` 重载。
7. **集合、索引器与元组**：
   - `ClrArray<T>`、`ClrList<T>`、`ClrReadOnlyList<T>` 支持数字下标 `[index: number]` 与 `Iterable<T>`（支持 `for..of`、`[...x]` 与数组解构）；泛型集合参数不接受普通 JS 数组 `T[]`。
   - `ClrArray2D<T>` 通过 `getValue` / `setValue` 访问并实现 `Iterable<T>`。
   - `ClrDictionary<K, V>`、`ClrReadOnlyDictionary<K, V>` 与自定义 CLR 索引器仅支持 `.item`（`ClrIndexer<K, V>`：可直接调用 `(k)` 或调用 `.get(k)` / `.set(k, v)`），**绝不声明 `[]` 索引签名**；字典同时实现 `Iterable<ClrKeyValuePair<K, V>>`。
   - `ValueTuple` 建模为 `{ item1, item2, ... }`（`ValueTuple2`–`ValueTuple8`，第 8 项为 `rest`），不使用 TS 数组元组 `[T1, T2]`，也不使用运行时已被擦除的 C# 命名元组字段名（C# 字段名写入 TSDoc 说明）。
8. **可选参数、`params`、隐式转换、日期时间与异常**：
   - 默认参数使用标准 TS 可选参数 `param?: T`，不再展开成多份重复重载（TSDoc/文档提醒不可显式传 `undefined`）；可空类型写作 `T | null`。
   - `params T[]` 使用可变参数 `...args: T[]`（必要时附带 `ClrArray<T>` 重载，不接受 JS `T[]`）。
   - OpenCvSharp 的 C# `implicit operator` 转换为干净联合别名（如 `InputArrayLike`、`OutputArrayLike`、`InputOutputArrayLike`、`MatTypeLike`、`FourCCLike`）。
   - `ClrDateTime` / `ClrDateTimeOffset` / `ClrTimeSpan` 保持名义 CLR 类型，拒绝原生 JS `Date`。
   - 全局扩展 `interface Error { hostException?: ClrException; }` 保留宿主异常访问面。
   - 全局宿主函数（`sleep`、`click`、`setGameMetrics` 等）在 `src/globals.d.ts` 中使用简洁 `function` 声明（兼顾 `Parameters<typeof fn>` 推导；文档注明运行时宿主委托无 `.call`/`.apply`/`.bind`）。

### 3. 双段式命名与大小写规范

虽然 `UseCaseInsensitiveMemberBinding = true` 使运行时接受任意大小写，但类型声明必须保持统一、无畸形的规范命名：

1. **常量与编码枚举值原样保留 C# 大小写**：
   - 含下划线且带大写/数字段的常量与枚举项原样保留，如 `VK_LBUTTON`、`CV_8UC3`、`DEFAULT_NCLUSTERS`、`PTLOC_INSIDE`。
   - 纯大写或数字缩写常量原样保留，如 `PI`、`LOG2`、`RANSAC`、`LMEDS`。
   - OpenCV `SRC2DST` 色彩空间转换编码原样保留，如 `BGR2GRAY`、`YCrCb2BGR`、`HSV2BGR_FULL`、`mRGBA2RGBA`（严格忠实于 C# 原名）。
2. **常规方法、属性与普通枚举项使用规范首字母缩写 `camelCase`**：
   - 连续首字母缩写整体小写（如 `UInt64` → `uint64`、`UChar` → `uchar`、`CComp` → `ccomp`、`CCorr` → `ccorr`、`CCoeff` → `ccoeff`、`CSvc` → `csvc`、`RProp` → `rprop`、`KMeansPP` → `kmeansPP`）。
   - **严禁**机械首字母小写导致的畸形标识符（如 `uInt64`、`uChar`、`cV_8UC3`、`vK_LBUTTON`、`bgr2GRAY`、`cComp`、`lMedS`）。

## 理由与实测依据

| 决策项                                     | ClearScript.V8 7.4.5 实测探针依据                                                                                                                                                                                            |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 禁 `unique symbol` 改私有字段              | `packages/utils/src/ocr.ts` 的 `ROConfig` 暴露出 `unique symbol` 会泄漏到 `keyof`；私有字段在 TS 6.0.3 中同时满足名义隔离与 `keyof` 零污染                                                                                   |
| 删 `StrongNumeric` + 保留 `ClrBoxedNumber` | 探针 `[6.01]`–`[6.05]`、`[9.02]`：普通 `number` 可传入所有整浮点参数（仅小数 `decimal` 与 `char` 例外）；`host.toInt32(42)` 返回 `typeof === "object"` 且 `host.toInt32(42) + 1 === "421"`                                   |
| `ClrEnum` 拒数字与 `\|`                    | 探针 `[6.06]`–`[6.07]`：`typeof e === "object"`、`Number(e) === NaN`，`FlagA \| FlagB` 求值为 `0` 并静默传入 `None`；`host.flags(A, B)` 正常组合                                                                             |
| `Task` 静态面 & `ValueTask.asTask()`       | 探针 `[4.01]`–`[4.08]`、`[9.03]`、`[9.06]`：`Task(SystemInt32)` 抛出 `Index was outside the bounds of the array`；`await vt` 返回未等待宿主对象；`Task.WhenAll(p1, p2)` 返回 CLR `object[]`；`Task.WhenAny` 展平单层 Promise |
| 委托拒 JS 箭头 + `ClrRefArg` 逆变          | 探针 `[4.09]`–`[4.28]`：纯 JS 箭头对全部 CLR 委托抛异常，仅 `event.connect(fn)`（`[8.01]`–`[8.02]`）接受；`host.proc(1, fn)` 创建 `Action<object>`，受 CLR 逆变约束仅兼容引用类型                                            |
| 字典 `.item` 与集合 `Iterable`             | 探针 `[7.01]`–`[7.11]`：`Dictionary<int, string>` 用 `[0]` 返回 `undefined`，必须用 `.item`；`T[]` / `List<T>` 支持 `[i]` 与 `for..of`；JS `[1, 2, 3]` 被泛型 `T[]` / `IEnumerable<T>` / `List<T>` 拒绝                      |
| `ValueTuple` `{ item1, item2 }`            | 探针 `[3.01]`–`[3.09]`：命名元组字段名在运行时为 `undefined`，`const [a, b] = t` 抛不可迭代异常，第 8+ 项在 `rest` 上                                                                                                        |
| 常量保留大写 + 规范 camelCase              | 探针 `[1.32]`–`[1.33]`、`[9.05]`：`UseCaseInsensitiveMemberBinding = true` 下 `MatType.CV_8UC3`、`ColorConversionCodes.BGR2GRAY` 与 `list.count`、`Object.assign(ro, { threshold })` 全部原生可用                            |

## 约束与后果

- **正面后果**：
  - 彻底消除了全包 18,000+ 处不可用/死代码类型噪音，IDE 悬停提示清晰直白。
  - 每个类型约束都有对应 ClearScript.V8 7.4.5 实测探针证据支撑。
- **已知边界与使用约束**：
  - `param?: T` 虽在 TS 语法层面允许传入 `undefined`，但在 ClearScript 运行时显式传入 `undefined` 会抛异常（探针 `[5.08]`–`[5.09]`）；文档与 `README.md` 须提醒调用方省略尾部参数或传 `null`。
  - `ClrRefArg = object | string | null | undefined` 无法区分无私有字段的 C# `struct`（如仅含普通属性的纯接口结构体）与引用类型，因此针对具体含值类型结构体参数的委托方法（如 `GameCaptureRegion.gameRegion*`、`BvLocator.withRoi(deltaFunc)`），仍需通过 `@deprecated` 与准确的参数类型防止误用。
  - `declare function` 建模的全局宿主方法在 TS 中带有 `Function.prototype` 成员（`.call`/`.apply`/`.bind`），但 ClearScript 宿主委托运行时并不存在这些成员（探针 `[9.04]`），须在 `README.md` 中说明。

## 否决方案

1. **保留 `unique symbol` 品牌与 `StrongNumeric` / `VoidResult`**：与真实 JS 编写习惯严重冲突、破坏 `keyof` 映射类型，且原实现中 `host.toInt32` 与 `host.newVar` 本身断裂导致无法使用，已否决。
2. **用普通 JS 函数类型 `(x: T) => R` 建模所有 CLR 委托参数**：虽然看起来更"友好"，但实测证明 ClearScript 7.4.5 在运行时 100% 拒绝将普通 JS 箭头绑定到任何 CLR 委托，会导致类型通过而运行时必炸的虚假安全感，已否决。
3. **机械对全部 C# 标识符执行首字母小写（`JsonNamingPolicy.CamelCase`）**：会产生 `cV_8UC3`、`vK_LBUTTON`、`bgr2GRAY`、`uInt64` 等严重违背 OpenCV / Win32 社区习惯的畸形名称，已否决。
4. **全量改用 C# 原始 `PascalCase`**：会直接破坏现有 `@bettergi/types` 消费代码（`packages/utils`、`playground` 及社区 TS 脚本均已使用 `camelCase`），故保留 `camelCase` 为常规成员规范，仅对大写常量与编码枚举值原样保真。
