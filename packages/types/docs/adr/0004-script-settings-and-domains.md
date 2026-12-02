# ADR 0004：全局脚本设置可扩展声明与脚本字符串域

## 状态

已采纳（替代旧 ADR 0006 / ADR 0009）

## 背景

BetterGI 脚本运行时存在两类高度依赖开发体验（IDE 自动补全与静态校验）、但又不能直接套用标准 CLR 静态类型投影的边界：

1. **动态脚本设置对象 `settings`**：在标准执行路径（`ScriptProject.cs:114`）中，BetterGI 始终将用户配置封装为 .NET `ExpandoObject` 并经由 `engine.AddHostObject("settings", context)` 注入全局——即使脚本项目自身没有编写 `settings.ts`，运行时全局 `settings` 依然存在。如果 `@bettergi/types` 不声明全局 `settings`，未单独声明的脚本直接访问 `settings` 就会报未定义错误；但如果消费脚本在包已声明全局 `settings` 的前提下再重复声明 `var settings: GlobalSettings`，则会触发 TypeScript `TS2403` 类型不一致冲突。
2. **有限已知字符串集合（脚本字符串域）**：BetterGI 上游大量 C# 配置字段与方法参数在签名上仅为 `string`，但实际取值来自有限的已知集合（例如 `combat_avatar.json` 的 130 个角色名、`AutoBossData.cs` 的 45 个首领名、`tp.json` 的 38 个秘境名、`User32Helper.ToVk` 的虚拟键码、`Dispatcher.RunTask` 的 9 个独立任务名等）。若全部退化为裸 `string`，脚本作者将完全丧失自动补全与拼写检查；若强行写成封闭字面量联合，则上游版本新增角色/秘境时会立刻导致合法脚本编译失败。

## 决策

### 1. 全局声明 `var settings: ScriptSettings`，消费方通过全局 `ScriptSettingsRegistry` 注册强类型

- `src/settings.d.ts` 独立声明全局注册接口 `ScriptSettingsRegistry`、运行时全局变量 `var settings: ScriptSettings;`（使用 `var` 而非 `const`，以匹配 `globalThis.settings` 在运行时的可挂载/可重赋属性语义与标准 TypeScript `declare var` 惯例），并导出条件类型 `ScriptSettings`：

  ```ts
  declare global {
    interface ScriptSettingsRegistry {}

    var settings: ScriptSettings;
  }

  export type ScriptSettings = ScriptSettingsRegistry extends { settings: infer T }
    ? T & Record<string, unknown>
    : Record<string, unknown>;
  ```

- 主入口 `index.d.ts` 保持纯入口与再导出职责，仅通过 `import "./src/settings"` 与 `export type * from "./src/settings"` 激活全局 `settings` 并对外暴露 `ScriptSettings`。
- **开箱即用**：未编写 `settings.ts` 的脚本中，`ScriptSettingsRegistry` 为空，全局 `settings`（及 `globalThis.settings`）默认解析为 `Record<string, unknown>`，直接读取 `settings["foo"]` 或 `settings.foo` 即可通过类型检查，与 BetterGI 运行时行为保持一致。
- **强类型扩展（零 `TS2403`、零 ESLint 报错、零模块名耦合）**：需要精确字段提示的脚本项目在自身 `settings.ts` 中通过纯 `declare global` 向 `ScriptSettingsRegistry` 注册 `settings` 属性，无需 `namespace`、无需空接口、无需 `declare module`，亦无需重复声明全局变量 `settings`：

  ```ts
  declare global {
    interface ScriptSettingsRegistry {
      settings: GlobalSettings;
    }
  }
  ```

- **精确大小写约束**：文档与注释必须显式提醒——运行时 `settings` 是 .NET `ExpandoObject`，**不受** `UseCaseInsensitiveMemberBinding` 的大小写宽容保护，属性名必须与配置定义的大小写完全一致。

### 2. 脚本字符串域集中维护在 `src/domains/`

所有脚本字符串域统一以纯 ES 模块形式集中定义在 `src/domains/` 下（4 个分组文件 + 1 个汇总入口），共 **42 个导出类型**，并经 `index.d.ts` 的 `export type * from "./src/domains/index"` 对外暴露（**不再**在业务文件里重复生成 ambient namespace re-export）：

