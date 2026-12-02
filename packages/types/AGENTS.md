# @bettergi/types

BetterGI ClearScript.V8 7.4.5 脚本运行时的 **types-only** 声明包（无 JS 入口）。本文件、`CONTEXT.md` 与 `docs/` 仅用于包内维护，**不**打入 npm tarball（`package.json#files` 仅含 `index.d.ts` 与 `src`）。

## 文档分工

| 文档                       | 写什么                                                                    | 不写什么                         |
| -------------------------- | ------------------------------------------------------------------------- | -------------------------------- |
| [README.md](./README.md)   | 安装、`tsconfig.json` 推荐、3 入口用法、`settings` 示例、ClearScript 速查 | 内部架构、上游同步流程、ADR 细节 |
| [CONTEXT.md](./CONTEXT.md) | 术语表、游戏与任务译名、命名原则                                          | 实现步骤、API 全量清单           |
| 本文件                     | 上游基线、文件地图、编写核对清单、42 个字符串域真源表、ADR 索引           | 长背景推导与否决方案             |
| [docs/adr/](./docs/adr/)   | 难逆的架构决策、实测依据与边界取舍                                        | 一次性执行计划、临时审计日志     |

文档与代码发生冲突时，以**当前仓库中的 `.d.ts` 与 `package.json`** 为准，再同步回写文档。

## 上游与工具链基线

| 项                   | 值                                                                                                     |
| -------------------- | ------------------------------------------------------------------------------------------------------ |
| BetterGI ClearScript | `Microsoft.ClearScript.V8` `7.4.5`（`.NET 8` win-x64）                                                 |
| 内嵌 V8 / ICU        | V8 `12.3.219.12` + ICU 73（支持 ES2015–ES2024 + 部分 ES2025）                                          |
| 启用的引擎标志       | `UseCaseInsensitiveMemberBinding \| EnableTaskPromiseConversion`（其余均关闭）                         |
| 随包 OpenCvSharp     | `4.11.0.20250507`（反射自 `OpenCvSharp.dll` + `OpenCvSharp.xml`）                                      |
| 包开发 TypeScript    | `6.x`（`tsconfig.json`: `target: "ES2024"`, `lib: ["ES2022"]`, `strict: true`, `skipLibCheck: false`） |

### 上游增量同步纪律（详见 [ADR 0005](./docs/adr/0005-documentation-since-and-sync.md)）

1. **定位基线**：不在本文件写死 commit。检查 `git log --format='%H%n%B%n%x00' -- packages/types` 中最近一条含唯一 trailer `Upstream-Commit: <完整 40 位 hash>` 的提交，在 `D:\projects\better-genshin-impact` 中验证其为目标提交祖先后再执行 `git diff <baseline>..<目标>`。
2. **`@since` 溯源**：对新增符号用 `git log -S/-G` 定位首次引入提交，再用 `git tag --contains <commit> --sort=version:refname` 取首个稳定 SemVer tag；尚未包含于任何稳定 tag 时保留 `@since unreleased`，禁止预测未来版本号。
3. **严防默认值漂移**：不仅审计成员增删，还必须逐一复核上游属性初始化器、构造函数与 `SetDefault()` 中的默认值变动，并同步更新 TSDoc。
4. **同步提交**：提交消息必须保留唯一 trailer `Upstream-Commit: <当前目标完整 40 位 hash>`。

## 文件地图（改哪里）

当前共 **105 个发布 `.d.ts` 文件**（`index.d.ts` + `src/` 下 104 个 `.d.ts`）：

| 意图                   | 位置                                 | 文件数 | 说明                                                                                                                                                  |
| ---------------------- | ------------------------------------ | -----: | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| 主入口与类型再导出     | `index.d.ts`                         |      1 | 加载 `src/globals`、`src/html-mask/host`、`src/settings`（**绝不**导入 `webview.d.ts`）并再导出核心类型                                               |
| 全局宿主注册表         | `src/globals.d.ts`                   |      1 | 唯一集中 `declare global`，严格镜像 `EngineExtend.cs` 68 项注册序（含 23 个全局函数、`BetterGI.Host`、`Error.hostException`）                         |
| 脚本设置全局绑定       | `src/settings.d.ts`                  |      1 | 声明全局 `var settings: ScriptSettings` 与扩展点 `ScriptSettingsRegistry`（支持 `declare global` 合并扩展）                                           |
| HTML 遮罩双端入口      | `src/html-mask/{host,webview}.d.ts`  |      2 | `./htmlMask/host` 与 `./htmlMask/webview` 目标；WebView 侧与 ClearScript DOM 双向隔离                                                                 |
| BetterGI 业务类型      | `src/BetterGenshinImpact/**`         |     50 | 1:1 镜像上游 C# 物理命名空间（纯 ES 模块，零 `declare global`）                                                                                       |
| OpenCvSharp 4.11       | `src/OpenCvSharp/**`                 |     28 | 8 个根模块（`Enums`, `Geometry`, `Vec`, `Mat`, `InputOutputArray`, `Core`, `Cv2`, `index`）+ 20 个物理子命名空间目录                                  |
| ClearScript 互操作核心 | `src/Microsoft/ClearScript/`         |      5 | `primitives`, `collections`, `tuples`, `host`, `index`                                                                                                |
| .NET 轻量截断类型      | `src/System/**`                      |      9 | `DateTime`, `Drawing/{Color,Pen}`, `IO/Stream`, `Text/Json/JsonElement`, `Threading/{CancellationToken,Tasks/{Task,ValueTask}}`, `Windows/Forms/Keys` |
| 第三方轻量类型         | `src/{Compunet,SixLabors,Vanara}/**` |      3 | `Compunet/YoloSharp/YoloSharp.d.ts`、`SixLabors/ImageSharp/Image.d.ts`、`Vanara/PInvoke/User32.d.ts`                                                  |
| 脚本字符串域           | `src/domains/`                       |      5 | `input.d.ts`、`genshin.d.ts`、`tasks.d.ts`、`network.d.ts`、`index.d.ts`（共 42 个域）                                                                |

