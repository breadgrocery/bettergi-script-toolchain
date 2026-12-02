# @bettergi/types 领域术语表

本包与 BetterGI 脚本宿主之间统一使用的中文术语。声明文件、TSDoc 注释、ADR 与示例均以本表为准，不得按英文标识符逐词猜译。

## 类型声明边界与互操作术语

**脚本暴露根**:
BetterGI 脚本宿主在 `EngineExtend.InitHost`、`AddAllGlobalMethod` 与标准执行路径中直接注入的全局对象、全局 `HostType`、全局函数及动态 `settings` 对象
_Avoid_: 注入类型、入口类型

**物理 C# 命名空间模块**:
位于 `src/<Namespace>/...` 下、与上游 C# 命名空间和目录结构 1:1 对应的纯 ES `.d.ts` 模块（零 `declare global`、零 ambient namespace，模块间仅用 ES `import type` / `export`）
_Avoid_: 全局类型文件、命名空间桶文件

**集中式全局注册表**:
`src/globals.d.ts`——按 `EngineExtend.cs` 真实注册顺序集中声明全部脚本运行时全局对象、全局函数、全局 `HostType`、同名全局类型别名、`BetterGI.Host` 与 `Error.hostException` 的唯一核心全局绑定文件
_Avoid_: 分散 binding、入口 barrel

**方案 A 跨库截断边界**:
对 BetterGI 直接暴露的核心表面（`BetterGenshinImpact`、`OpenCvSharp`、`Compunet.YoloSharp`、`Vanara.PInvoke`、`Color` / `Pen`）保持完整 ClearScript 可调用公开 API；对脚本不可达的死链（反射、LINQ、指针/`Span`）硬裁剪；对跨程序集次级依赖（如 `SixLabors.ImageSharp`、`System.Drawing.Brush`/`Matrix`、`System.IO`、`System.Text.Json`）按显式截断接口收口，防止拖入 `System.Xml` 等无关闭包
_Avoid_: 无界传递闭包、主观删减冷门 API

**名义私有字段隔离**:
以 `declare class X { private readonly _tag: ... }` 表达 ClearScript 中不可互换的名义 CLR 类型（`ClrEnum`、`HostRef`、`HostOut`、`ClrDelegate`/`ClrAction`/`ClrFunc`、`ClrChar`/`ClrDecimal`/`ClrBoxedNumber`、`ClrDateTime`/`ClrTimeSpan`、`ValueTask`、`ClrHostType`），在不向 `keyof` 或 IDE 补全泄漏键名的前提下保证名义类型安全
_Avoid_: symbol brand、`unique symbol` 标记

**HostType**:
ClearScript 通过 `AddHostType` 注入的类型侧运行时对象，用于 `new` 构造、访问静态成员，以及传入 `host.newVar`、`host.newArr`、`host.newObj`、`host.isType`、`host.asType`、`host.cast`、`host.flags` 等宿主函数
_Avoid_: `System.Type`、普通 JS 构造函数

**宿主变量**:
通过 `host.newVar` / `host.newVarOfArr` 创建的 `HostVariable<T>` 容器；`ref` / `in` 参数须传 `.ref`（`HostRef<T>`），`out` 参数须传 `.out`（`HostOut<T>`），两者名义隔离不可互换
_Avoid_: JS 引用参数

**宿主枚举**:
继承 `ClrEnum<Name>` 的不透明 CLR 枚举对象（`typeof === "object"`）；成员经对应 `HostType` 取得，组合 `[Flags]` 枚举须用 `host.flags(...)`，禁止传入数字或使用 JS `|`
_Avoid_: TS 数字枚举、字符串枚举

**宿主委托与引用类型逆变**:
CLR 委托参数（`ClrDelegate` / `ClrAction` / `ClrFunc` / `ClrPredicate` / `ClrComparison`）不接受普通 JS 箭头函数，须由 `host.del` / `host.proc` / `host.func` 包装；`host.proc(n >= 1)` 与 `host.func(Ret, n >= 1)` 在运行时生成 `Action<object, ...>` / `Func<object, ..., Ret>`，类型面以 `ClrRefArg`（`object | string | null | undefined`）表达 CLR 引用类型逆变，在编译期拦截值类型参数误传
_Avoid_: 普通 JS 回调、无约束泛型回调

**宿主事件源**:
`ClrEvent<Fn>`——CLR `event` 的只读连接入口；与委托参数不同，`connect(fn)` 可直接传入普通 JS 函数并返回可 `disconnect()` 的 `ClrEventConnection`
_Avoid_: 委托属性

