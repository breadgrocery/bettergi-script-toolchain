import type { ClrHostType, ValueTuple2 } from "../../../Microsoft/ClearScript";
import type {
  CombatStrategyName,
  OnlyPickEliteDropsMode,
  PartySlotIndex,
  StrategyFileKind
} from "../../../domains/combat";
import type { BaseTaskParam } from "../Model/BaseTaskParam";
import type { AutoFightConfig, DamageNumberRecognitionMode } from "./AutoFightConfig";

/**
 * `AutoFightParam.FightFinishDetectConfig` 战斗结束检测配置
 * @since 0.52.0
 */
export interface AutoFightParamFightFinishDetectConfig {
  /**
   * 是否启用快速检查战斗结束，默认 `false`
   * @since 0.52.0
   */
  fastCheckEnabled: boolean;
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
   * 触发战斗结束检查前的延时（秒），默认 `"0.4;钟离,1.4;"`（继承全局配置）
   * @since 0.52.0
   */
  checkEndDelay: string;
  /**
   * 按下切换队伍后检测屏幕色块的延时（秒），默认 `"0.4"`（继承全局配置）
   * @since 0.52.0
   */
  beforeDetectDelay: string;
  /**
   * 是否启用旋转寻找敌人，默认 `false`
   * @since 0.52.0
   */
  rotateFindEnemyEnabled: boolean;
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
   * 是否启用派蒙辅助检测，默认 `false`（继承全局配置）
   * @since 0.64.0
   */
  paimonEndCheckEnabled: boolean;
  /**
   * 派蒙辅助检测延时（秒），默认 `0.2`（继承全局配置）
   * @since 0.64.0
   */
  paimonEndCheckDelay: number;
}

/**
 * `AutoFightParam.FightFinishDetectConfig` 嵌套 HostType
 * @since 0.52.0
 */
export interface AutoFightParamFightFinishDetectConfigHost extends ClrHostType<AutoFightParamFightFinishDetectConfig> {
  /**
   * 构造战斗结束检测配置实例
   * @since 0.52.0
   */
  new (): AutoFightParamFightFinishDetectConfig;
}

/**
 * 自动战斗任务参数
 * @since 0.52.0
 */
