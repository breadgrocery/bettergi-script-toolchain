import type { ClrHostType } from "../../../Microsoft/ClearScript";
import type { CombatStrategyName, PartySlotIndex } from "../../../domains/combat";
import type { CountryName } from "../../../domains/genshin";
import type { LeyLineOutcropType } from "../../../domains/tasks";
import type { AutoFightConfig } from "../AutoFight/AutoFightConfig";
import type { BaseTaskParam } from "../Model/BaseTaskParam";

/**
 * 地脉花战斗结束检测配置
 * @since 0.58.0
 */
export interface AutoLeyLineOutcropFightConfigFightFinishDetectConfig {
  /**
   * 是否启用快速检查战斗结束，默认 `false`
   * @since 0.58.0
   */
  fastCheckEnabled: boolean;
  /**
   * 是否启用旋转寻找敌人，默认 `false`
   * @since 0.58.0
   */
  rotateFindEnemyEnabled: boolean;
  /**
   * 快速检查参数（分号分隔），默认 `""`
   * @since 0.58.0
   */
  fastCheckParams: string;
  /**
   * 是否在切人后再执行战斗结束检查，默认 `false`
   * @since 0.64.0
   */
  checkAfterSwitchAvatar: boolean;
  /**
   * 触发战斗结束检查前的延时（秒），默认 `""`
   * @since 0.58.0
   */
  checkEndDelay: string;
  /**
   * 按下切换队伍后检测屏幕色块的延时（秒），默认 `""`
   * @since 0.58.0
   */
  beforeDetectDelay: string;
  /**
   * 旋转寻找敌人位置的旋转因子，默认 `10`
   * @since 0.58.0
   */
  rotaryFactor: number;
  /**
   * 是否在首次检查时进行面敌，默认 `false`
   * @since 0.58.0
   */
  isFirstCheck: boolean;
  /**
   * 是否在释放元素爆发前检查战斗结束，默认 `false`
   * @since 0.58.0
   */
  checkBeforeBurst: boolean;
  /**
   * 敌人可见时是否跳过战斗结束检查，默认 `false`
   * @since 0.63.0
   */
  skipFightEndCheckWhenEnemyVisible: boolean;
  /**
   * 开战后阻断战斗结束检查的时长（秒），默认 `0`
   * @since 0.64.0
   */
  blockCheckBeforeBattleSeconds: number;
  /**
   * 是否启用派蒙辅助检测，默认 `false`
   * @since 0.64.0
   */
  paimonEndCheckEnabled: boolean;
  /**
   * 派蒙辅助检测延时（秒），默认 `0.1`
   * @since 0.64.0
   */
  paimonEndCheckDelay: number;
}

/**
 * 地脉花独立战斗配置
 * @since 0.58.0
 */
export interface AutoLeyLineOutcropFightConfig {
  /**
   * 战斗策略名称，默认 `""`
   * @since 0.58.0
   */
  strategyName: CombatStrategyName;
  /**
   * 英文逗号分隔的强制指定队伍角色，默认 `""`
   * @since 0.58.0
   */
  teamNames: string;
  /**
   * 是否检测战斗结束，默认 `true`
   * @since 0.58.0
   */
  fightFinishDetectEnabled: boolean;
  /**
   * 按技能冷却优化出招的角色配置，默认 `""`
   * @since 0.58.0
   */
  actionSchedulerByCd: string;
  /**
   * 战斗结束检测配置
   * @since 0.58.0
   */
  finishDetectConfig: AutoLeyLineOutcropFightConfigFightFinishDetectConfig;
  /**
   * 盾奶位角色队伍序号，默认 `""`
   * @since 0.58.0
   */
  guardianAvatar: PartySlotIndex;
  /**
   * 是否跳过盾奶位战斗脚本，默认 `false`
   * @since 0.58.0
   */
  guardianCombatSkip: boolean;
  /**
   * 盾奶位是否长按元素战技，默认 `false`
   * @since 0.58.0
   */
  guardianAvatarHold: boolean;
  /**
   * 是否优先释放元素爆发，默认 `false`
   * @since 0.58.0
   */
  burstEnabled: boolean;
  /**
   * 是否启用游泳脱困检测，默认 `false`
   * @since 0.58.0
   */
  swimmingEnabled: boolean;
  /**
   * 是否启用枫原万叶聚怪拾取，默认 `true`
   * @since 0.58.0
   */
  kazuhaPickupEnabled: boolean;
  /**
   * 是否启用琴二次长按元素战技拾取，默认 `false`
   * @since 0.58.0
   */
  qinDoublePickUp: boolean;
  /**
   * 战斗超时时长（秒），默认 `120`
   * @since 0.58.0
   */
  timeout: number;
  /**
   * 是否启用地脉花战斗中旋转寻敌，默认 `false`
   * @since 0.58.0
   */
  seekEnemyEnabled: boolean;
  /**
   * 旋转寻敌间隔时长（秒），默认 `3`
   * @since 0.58.0
   */
  seekEnemyIntervalSeconds: number;
  /**
   * 旋转寻敌的旋转因子，默认 `6`
   * @since 0.58.0
   */
  seekEnemyRotaryFactor: number;
  /**
   * 从自动战斗配置复制兼容字段
   * @param source 源自动战斗配置
   * @since 0.58.0
   */
  copyFromAutoFightConfig(source: AutoFightConfig): void;
  /**
   * 转换为自动战斗配置（关闭战后拾取相关选项）
   * @since 0.58.0
   */
  toAutoFightConfig(): AutoFightConfig;
}

