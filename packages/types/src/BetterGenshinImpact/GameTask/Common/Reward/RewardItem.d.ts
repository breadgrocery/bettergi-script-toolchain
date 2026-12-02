import type { ClrObject } from "../../../../Microsoft/ClearScript/primitives";

/**
 * 奖励物品
 * @since 0.52.0
 */
export interface RewardItem extends ClrObject {
  /**
   * 物品名称
   * @since 0.52.0
   */
  name: string;
  /**
   * 稀有度等级；`-1` 表示未知或不支持
   * @since 0.52.0
   */
  qualityLevel: number;
  /**
   * 数量；`-1` 表示未识别到数量
   * @since 0.52.0
   */
  quantity: number;
  /**
   * 卡片在识别时的位置索引，用于调试和去重
   * @since 0.52.0
   */
  positionIndex: number;
  /**
   * 返回字符串表示（格式：`${name} x${quantity}`）
   * @since 0.52.0
   */
  toString(): string;
}