## ClearScript.V8 7.4.5 编写核对清单

- **严格隔离 `declare global`**：仅允许出现在 `src/globals.d.ts`、`src/settings.d.ts`、`src/html-mask/host.d.ts`、`src/html-mask/webview.d.ts` 这 4 个文件中；其余 100 个物理命名空间模块必须为纯 ES 模块。
- **零旧技术债与零孤立文件**：禁止 `unique symbol` brand、`*Trait`、`StrongNumeric`、`VoidResult`、`*Input`/`ClrInterfaceView`、`*Family`、`/// <reference>`、`getType()`、`host.typeOf()`、`System.Reflection`、`System.Xml`、`System.Linq.Enumerable`；每个 `src/**/*.d.ts` 必须从 3 个 `package.json#exports` 入口之一可达。
- **名义类型**：枚举、委托、`HostRef`/`HostOut`、`ClrChar`/`ClrDecimal`/`ClrBoxedNumber`、`ClrDateTime`/`ClrDateTimeOffset`/`ClrTimeSpan`、`ValueTask`、`ClrHostType` 统一使用 `declare class ... { private readonly _tag: ... }`。
- **委托边界与 `@deprecated`**：`host.proc(n >= 1)` / `host.func(Ret, n >= 1)` 返回基于 `ClrRefArg` 逆变的委托；BetterGI 当前无法从 JS 构造的公开委托方法（`ClrList`/`ClrHashSet` 谓词/比较器方法、`GameCaptureRegion.gameRegion*`、`BvLocator.withRoi(deltaFunc)`）必须**保留签名并标记 `@deprecated`**，不要删除。
- **命名大小写**：含下划线大写常量/枚举项（`VK_LBUTTON`、`CV_8UC3`、`PTLOC_*`）、纯大写常量/缩写（`PI`、`LOG2`、`RANSAC`、`LMEDS`、`SVD`）与 OpenCV `SRC2DST` 色彩码（`BGR2GRAY`、`YCrCb2BGR`）原样保留大写；常规成员使用规范 `camelCase`（如 `uint64`、`uchar`）。
- **参数与 TSDoc 规范**：默认参数折叠为 `param?: T`（文档提醒禁止显式传 `undefined`），可空值用 `T | null`。所有 `.d.ts` 遵循 5 条硬规：(1) **短小精炼、无冗长文件头**（禁 `纯 ES 模块` / `Scheme A` 等内部标签与 `// ---` 分隔横幅）；(2) **每个参数必写简洁 `@param`**（方法、函数、构造器与可调用签名每条重载的每个参数均需精确匹配，绝不省略）；(3) **删除复读 `@returns`**（仅在需补充特殊返回值语义时保留）；(4) **统一格式与标点**（行末无中文句号 `。`，无 tag 单行一律 `/** ... */`，`@deprecated` 精炼至 1 行并给出替代方案）；(5) **统一默认值写法与 `@since`**（默认值统一用 ``，默认 `字面量` `` 或 `，默认开启` / `，默认关闭`，遵循 `CONTEXT.md` 术语与上游 Git `@since` 溯源）。

## 脚本字符串域真源表（共 42 个域）