/**
 * 自动地脉花持久化配置
 * @since 0.58.0
 */
export interface AutoLeyLineOutcropConfig {
  /**
   * 地脉花类型，默认 `"启示之花"`
   * @since 0.58.0
   */
  leyLineOutcropType: LeyLineOutcropType;
  /**
   * 目标地区名称，默认 `"蒙德"`
   * @since 0.58.0
   */
  country: CountryName;
  /**
   * 是否开启树脂耗尽模式，默认 `false`
   * @since 0.58.0
   */
  isResinExhaustionMode: boolean;
  /**
   * 树脂耗尽模式下是否取配置次数与可刷次数的较小值，默认 `false`
   * @since 0.58.0
   */
  openModeCountMin: boolean;
  /**
   * 刷取次数，默认 `6`
   * @since 0.58.0
   */
  count: number;
  /**
   * 是否允许使用须臾树脂，默认 `false`
   * @since 0.58.0
   */
  useTransientResin: boolean;
  /**
   * 是否允许使用脆弱树脂，默认 `false`
   * @since 0.58.0
   */
  useFragileResin: boolean;
  /**
   * 战斗队伍名称，默认 `""`
   * @since 0.58.0
   */
  team: string;
  /**
   * 好感队名称，默认 `""`
   * @since 0.58.0
   */
  friendshipTeam: string;
  /**
   * 战斗超时时长（秒），默认 `120`
   * @since 0.58.0
   */
  timeout: number;
  /**
   * 是否前往合成台合成浓缩树脂，默认 `false`
   * @since 0.58.0
   */
  isGoToSynthesizer: boolean;
  /**
   * 是否在领取奖励后扫描掉落物光柱，默认 `false`
   * @since 0.59.0
   */
  scanDropsAfterRewardEnabled: boolean;
  /**
   * 领取奖励后扫描掉落物光柱的最长时长（秒），默认 `12`
   * @since 0.59.0
   */
  scanDropsAfterRewardSeconds: number;
  /**
   * 地脉花独立战斗配置
   * @since 0.58.0
   */
  fightConfig: AutoLeyLineOutcropFightConfig;
}

/**
 * 自动地脉花任务参数
 * @since 0.58.0
 */
export interface AutoLeyLineOutcropParam extends BaseTaskParam {
  /**
   * 刷取次数，默认 `6`
   * @since 0.58.0
   */
  count: number;
  /**
   * 目标地区名称，默认 `"蒙德"`
   * @since 0.58.0
   */
  country: CountryName;
  /**
   * 地脉花类型，默认 `"启示之花"`
   * @since 0.58.0
   */
  leyLineOutcropType: LeyLineOutcropType;
  /**
   * 树脂耗尽模式下是否取配置次数与可刷次数的较小值，默认 `false`
   * @since 0.58.0
   */
  openModeCountMin: boolean;
  /**
   * 是否开启树脂耗尽模式，默认 `false`
   * @since 0.58.0
   */
  isResinExhaustionMode: boolean;
  /**
   * 好感队名称，默认 `""`（不切换）
   * @since 0.58.0
   */
  friendshipTeam: string;
  /**
   * 战斗队伍名称，默认 `""`（保持当前队伍）
   * @since 0.58.0
   */
  team: string;
  /**
   * 战斗超时时长（秒），默认 `120`
   * @since 0.58.0
   */
  timeout: number;
  /**
   * 地脉花独立战斗配置
   * @since 0.58.0
   */
  fightConfig: AutoLeyLineOutcropFightConfig;
  /**
   * 是否前往合成台合成浓缩树脂，默认 `false`
   * @since 0.58.0
   */
  isGoToSynthesizer: boolean;
  /**
   * 是否允许使用脆弱树脂，默认 `false`
   * @since 0.58.0
   */
  useFragileResin: boolean;
  /**
   * 是否允许使用须臾树脂，默认 `false`
   * @since 0.58.0
   */
  useTransientResin: boolean;
  /**
   * 是否在领取奖励后扫描掉落物光柱，默认 `false`
   * @since 0.59.0
   */
  scanDropsAfterRewardEnabled: boolean;
  /**
   * 领取奖励后扫描掉落物光柱的最长时长（秒），默认 `12`
   * @since 0.59.0
   */
  scanDropsAfterRewardSeconds: number;
  /**
   * 从当前全局 `AutoLeyLineOutcropConfig` 填充默认参数
   * @since 0.58.0
   */
  setDefault(): void;
  /**
   * 从指定 `AutoLeyLineOutcropConfig` 复制可配置项
   * @param config 自动地脉花配置
   * @since 0.58.0
   */
  setAutoLeyLineOutcropConfig(config: AutoLeyLineOutcropConfig): void;
}

/**
 * 自动地脉花参数 HostType
 * @since 0.58.0
 */
export interface AutoLeyLineOutcropParamHost extends ClrHostType<AutoLeyLineOutcropParam> {
  /**
   * 使用当前全局配置创建参数
   * @since 0.58.0
   */
  new (): AutoLeyLineOutcropParam;
  /**
   * 按刷取次数、地区与地脉花类型创建参数（其余继承全局配置）
   * @param count 刷取次数
   * @param country 目标地区名称
   * @param leyLineOutcropType 地脉花类型
   * @since 0.58.0
   */
  new (
    count: number,
    country: CountryName,
    leyLineOutcropType: LeyLineOutcropType
  ): AutoLeyLineOutcropParam;
}
