# ADR 0005：文档分工、TSDoc/`@since` 溯源与上游增量同步纪律

## 状态

已采纳（整合替代旧 ADR 0007 / ADR 0008）

## 背景

随着 `@bettergi/types` 从 1,377 文件的复杂生成体系重构为 105 文件的纯 ES 模块体系，文档与维护流程同样需要清晰分工与硬性纪律：

- 面向 npm 用户的 `README.md` 若混入内部同步步骤和架构辩论，会干扰脚本作者快速上手。
- 面向维护者的 `AGENTS.md` 若复制易过时的具体 commit hash 或把全部架构推理塞入单文件，很快会与代码脱节。
- 上游 BetterGI 频繁调整属性默认值（字段初始化器、构造函数、`SetDefault()`）与新增/重命名成员；若仅扫签名 diff 而不核对默认值、不溯源 `@since`、不补充正反向类型夹具，声明包极易出现"签名看似正常、注释默认值过时或 ClearScript 边界回退"的隐性缺陷。

## 决策

### 1. 包内文档职责分工与冲突裁决

| 文档                      | 受众与是否发布              | 职责边界（写什么）                                                                            | 禁止内容（不写什么）                               |
| ------------------------- | --------------------------- | --------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `README.md`               | 下游脚本作者（随 npm 发布） | 安装、推荐 `tsconfig.json`、`settings` 与 `./htmlMask/*` 用法、ClearScript 7.4.5 实用避坑速查 | 内部架构辩论、上游同步流程、ADR 细节               |
| `CONTEXT.md`              | 维护者 / AI（不发布）       | 领域术语表、游戏与任务规范译名、命名原则                                                      | 实现步骤、完整 API 清单                            |
| `AGENTS.md`               | 维护者 / AI（不发布）       | 上游基线协议、改动目录地图、编码清单、42 个字符串域真源表、ADR 索引、验证命令                 | 长篇实测推理、临时审计日志、硬编码过时 commit hash |
| `docs/adr/0001`–`0005.md` | 维护者 / AI（不发布）       | 难逆的架构决策、实测依据、约束后果与否决方案                                                  | 一次性执行计划、临时探针输出                       |

- **唯一权威与冲突裁决**：交付权威始终是已提交的 `.d.ts` 文件与 `package.json`；文档与代码发生冲突时，以代码和实测为准，随后立即回写文档。
- **临时产物不入库**：反射生成器、C# 探针工程、一次性审计报告与本地 tarball 仅在仓库外使用，严禁提交到 `packages/types/` 或加入 `package.json` 的 `files` 白名单。

### 2. TSDoc 注释范围、默认值显式化与 `@since` 溯源

1. **谁写中文 TSDoc**：
   - `src/BetterGenshinImpact/**`、`src/globals.d.ts`、`src/domains/**`、`src/html-mask/**`、`src/settings.d.ts` 及 `src/Microsoft/ClearScript/host.d.ts` 书写简洁专业的中文 TSDoc 与 `@since`。
   - `src/OpenCvSharp/**` 保留来自上游 `OpenCvSharp.xml` 的英文原注释（不人工逐条翻译）。
   - `src/System/**`、`src/Vanara/**`、`src/Compunet/**`、`src/SixLabors/**` 仅保留必要的 ClearScript 边界提示注释（例如 `ValueTask.asTask()`、`ExpandoObject` 大小写、禁止反射），不为标准库编写冗余套话。
2. **正文、参数与格式 5 条硬规**：
   - **短小精炼、无冗长文件头**：不写多段文件头散文，禁止 `纯 ES 模块` / `Scheme A` 等内部实现标签与 `// ---` 分隔横幅；成员说明直击用途与关键边界（1–2 行），遵循 `CONTEXT.md` 术语表，禁止"表示 XXX"、"执行 XXX 操作"等空洞句式。
   - **所有参数必写简洁 `@param`**：方法、函数、构造器与可调用签名（含每条独立重载）的每个参数都必须有与之精确匹配的简洁 `@param <name> <brief>`，严禁省略参数或跨重载错位。
   - **删除复读 `@returns`**：返回值含义已由摘要或返回类型自明时省略 `@returns`，仅在需补充特殊返回值语义（如失败返回 `null` 或空集合）时保留。
   - **统一格式与标点**：`.d.ts` 注释行末不加中文句号 `。`（英文单句注释亦不加多余末尾 `.`）；无任何 tag 的单行注释一律用单行 `/** ... */`，含 `@param`/`@since`/`@deprecated` 时使用多行块；`[Obsolete]` 成员与当前不可从 JS 构造委托的公开方法均以 1 行 `@deprecated` 给出替代入口。
   - **默认值显式且统一**：凡 C# 属性初始化器、构造函数、`SetDefault()` 或可选参数存在默认值/默认行为，必须以统一格式显式写出（``，默认 `字面量` ``，布尔状态用 `，默认开启` / `，默认关闭`），不得只写"是否启用……"而省略默认状态。
