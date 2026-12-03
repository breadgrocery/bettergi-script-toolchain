// 来源：上游 Core/Script/Dependence/Dispatcher.cs 的 RunTask switch 分支
/**
 * 独立任务注册名称
 * @since 0.46.0
 */
export type SoloTaskName =
  | "AutoGeniusInvokation" // 自动七圣召唤
  | "AutoWood" // 自动伐木
  | "AutoFight" // 自动战斗
  | "AutoDomain" // 自动秘境
  | "AutoBoss" // 自动首领
  | "AutoFishing" // 自动钓鱼
  | "AutoCook" // 自动烹饪
  | "AutoEat" // 自动吃药
  | "CountInventoryItem" // 统计背包物品
  | (string & {});

// 来源：上游 GameTask/TaskTriggerDispatcher.cs 的 AddTrigger 白名单
/**
 * 实时任务注册名称
 * @since 0.43.1
 */
export type RealtimeTriggerName =
  | "AutoPick" // 自动拾取
  | "AutoSkip" // 自动跳过剧情
  | "AutoEat" // 自动吃药
  | (string & {});

// 来源：上游 GameTask/AutoDomain/AutoDomainTask.cs（界面列表为 "" / 1 / 2 / 3）
/**
 * 周日 / 限时全开秘境奖励选项序号
 * @since 0.52.0
 */
export type SundaySelectedValue = "" | "1" | "2" | "3" | (string & {});

// 来源：上游 GameTask/AutoDomain/AutoDomainParam.cs 的 TrainingGuideRunPreference 属性校验
/**
 * 提升指南合成加成偏好（`0` 预留加成 / `1` 忽略加成）
 * @since 0.67.0
 */
export type TrainingGuideRunPreference =
  | 0 // 预留加成
  | 1 // 忽略加成
  | (number & {});

// 来源：上游 GameTask/AutoLeyLineOutcrop/AutoLeyLineOutcropTask.cs
/**
 * 地脉花类型
 * @since 0.58.0
 */
export type LeyLineOutcropType = "启示之花" | "藏金之花" | (string & {});

// 来源：上游 GameTask/AutoStygianOnslaught/AutoStygianOnslaughtTask.cs 的 SelectBoss 字典
/**
 * 幽境危战挑战 Boss 序号（`1`–`3`）
 * @since 0.58.0
 */
export type StygianBossNum = 1 | 2 | 3 | (number & {});

// 来源：上游 GameTask/AutoSkip/AutoSkipConfig.cs
/**
 * 剧情对话选项策略
 * @since 0.55.0
 */
export type ClickChatOption =
  "优先选择第一个选项" | "随机选择选项" | "优先选择最后一个选项" | "不选择选项" | (string & {});

// 来源：上游 GameTask/AutoSkip/AutoSkipConfig.cs 的 PictureSourceType
/**
 * 画中画图像源
 * @since 0.55.0
 */
export type PictureInPictureSourceType =
  | "CaptureLoop" // 主动约 60 帧采图
  | "TriggerDispatcher" // 截图器供图
  | (string & {});

// 来源：上游 GameTask/AutoSkip/Assets/hangout.json 顶层角色名键列表
/**
 * 自动邀约支持的角色名称
 * @since unreleased
 */
export type HangoutCharacter =
  | "琳妮特"
  | "凯亚"
  | "卡维"
  | "莱依拉"
  | "珐露珊"
  | "鹿野院平藏"
  | "久岐忍"
  | "凝光"
  | "云堇"
  | "五郎"
  | "北斗"
  | "早柚"
  | "托马"
  | "迪奥娜"
  | "诺艾尔 第一幕"
  | "诺艾尔 第二幕"
  | "芭芭拉"
  | "重云"
  | "班尼特"
  | "" // 未指定
  | (string & {});

// 来源：上游 GameTask/AutoFishing/FishingTimePolicy.cs 枚举
/**
 * 自动钓鱼时段策略（`0` 全天 / `1` 白天 / `2` 夜晚 / `3` 不调）
 * @since 0.43.1
 */
export type FishingTimePolicy =
  | 0 // 全天
  | 1 // 白天
  | 2 // 夜晚
  | 3 // 不调
  | (number & {});

// 来源：上游 GameTask/CharacterDevelopment/CharacterDevelopmentTask.cs 的 ParseCategories
/**
 * 角色养成信息识别分类（分号分隔的 `属性` / `武器` / `天赋` 组合）
 * @since 0.63.0
 */
export type CharacterDevelopmentCategories =
  | "属性"
  | "武器"
  | "天赋"
  | "属性;武器"
  | "属性;天赋"
  | "武器;天赋"
  | "属性;武器;天赋"
  | (string & {});
