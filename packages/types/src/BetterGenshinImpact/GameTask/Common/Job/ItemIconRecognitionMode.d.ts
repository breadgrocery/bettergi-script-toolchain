import type { ClrEnum, ClrHostType } from "../../../../Microsoft/ClearScript";

/**
 * 物品图标识别模式
 * @since 0.62.0
 */
export type ItemIconRecognitionMode =
  ClrEnum<"BetterGenshinImpact.GameTask.Common.Job.ItemIconRecognitionMode">;

/**
 * 物品图标识别模式枚举 HostType
 * @since 0.62.0
 */
export interface ItemIconRecognitionModeHost extends ClrHostType<ItemIconRecognitionMode> {
  /**
   * 网格图标识别
   * @since 0.62.0
   */
  readonly gridIcon: ItemIconRecognitionMode;
  /**
   * 物品详情识别
   * @since 0.62.0
   */
  readonly item: ItemIconRecognitionMode;
}
