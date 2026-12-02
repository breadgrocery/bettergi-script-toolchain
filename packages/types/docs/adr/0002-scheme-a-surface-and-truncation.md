# ADR 0002：方案 A 依赖链裁剪边界与跨库截断策略

## 状态

已采纳（替代旧 ADR 0002 / ADR 0008 中关于传递闭包的旧策略）

## 背景

旧版 `@bettergi/types` 推行"无界脚本可达公开签名闭包"：只要脚本暴露根的某个公开成员签名引用了外部类型，就递归拉入该类型及其全部公开成员、基类与接口的完整声明。重构前基线审计表明，这一策略造成了严重的传递性依赖爆炸：

- 仅 **86 个文件 / 11,545 行（10.3%）** 属于 BetterGI 自身 API，其余 **89.7%（100,964 行）** 全部是传递拉入的 .NET 与第三方库。
- `ImageRegion.cacheImage` 返回 `SixLabors.ImageSharp.Image<Rgb24>`，单此一个属性就拉入了 **86 个 `SixLabors` 文件（5,710 行）**，又经由 `XmpProfile.getDocument(): XDocument` 级联拉入了 **112 个 `System.Xml` / `Xml.Linq` / `Xml.Schema` / `Xml.XPath` 文件（5,735 行）**。
- `host.typeOf()` 与 `CustomAttributeLoader` 拉入了 **47 个 `System.Reflection` 文件（2,295 行）**，而 BetterGI 宿主 `AllowReflection` 为默认 `false`，这些 API 在运行时 100% 抛异常。
- `DynamicObject` / `IDynamicMetaObjectProvider` 拉入了 **40 个 `System.Linq` 表达式树文件（3,165 行）**；`YoloPredictorOptions` 拉入了 **47 个 `Microsoft.ML.OnnxRuntime` 文件**；`Color` / `Pen` 拉入了 **87 个 `System.Drawing` 文件（6,452 行）**。

另一方面，如果走向另一极端——凭主观经验随意删减 BetterGI 或 OpenCvSharp 的"冷门"公开方法——又会导致高级脚本作者遇到"运行时能调、类型报错"的缺失问题。我们需要一条清晰、可客观判定、基于运行时能力的**三层裁剪与截断边界（方案 A）**。

## 决策

采用**方案 A（Tier 1 全量保真 + Tier 2 实测不可达硬切除 + Tier 3 跨程序集显式截断）**：

### Tier 1：直接暴露模块保留完整 ClearScript 可调用公开表面

凡由 `EngineExtend.cs` 直接注册为全局对象、全局方法、全局 `AddHostType` 或 `HostTypeCollection` 的程序集与一等脚本模型，**严禁主观删除冷门公开方法**，必须对照上游源码或真实 DLL 保留完整 ClearScript 7.4.5 可调用公开表面：

| 模块                                                            | 真源                                         | 覆盖范围与处理原则                                                                                                                                                                                            |
| --------------------------------------------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `BetterGenshinImpact`（`src/BetterGenshinImpact/**`）           | `D:\projects\better-genshin-impact` 源码     | 全部由 `EngineExtend.cs` 注册的全局单例、全局方法、`AddHostType` 类型及其脚本可达 BetterGI 业务模型                                                                                                           |
| `OpenCvSharp`（`src/OpenCvSharp/**`）                           | `OpenCvSharp 4.11.0.20250507` DLL + XML 文档 | `EngineExtend.cs` 注册了 `new HostTypeCollection("OpenCvSharp")`，因此完整保留全部 436 个 ClearScript 可调用公开类型（含 `Cv2`、核心几何/矩阵类型、147 个枚举及 20 个公开子命名空间）及程序集内已注册扩展方法 |
| `Compunet.YoloSharp`（`src/Compunet/YoloSharp/YoloSharp.d.ts`） | BetterGI 引用版本 `YoloSharp 6.0.3`          | 保留 `yolo` 脚本可达的配置与元数据模型（`YoloTask`、`YoloArchitecture`、`YoloName`、`YoloConfiguration`、`YoloMetadata`、`YoloPredictor`）                                                                    |
| `Vanara.PInvoke`（`src/Vanara/PInvoke/User32.d.ts`）            | `Vanara.PInvoke.User32 4.1.3`                | 保留 `PostMessage` 与键鼠输入可达的 `VanaraSize`、`VanaraPoint`、`VanaraRect` 与 `User32VK` 全部 220 个虚拟键常量                                                                                             |
| `System.Drawing` 注册类型（`Color` / `Pen`）                    | .NET 8 / `System.Drawing.Common 10.0.7`      | 完整保留直接注册的 `Color`（含 `KnownColor`）与 `Pen` 公开成员面                                                                                                                                              |