3. **`@since` 严格 Git 溯源**：
   - 使用符号首次引入提交所包含的**第一个真实发布的稳定 SemVer tag**（形如 `v?MAJOR.MINOR.PATCH`，经 `git tag --contains <commit> --sort=version:refname` 过滤）。
   - 取"符号首次存在于上游"与"自脚本根可达或已注册于 `EngineExtend.cs`"两者中较晚的版本。
   - 仅当该提交尚未包含于任何稳定发布 tag 时标记 `@since unreleased`；**严禁猜测或提前编造未来版本号**。证据不足时停止该符号版本号更新并明确报告缺口。

### 3. 上游增量同步基线与默认值漂移审计协议

- **唯一基线来源（`Upstream-Commit` trailer）**：维护文档不硬编码会过时的 BetterGI commit hash。执行上游增量同步时，通过 `git log --format='%H%n%B%n%x00' -- packages/types` 找到最近一条包含唯一 `Upstream-Commit: <完整 40 位 hash>` trailer 的提交作为基线，在本地上游仓库验证对象存在且为目标 commit（默认 `HEAD`，或显式点名的稳定 tag 对象）的祖先后再审计 `git diff <baseline>..<target>`。
- **同步核对清单**：
  1. 核对 `EngineExtend.cs` 与 `GlobalMethod.cs` 的新增/变更/移除项，同步 `src/globals.d.ts` 注册序列。
  2. 核对全部已声明 BetterGI 类型的公开成员面与嵌套类型可见性提升（含同类副本字段，如战斗结束检测配置在 `AutoFightConfig` / `AutoFightParam` / `AutoLeyLineOutcropParam` 上的多处同步）。
  3. **严防默认值漂移**：即使 `git diff` 未改变 public API 签名，凡修改了字段初始化器、构造函数赋值、`SetDefault()` 或可选参数默认值的改动，均必须纳入同步范围并同步更新 TSDoc。
  4. 核对 `src/domains/` 中全部 42 个脚本字符串域对应的上游真源文件（JSON / CSV / C# 常量）是否有新增或变更。
  5. 同步提交信息必须保留唯一 `Upstream-Commit: <目标完整 40 位 hash>` trailer。

### 4. 多包类型验证纪律

任何涉及 ClearScript 互操作边界、宿主全局签名或导出入口的改动，都必须通过本包 `pnpm --filter @bettergi/types typecheck`（`skipLibCheck: false`）及全 monorepo 消费者（`utils`、`cli`、`create-script`、`playground`）的 `tsc --noEmit` 验证。

## 理由与实测依据

1. **真实历史痛点驱动**：在重构前提交 `23ef1304` 的上游同步中，多达 20+ 个 BetterGI 配置文件发生了默认值与行为注释变更而未改动签名，说明将"默认值漂移审计"固化为同步硬规具有直接工程收益。
2. **打包洁净度**：`package.json` 仅发布 `index.d.ts` 与 `src`，将内部文档排除在 tarball 之外，避免增加用户安装体积。

## 约束与后果

- **正面后果**：
  - 每次上游同步都有可复现的基线（`Upstream-Commit`）与可验证的 `@since` 证据。
  - 文档职责清晰分离，`README.md` 保持面向用户的简洁实用，内部规则全部收敛到 `AGENTS.md` / `CONTEXT.md` / `docs/adr/`。
- **维护约束**：
  - 禁止在未运行 `pnpm --filter @bettergi/types typecheck` 与下游包 `tsc --noEmit` 验证前提交声明变更。
  - 修改 `packages/types/**/*.md` 后须符合仓库根目录 `prettier.config.mjs` 格式规范。

## 否决方案

1. **在 `AGENTS.md` 或 `package.json` 中硬编码 BetterGI 同步 commit hash**：每次同步都容易遗漏回写或产生多处不一致真源，不如统一以 Git 提交历史中的唯一 `Upstream-Commit` trailer 作为机器可读基线，已否决。
2. **将内部架构与同步指南全部塞进 `README.md`**：会显著降低 npm 页面与 IDE 用户的阅读效率，且使内部维护变更频繁触发面向用户的文档噪声，已否决。
