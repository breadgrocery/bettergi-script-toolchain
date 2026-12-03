import type { ClrArray, ClrHostType, ClrList } from "../../../Microsoft/ClearScript";
import type { CombatStrategyName } from "../../../domains/combat";
import type { ResinName } from "../../../domains/genshin";
import type { StygianBossNum } from "../../../domains/tasks";
import type { BaseTaskParam } from "../Model/BaseTaskParam";

/**
 * 自动幽境危战持久化配置
 * @since 0.58.0
 */
export interface AutoStygianOnslaughtConfig {
  /**
   * 战斗策略名称，默认 `""`
   * @since 0.58.0
   */
  strategyName: CombatStrategyName;
  /**
   * 挑战 Boss 序号（1–3），默认 `1`
   * @since 0.58.0
   */
  bossNum: StygianBossNum;
  /**
   * 结束后是否自动分解圣遗物，默认 `false`
   * @since 0.58.0
   */
  autoArtifactSalvage: boolean;
  /**
   * 是否启用指定树脂使用次数模式，默认 `false`
   * @since 0.58.0
   */
  specifyResinUse: boolean;
  /**
   * 自定义使用树脂优先级列表，默认 `["浓缩树脂", "原粹树脂"]`
   * @since 0.58.0
   */
  resinPriorityList: ClrList<ResinName>;
  /**
   * 使用原粹树脂刷取的次数，默认 `0`
   * @since 0.58.0
   */
  originalResinUseCount: number;
  /**
   * 使用浓缩树脂刷取的次数，默认 `0`
   * @since 0.58.0
   */
  condensedResinUseCount: number;
  /**
   * 使用须臾树脂刷取的次数，默认 `0`
   * @since 0.58.0
   */
  transientResinUseCount: number;
  /**
   * 使用脆弱树脂刷取的次数，默认 `0`
   * @since 0.58.0
   */
  fragileResinUseCount: number;
  /**
   * 指定战斗队伍名称，默认 `""`
   * @since 0.58.0
   */
  fightTeamName: string;
}

/**
 * 自动幽境危战任务参数
 * @since 0.58.0
 */
export interface AutoStygianOnslaughtParam extends BaseTaskParam {
  /**
   * 挑战 Boss 序号（1–3），默认 `1`
   * @since 0.58.0
   */
  bossNum: StygianBossNum;
  /**
   * 结束后是否自动分解圣遗物，默认 `false`
   * @since 0.58.0
   */
  autoArtifactSalvage: boolean;
  /**
   * 是否启用指定树脂使用次数模式，默认 `false`
   * @since 0.58.0
   */
  specifyResinUse: boolean;
  /**
   * 自定义使用树脂优先级列表，默认 `["浓缩树脂", "原粹树脂"]`
   * @since 0.58.0
   */
  resinPriorityList: ClrList<ResinName>;
  /**
   * 使用原粹树脂刷取的次数，默认 `0`
   * @since 0.58.0
   */
  originalResinUseCount: number;
  /**
   * 使用浓缩树脂刷取的次数，默认 `0`
   * @since 0.58.0
   */
  condensedResinUseCount: number;
  /**
   * 使用须臾树脂刷取的次数，默认 `0`
   * @since 0.58.0
   */
  transientResinUseCount: number;
  /**
   * 使用脆弱树脂刷取的次数，默认 `0`
   * @since 0.58.0
   */
  fragileResinUseCount: number;
  /**
   * 指定战斗队伍名称，默认 `""`（保持当前队伍）
   * @since 0.58.0
   */
  fightTeamName: string;
  /**
   * 战斗脚本包路径；默认按全局策略名解析
   * @since 0.58.0
   */
  combatScriptBagPath: string;
  /**
   * 从当前全局 `AutoStygianOnslaughtConfig` 填充默认参数
   * @since 0.58.0
   */
  setDefault(): void;
  /**
   * 从指定 `AutoStygianOnslaughtConfig` 复制可配置项
   * @param config 自动幽境危战配置
   * @since 0.58.0
   */
  setAutoStygianOnslaughtConfig(config: AutoStygianOnslaughtConfig): void;
  /**
   * 设置使用树脂的优先级列表（变长参数）
   * @param priorities 树脂名称，顺序即优先级
   * @since 0.58.0
   */
  setResinPriorityList(...priorities: ResinName[]): void;
  /**
   * 设置使用树脂的优先级列表（CLR 数组重载）
   * @param priorities 树脂名称 CLR 数组
   * @since 0.58.0
   */
  setResinPriorityList(priorities: ClrArray<ResinName>): void;
  /**
   * 设置战斗策略路径
   * @param strategyName 策略名称；省略或为空时使用全局配置策略名
   * @since 0.58.0
   */
  setCombatStrategyPath(strategyName?: CombatStrategyName | null): void;
}

/**
 * 自动幽境危战参数 HostType
 * @since 0.58.0
 */
export interface AutoStygianOnslaughtParamHost extends ClrHostType<AutoStygianOnslaughtParam> {
  /**
   * 使用当前全局配置创建参数
   * @since 0.58.0
   */
  new (): AutoStygianOnslaughtParam;
  /**
   * 使用当前全局配置创建参数，并覆盖战斗脚本包路径
   * @param combatScriptBagPath 战斗脚本包路径
   * @since 0.58.0
   */
  new (combatScriptBagPath: string): AutoStygianOnslaughtParam;
}