- **受宿主限制暂不可构造委托的公开方法：保留并标记 `@deprecated`，不删除**：
  - 例如 `ClrList` 的 `exists` / `find` / `findAll` / `findIndex` / `findLast` / `findLastIndex` / `removeAll` / `sort(comparison)` / `trueForAll`、`ClrHashSet.removeWhere`、`GameCaptureRegion.gameRegionClick` / `gameRegionMove` / `gameRegionMoveBy` 与 `BvLocator.withRoi(deltaFunc)`（共 18 处委托不可构造 `@deprecated` 注释）。
  - 这些方法在 C# 中确实是公开成员，只是因 BetterGI 当前未暴露 `Predicate<T>` / `Comparison<T>` 或因参数含值类型导致 `host.func` 逆变无法构造对应委托；保留完整签名并附带 `@deprecated` 与推荐 JS 替代写法（如 `[...list].find(...)`），既不丢失 API 完整度，又能在 IDE 中明确警示作者。

### Tier 2：实测在 ClearScript.V8 7.4.5 中不可调用的死链硬切除

以下成员与命名空间在 BetterGI 的 ClearScript 7.4.5 配置下**运行时 100% 不可见或必然抛异常**，一律不进入声明：

1. **非公开成员与编译器合成成员**：`private` / `protected` / `internal` 成员，以及 `<Clone>$`、`EqualityContract` 等编译器内部符号。
2. **反射 API（`System.Reflection`、`obj.getType()`、`host.typeOf()`）**：BetterGI 未开启 `AllowReflection`，任何反射调用均抛出 `Use of reflection is prohibited`。
3. **未注册的静态扩展方法类（特别是 `System.Linq.Enumerable`）**：ClearScript 仅对已注册的宿主类型/集合解析扩展方法，未注册的 LINQ 扩展方法在运行时直接抛出 `TypeError`。
4. **LINQ 表达式树（`System.Linq.Expressions`）与底层动态绑定基础结构**（`DynamicMetaObject`、`CallSite` 等）。
5. **非托管与 ref-like 签名**：`Span<T>`、`ReadOnlySpan<T>`、`Memory<T>`、`ReadOnlyMemory<T>`、不安全指针 `*`、原始 `IntPtr` 指针重载、P/Invoke `Internal` 内部绑定，以及 C# 运算符重载 `op_*`（ClearScript 隐藏 `op_Addition` 等方法，仅自动解析 `op_Implicit` 隐式转换，见 [ADR 0003](./0003-clearscript-745-interop-model.md)）。
6. **无关框架基类/序列化噪声**：`CommunityToolkit.Mvvm.ComponentModel.ObservableObject`（其 `INotifyPropertyChanged` / `INotifyPropertyChanging` 事件面向 WPF UI 绑定）、`System.Runtime.Serialization`（`ISerializable` / `getObjectData` / `onDeserialization`）。

### Tier 3：跨程序集二阶 BCL 与第三方库的显式截断点

当 Tier 1 公开成员签名引用到未直接注册为宿主根的二阶 .NET BCL 或第三方程序集类型时，在**明确声明的截断点**使用轻量级接口/枚举存根终止递归，绝不向下展开整棵依赖树：

| 跨库截断模块               | 所在文件                                    | 保留的轻量表面                                                                                                                                                                                                                                                                       | 明确截断（不再引入）                                                                                  |
| -------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| `SixLabors.ImageSharp`     | `src/SixLabors/ImageSharp/Image.d.ts`       | `ImageSharpImage<TPixel>`、`ImageSharpRgb24`、`ImageSharpSize`、`ImageSharpRectangle`（支撑 `ImageRegion.cacheImage` 与 `CombatScenes`）                                                                                                                                             | `Metadata` / `XmpProfile` → `System.Xml` / `Xml.Linq` / `Xml.Schema` / `Xml.XPath` 及整棵图像处理管道 |
| `System.Drawing` 二阶类型  | `src/System/Drawing/Color.d.ts`、`Pen.d.ts` | `Pen` / `Color` 直接引用的枚举（`DashCap`、`DashStyle`、`LineCap`、`LineJoin`、`MatrixOrder`、`PenAlignment`、`PenType`）与轻量存根（`DrawingBrush`、`DrawingCustomLineCap`、`DrawingMatrix`、`DrawingSize`、`DrawingPoint`、`DrawingRectangle`、`WpfColor`、`WpfPoint`、`WpfRect`） | `Graphics`、`Bitmap`、`System.Drawing.Imaging`、`System.Drawing.Drawing2D` 全量图                     |
| `System.IO`                | `src/System/IO/Stream.d.ts`                 | `ClrStream`、`ClrMemoryStream`、`ClrSeekOrigin`、`ClrEncoding`、`ClrGuid`（支撑 `Mat.toMemoryStream()` 等）                                                                                                                                                                          | `FileStream`、`SafeFileHandle`、异步缓冲区底层链                                                      |
| `System.Text.Json`         | `src/System/Text/Json/JsonElement.d.ts`     | `ClrJsonElement`、`ClrJsonProperty`、`ClrJsonValueKind`（支撑 `HtmlMaskMessage.data`）                                                                                                                                                                                               | `JsonDocument`、`Utf8JsonWriter`、`JsonSerializerOptions` 整棵序列化树                                |
| `System.Windows.Forms`     | `src/System/Windows/Forms/Keys.d.ts`        | `WinFormsKeys`（支撑 `KeyMouseHook` 回调键码）                                                                                                                                                                                                                                       | 全部 WinForms 控件与事件模型                                                                          |
| `Microsoft.ML.OnnxRuntime` | **已移除（0 文件）**                        | —                                                                                                                                                                                                                                                                                    | `OnnxSessionOptions` 等在现有脚本可达面中零引用，按"零孤立文件"原则彻底移除                           |