全部域定义于 `src/domains/` 并经 `src/domains/index.d.ts` 与 `index.d.ts` 统一再导出。上游真源路径相对 `D:\projects\better-genshin-impact\BetterGenshinImpact\`：

| 模块文件                         | 导出类型（42）                                                                       | 上游真源与核对要点                                                                                                                                                   |
| -------------------------------- | ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/domains/input.d.ts`（5）    | `Key`, `KeyCode`                                                                     | `Helpers/User32Helper.cs` 虚拟键名映射                                                                                                                               |
| 同上                             | `MouseButton`                                                                        | `Core/Script/Dependence/KeyMouseHook.cs`（PascalCase 钩子按键）                                                                                                      |
| 同上                             | `WalkKey`, `MouseButtonName`                                                         | `GameTask/AutoFight/Model/Avatar.cs`（`MouseButtonName` 为小写，异于 `MouseButton`）                                                                                 |
| `src/domains/genshin.d.ts`（21） | `AvatarName`, `CombatAvatarNameEn`, `CombatAvatarWeaponCode`                         | `GameTask/AutoFight/Assets/combat_avatar.json`（取 `name` / `nameEn` / `weapon`，不用 `alias`；`AvatarName` 与 `CombatAvatarNameEn` 保持同序且保留「未知角色」居前） |
| 同上                             | `CombatMethodCode`                                                                   | `GameTask/AutoFight/Script/Method.cs` → `Alias`                                                                                                                      |
| 同上                             | `MapName`, `CountryName`, `Area`, `MapMatchMethod`                                   | `GameTask/Common/Map/` 地图切换、国家区域与匹配方法                                                                                                                  |
| 同上                             | `CraftMaterialType`, `CraftBonusType`                                                | `Assets/Model/ItemV2/item.csv` → `material_type`；`GameTask/Common/Job/CraftMaterialTask.cs` 常量                                                                    |
| 同上                             | `CharacterElementType`                                                               | `Assets/Model/AvatarGridIcon/avatar.csv` → `element_type`                                                                                                            |
| 同上                             | `WaypointPointType`, `MoveMode`, `WaypointAction`, `PathingTaskType`                 | `GameTask/AutoPathing/Model/Enum/*` 与路径任务类型                                                                                                                   |
| 同上                             | `TravelMode`, `MainAvatarIndex`, `HurryOnAvatar`                                     | `GameTask/AutoPathing/` `PathingPartyConfig` 与赶路配置                                                                                                              |
| 同上                             | `MisidentificationHandlingMode`, `MisidentificationTriggerType`, `MonsterTag`        | `GameTask/AutoPathing/` 误识别处理与怪物标签                                                                                                                         |
| `src/domains/tasks.d.ts`（15）   | `BossName`                                                                           | `GameTask/AutoBoss/AutoBossData.cs` → `CountryToBosses`                                                                                                              |
| 同上                             | `ResinName`, `ArtifactStar`, `DomainName`, `SundaySelectedValue`                     | 树脂名称；圣遗物星级；`tp.json` Domain 点；周日选项 `""`/`1`–`3`                                                                                                     |
| 同上                             | `LeyLineOutcropType`                                                                 | `GameTask/AutoLeyLineOutcrop/`（启示之花 / 藏金之花）                                                                                                                |
| 同上                             | `OnlyPickEliteDropsMode`, `CombatStrategyName`, `StrategyFileKind`, `PartySlotIndex` | `GameTask/AutoFight/AutoFightConfig.cs` 与 `AutoFightParam.ResolveStrategyPath`                                                                                      |
| 同上                             | `ClickChatOption`, `PictureInPictureSourceType`, `HangoutCharacter`                  | `GameTask/AutoSkip/AutoSkipConfig.cs` 定值与 `hangout.json` 角色名                                                                                                   |
| 同上                             | `SoloTaskName`                                                                       | `Core/Script/Dependence/Dispatcher.cs` 独立任务名                                                                                                                    |
| 同上                             | `RealtimeTriggerName`                                                                | `GameTask/GameTaskManager.cs` → `AddTrigger` 实时触发器名                                                                                                            |
| `src/domains/network.d.ts`（1）  | `HttpMethod`                                                                         | `Core/Script/Dependence/Http.cs` HTTP 请求方法                                                                                                                       |

> 易混项：`classifyAvatarName` 为 YOLO 分类标签，保持 `string`；DSL 整串（如 `teamNames`、`actionSchedulerByCd`）与路径/用户自定义队伍名保持 `string`。

## ADR 索引

| 编号                                                       | 标题                                                       |
| ---------------------------------------------------------- | ---------------------------------------------------------- |
| [0001](./docs/adr/0001-package-layout-and-exports.md)      | 物理 C# 命名空间模块布局与三入口导出契约                   |
| [0002](./docs/adr/0002-scheme-a-surface-and-truncation.md) | 方案 A 依赖链裁剪边界与跨库截断策略                        |
| [0003](./docs/adr/0003-clearscript-745-interop-model.md)   | ClearScript.V8 7.4.5 实测互操作模型、ESNext 基线与命名规范 |
| [0004](./docs/adr/0004-script-settings-and-domains.md)     | 脚本设置消费方声明与脚本字符串域                           |
| [0005](./docs/adr/0005-documentation-since-and-sync.md)    | 文档分工、TSDoc/`@since` 溯源与上游增量同步纪律            |

## 验证命令

```bash
# 本包声明自检（skipLibCheck: false）
pnpm --filter @bettergi/types typecheck

# 全仓库消费者复验
pnpm --filter @bettergi/utils exec tsc --noEmit
pnpm --filter @bettergi/cli exec tsc --noEmit
pnpm --filter playground exec tsc --noEmit
pnpm --filter @bettergi/create-script exec tsc --noEmit
```
