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

// 来源：上游 GameTask/AutoFight/Assets/combat_avatar.json 的 nameEn 字段（与 AvatarName 顺序对应）
/**
 * 战斗角色英文名（配置标准名，非 YOLO 侧面头像分类名）
 * @since 0.50.0
 */
export type CombatAvatarNameEn =
  | "Unknown"
  | "Ayaka"
  | "Qin"
  | "Traveler"
  | "PlayerGirl"
  | "PlayerBoy"
  | "Lisa"
  | "Barbara"
  | "Kaeya"
  | "Diluc"
  | "Razor"
  | "Ambor"
  | "Venti"
  | "Xiangling"
  | "Beidou"
  | "Xingqiu"
  | "Xiao"
  | "Ningguang"
  | "Klee"
  | "Zhongli"
  | "Fischl"
  | "Bennett"
  | "Tartaglia"
  | "Noel"
  | "Qiqi"
  | "Chongyun"
  | "Ganyu"
  | "Albedo"
  | "Diona"
  | "Mona"
  | "Keqing"
  | "Sucrose"
  | "Xinyan"
  | "Rosaria"
  | "Hutao"
  | "Kazuha"
  | "Feiyan"
  | "Yoimiya"
  | "Tohma"
  | "Eula"
  | "Shougun"
  | "Sayu"
  | "Kokomi"
  | "Gorou"
  | "Sara"
  | "Itto"
  | "Yae"
  | "Heizo"
  | "Yelan"
  | "Momoka"
  | "Aloy"
  | "Shenhe"
  | "Yunjin"
  | "Shinobu"
  | "Ayato"
  | "Collei"
  | "Dori"
  | "Tighnari"
  | "Nilou"
  | "Cyno"
  | "Candace"
  | "Nahida"
  | "Layla"
  | "Wanderer"
  | "Faruzan"
  | "Yaoyao"
  | "Alhatham"
  | "Dehya"
  | "Mika"
  | "Kaveh"
  | "Baizhuer"
  | "Linette"
  | "Liney"
  | "Freminet"
  | "Wriothesley"
  | "Neuvillette"
  | "Charlotte"
  | "Furina"
  | "Chevreuse"
  | "Navia"
  | "Gaming"
  | "Liuyun"
  | "Chiori"
  | "Sigewinne"
  | "Arlecchino"
  | "Sethos"
  | "Clorinde"
  | "Emilie"
  | "Kachina"
  | "Kinich"
  | "Mualani"
  | "Xilonen"
  | "Chasca"
  | "Olorun"
  | "Mavuika"
  | "Citlali"
  | "Lanyan"
  | "Mizuki"
  | "Iansan"
  | "Varesa"
  | "Escoffier"
  | "Ifa"
  | "SkirkNew"
  | "Dahlia"
  | "Ineffa"
  | "MannequinBoy"
  | "MannequinGirl"
  | "Lauma"
  | "Flins"
  | "Aino"
  | "Nefer"
  | "Durin"
  | "Jahoda"
  | "Columbina"
  | "Zibai"
  | "Illuga"
  | "Varka"
  | "Linnea"
  | "Lohen"
  | "Nicole"
  | "Prune"
  | "Marionette"
  | "Alyosha"
  | "Odette"
  | "Vodyanitsa"
  | "Vesna"
  | "Valeriy"
  | "Mitya"
  | "Danica"
  | "Anastasya"
  | (string & {});

// 来源：上游 GameTask/AutoFight/Assets/combat_avatar.json 的 weapon 字段
/**
 * 战斗角色武器类型编码
 * @since 0.50.0
 */
export type CombatAvatarWeaponCode =
  | "0" // 未知 / 占位
  | "1" // 单手剑
  | "10" // 法器
  | "11" // 双手剑
  | "12" // 弓
  | "13" // 长柄武器
  | (string & {});

// 来源：上游 GameTask/AutoFight/Script/Method.cs 静态实例的 Alias
/**
 * 战斗策略脚本动作方法名或别名
 * @since 0.50.0
 */
export type CombatMethodCode =
  // Skill
  | "skill"
  | "e"
  // Burst
  | "burst"
  | "q"
  // Attack
  | "attack"
  | "普攻"
  | "普通攻击"
  // Charge
  | "charge"
  | "重击"
  // Wait
  | "wait"
  | "after"
  | "等待"
  // Ready
  | "ready"
  | "完成"
  // Check
  | "check"
  | "检测"
  // Walk / 方向
  | "walk"
  | "行走"
  | "w"
  | "a"
  | "s"
  | "d"
  // Aim（已注册静态成员；GetEnumByCode 的 Values 当前未 yield）
  | "aim"
  | "r"
  | "瞄准"
  // Dash / Jump
  | "dash"
  | "冲刺"
  | "jump"
  | "j"
  | "跳跃"
  // 宏
  | "mousedown"
  | "mouseup"
  | "click"
  | "moveby"
  | "keydown"
  | "keyup"
  | "keypress"
  | "scroll"
  | "verticalscroll"
  | "round"
  | (string & {});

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