**宿主装箱数值**:
`host.toInt32`..`toDouble` 返回的 `ClrBoxedNumber`、`host.toChar` 返回的 `ClrChar` 与 `host.toDecimal` 返回的 `ClrDecimal`；运行时为不透明宿主对象，不可直接参与 JS 算术运算，仅用于重载消歧或传递 `char` / 小数 `decimal` 参数
_Avoid_: 普通 `number`、`StrongNumeric`

**宿主数组 / 列表 / 字典投影**:
`ClrArray<T>`、`ClrList<T>` 与 `ClrReadOnlyList<T>` 支持 `[i]` 索引与 `Iterable<T>`（`for..of` / `[...x]`），但不接受普通 JS 数组传入泛型参数；`ClrArray2D<T>` 仅支持 `getValue(i, j)` 与 `for..of`；`ClrDictionary<K, V>` 与自定义索引器仅支持 `ClrIndexer`（`.item(k)` / `.item.get(k)` / `.item.set(k, v)`），不支持 `[]`
_Avoid_: JS `Array`、字典方括号索引

**任务承诺投影**:
在 BetterGI 启用 `EnableTaskPromiseConversion = true` 下，C# `Task` / `Task<T>` 投影为原生 `Promise<void>` / `Promise<T>`（全局 `Task` 仅为静态辅助类，无 `Task(T)` 工厂）；`EnableValueTaskPromiseConversion = false` 下 `ValueTask<T>` 保持原对象并须调用 `.asTask()`
_Avoid_: `Task` 类实例、自动等待 `ValueTask`

**脚本字符串域**:
位于 `src/domains/` 的有限已知字符串字面量联合（带 `| (string & {})` 开放回退），用于脚本输入补全，严格区别于运行时不透明的 CLR `ClrEnum`
_Avoid_: 运行时枚举、裸 `string`

**脚本设置**:
运行时由宿主注入的动态 `ExpandoObject`（键名**严格区分大小写**）；`src/settings.d.ts` 声明全局 `var settings: ScriptSettings` 与扩展点 `ScriptSettingsRegistry`，消费脚本可通过 `declare global { interface ScriptSettingsRegistry { settings: GlobalSettings; } }` 注册强类型字段
_Avoid_: 忽略大小写的设置对象、重复声明 `var settings`、在消费脚本中使用 `namespace` 扩展

## 游戏与任务用语

| 术语               | 含义                                         | 避免使用                 |
| ------------------ | -------------------------------------------- | ------------------------ |
| BetterGI           | Better Genshin Impact 及其脚本宿主           | 随意译名                 |
| 地脉花             | `AutoLeyLineOutcrop` 自动任务                | 地脉线花                 |
| 启示之花           | 产出角色经验素材的地脉花类型                 | 蓝花（需精确类型时）     |
| 藏金之花           | 产出摩拉的地脉花类型                         | 黄花（需精确类型时）     |
| 角色名称（中文）   | 中文角色名；类型常为 `AvatarName`            | 中文角色名称字段         |
| 角色英文名（配置） | JSON `nameEn`；类型常为 `CombatAvatarNameEn` | 与 YOLO class 混称       |
| 当前角色           | 策略出战位特殊名                             | 与真实角色名混写         |
| 元素战技           | E 技能                                       | 小技能（公开声明中）     |
| 元素爆发           | Q 技能                                       | 大招（公开声明中）       |
| 七天神像           | 复苏或恢复用的传送目标                       | 神像（需精确时）         |
| 独立任务           | 经 `dispatcher.runTask` 等运行的任务         | Solo 任务                |
| 实时任务           | 由实时触发器周期执行的任务                   | 定时任务（语义未定时）   |
| 图像区域           | `ImageRegion`                                | 图片区域（指类型时）     |
| 游戏截图区域       | `GameCaptureRegion`                          | 截图对象（指类型时）     |
| 桌面区域           | `DesktopRegion`                              | 屏幕区域（指类型时）     |
| 赶路模式           | `TravelMode`                                 | 与路径点 `MoveMode` 混淆 |

## 命名原则

- 优先上游界面文案、源码注释与配置显示名
- 保留 OCR、OpenCV、RGB、JSON、HTML、HTTP、Promise 等通用写法
- 同一概念在 `src/globals.d.ts`、`src/BetterGenshinImpact/` 与 `src/domains/` 中使用同一中文术语
- 标识符命名遵循两段式规范：常量、含下划线大写枚举项与色彩转换编码原样保留大写（如 `VK_LBUTTON`、`CV_8UC3`、`BGR2GRAY`、`PI`）；常规方法与属性采用规范 `camelCase`（连续首字母缩写整体小写，如 `uint64`、`uchar`）
