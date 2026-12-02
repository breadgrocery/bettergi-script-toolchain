import type { ClrObject } from "../../../../../Microsoft/ClearScript/primitives";
import type { SoloTaskName } from "../../../../../domains/tasks";
import type { GridScreenName } from "../../../../GameTask/Model/GameUI/GridScreenName";

/**
 * 独立任务名称到配置对象的映射
 * @since 0.43.1
 */
export interface SoloTaskConfigMap {
  /** 自动七圣召唤 */
  AutoGeniusInvokation: {
    /** 策略文本，为空时回退 UI 设置 */
    strategy?: string;
  };
  /** 自动伐木 */
  AutoWood: void;
  /** 自动战斗 */
  AutoFight: void;
  /** 自动秘境 */
  AutoDomain: void;
  /** 自动首领 */
  AutoBoss: void;
  /** 自动钓鱼 */
  AutoFishing: {
    /** 全流程超时时间（秒） */
    wholeProcessTimeoutSeconds?: number;
    /** 抛竿超时时间（秒） */
    throwRodTimeOutTimeoutSeconds?: number;
    /** 钓鱼时段策略（`0` 全天 / `1` 白天 / `2` 夜晚 / `3` 不调） */
    fishingTimePolicy?: 0 | 1 | 2 | 3 | (number & {});
    /** 关键节拍是否保存截图，默认 `false` */
    saveScreenshotOnKeyTick?: boolean;
  };
  /** 自动烹饪 */
  AutoCook: void;
  /** 自动吃药 */
  AutoEat: {
    /** 食物名称（与 `foodEffectType` 互斥） */
    foodName?: string | null;
    /** 料理效果类型（`0` 恢复 / `1` 攻击 / `2` 冒险 / `3` 防御 / `4` 药剂 / `5` 其他，与 `foodName` 互斥） */
    foodEffectType?: 0 | 1 | 2 | 3 | 4 | 5 | (number & {});
  };
  /** 统计背包物品 */
  CountInventoryItem: {
    /** 目标网格界面（枚举、名称或整数），省略或 `null` 时多页扫描 */
    gridScreenName?: GridScreenName | string | number | null;
    /** 要统计的物品名称列表 */
    itemNames: readonly string[];
    /** 是否按物品排序提前停止，默认 `false` */
    stopByItemSort?: boolean;
  };
}

export type { SoloTaskName };

/**
 * 根据独立任务名称推导对应配置对象类型
 * @since 0.46.0
 */
export type SoloTaskConfigForName<TName extends SoloTaskName> =
  TName extends keyof SoloTaskConfigMap
    ? SoloTaskConfigMap[TName] extends void
      ? undefined
      : SoloTaskConfigMap[TName]
    : Record<string, unknown>;

/**
 * 独立任务描述
 * @since 0.43.1
 */
export interface SoloTask extends ClrObject {
  /**
   * 独立任务名称
   * @since 0.43.1
   */
  name: SoloTaskName;
  /**
   * 独立任务配置对象
   * @since 0.43.1
   */
  config:
    | Exclude<SoloTaskConfigMap[keyof SoloTaskConfigMap], void>
    | Record<string, unknown>
    | null
    | undefined;
}

/**
 * `SoloTask` HostType
 * @since 0.43.1
 */
export interface SoloTaskHost {
  /**
   * 按名称构造独立任务
   * @param name 独立任务名称
   * @since 0.43.1
   */
  new (name: SoloTaskName): SoloTask;
  /**
   * 按名称与配置对象构造独立任务
   * @param name 独立任务名称
   * @param config 任务配置对象
   * @since 0.43.1
   */
  new <TName extends SoloTaskName>(
    name: TName,
    config: SoloTaskConfigForName<TName> extends undefined
      ? Record<string, unknown> | undefined
      : SoloTaskConfigForName<TName>
  ): SoloTask;
}
