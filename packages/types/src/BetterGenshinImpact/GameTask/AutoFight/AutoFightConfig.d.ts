import type { ClrEnum, ClrHostType } from "../../../Microsoft/ClearScript";
import type {
  CombatStrategyName,
  OnlyPickEliteDropsMode,
  PartySlotIndex
} from "../../../domains/combat";

/**
 * 战斗索敌使用的伤害数字识别模式
 * @since 0.63.0
 */
export type DamageNumberRecognitionMode =
  ClrEnum<"BetterGenshinImpact.GameTask.AutoFight.DamageNumberRecognitionMode">;

/**
 * 伤害数字识别模式枚举 HostType
 * @since 0.63.0
 */
export interface DamageNumberRecognitionModeHost extends ClrHostType<DamageNumberRecognitionMode> {
  /**
   * 禁用伤害数字识别
   * @since 0.63.0
   */
  readonly disabled: DamageNumberRecognitionMode;
  /**
   * 使用 OCR 识别伤害数字
   * @since 0.63.0
   */
  readonly ocr: DamageNumberRecognitionMode;
  /**
   * 使用颜色识别伤害数字
   * @since 0.63.0
   */
  readonly color: DamageNumberRecognitionMode;
}

/**
 * `AutoFightConfig.FightFinishDetectConfig` 战斗结束检测配置
 * @since 0.52.0
 */
export interface AutoFightConfigFightFinishDetectConfig {
  /**
   * 是否启用快速检查战斗结束，默认 `false`
   * @since 0.52.0
   */
  fastCheckEnabled: boolean;
  /**
   * 是否启用旋转寻找敌人位置，默认 `false`
   * @since 0.52.0
   */
  rotateFindEnemyEnabled: boolean;
  /**
   * 快速检查参数（数字为间隔秒数，人名为动作后触发，分号分隔），默认 `""`
   * @since 0.52.0
   */
  fastCheckParams: string;
  /**
   * 是否在切人后再执行战斗结束检查（仅 JSON 策略生效），默认 `false`
   * @since 0.64.0
   */
  checkAfterSwitchAvatar: boolean;
  /**
   * 触发战斗结束检查前的延时（秒），默认 `"0.4;钟离,1.4;"`
   * @since 0.52.0
   */
  checkEndDelay: string;
  /**
   * 按下切换队伍后检测屏幕色块的延时（秒），默认 `"0.4"`
   * @since 0.52.0
   */
  beforeDetectDelay: string;
  /**
   * 旋转寻找敌人位置的旋转因子（1–13），默认 `12`
   * @since 0.52.0
   */
  rotaryFactor: number;
  /**
   * 是否在首次检查时进行面敌，默认 `false`
   * @since 0.52.0
   */
  isFirstCheck: boolean;
  /**
   * 是否在元素爆发前检查战斗结束，默认 `false`
   * @since 0.52.0
   */
  checkBeforeBurst: boolean;
  /**
   * 敌人可见时是否跳过战斗结束检查（与旋转寻敌互斥），默认 `false`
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
   * 派蒙辅助检测延时（秒），默认 `0.2`
   * @since 0.64.0
   */
  paimonEndCheckDelay: number;
}

/**
 * 自动战斗持久化配置
 * @since 0.52.0
 */
export interface AutoFightConfig {
  /**
   * 战斗策略名称，默认 `"根据队伍自动选择"`
   * @since 0.52.0
   */
  strategyName: CombatStrategyName;
  /**
   * 英文逗号分隔的强制指定队伍角色，默认 `""`
   * @since 0.52.0
   */
  teamNames: string;
  /**
   * 是否检测战斗结束，默认 `true`
   * @since 0.52.0
   */
  fightFinishDetectEnabled: boolean;
  /**
   * 按技能冷却优化出招的角色配置，默认 `""`
   * @since 0.52.0
   */
  actionSchedulerByCd: string;
  /**
   * 只拾取精英掉落模式，默认 `"Closed"`
   * @since 0.52.0
   */
  onlyPickEliteDropsMode: OnlyPickEliteDropsMode;
  /**
   * 战斗结束检测配置
   * @since 0.52.0
   */
  finishDetectConfig: AutoFightConfigFightFinishDetectConfig;
  /**
   * 战斗结束后是否光柱扫描掉落物，默认 `true`
   * @since 0.52.0
   */
  pickDropsAfterFightEnabled: boolean;
  /**
   * 战斗结束后光柱扫描掉落物的持续时长（秒），默认 `15`
   * @since 0.52.0
   */
  pickDropsAfterFightSeconds: number;
  /**
   * 拾取战斗人次阈值（仅 `>= 2` 时生效），默认 `null`
   * @since 0.52.0
   */
  battleThresholdForLoot: number | null;
  /**
   * 战后存在枫原万叶时是否使用其聚集拾取，默认 `true`
   * @since 0.52.0
   */
  kazuhaPickupEnabled: boolean;
  /**
   * 是否启用琴二次长按元素战技拾取，默认 `false`
   * @since 0.52.0
   */
  qinDoublePickUp: boolean;
  /**
   * 盾奶位角色队伍序号，默认 `""`
   * @since 0.52.0
   */
  guardianAvatar: PartySlotIndex;
  /**
   * 是否跳过盾奶位战斗脚本，默认 `false`
   * @since 0.52.0
   */
  guardianCombatSkip: boolean;
  /**
   * 盾奶位是否长按元素战技，默认 `false`
   * @since 0.52.0
   */
  guardianAvatarHold: boolean;
  /**
   * 是否优先释放元素爆发，默认 `false`
   * @since 0.52.0
   */
  burstEnabled: boolean;
  /**
   * 战后万叶拾取时切换的备用队伍名称，默认 `""`
   * @since 0.52.0
   */
  kazuhaPartyName: string;
  /**
   * 是否启用游泳脱困检测，默认 `true`
   * @since 0.52.0
   */
  swimmingEnabled: boolean;
  /**
   * 是否基于经验值判断是否执行战后拾取，默认 `false`
   * @since 0.61.0
   */
  expBasedPickupEnabled: boolean;
  /**
   * 战斗超时时长（秒），默认 `120`
   * @since 0.52.0
   */
  timeout: number;
  /**
   * 是否启用战斗中持续索敌，默认 `false`
   * @since 0.63.0
   */
  enableCombatTargeting: boolean;
  /**
   * 脱锁等待时间（秒），默认 `0.5`
   * @since 0.63.0
   */
  lockLostWaitTime: number;
  /**
   * 索敌识别间隔（毫秒），默认 `50`
   * @since 0.63.0
   */
  targetingDetectionInterval: number;
  /**
   * 伤害数字识别模式，默认 `color`
   * @since 0.63.0
   */
  damageNumberRecognitionMode: DamageNumberRecognitionMode;
  /**
   * 是否在遮罩窗口绘制血条、伤害数字等识别结果，默认 `true`
   * @since 0.63.0
   */
  drawRecognitionResults: boolean;
}
