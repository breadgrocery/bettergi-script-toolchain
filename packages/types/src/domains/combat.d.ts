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

// 来源：上游 GameTask/AutoFight/AutoFightConfig.cs 与 AutoFightParam.cs
/**
 * 战斗策略名称（固定名或 `User/AutoFight` 下策略文件名，不含扩展名）
 * @since 0.52.0
 */
export type CombatStrategyName = "根据队伍自动选择" | "自动连招（实验）" | (string & {});

// 来源：上游 GameTask/AutoFight/AutoFightParam.cs 的 ResolveStrategyPath 返回的第二项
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
