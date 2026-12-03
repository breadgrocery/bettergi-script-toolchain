import type { ClrArray, ClrHostType, ClrList } from "../../../Microsoft/ClearScript";
import type { CombatStrategyName } from "../../../domains/combat";
import type { ArtifactStar, DomainName, ResinName } from "../../../domains/genshin";
import type { SundaySelectedValue, TrainingGuideRunPreference } from "../../../domains/tasks";
import type { BaseTaskParam } from "../Model/BaseTaskParam";

/**
 * 自动秘境任务参数
 * @since 0.52.0
 */
export interface AutoDomainParam extends BaseTaskParam {
  /**
   * 本次运行的自定义培养目标 JSON，默认 `null`（沿用游戏培养计划）
   * @since 0.67.0
   */
  trainingTargetsJson: string | null;
  /**
   * 设置自定义培养目标 JSON
   * @param json 含 `material` 与 `target` 元素的 JSON 数组字符串
   * @since 0.67.0
   */
  setTrainingTargets(json: string): void;
  /**
   * 秘境刷取轮数，默认 `0`（构造时转为 `9999`）
   * @since 0.52.0
   */
  domainRoundNum: number;
  /**
   * 战斗策略文件或策略目录完整路径；默认按全局策略名解析
   * @since 0.52.0
   */
  combatStrategyPath: string;
  /**
   * 刷取秘境使用的队伍名称，默认 `""`（保持当前队伍）
   * @since 0.52.0
   */
  partyName: string;
  /**
   * 需要刷取的秘境名称，默认 `""`；`"根据提升指南选择秘境"` 表示按提升指南选择
   * @since 0.52.0
   */
  domainName: DomainName;
  /**
   * 周日 / 限时全开秘境奖励选项序号，默认 `""`（不指定）
   * @since 0.52.0
   */
  sundaySelectedValue: SundaySelectedValue;
  /**
   * 结束后是否自动分解圣遗物，默认 `false`
   * @since 0.52.0
   */
  autoArtifactSalvage: boolean;
  /**
   * 分解圣遗物的最大星级（`"1"`–`"4"`），默认 `"4"`
   * @since 0.52.0
   */
  maxArtifactStar: ArtifactStar;
  /**
   * 是否启用指定树脂使用次数模式，默认 `false`
   * @since 0.52.0
   */
  specifyResinUse: boolean;
  /**
   * 使用树脂的优先级列表，默认 `["浓缩树脂", "原粹树脂"]`
   * @since 0.52.0
   */
  resinPriorityList: ClrList<ResinName>;
  /**
   * 使用原粹树脂刷取副本的次数，默认 `0`
   * @since 0.52.0
   */
  originalResinUseCount: number;
  /**
   * 使用原粹树脂（20）刷取副本的次数，默认 `0`
   * @since 0.57.0
   */
  originalResin20UseCount: number;
  /**
   * 使用原粹树脂（40）刷取副本的次数，默认 `0`
   * @since 0.57.0
   */
  originalResin40UseCount: number;
  /**
   * 使用浓缩树脂刷取副本的次数，默认 `0`
   * @since 0.52.0
   */
  condensedResinUseCount: number;
  /**
   * 使用须臾树脂刷取副本的次数，默认 `0`
   * @since 0.52.0
   */
  transientResinUseCount: number;
  /**
   * 使用脆弱树脂刷取副本的次数，默认 `0`
   * @since 0.52.0
   */
  fragileResinUseCount: number;
  /**
   * 是否启用奖励名称识别，默认 `false`
   * @since 0.62.0
   */
  rewardRecognitionEnabled: boolean;
  /**
   * 是否按提升指南自动计算刷取次数，默认 `true`（继承全局配置）
   * @since 0.67.0
   */
  trainingGuideCalculateRunsEnabled: boolean;
  /**
   * 合成加成偏好：`0` 预留加成、`1` 忽略加成，默认 `0`（继承全局配置）
   * @since 0.67.0
   */
  trainingGuideRunPreference: TrainingGuideRunPreference;
  /**
   * 合成加成预留百分比（钳制至 `0`–`20`），默认 `7`（继承全局配置）
   * @since 0.67.0
   */
  trainingGuideCraftingBonusReservePercent: number;
  /**
   * 培养计划刷取时是否启用奖励识别，默认 `true`（继承全局配置）
   * @since 0.67.0
   */
  trainingGuideRewardRecognitionEnabled: boolean;
  /**
   * 奖励识别失败后是否允许按原预算继续，默认 `false`（继承全局配置）
   * @since 0.67.0
   */
  trainingGuideRewardFailureBudgetEnabled: boolean;
  /**
   * 是否启用培养指南诊断日志与截图，默认 `false`（继承全局配置）
   * @since 0.67.0
   */
  trainingGuideDiagnosticsEnabled: boolean;
  /**
   * 是否启用低冒险等阶自适应，默认 `false`（继承全局配置）
   * @since 0.67.0
   */
  trainingGuideLowARAdaptationEnabled: boolean;
  /**
   * 培养目标完成后回退刷取的秘境名称，默认 `""`（禁用回退）
   * @since 0.67.0
   */
  trainingGuideFallbackDomainName: DomainName;
  /**
   * 回退秘境的周日 / 限时奖励选项序号，默认 `""`
   * @since 0.67.0
   */
  trainingGuideFallbackSundaySelectedValue: SundaySelectedValue;
  /**
   * 判断当前运行是否应执行奖励识别
   * @since 0.67.0
   */
  shouldRecognizeRewards(): boolean;
  /**
   * 从当前全局自动秘境配置填充默认参数
   * @since 0.52.0
   */
  setDefault(): void;
  /**
   * 解析并返回战斗策略路径
   * @param strategyName 策略名称；省略或为空时使用全局配置策略名
   * @since 0.52.0
   */
  setCombatStrategyPath(strategyName?: CombatStrategyName | null): string;
  /**
   * 设置使用树脂的优先级列表（变长参数）
   * @param priorities 树脂名称，顺序即优先级
   * @since 0.52.0
   */
  setResinPriorityList(...priorities: ResinName[]): void;
  /**
   * 设置使用树脂的优先级列表（CLR 数组重载）
   * @param priorities 树脂名称 CLR 数组
   * @since 0.52.0
   */
  setResinPriorityList(priorities: ClrArray<ResinName>): void;
}

/**
 * 自动秘境参数 HostType
 * @since 0.52.0
 */
export interface AutoDomainParamHost extends ClrHostType<AutoDomainParam> {
  /**
   * 按刷取轮数构造参数并按全局配置解析策略路径
   * @param domainRoundNum 秘境刷取轮数，默认 `0`（内部转为 `9999`）
   * @since 0.52.0
   */
  new (domainRoundNum?: number): AutoDomainParam;
  /**
   * 按刷取轮数与战斗策略路径构造参数
   * @param domainRoundNum 秘境刷取轮数，`0` 会转为 `9999`
   * @param path 战斗策略文件或策略目录路径
   * @since 0.52.0
   */
  new (domainRoundNum: number, path: string): AutoDomainParam;
}
