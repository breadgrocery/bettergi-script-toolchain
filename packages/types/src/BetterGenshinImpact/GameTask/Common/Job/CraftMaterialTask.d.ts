import type { ClrList } from "../../../../Microsoft/ClearScript/collections";
import type { ClrObject } from "../../../../Microsoft/ClearScript/primitives";
import type { CraftMaterialType } from "../../../../domains/genshin";
import type { RewardItem } from "../Reward/RewardItem";

/**
 * 合成指定材料的执行结果
 * @since 0.62.0
 */
export interface CraftMaterialResult extends ClrObject {
  /**
   * 是否成功完成合成
   * @since 0.62.0
   */
  success: boolean;
  /**
   * 目标材料名
   * @since 0.62.0
   */
  materialName: string;
  /**
   * 目标合成个数
   * @since 0.62.0
   */
  targetQuantity: number;
  /**
   * 实际设置到界面的合成个数
   * @since 0.62.0
   */
  actualQuantity: number;
  /**
   * 本次使用的材料筛选类型
   * @since 0.62.0
   */
  materialType: CraftMaterialType;
  /**
   * 本次合成产物汇总
   * @since 0.62.0
   */
  rewards: ClrList<RewardItem>;
}