| 模块文件                   | 数量 | 导出域类型                                                                                                                                                                                                                                                                                                                                                                                                 |
| -------------------------- | ---: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/domains/input.d.ts`   |    5 | `Key`、`KeyCode`、`MouseButton`、`WalkKey`、`MouseButtonName`                                                                                                                                                                                                                                                                                                                                              |
| `src/domains/genshin.d.ts` |   21 | `AvatarName`、`CombatAvatarNameEn`、`CombatAvatarWeaponCode`、`CombatMethodCode`、`MapName`、`CountryName`、`Area`、`MapMatchMethod`、`CraftMaterialType`、`CraftBonusType`、`CharacterElementType`、`WaypointPointType`、`MoveMode`、`TravelMode`、`MainAvatarIndex`、`HurryOnAvatar`、`WaypointAction`、`MisidentificationHandlingMode`、`MisidentificationTriggerType`、`MonsterTag`、`PathingTaskType` |
| `src/domains/tasks.d.ts`   |   15 | `BossName`、`ResinName`、`ArtifactStar`、`DomainName`、`SundaySelectedValue`、`LeyLineOutcropType`、`OnlyPickEliteDropsMode`、`CombatStrategyName`、`StrategyFileKind`、`PartySlotIndex`、`ClickChatOption`、`PictureInPictureSourceType`、`HangoutCharacter`、`SoloTaskName`、`RealtimeTriggerName`                                                                                                       |
| `src/domains/network.d.ts` |    1 | `HttpMethod`                                                                                                                                                                                                                                                                                                                                                                                               |
| `src/domains/index.d.ts`   | 汇总 | 统一 `export *` 再导出以上全部 42 个域类型                                                                                                                                                                                                                                                                                                                                                                 |

### 3. 脚本字符串域建模与维护规则

1. **开放回退形态**：除作为模板字面量基集的 `Key` 外，所有字符串域均采用 `"已知值1" | "已知值2" | (string & {})` 形式，既在 IDE 中保留完整字面量自动补全，又允许传入上游新增或动态构造的字符串。
2. **严禁替代运行时 `ClrEnum`**：字符串域仅用于上游签名为 `string` 的参数、属性与集合元素；凡上游为真实 CLR 枚举（如 `GridScreenName`、`ItemIconRecognitionMode`、`TemplateMatchModes`、`RecognitionTypes`），必须使用 `ClrEnum<Name>`（见 [ADR 0003](./0003-clearscript-745-interop-model.md)），绝不降级为字符串域。
3. **成对名单与排序纪律**：
   - `AvatarName` 与 `CombatAvatarNameEn` 必须与 `combat_avatar.json` 的 `name` / `nameEn` 字段（不含 `alias`）一一对应、保持相同相对顺序；增量同步时不得无故重排既有联合顺序，以保持清晰可审查的 `git diff`。
   - 特殊哨兵字面量（如 `"未知角色"`、`"根据提升指南选择秘境"`、`"自动"`、`""`）按各域既有约定置顶或置底并附中文注释说明语义。
4. **准入与排除边界**：
   - **适合建域**：脚本可达 + 有可核对上游真源（JSON / CSV / C# 常量或 switch 分支）+ 单值或集合元素。
   - **不适合建域**：自由文本、文件路径、用户自定义队伍名、整段策略 DSL 字符串（如 `teamNames`、`actionSchedulerByCd`）、YOLO 模型分类输出标签（如 `classifyAvatarName`）以及真实 CLR 枚举。

## 理由与实测依据

1. **`ExpandoObject` 精确大小写陷阱实测（ClearScript.V8 7.4.5 探针 `[1.35]`–`[1.35b]`）**：
   - 在 `UseCaseInsensitiveMemberBinding = true` 下，普通 CLR 对象可自由混用 `camelCase` / `PascalCase`。
   - 但对 `ExpandoObject`（即 BetterGI 运行时注入的 `settings`），读取大小写不匹配的键（如配置为 `username` 却读取 `Username`）**不会**返回 `undefined`，而是返回一个**损坏的 `HostDelegate` 函数对象**（`typeof === "function"`，调用即抛异常），且 `JSON.stringify(settings)` 返回 `undefined`。
   - 这直接证明了消费方在 `settings.ts` 中声明精确大小写字段类型的必要性。
2. **下游真实消费与 ESLint 验证**：
   - `playground/src/settings.ts` 与 `packages/create-script/template/src/settings.ts` 通过 `defineSettings` + `ExtractSettingsMap` 结合 `declare global { interface ScriptSettingsRegistry { settings: GlobalSettings; } }` 扩展全局 `settings`，使 `playground/src/demos/native.ts` 直接获得 `settings.welcome: boolean | undefined` 与 `settings.username: string | undefined` 的精确类型推导，同时 `pnpm --filter playground exec eslint .` 零报错、零警告。
   - `packages/utils/src/http.ts` 使用 `Parameters<typeof http.request>[0]` 提取 `HttpMethod`，`packages/utils/src/game.ts` 使用 `keyPress("ESCAPE")`，证明字符串域与 `export type *` 再导出直接服务真实下游代码。
3. **上游真源核验效果**：在 Phase 2 按真源逐项核对 `D:\projects\better-genshin-impact`（`HEAD 1d5bba0`）时，直接发现了旧版 `HurryOnAvatar` 遗漏上游 `PathingPartyConfig.cs:210` 新增的 `"瓦雷莎"`，验证了"集中管理 + 真源映射"模式的高可审计性。

## 约束与后果

- **正面后果**：
  - 无论脚本是否编写 `settings.ts`，全局 `settings` 均开箱即用（默认 `Record<string, unknown>`），忠实反映 BetterGI 运行时注入行为；同时支持通过纯全局 `ScriptSettingsRegistry` 接口注册获得精确强类型字段，完全兼容严格 `@typescript-eslint` 规则集（零 `no-namespace`、零 `no-empty-object-type`）。
  - `index.d.ts` 维持纯粹的入口加载与再导出定位，不承载具体业务类型定义。
  - 全部 42 个字符串域集中于 `src/domains/`，增量同步上游 JSON/CSV/C# 常量时无需在数十个业务文件间跳转搜索。
  - `SoloTaskName` / `RealtimeTriggerName` 与 `SoloTaskConfigMap` / `RealtimeTriggerConfigMap` 清晰解耦，避免 `domains/` 与 `BetterGenshinImpact/` 之间产生循环依赖。
- **维护约束**：
  - 每次新增脚本字符串域须同步完成四步：① 在 `src/domains/<group>.d.ts` 定义并注明真源与 `@since`；② 确认经 `src/domains/index.d.ts` 再导出；③ 挂接到对应 BetterGI 成员签名；④ 更新 `AGENTS.md` 中的脚本字符串域真源清单。
  - 消费方若需为 `settings` 附加精确字段类型，应通过 `declare global { interface ScriptSettingsRegistry { settings: GlobalSettings; } }` 注册，不再使用 `namespace` 或重复声明 `var settings`。

## 否决方案

1. **通过 `declare global { namespace BetterGI { interface ScriptSettings extends GlobalSettings {} } }` 进行全局命名空间接口合并**：在启用推荐 `@typescript-eslint` 规则集的下游脚本工程（如 `playground`）中，该写法会直接触发 `@typescript-eslint/no-namespace` 与 `@typescript-eslint/no-empty-object-type` 两条 ESLint 错误，迫使用户关闭规则或加注释绕过；改用顶层全局 `ScriptSettingsRegistry` 可彻底避免，已否决。
2. **通过 `declare module "@bettergi/types"` 扩展放在 `index.d.ts` 的 `ScriptSettingsRegistry`**：虽然同样满足 ESLint，但迫使 `index.d.ts` 内联声明业务接口（破坏其纯入口定位），且消费脚本的模块扩展语法强耦合于包名字符串（在未显式 `import "@bettergi/types"`、仅通过 `tsconfig.json` `types` 启用的脚本中可读性更差）；直接将 `ScriptSettingsRegistry` 置于 `src/settings.d.ts` 的 `declare global` 更简洁直观，已否决。
3. **包内不声明全局 `settings`，完全交由消费方 `declare global { var settings: ... }`**：BetterGI 运行时在标准执行路径始终会注入 `settings` 对象，包内缺席会导致未创建 `settings.ts` 的轻量脚本或快速示例直接触发 `TS2304: Cannot find name 'settings'`，与真实宿主环境脱节，已否决。
4. **包内声明 `var settings: Record<string, unknown>` 并要求消费方再声明 `var settings: GlobalSettings`**：全局值重复声明为不同类型会触发 `TS2403` 编译错误，不如通过 `ScriptSettingsRegistry` 扩展机制优雅支持强类型注册，已否决。
5. **把字符串域分散在各个 `src/BetterGenshinImpact/**` 业务文件内并挂载到 ambient namespace**：旧版做法导致 17 个文件各自维护局部字符串联合并互相交叉导入，既难整体审计真源漂移，也不便于消费者通过 `@bettergi/types` 顶层统一 `import type`，已否决。
6. **去掉 `| (string & {})` 改为严格封闭字面量联合**：原神版本持续更新角色、首领与秘境，封闭联合会导致用户在 BetterGI 已更新但 `@bettergi/types` 尚未发版的窗口期内无法通过类型检查，已否决。
