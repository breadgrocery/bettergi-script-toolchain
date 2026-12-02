import type { ClrEnum, ClrHostType, HostOut } from "../../../Microsoft/ClearScript";
import type { Rect, Size } from "../../../OpenCvSharp/Geometry";

/**
 * 参考画布锚定方式枚举
 * @since 0.49.0
 */
export type SearchAnchorMode = ClrEnum<"BetterGenshinImpact.Core.Recognition.SearchAnchorMode">;

/**
 * 参考画布锚定方式 HostType
 * @since 0.49.0
 */
export interface SearchAnchorModeHost extends ClrHostType<SearchAnchorMode> {
  /**
   * 按参考包围盒中心分区自动锚定
   * @since 0.49.0
   */
  readonly auto: SearchAnchorMode;
  /**
   * 参考画布贴合左上侧
   * @since 0.49.0
   */
  readonly topLeft: SearchAnchorMode;
  /**
   * 参考画布贴合右上侧
   * @since 0.49.0
   */
  readonly topRight: SearchAnchorMode;
  /**
   * 参考画布贴合左下侧
   * @since 0.49.0
   */
  readonly bottomLeft: SearchAnchorMode;
  /**
   * 参考画布贴合右下侧
   * @since 0.49.0
   */
  readonly bottomRight: SearchAnchorMode;
  /**
   * 参考画布水平垂直居中
   * @since 0.49.0
   */
  readonly center: SearchAnchorMode;
}

/**
 * 搜索区域四边扩展比例（小数，如 `0.05` 表示 5%）
 * @since 0.64.0
 */
export interface SearchExpandRatio {
  /**
   * 左侧扩展比例（相对当前截图宽度）
   * @since 0.64.0
   */
  readonly left: number;
  /**
   * 上侧扩展比例（相对当前截图高度）
   * @since 0.64.0
   */
  readonly top: number;
  /**
   * 右侧扩展比例（相对当前截图宽度）
   * @since 0.64.0
   */
  readonly right: number;
  /**
   * 下侧扩展比例（相对当前截图高度）
   * @since 0.64.0
   */
  readonly bottom: number;
  /**
   * 四边比例是否均为有限非负数
   * @since 0.64.0
   */
  readonly isValid: boolean;
  /**
   * 比较是否相等
   * @param other 比较对象
   * @since 0.64.0
   */
  equals(other: SearchExpandRatio | unknown): boolean;
  /**
   * 返回哈希码
   * @since 0.64.0
   */
  getHashCode(): number;
  /**
   * 返回字符串表示
   * @since 0.64.0
   */
  toString(): string;
  /**
   * 解构四边扩展比例
   * @param left 左侧比例输出变量
   * @param top 上侧比例输出变量
   * @param right 右侧比例输出变量
   * @param bottom 下侧比例输出变量
   * @since 0.64.0
   */
  deconstruct(
    left: HostOut<number>,
    top: HostOut<number>,
    right: HostOut<number>,
    bottom: HostOut<number>
  ): void;
}

/**
 * 参考画布锚定搜索选项
 * @since 0.49.0
 */
export interface SearchOptions {
  /**
   * 宽高比不同时的画布锚定方式，默认 `auto`
   * @since 0.49.0
   */
  anchorMode: SearchAnchorMode;
  /**
   * 参考画布中的独立搜索框，默认 `null`（用 `referenceBoundingBox`）
   * @since 0.64.0
   */
  referenceSearchBox: Rect | null;
  /**
   * 额外扩展像素（`expandPercent` 有值时不生效），默认四周各 `10px`
   * @since 0.49.0
   */
  expandSize: Size | null;
  /**
   * 按当前截图尺寸的四边扩展比例（优先于 `expandSize`），默认 `null`
   * @since 0.64.0
   */
  expandPercent: SearchExpandRatio | null;
}
