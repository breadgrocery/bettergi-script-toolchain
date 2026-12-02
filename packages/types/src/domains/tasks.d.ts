// 来源：上游 GameTask/AutoBoss/AutoBossData.cs 的 CountryToBosses 扁平列表（启动时经 IsSupportedBoss 校验）
/**
 * 自动首领讨伐支持的 Boss 名称
 * @since 0.62.0
 */
export type BossName =
  // 蒙德
  | "急冻树"
  | "无相之雷"
  | "守望者·堕天"
  // 璃月
  | "爆炎树"
  | "纯水精灵"
  | "古岩龙蜥"
  | "无相之岩"
  | "遗迹巨蛇"
  | "隐山猊兽"
  // 稻妻
  | "无相之火"
  | "恒常机关阵列"
  | "雷音权现"
  | "魔偶剑鬼"
  | "无相之水"
  // 须弥
  | "掣电树"
  | "半永恒统辖矩阵"
  | "翠翎恐蕈"
  | "风蚀沙虫"
  | "无相之草"
  | "深罪浸礼者"
  | "兆载永劫龙兽"
  // 枫丹
  | "歌裴莉娅的葬送"
  | "科培琉司的劫罚"
  | "实验性场力发生装置"
  | "魔像督军"
  | "千年珍珠骏麟"
  | "水形幻人"
  | "铁甲熔火帝皇"
  // 纳塔
  | "金焰绒翼龙暴君"
  | "灵觉隐修的迷者"
  | "秘源机兵·构型械"
  | "秘源机兵·统御械"
  | "熔岩辉龙像"
  | "深邃摹结株"
  | "贪食匿叶龙山王"
  // 挪德卡莱
  | "蕴光月守宫"
  | "深黯魇语之主"
  | "超重型陆巡舰·机动战垒"
  | "霜夜巡天灵主"
  | "蕴光月幻蝶"
  | "重拳出击鸭"
  // 至冬
  | "不灭衍生造物"
  | "嵌合翼骏狮"
  | "游雪的护刃"
  | "浪涛锚定者"
  | "" // 未指定
  | (string & {});

// 来源：上游 GameTask/AutoDomain/AutoDomainTask.cs 与 AutoDomainParam.cs
/**
 * 秘境树脂名称
 * @since 0.52.0
 */
export type ResinName =
  "浓缩树脂" | "原粹树脂" | "原粹树脂20" | "原粹树脂40" | "须臾树脂" | "脆弱树脂" | (string & {});

// 来源：上游 GameTask/AutoDomain/AutoDomainParam.cs
/**
 * 分解圣遗物最大星级（字符串，`"1"`–`"4"`）
 * @since 0.52.0
 */
export type ArtifactStar = "1" | "2" | "3" | "4" | (string & {});

// 来源：上游 GameTask/AutoTrackPath/Assets/tp.json（BlessDomain/ForgeryDomain/MasteryDomain）及 AutoDomainTask.TrainingGuideOption
/**
 * 可自动刷取的秘境名称
 * @since 0.52.0
 */
export type DomainName =
  | "根据提升指南选择秘境"
  | "铭记之谷"
  | "忘却之峡"
  | "仲夏庭园"
  | "塞西莉亚苗圃"
  | "无妄引咎密宫"
  | "太山府"
  | "震雷连山密宫"
  | "孤云凌霄之处"
  | "华池岩岫"
  | "芬德尼尔之顶"
  | "山脊守望"
  | "菫色之庭"
  | "椛染之庭"
  | "砂流之庭"
  | "沉眠之庭"
  | "昏识塔"
  | "缘觉塔"
  | "有顶塔"
  | "岩中幽谷"
  | "赤金的城墟"
  | "熔铁的孤塞"
  | "深潮的余响"
  | "苍白的遗荣"
  | "罪祸的终末"
  | "临瀑之城"
  | "褪色的剧场"
  | "蕴火的幽墟"
  | "深古瞭望所"
  | "虹灵的净土"
  | "荒废砌造坞"
  | "无光的深都"
  | "霜凝的机枢"
  | "失落的月庭"
  | "月童的库藏"
  | "山风的荆冕"
  | "荒坠的圣迹"
  | "逆悬的冰河"
  | "妄念的创痕"
  | "" // 未指定
  | (string & {});

// 来源：上游 GameTask/AutoDomain/AutoDomainTask.cs（界面列表为 "" / 1 / 2 / 3）
/**
 * 周日 / 限时全开秘境奖励选项序号
 * @since 0.52.0
 */
export type SundaySelectedValue = "" | "1" | "2" | "3" | (string & {});

// 来源：上游 GameTask/AutoLeyLineOutcrop/AutoLeyLineOutcropTask.cs
/**
 * 地脉花类型
 * @since 0.58.0
 */
export type LeyLineOutcropType = "启示之花" | "藏金之花" | (string & {});

// 来源：上游 GameTask/AutoFight/AutoFightConfig.cs
/**
 * 精英掉落拾取模式
 * @since 0.52.0
 */
export type OnlyPickEliteDropsMode =
  | "Closed" // 关闭
  | "AllowAutoPickupForNonElite" // 非精英允许自动拾取
  | "DisableAutoPickupForNonElite" // 非精英关闭自动拾取
  | (string & {});

// 来源：上游 GameTask/AutoFight/AutoFightConfig.cs 与 AutoFightParam.cs
/**
 * 战斗策略名称（固定名或 `User/AutoFight` 下策略文件名，不含扩展名）
 * @since 0.52.0
 */
export type CombatStrategyName = "根据队伍自动选择" | "自动连招（实验）" | (string & {});

// 来源：上游 AutoFightParam.ResolveStrategyPath 返回的第二项
/**
 * 战斗策略文件种类标识
 * @since 0.52.0
 */
export type StrategyFileKind =
  | "json" // JSON 战斗策略
  | "txt" // 文本 / 简易策略（含 `根据队伍自动选择` 目录）
  | "combo" // 自动连招（LLM 行为树），不对应策略文件
  | (string & {});

// 来源：上游 GameTask/AutoFight/AutoFightConfig.cs
/**
 * 队伍内角色槽位序号（字符串，从 1 开始；`""` 表示不指定）
 * @since 0.52.0
 */
export type PartySlotIndex = "1" | "2" | "3" | "4" | "" | (string & {});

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