// 来源：上游地图与讨伐地区名单
/**
 * 国家名称
 * @since 0.43.1
 */
export type CountryName =
  "蒙德" | "璃月" | "稻妻" | "须弥" | "枫丹" | "纳塔" | "挪德卡莱" | "至冬" | (string & {});

// 来源：上游 MapTypes 描述名与国家名称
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

// 来源：上游 Assets/Model/AvatarGridIcon/avatar.csv 的 element_type
/**
 * 角色元素类型
 * @since 0.63.0
 */
export type CharacterElementType = "火" | "水" | "雷" | "冰" | "风" | "岩" | "草" | (string & {});

// 来源：上游 GameTask/AutoPathing/Model/Enum/WaypointType.cs
/**
 * 路径点类型
 * @since 0.43.1
 */
export type WaypointPointType =
  | "path" // 途径点
  | "target" // 目标点
  | "teleport" // 传送点
  | "orientation" // 方位点
  | (string & {});

// 来源：上游 GameTask/AutoPathing/Model/Enum/MoveModeEnum.cs
/**
 * 路径点移动模式
 * @since 0.43.1
 */
export type MoveMode =
  | "walk" // 步行
  | "run" // 奔跑
  | "dash" // 持续冲刺
  | "climb" // 攀爬
  | "fly" // 飞行
  | "jump" // 跳跃
  | "swim" // 游泳
  | (string & {});

// 来源：上游 Core/Config/PathingPartyConfig.cs 的 TravelModeList（空串运行时回退为 精准靠近）
/**
 * 路径追踪赶路模式
 * @since 0.43.1
 */
export type TravelMode =
  | "精准靠近" // 适合采集，节点间减速
  | "连续赶路" // 适合锄地
  | (string & {});

// 来源：上游 PathingPartyConfig.AvatarIndexList
/**
 * 路径追踪队伍角色槽位序号（字符串）
 * @since 0.43.1
 */
export type MainAvatarIndex = "" | "1" | "2" | "3" | "4" | (string & {});

// 来源：上游 Core/Config/PathingPartyConfig.cs 的 HurryOnAvatarList
/**
 * 路径追踪自动赶路角色
 * @since 0.43.1
 */
export type HurryOnAvatar =
  | "" // 未指定 / 关闭列表首项
  | "自动" // 按名单与主C自动挑选
  | "玛薇卡"
  | "瓦雷莎"
  | "闲云"
  | "桑多涅"
  | "恰斯卡"
  | "流浪者"
  | "伊法"
  | "希诺宁"
  | "法尔伽"
  | "夜兰"
  | (string & {});

// 来源：上游 GameTask/AutoPathing/Model/Enum/ActionEnum.cs
/**
 * 路径点到达动作
 * @since 0.43.1
 */
export type WaypointAction =
  | "stop_flying" // 下落攻击
  | "force_tp" // 当前点传送
  | "nahida_collect" // 纳西妲长按 E 收集
  | "pick_around" // 周围拾取
  | "fight" // 战斗
  | "up_down_grab_leaf" // 四叶印
  | "hydro_collect" // 水元素力采集
  | "electro_collect" // 雷元素力采集
  | "anemo_collect" // 风元素力采集
  | "pyro_collect" // 火元素力采集
  | "combat_script" // 战斗策略脚本
  | "mining" // 挖矿
  | "linnea_mining" // 莉奈娅挖矿
  | "log_output" // 输出日志
  | "fishing" // 钓鱼
  | "exit_and_relogin" // 退出并重新登录
  | "wonderland_cycle" // 进出千星奇域
  | "set_time" // 设置时间
  | "use_gadget" // 使用小道具
  | "pick_up_collect" // 聚集材料
  | (string & {});

// 来源：上游 GameTask/AutoPathing/Model/Waypoint.cs 与 PathExecutor.cs
/**
 * 路径异常识别处理方式
 * @since 0.43.1
 */
export type MisidentificationHandlingMode =
  | "previousDetectedPoint" // 使用上一识别点
  | "mapRecognition" // 大地图识别
  | "ScheduledArrival" // 定时到达
  | (string & {});

// 来源：上游 GameTask/AutoPathing/Model/Waypoint.cs 与 PathExecutor.cs
/**
 * 路径异常识别触发类型
 * @since 0.43.1
 */
export type MisidentificationTriggerType =
  | "unrecognized" // 未识别
  | "pathTooFar" // 路径过远
  | (string & {});

// 来源：上游 GameTask/AutoPathing/Model/Waypoint.cs 与 AutoFightHandler.cs
/**
 * 路径点怪物标签
 * @since 0.43.1
 */
export type MonsterTag =
  | "normal" // 小怪
  | "elite" // 精英
  | "legendary" // 传奇
  | (string & {});

// 来源：上游 GameTask/AutoPathing/Model/Enum/PathingTaskType.cs
/**
 * 地图追踪任务类型
 * @since 0.43.1
 */
export type PathingTaskType =
  | "collect" // 采集
  | "mining" // 挖矿
  | "farming" // 锄地
  | (string & {});