export interface AutoFightParam extends BaseTaskParam {
  /**
   * 战斗结束检测配置
   * @since 0.52.0
   */
  finishDetectConfig: AutoFightParamFightFinishDetectConfig;
  /**
   * 战斗策略文件或策略目录完整路径；默认按全局策略名解析
   * @since 0.52.0
   */
  combatStrategyPath: string;
  /**
   * 是否启用战斗结束检测，默认 `true`（继承全局配置）
   * @since 0.52.0
   */
  fightFinishDetectEnabled: boolean;
  /**
   * 是否在战斗结束后光柱扫描掉落物，默认 `true`
   * @since 0.52.0
   */
  pickDropsAfterFightEnabled: boolean;
  /**
   * 战斗结束后光柱扫描掉落物的持续时长（秒），默认 `15`
   * @since 0.52.0
   */
  pickDropsAfterFightSeconds: number;
  /**
   * 触发战后拾取所需的最低战斗人次，默认 `-1`（不限制）
   * @since 0.52.0
   */
  battleThresholdForLoot: number;
  /**
   * 战斗超时时长（秒），默认 `120`
   * @since 0.52.0
   */
  timeout: number;
  /**
   * 是否在战斗结束后使用枫原万叶聚集并拾取掉落物，默认 `true`
   * @since 0.52.0
   */
  kazuhaPickupEnabled: boolean;
  /**
   * 按技能冷却优化出招的角色配置，默认 `""`
   * @since 0.52.0
   */
  actionSchedulerByCd: string;
  /**
   * 战后万叶拾取时切换的备用队伍名称，默认 `""`
   * @since 0.52.0
   */
  kazuhaPartyName: string;
  /**
   * 只拾取精英掉落模式，默认 `"Closed"`（继承全局配置）
   * @since 0.52.0
   */
  onlyPickEliteDropsMode: OnlyPickEliteDropsMode;
  /**
   * 盾奶位角色队伍序号（从 1 开始），默认 `""`（不指定）
   * @since 0.52.0
   */
  guardianAvatar: PartySlotIndex;
  /**
   * 是否跳过盾奶位自身的战斗策略脚本，默认 `false`
   * @since 0.52.0
   */
  guardianCombatSkip: boolean;
  /**
   * 盾奶位是否长按元素战技，默认 `false`
   * @since 0.52.0
   */
  guardianAvatarHold: boolean;
  /**
   * 是否在释放元素爆发前检查战斗结束，默认 `false`
   * @since 0.52.0
   */
  checkBeforeBurst: boolean;
  /**
   * 是否在首次检查时进行面敌，默认 `false`（继承全局配置）
   * @since 0.52.0
   */
  isFirstCheck: boolean;
  /**
   * 旋转寻敌的旋转因子（1–13），默认 `12`（继承全局配置）
   * @since 0.52.0
   */
  rotaryFactor: number;
  /**
   * 是否优先释放元素爆发，默认 `false`
   * @since 0.52.0
   */
  burstEnabled: boolean;
  /**
   * 是否在战后使用琴二次长按元素战技拾取，默认 `false`
   * @since 0.52.0
   */
  qinDoublePickUp: boolean;
  /**
   * 是否在战斗中持续尝试面朝敌人，默认 `false`
   * @since 0.63.0
   */
  enableCombatTargeting: boolean;
  /**
   * 索敌识别间隔（毫秒），默认 `50`
   * @since 0.63.0
   */
  targetingDetectionInterval: number;
  /**
   * 是否在遮罩窗口绘制血条、伤害数字等识别结果，默认 `true`
   * @since 0.63.0
   */
  drawRecognitionResults: boolean;
  /**
   * 敌人不可见后开始旋转索敌前的等待时长（秒），默认 `0.5`
   * @since 0.63.0
   */
  lockLostWaitTime: number;
  /**
   * 伤害数字识别模式，默认 `color`
   * @since 0.63.0
   */
  damageNumberRecognitionMode: DamageNumberRecognitionMode;
  /**
   * 是否仅在检测到精英怪经验值图标时执行战后拾取，默认 `false`
   * @since 0.61.0
   */
  expBasedPickupEnabled: boolean;
  /**
   * 设置战斗策略路径
   * @param strategyName 策略名称；省略或为空时使用全局配置策略名
   * @since 0.52.0
   */
  setCombatStrategyPath(strategyName?: CombatStrategyName | null): void;
  /**
   * 从当前全局 `AutoFightConfig` 填充默认参数
   * @since 0.52.0
   */
  setDefault(): void;
}

/**
 * 自动战斗参数 HostType
 * @since 0.52.0
 */
export interface AutoFightParamHost extends ClrHostType<AutoFightParam> {
  /**
   * 自动连招（LLM 行为树）策略的固定名称
   * @since 0.65.0
   */
  readonly comboStrategyName: "自动连招（实验）";
  /**
   * 是否启用游泳脱困检测（静态全局开关），默认 `true`（构造后继承全局配置）
   * @since 0.52.0
   */
  swimmingEnabled: boolean;
  /**
   * 嵌套战斗结束检测配置 HostType
   * @since 0.52.0
   */
  readonly FightFinishDetectConfig: AutoFightParamFightFinishDetectConfigHost;
  /**
   * 使用策略名称构造参数并填充全局默认配置
   * @param strategyName 策略名称；省略或为空时使用全局配置策略名
   * @since 0.52.0
   */
  new (strategyName?: CombatStrategyName | null): AutoFightParam;
  /**
   * 使用指定策略路径与自动战斗配置构造参数
   * @param path 战斗策略文件或策略目录路径
   * @param autoFightConfig 自动战斗配置
   * @since 0.52.0
   */
  new (path: string, autoFightConfig: AutoFightConfig): AutoFightParam;
  /**
   * 解析策略文件路径；优先 `.json`，否则回退 `.txt`
   * @param strategyName 策略名称（不含扩展名）
   * @returns `(完整路径, 策略种类)` 元组（通过 `item1`/`item2` 访问）
   * @since 0.52.0
   */
  resolveStrategyPath(strategyName: CombatStrategyName): ValueTuple2<string, StrategyFileKind>;
}
