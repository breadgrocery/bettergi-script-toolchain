import type { ClrObject } from "../../../../../Microsoft/ClearScript/primitives";
import type { RealtimeTriggerName } from "../../../../../domains/tasks";
import type { AutoSkipConfig } from "../../../../GameTask/AutoSkip/AutoSkipConfig";

/**
 * 实时触发器名称到配置类型的映射
 * @since 0.43.1
 */
export interface RealtimeTriggerConfigMap {
  /** 自动拾取 */
  AutoPick: {
    /** 需按 F 交互的文本 */
    textList?: string[];
    /** 无视文本和图标遇到 F 即点击，默认 `false` */
    forceInteraction?: boolean;
  };
  /** 自动跳过剧情（须传 `AutoSkipConfig` 实例） */
  AutoSkip: AutoSkipConfig;
  /** 自动吃药（不解析专用配置） */
  AutoEat: void;
}

export type { RealtimeTriggerName };

/**
 * 根据实时触发器名称推导对应配置类型
 * @since 0.43.1
 */
export type RealtimeTriggerConfigForName<TName extends RealtimeTriggerName> =
  TName extends keyof RealtimeTriggerConfigMap
    ? RealtimeTriggerConfigMap[TName] extends void
      ? undefined
      : RealtimeTriggerConfigMap[TName]
    : Record<string, unknown>;

/**
 * 实时任务触发器
 * @since 0.43.1
 */
export interface RealtimeTimer extends ClrObject {
  /**
   * 实时任务触发器名称
   * @since 0.43.1
   */
  name: RealtimeTriggerName | null;
  /**
   * 触发间隔（毫秒），默认 `50`
   * @since 0.43.1
   */
  interval: number;
  /**
   * 实时任务配置
   * @since 0.43.1
   */
  config:
    | Exclude<RealtimeTriggerConfigMap[keyof RealtimeTriggerConfigMap], void>
    | Record<string, unknown>
    | null
    | undefined;
}

/**
 * `RealtimeTimer` HostType
 * @since 0.43.1
 */
export interface RealtimeTimerHost {
  /**
   * 构造空实时任务触发器
   * @since 0.43.1
   */
  new (): RealtimeTimer;
  /**
   * 按名称构造实时任务触发器
   * @param name 实时任务触发器名称
   * @since 0.43.1
   */
  new (name: RealtimeTriggerName): RealtimeTimer;
  /**
   * 按名称与配置构造实时任务触发器
   * @param name 实时任务触发器名称
   * @param config 触发器配置（`AutoPick` 传普通对象，`AutoSkip` 须传 `AutoSkipConfig`）
   * @since 0.43.1
   */
  new <TName extends RealtimeTriggerName>(
    name: TName,
    config: RealtimeTriggerConfigForName<TName> extends undefined
      ? Record<string, unknown> | undefined
      : RealtimeTriggerConfigForName<TName>
  ): RealtimeTimer;
}
