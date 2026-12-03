import type { ClrObject } from "../../../../Microsoft/ClearScript/primitives";
import type { Point2f } from "../../../../OpenCvSharp/Geometry";
import type {
  Area,
  AvatarName,
  CountryName,
  CraftBonusType,
  CraftMaterialType,
  MapMatchMethod,
  MapName
} from "../../../../domains/genshin";
import type { FishingTimePolicy } from "../../../../domains/tasks";
import type { NavigationInstance } from "../../../GameTask/AutoPathing/NavigationInstance";
import type { CraftMaterialResult } from "../../../GameTask/Common/Job/CraftMaterialTask";

/**
 * CLR `System.Lazy<T>` 惰性初始化包装对象
 * @since 0.48.0
 */
export interface ClrLazy<T> extends ClrObject {
  /** 是否已完成初始化 */
  readonly isValueCreated: boolean;
  /** 惰性初始化值（首次访问时创建） */
  readonly value: T;
}

/**
 * 原神游戏状态与地图操作
 * @since 0.43.1
 */
export interface Genshin extends ClrObject {
  /**
   * 游戏截图区域宽度
   * @since 0.43.1
   */
  readonly width: number;
  /**
   * 游戏截图区域高度
   * @since 0.43.1
   */
  readonly height: number;
  /**
   * 游戏窗口相对 1080P 的缩放比例
   * @since 0.43.1
   */
  readonly scaleTo1080PRatio: number;
  /**
   * 系统屏幕 DPI 缩放比例
   * @since 0.43.1
   */
  readonly screenDpiScale: number;
  /**
   * 通过 OCR 识别当前角色 UID
   * @returns UID 数字，识别失败时为 `0`
   * @since 0.61.0
   */
  uid(): Promise<number>;
  /**
   * 惰性导航实例，首次访问时按当前匹配方式预热创建
   * @since 0.48.0
   */
  readonly lazyNavigationInstance: ClrLazy<NavigationInstance>;
  /**
   * 传送到提瓦特指定坐标
   * @param x 目标 X 坐标
   * @param y 目标 Y 坐标
   * @param force 是否强制传送，默认 `false`
   * @since 0.45.1
   */
  tp(x: number, y: number, force?: boolean): Promise<void>;
  /**
   * 传送到指定地图坐标
   * @param x 目标 X 坐标
   * @param y 目标 Y 坐标
   * @param mapName 地图名称
   * @param force 是否强制传送
   * @since 0.45.1
   */
  tp(x: number, y: number, mapName: MapName, force: boolean): Promise<void>;
  /**
   * 传送到提瓦特指定坐标（字符串）
   * @param x 目标 X 坐标字符串
   * @param y 目标 Y 坐标字符串
   * @param force 是否强制传送，默认 `false`
   * @since 0.45.1
   */
  tp(x: string, y: string, force?: boolean): Promise<void>;
  /**
   * 移动大地图到指定坐标（不重试，建议先设缩放等级）
   * @param x 目标 X 坐标
   * @param y 目标 Y 坐标
   * @param forceCountry 先切换的大地图区域，默认 `null`
   * @since 0.49.0
   */
  moveMapTo(x: number, y: number, forceCountry?: Area | null): Promise<void>;
  /**
   * 移动大地图至安全区并点击指定坐标
   * @param x 目标 X 坐标
   * @param y 目标 Y 坐标
   * @param forceCountry 先切换的大地图区域，默认 `null`
   * @since 0.63.0
   */
  clickMapPoint(x: number, y: number, forceCountry?: Area | null): Promise<void>;
  /**
   * 移动指定大地图到目标坐标（不重试）
   * @param x 目标 X 坐标
   * @param y 目标 Y 坐标
   * @param mapName 大地图名称
   * @param forceCountry 先切换的区域（仅提瓦特生效），默认 `null`
   * @since 0.45.1
   */
  moveIndependentMapTo(
    x: number,
    y: number,
    mapName: MapName,
    forceCountry?: Area | null
  ): Promise<void>;
  /**
   * 获取当前大地图缩放等级
   * @returns 缩放等级，范围 `1.0`~`6.0`
   * @since 0.44.3
   */
  getBigMapZoomLevel(): number;
  /**
   * 设置大地图缩放等级（`1.0` 最大到 `6.0` 最小，推荐 `2.0`~`5.0`）
   * @param zoomLevel 目标缩放等级，范围 `1.0`~`6.0`
   * @since 0.44.3
   */
  setBigMapZoomLevel(zoomLevel: number): Promise<void>;
  /**
   * 传送到用户指定的七天神像
   * @since 0.44.3
   */
  tpToStatueOfTheSeven(): Promise<void>;
  /**
   * 获取当前大地图坐标
   * @param mapName 大地图名称，默认 `"Teyvat"`
   * @returns 坐标 `Point2f`，失败时为 `null`
   * @since 0.45.1
   */
  getPositionFromBigMap(mapName?: MapName): Point2f | null;
  /**
   * 获取当前小地图坐标（优先用缓存，不在主界面抛异常）
   * @param mapName 大地图名称，默认 `"Teyvat"`
   * @param cacheTimeMs 缓存时间（毫秒），默认 `900`
   * @returns 坐标 `Point2f`，失败时为 `null`
   * @since 0.48.0
   */
  getPositionFromMap(mapName?: MapName, cacheTimeMs?: number): Point2f | null;
  /**
   * 局部匹配获取小地图坐标（不在主界面抛异常，失败不全局匹配）
   * @param mapName 大地图名称
   * @param x 世界坐标 X
   * @param y 世界坐标 Y
   * @returns 坐标 `Point2f`，失败时为 `null`
   * @since 0.48.0
   */
  getPositionFromMap(mapName: MapName, x: number, y: number): Point2f | null;
  /**
   * 按指定匹配方式获取提瓦特小地图坐标（不在主界面抛异常）
   * @param matchingMethod 地图匹配方式
   * @returns 坐标 `Point2f`，失败时为 `null`
   * @since 0.61.0
   */
  getPositionFromMapWithMatchingMethod(matchingMethod: MapMatchMethod): Point2f | null;
  /**
   * 按指定匹配方式获取小地图坐标（优先用缓存，不在主界面抛异常）
   * @param mapName 大地图名称
   * @param matchingMethod 地图匹配方式
   * @param cacheTimeMs 缓存时间（毫秒），默认 `900`
   * @returns 坐标 `Point2f`，失败时为 `null`
   * @since 0.61.0
   */
  getPositionFromMapWithMatchingMethod(
    mapName: MapName,
    matchingMethod: MapMatchMethod,
    cacheTimeMs?: number
  ): Point2f | null;
  /**
   * 获取当前镜头朝向角度
   * @since 0.48.0
   */
  getCameraOrientation(): number;
  /**
   * 切换队伍
   * @param partyName 队伍自定义名称
   * @returns 是否切换成功
   * @since 0.43.1
   */
  switchParty(partyName: string): Promise<boolean>;
  /**
   * 按槽位重组当前队伍角色（空字符串跳过对应槽位）
   * @param slot1 1 号位角色名，默认 `""`
   * @param slot2 2 号位角色名，默认 `""`
   * @param slot3 3 号位角色名，默认 `""`
   * @param slot4 4 号位角色名，默认 `""`
   * @param usePhysicalSlots 是否按物理槽位解释（`false` 按可控顺序），默认 `true`（`@since 0.64.0`）
   * @returns 保存并返回主界面返回 `true`，失败返回 `false`
   * @since 0.63.0
   */
  switchCharacter(
    slot1?: "" | AvatarName,
    slot2?: "" | AvatarName,
    slot3?: "" | AvatarName,
    slot4?: "" | AvatarName,
    usePhysicalSlots?: boolean
  ): Promise<boolean>;
  /**
   * 清除当前调度器的队伍缓存
   * @since 0.48.0
   */
  clearPartyCache(): void;
  /**
   * 自动点击空月祝福
   * @since 0.43.1
   */
  blessingOfTheWelkinMoon(): Promise<void>;
  /**
   * 持续对话并选择目标选项
   * @param option 选项文本
   * @param skipTimes 跳过次数，默认 `10`
   * @param isOrange 是否为橙色选项，默认 `false`
   * @since 0.43.1
   */
  chooseTalkOption(option: string, skipTimes?: number, isOrange?: boolean): Promise<void>;
  /**
   * 一键领取纪行奖励
   * @since 0.43.1
   */
  claimBattlePassRewards(): Promise<void>;
  /**
   * 领取长效历练点奖励
   * @since 0.43.1
   */
  claimEncounterPointsRewards(): Promise<void>;
  /**
   * 前往冒险家协会领取奖励
   * @param country 国家名称
   * @since 0.43.1
   */
  goToAdventurersGuild(country: CountryName): Promise<void>;
  /**
   * 前往合成台
   * @param country 国家名称
   * @since 0.43.1
   */
  goToCraftingBench(country: CountryName): Promise<void>;
  /**
   * 前往合成台合成浓缩树脂
   * @param country 国家名称
   * @since 0.63.0
   */
  goCraftResin(country: CountryName): Promise<void>;
  /**
   * 在当前合成界面中合成指定材料
   * @param materialName 目标成品材料名
   * @param quantity 目标合成个数，须大于 `0`
   * @param materialType 材料筛选类型，默认 `null`（自动查 CSV）
   * @param bonusType 合成加成类型，默认 `null`（不切换，`@since 0.67.0`）
   * @since 0.62.0
   */
  craftMaterial(
    materialName: string,
    quantity: number,
    materialType?: CraftMaterialType | null,
    bonusType?: CraftBonusType | null
  ): Promise<CraftMaterialResult>;
  /**
   * 返回主界面
   * @since 0.43.1
   */
  returnMainUi(): Promise<void>;
  /**
   * 自动钓鱼
   * @param fishingTimePolicy 时段策略（`0` 全天 / `1` 白天 / `2` 夜晚 / `3` 不调），默认 `0`
   * @since 0.43.1
   */
  autoFishing(fishingTimePolicy?: FishingTimePolicy): Promise<void>;
  /**
   * 重新登录原神
   * @since 0.44.3
   */
  relogin(): Promise<void>;
  /**
   * 进出千星奇域
   * @since 0.56.2
   */
  wonderlandCycle(): Promise<void>;
  /**
   * 调整游戏内时间
   * @param hour 目标小时，范围 `0`~`24`
   * @param minute 目标分钟，范围 `0`~`59`
   * @param skip 是否跳过动画，默认 `false`
   * @since 0.54.0
   */
  setTime(hour: number, minute: number, skip?: boolean): Promise<void>;
  /**
   * 调整游戏内时间（字符串）
   * @param hour 目标小时字符串，范围 `0`~`24`
   * @param minute 目标分钟字符串，范围 `0`~`59`
   * @param skip 是否跳过动画，默认 `false`
   * @since 0.54.0
   */
  setTime(hour: string, minute: string, skip?: boolean): Promise<void>;
}
