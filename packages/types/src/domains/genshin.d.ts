// 来源：上游 GameTask/AutoFight/Assets/combat_avatar.json 的 name 字段（与 CombatAvatarNameEn 顺序对应）
/**
 * 角色名称（中文）
 * @since 0.50.0
 */
export type AvatarName =
  | "未知角色"
  | "神里绫华"
  | "琴"
  | "旅行者"
  | "荧"
  | "空"
  | "丽莎"
  | "芭芭拉"
  | "凯亚"
  | "迪卢克"
  | "雷泽"
  | "安柏"
  | "温迪"
  | "香菱"
  | "北斗"
  | "行秋"
  | "魈"
  | "凝光"
  | "可莉"
  | "钟离"
  | "菲谢尔"
  | "班尼特"
  | "达达利亚"
  | "诺艾尔"
  | "七七"
  | "重云"
  | "甘雨"
  | "阿贝多"
  | "迪奥娜"
  | "莫娜"
  | "刻晴"
  | "砂糖"
  | "辛焱"
  | "罗莎莉亚"
  | "胡桃"
  | "枫原万叶"
  | "烟绯"
  | "宵宫"
  | "托马"
  | "优菈"
  | "雷电将军"
  | "早柚"
  | "珊瑚宫心海"
  | "五郎"
  | "九条裟罗"
  | "荒泷一斗"
  | "八重神子"
  | "鹿野院平藏"
  | "夜兰"
  | "绮良良"
  | "埃洛伊"
  | "申鹤"
  | "云堇"
  | "久岐忍"
  | "神里绫人"
  | "柯莱"
  | "多莉"
  | "提纳里"
  | "妮露"
  | "赛诺"
  | "坎蒂丝"
  | "纳西妲"
  | "莱依拉"
  | "流浪者"
  | "珐露珊"
  | "瑶瑶"
  | "艾尔海森"
  | "迪希雅"
  | "米卡"
  | "卡维"
  | "白术"
  | "琳妮特"
  | "林尼"
  | "菲米尼"
  | "莱欧斯利"
  | "那维莱特"
  | "夏洛蒂"
  | "芙宁娜"
  | "夏沃蕾"
  | "娜维娅"
  | "嘉明"
  | "闲云"
  | "千织"
  | "希格雯"
  | "阿蕾奇诺"
  | "赛索斯"
  | "克洛琳德"
  | "艾梅莉埃"
  | "卡齐娜"
  | "基尼奇"
  | "玛拉妮"
  | "希诺宁"
  | "恰斯卡"
  | "欧洛伦"
  | "玛薇卡"
  | "茜特菈莉"
  | "蓝砚"
  | "梦见月瑞希"
  | "伊安珊"
  | "瓦雷莎"
  | "爱可菲"
  | "伊法"
  | "丝柯克"
  | "塔利雅"
  | "伊涅芙"
  | "奇偶·男性"
  | "奇偶·女性"
  | "菈乌玛"
  | "菲林斯"
  | "爱诺"
  | "奈芙尔"
  | "杜林"
  | "雅珂达"
  | "哥伦比娅"
  | "兹白"
  | "叶洛亚"
  | "法尔伽"
  | "莉奈娅"
  | "洛恩"
  | "尼可"
  | "布伦妮"
  | "桑多涅"
  | "阿罗夏"
  | "奥黛塔"
  | "沃雅妮莎"
  | "薇斯纳"
  | "瓦列里"
  | "米提亚"
  | "达妮卡"
  | "安娜丝塔夏"
  | (string & {});

// 来源：上游 Assets/Model/AvatarGridIcon/avatar.csv 的 element_type
/**
 * 角色元素类型
 * @since 0.63.0
 */
export type CharacterElementType = "火" | "水" | "雷" | "冰" | "风" | "岩" | "草" | (string & {});

// 来源：上游 GameTask/Common/Map/Maps/Base/MapTypes.cs
/**
 * 大地图英文名
 * @since 0.45.1
 */
export type MapName =
  | "Teyvat" // 提瓦特大陆
  | "TheChasm" // 层岩巨渊
  | "Enkanomiya" // 渊下宫
  | "SeaOfBygoneEras" // 旧日之海
  | "AncientSacredMountain" // 远古圣山
  | "TempleOfSpace" // 空之神殿
  | "MoonCanon" // 霜月
  | (string & {});

// 来源：上游 GameTask/Common/Map/Maps/Base/MapTypes.cs 与 GameTask/AutoBoss/Assets/AutoBossRoutes.json
/**
 * 国家名称
 * @since 0.43.1
 */
export type CountryName =
  "蒙德" | "璃月" | "稻妻" | "须弥" | "枫丹" | "纳塔" | "挪德卡莱" | "至冬" | (string & {});

// 来源：上游 GameTask/Common/Map/Maps/Base/MapTypes.cs 描述名与国家名称
/**
 * 大地图切换区域中文名
 * @since 0.45.1
 */
export type Area =
  | "提瓦特大陆"
  | "层岩巨渊"
  | "层岩巨渊·地下矿区"
  | "渊下宫"
  | "旧日之海"
  | "远古圣山"
  | "空之神殿"
  | "霜月"
  | CountryName;

// 来源：上游 GameTask/Common/Map/MapManager.cs
/**
 * 小地图匹配方式
 * @since 0.48.0
 */
export type MapMatchMethod =
  | "TemplateMatch" // 模板匹配
  | "SIFT" // SIFT 特征匹配
  | (string & {});

// 来源：上游 Assets/Model/ItemV2/item.csv 的 material_type 去重集合
/**
 * 合成台材料筛选类型
 * @since 0.62.0
 */
export type CraftMaterialType =
  | "武器突破素材"
  | "消耗品"
  | "药剂"
  | "角色与武器培养素材"
  | "角色天赋素材"
  | "角色突破素材"
  | "食物"
  | "鱼饵"
  | (string & {});

// 来源：上游 GameTask/Common/Job/CraftMaterialTask.cs 常量
/**
 * 合成加成角色类型
 * @since 0.67.0
 */
export type CraftBonusType = "概率返还素材" | "概率额外产出" | (string & {});

// 来源：上游 GameTask/AutoBoss/Assets/AutoBossRoutes.json（经 AutoBossData.CountryToBosses 暴露，启动时经 IsSupportedBoss 校验）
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
  | "嵌合海盘兽"
  | "" // 未指定
  | (string & {});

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
  | "影蚀的遗伤"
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
