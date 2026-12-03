import type { ClrHostType } from "../../../Microsoft/ClearScript";
import type { CombatStrategyName } from "../../../domains/combat";
import type { BossName } from "../../../domains/genshin";
import type { BaseTaskParam } from "../Model/BaseTaskParam";

/**
 * 自动首领讨伐持久化配置
 * @since 0.62.0
 */
export interface AutoBossConfig {
  /**
   * 需要讨伐的 Boss 名称，默认 `""`
   * @since 0.62.0
   */
  bossName: BossName;
  /**
   * 战斗策略名称，默认 `"根据队伍自动选择"`
   * @since 0.62.0
   */
  strategyName: CombatStrategyName;
  /**
   * 讨伐前需要切换到的队伍名称，默认 `""`
   * @since 0.62.0
   */
  teamName: string;
  /**
   * 是否启用指定讨伐次数模式，默认 `false`
   * @since 0.62.0
   */
  specifyRunCount: boolean;
  /**
   * 指定模式下成功领取奖励的目标次数，默认 `1`
   * @since 0.62.0
   */
  runCount: number;
  /**
   * 指定模式下原粹树脂不足时是否使用须臾树脂，默认 `false`
   * @since 0.62.0
   */
  useTransientResin: boolean;
  /**
   * 指定模式下原粹树脂不足时是否使用脆弱树脂，默认 `false`
   * @since 0.62.0
   */
  useFragileResin: boolean;
  /**
   * 角色死亡后回七天神像恢复并重试的最大次数，默认 `3`
   * @since 0.62.0
   */
  reviveRetryCount: number;
  /**
   * 每轮领奖后是否先返回七天神像，默认 `false`
   * @since 0.62.0
   */
  returnToStatueAfterEachRound: boolean;
  /**
   * 是否启用奖励名称识别，默认 `false`
   * @since 0.62.0
   */
  rewardRecognitionEnabled: boolean;
  /**
   * 战斗超时时长（秒），默认 `240`
   * @since 0.63.0
   */
  timeout: number;
}

/**
 * 自动首领讨伐任务参数
 * @since 0.62.0
 */
export interface AutoBossParam extends BaseTaskParam {
  /**
   * 需要讨伐的 Boss 名称，默认 `""`（启动前须为受支持名称）
   * @since 0.62.0
   */
  bossName: BossName;
  /**
   * 界面中选择的战斗策略名称，默认 `"根据队伍自动选择"`；未自定义路径时同步更新 `combatStrategyPath`
   * @since 0.62.0
   */
  strategyName: CombatStrategyName;
  /**
   * 实际战斗策略路径；默认由 `strategyName` 解析，可直接赋值覆盖界面选择
   * @since 0.62.0
   */
  combatStrategyPath: string;
  /**
   * 讨伐前需要切换到的队伍名称，默认 `""`（保持当前队伍）
   * @since 0.62.0
   */
  teamName: string;
  /**
   * 是否启用指定讨伐次数模式，默认 `false`（关闭时刷至原粹树脂耗尽）
   * @since 0.62.0
   */
  specifyRunCount: boolean;
  /**
   * 指定模式下成功领取奖励的目标次数，默认 `1`
   * @since 0.62.0
   */
  runCount: number;
  /**
   * 指定模式下原粹树脂不足时是否使用须臾树脂，默认 `false`
   * @since 0.62.0
   */
  useTransientResin: boolean;
  /**
   * 指定模式下原粹树脂不足时是否使用脆弱树脂，默认 `false`
   * @since 0.62.0
   */
  useFragileResin: boolean;
  /**
   * 角色死亡后回七天神像恢复并重试的最大次数，默认 `3`
   * @since 0.62.0
   */
  reviveRetryCount: number;
  /**
   * 每轮领奖后是否先返回七天神像再前往 Boss，默认 `false`
   * @since 0.62.0
   */
  returnToStatueAfterEachRound: boolean;
  /**
   * 是否启用奖励名称识别，默认 `false`
   * @since 0.62.0
   */
  rewardRecognitionEnabled: boolean;
  /**
   * 战斗超时时长（秒），默认 `240`
   * @since 0.63.0
   */
  timeout: number;
  /**
   * 从当前全局 `AutoBossConfig` 填充默认参数
   * @since 0.62.0
   */
  setDefault(): void;
  /**
   * 从指定 `AutoBossConfig` 复制可配置项，不覆盖已设置的自定义策略路径
   * @param config 自动首领讨伐配置
   * @since 0.62.0
   */
  setAutoBossConfig(config: AutoBossConfig): void;
  /**
   * 按策略名称重新计算策略路径，并清除自定义路径标记
   * @param strategyName 战斗策略名称；省略或为空时使用全局配置策略名
   * @since 0.62.0
   */
  setCombatStrategyPath(strategyName?: CombatStrategyName | null): void;
}

/**
 * 自动首领讨伐参数 HostType
 * @since 0.62.0
 */
export interface AutoBossParamHost extends ClrHostType<AutoBossParam> {
  /**
   * 使用当前全局 `AutoBossConfig` 创建参数
   * @since 0.62.0
   */
  new (): AutoBossParam;
  /**
   * 使用当前全局 `AutoBossConfig` 创建参数，并覆盖战斗策略路径
   * @param combatStrategyPath 自动战斗策略文件或策略目录路径
   * @since 0.62.0
   */
  new (combatStrategyPath: string): AutoBossParam;
}