## 理由与实测依据

1. **166 项 ClearScript.V8 7.4.5 互操作实测探针**：
   - 探针 `[8.08]`–`[8.09]` 证实 `AllowReflection = false` 时 `obj.GetType()` 与 `host.typeOf()` 恒抛异常。
   - 探针 `[2.01]`–`[2.20]` 证实 C# 扩展方法仅在静态扩展类通过 `AddHostType` 或 `HostTypeCollection(assembly)` 暴露时生效，因此 `OpenCvSharp` 扩展方法可用而未注册的 `System.Linq.Enumerable` 扩展方法恒抛 `TypeError`。
   - 探针 `[7.08]` 证实 `ReadOnlySpan<T>` / `Span<T>` 在 ClearScript 中无法调用并直接抛异常。
   - 探针 `[4.09]`–`[4.28]` 证实普通 JS 函数不能绑定任何 CLR 委托，且 `host.proc`/`host.func` 仅能构造 `object` 参数的逆变引用类型委托，证明对 `List.find(Predicate)` 等方法标记 `@deprecated` 而非伪造 JS 回调签名是唯一诚实的建模方式。
2. **体积与可维护性量化对比**：
   - `System/` 从 **594 文件 / 40,876 行** 缩减至 **9 文件 / 1,026 行（-97.5%）**。
   - `SixLabors/` 从 **86 文件 / 5,710 行** 缩减至 **1 文件 / 42 行（-99.3%）**。
   - `Microsoft/` 从 **78 文件 / 3,739 行** 缩减至 **5 文件 / 791 行（-78.8%）**。
   - `OpenCvSharp/` 在保持 **436 个公开类型完整可调用**的前提下，从 **443 文件 / 47,671 行** 精简为 **28 文件 / 16,626 行（-65.1%）**。

## 约束与后果

- **新增外部类型依赖的判定流程**：
  1. 先判断该类型是否属于 Tier 1（直接注册于 `EngineExtend.cs` 或其核心公开模型）：是则按完整 ClearScript 可调用表面声明。
  2. 再过滤全部 Tier 2 死链（非公开、反射、`Span`/指针、未注册扩展、`op_*`）。
  3. 若跨入未直接注册的二阶 BCL 或第三方库，必须在对应的 Tier 3 文件中添加最小轻量存根并停止向下展开；严禁放任传递闭包重新引入 `System.Xml`、`System.Reflection`、`System.Linq.Expressions` 等重型子树。
- **扩展边界的演进**：若未来 BetterGI 上游通过 `AddHostType` 直接注册了某个当前处于 Tier 3 的类型（例如 `ImageSharp` 的某类或 `OnnxRuntime` 配置类），将其从 Tier 3 轻量存根升级为 Tier 1 完整声明即可，架构无需大改。

## 否决方案

1. **继续沿用无界传递公开签名闭包**：单个 `cacheImage` 属性即可带入上万行 `ImageSharp` + `System.Xml` 死代码，任何上游新增属性都可能触发不可控的声明爆炸，已否决。
2. **手写精选 OpenCvSharp 子集（只保留 15–25 个常用类型）**：BetterGI 在 `EngineExtend.cs:83` 明确暴露了整套 `HostTypeCollection("OpenCvSharp")`，社区高级识图脚本会调用 `Cv2` 的大量算法、`ML`、`Dnn`、`XImgProc`、`Aruco` 等模块；人工精选既会造成大量合理脚本报类型错误，又难以持续跟进版本，因此选择基于 `OpenCvSharp.dll` + XML 文档全量生成 ClearScript 可调用表面。
3. **直接删除当前不可从 JS 构造委托的公开 CLR 方法（如 `ClrList.find`）**：会掩盖真实存在的 C# 公开成员，且一旦 BetterGI 未来暴露相关委托类型或脚本从 C# 侧拿到现成委托对象将无法通过类型检查；保留签名并标注 `@deprecated` + 替代方案兼顾了完整性与防踩坑。
