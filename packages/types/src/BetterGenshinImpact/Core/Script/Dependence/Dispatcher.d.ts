import type { ClrDictionary } from "../../../../Microsoft/ClearScript/collections";
import type { ClrObject } from "../../../../Microsoft/ClearScript/primitives";
import type {
  CancellationToken,
  CancellationTokenSource
} from "../../../../System/Threading/CancellationToken";
import type { AvatarName } from "../../../../domains/genshin";
import type { AutoBossParam } from "../../../GameTask/AutoBoss/AutoBossParam";
import type { AutoDomainParam } from "../../../GameTask/AutoDomain/AutoDomainParam";
import type { AutoFightParam } from "../../../GameTask/AutoFight/AutoFightParam";
import type { AutoLeyLineOutcropParam } from "../../../GameTask/AutoLeyLineOutcrop/AutoLeyLineOutcropParam";
import type { AutoStygianOnslaughtParam } from "../../../GameTask/AutoStygianOnslaught/AutoStygianOnslaughtParam";
import type { CountInventoryItemParam } from "../../../GameTask/Common/Job/CountInventoryItemParam";
import type { RealtimeTimer } from "./Model/RealtimeTimer";
import type { SoloTask } from "./Model/SoloTask";

/**
 * 独立任务与实时任务调度器
 * @since 0.43.1
 */
export interface Dispatcher extends ClrObject {
  /**
   * 清理既有触发器并添加实时任务触发器
   * @param timer 实时任务触发器
   * @since 0.43.1
   */
  addTimer(timer: RealtimeTimer): void;
  /**
   * 清理所有实时任务触发器（清空启用名单）
   * @since 0.44.3
   */
  clearAllTriggers(): void;
  /**
   * 添加实时任务触发器，保留既有触发器
   * @param timer 实时任务触发器
   * @since 0.44.3
   */
  addTrigger(timer: RealtimeTimer): void;
  /**
   * 空运行入口（无效果）
   * @since 0.46.0
   */
  runTask(): void;
  /**
   * 运行独立任务并链接自定义取消令牌源
   * @param soloTask 独立任务描述
   * @param customCts 自定义取消令牌源
   * @since 0.46.0
   */
  runTask(soloTask: SoloTask, customCts: CancellationTokenSource): Promise<void>;
  /**
   * 运行独立任务
   * @param soloTask 独立任务描述
   * @param customCt 自定义取消令牌，默认 `null`（用全局取消令牌）
   * @returns 任务返回值（无返回值任务为 `null`）
   * @since 0.46.0
   */
  runTask(soloTask: SoloTask, customCt?: CancellationToken | null): Promise<unknown>;
  /**
   * 创建链接到全局取消令牌的取消令牌源
   * @since 0.46.0
   */
  getLinkedCancellationTokenSource(): CancellationTokenSource;
  /**
   * 获取链接到全局取消令牌的取消令牌
   * @since 0.46.0
   */
  getLinkedCancellationToken(): CancellationToken;
  /**
   * 运行自动秘境任务
   * @param param 自动秘境任务参数
   * @param customCt 自定义取消令牌，默认 `null`（用全局取消令牌）
   * @returns 掉落物品计数统计字典
   * @since 0.52.0
   */
  runAutoDomainTask(
    param: AutoDomainParam,
    customCt?: CancellationToken | null
  ): Promise<ClrDictionary<string, number>>;
  /**
   * 运行自动首领讨伐任务
   * @param param 自动首领讨伐任务参数
   * @param customCt 自定义取消令牌，默认 `null`（用全局取消令牌）
   * @returns 掉落物品计数统计字典
   * @since 0.62.0
   */
  runAutoBossTask(
    param: AutoBossParam,
    customCt?: CancellationToken | null
  ): Promise<ClrDictionary<string, number>>;
  /**
   * 运行自动战斗任务
   * @param param 自动战斗任务参数
   * @param customCt 自定义取消令牌，默认 `null`（用全局取消令牌）
   * @since 0.52.0
   */
  runAutoFightTask(param: AutoFightParam, customCt?: CancellationToken | null): Promise<void>;
  /**
   * 运行简易战斗策略脚本（如 `e`、`q`、`attack`）
   * @param script 策略字符串，逗号/换行/分号分隔指令
   * @param avatarName 目标角色名称，默认 `null`（当前角色）
   * @param customCt 自定义取消令牌，默认 `null`（用全局取消令牌）
   * @since 0.63.0
   */
  runCombatScript(
    script: string,
    avatarName?: AvatarName | null,
    customCt?: CancellationToken | null
  ): Promise<void>;
  /**
   * 运行自动地脉花任务
   * @param param 自动地脉花任务参数
   * @param customCt 自定义取消令牌，默认 `null`（用全局取消令牌）
   * @since 0.58.0
   */
  runAutoLeyLineOutcropTask(
    param: AutoLeyLineOutcropParam,
    customCt?: CancellationToken | null
  ): Promise<void>;
  /**
   * 运行自动幽境危战任务
   * @param param 自动幽境危战任务参数
   * @param customCt 自定义取消令牌，默认 `null`（用全局取消令牌）
   * @since 0.58.0
   */
  runAutoStygianOnslaughtTask(
    param: AutoStygianOnslaughtParam,
    customCt?: CancellationToken | null
  ): Promise<void>;
  /**
   * 运行背包物品计数任务
   * @param param 背包物品计数参数
   * @param customCt 自定义取消令牌，默认 `null`（用全局取消令牌）
   * @returns 物品名称到数量的映射对象
   * @since 0.62.0
   */
  runCountInventoryItemTask(
    param: CountInventoryItemParam,
    customCt?: CancellationToken | null
  ): Promise<Record<string, number>>;
}
