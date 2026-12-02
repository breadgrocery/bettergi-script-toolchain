import type { ValueTuple4 } from "../../../../../Microsoft/ClearScript";

/**
 * 区域节点向上一个区域节点坐标的转换器
 * @since 0.43.1
 */
export interface INodeConverter {
  /**
   * 将当前节点坐标系下的矩形转换到父节点坐标系
   * @param x 相对横坐标
   * @param y 相对纵坐标
   * @param w 矩形宽度
   * @param h 矩形高度
   * @returns 父节点坐标系下的 `(x, y, w, h)` 元组
   * @since 0.43.1
   */
  toPrev(x: number, y: number, w: number, h: number): ValueTuple4<number, number, number, number>;
}
