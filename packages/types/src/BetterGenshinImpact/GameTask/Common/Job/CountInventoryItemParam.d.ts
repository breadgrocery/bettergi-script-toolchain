import type { ClrHostType, ClrList } from "../../../../Microsoft/ClearScript";
import type { GridScreenName } from "../../Model/GameUI/GridScreenName";
import type { ItemIconRecognitionMode } from "./ItemIconRecognitionMode";

/**
 * 背包物品计数任务参数
 * @since 0.62.0
 */
export interface CountInventoryItemParam {
  /**
   * 目标背包网格界面名称，默认 `null`（按 `item.csv` 自动分组扫描）
   * @since 0.62.0
   */
  gridScreenName: GridScreenName | null;
  /**
   * 待计数物品名称列表，默认 `[]`
   * @since 0.62.0
   */
  itemNames: ClrList<string>;
  /**
   * 物品图标识别模式（构造时继承全局配置）
   * @since 0.62.0
   */
  iconRecognitionMode: ItemIconRecognitionMode;
  /**
   * 是否启用按物品排序提前停止，默认 `false`
   * @since 0.67.0
   */
  stopByItemSort: boolean;
  /**
   * 校验参数；`itemNames` 不能为空且不能包含空白名称
   * @since 0.62.0
   */
  validate(): void;
}

/**
 * 背包物品计数参数 HostType
 * @since 0.62.0
 */
export interface CountInventoryItemParamHost extends ClrHostType<CountInventoryItemParam> {
  /**
   * 构造参数实例（校验在任务执行时进行）
   * @since 0.62.0
   */
  new (): CountInventoryItemParam;
}
