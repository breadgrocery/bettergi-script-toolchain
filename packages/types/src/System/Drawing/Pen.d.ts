import type { ClrArray, ClrDisposable, ClrEnum, ClrObject } from "../../Microsoft/ClearScript";
import type { Color } from "./Color";

/** CLR `System.Drawing.Drawing2D.DashCap` 枚举值 */
export type DashCap = ClrEnum<"System.Drawing.Drawing2D.DashCap">;

/** CLR `System.Drawing.Drawing2D.DashStyle` 枚举值 */
export type DashStyle = ClrEnum<"System.Drawing.Drawing2D.DashStyle">;

/** CLR `System.Drawing.Drawing2D.LineCap` 枚举值 */
export type LineCap = ClrEnum<"System.Drawing.Drawing2D.LineCap">;

/** CLR `System.Drawing.Drawing2D.LineJoin` 枚举值 */
export type LineJoin = ClrEnum<"System.Drawing.Drawing2D.LineJoin">;

/** CLR `System.Drawing.Drawing2D.MatrixOrder` 枚举值 */
export type MatrixOrder = ClrEnum<"System.Drawing.Drawing2D.MatrixOrder">;

/** CLR `System.Drawing.Drawing2D.PenAlignment` 枚举值 */
export type PenAlignment = ClrEnum<"System.Drawing.Drawing2D.PenAlignment">;

/** CLR `System.Drawing.Drawing2D.PenType` 枚举值 */
export type PenType = ClrEnum<"System.Drawing.Drawing2D.PenType">;

/** CLR `System.Drawing.Brush` 轻量截断接口 */
export interface DrawingBrush extends ClrObject, ClrDisposable {
  clone(): unknown;
}

/** CLR `System.Drawing.Drawing2D.CustomLineCap` 轻量截断接口 */
export interface DrawingCustomLineCap extends ClrObject, ClrDisposable {
  baseCap: LineCap;
  baseInset: number;
  strokeJoin: LineJoin;
  widthScale: number;
  clone(): unknown;
}

/** CLR `System.Drawing.Drawing2D.Matrix` 轻量截断接口 */
export interface DrawingMatrix extends ClrObject, ClrDisposable {
  readonly elements: ClrArray<number>;
  readonly isIdentity: boolean;
  readonly isInvertible: boolean;
  readonly offsetX: number;
  readonly offsetY: number;
  clone(): DrawingMatrix;
  invert(): void;
  reset(): void;
  /**
   * 旋转变换矩阵
   * @param angle 顺时针旋转角度（度）
   * @param order 矩阵乘法顺序
   */
  rotate(angle: number, order?: MatrixOrder): void;
  /**
   * 缩放变换矩阵
   * @param scaleX X 轴缩放比例
   * @param scaleY Y 轴缩放比例
   * @param order 矩阵乘法顺序
   */
  scale(scaleX: number, scaleY: number, order?: MatrixOrder): void;
  /**
   * 平移变换矩阵
   * @param offsetX X 轴偏移量
   * @param offsetY Y 轴偏移量
   * @param order 矩阵乘法顺序
   */
  translate(offsetX: number, offsetY: number, order?: MatrixOrder): void;
}

/** CLR `System.Drawing.Size` 轻量结构 */
export interface DrawingSize extends ClrObject {
  width: number;
  height: number;
  readonly isEmpty: boolean;
}

/** CLR `System.Drawing.Point` 轻量结构 */
export interface DrawingPoint extends ClrObject {
  x: number;
  y: number;
  readonly isEmpty: boolean;
  /**
   * 平移坐标
   * @param dx X 轴偏移量
   * @param dy Y 轴偏移量
   */
  offset(dx: number, dy: number): void;
}

/** CLR `System.Drawing.Rectangle` 轻量结构 */
export interface DrawingRectangle extends ClrObject {
  x: number;
  y: number;
  width: number;
  height: number;
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
  readonly isEmpty: boolean;
  location: DrawingPoint;
  size: DrawingSize;
}

/**
 * CLR `System.Drawing.Pen` 实例
 * @since 0.63.0
 */
export interface Pen extends ClrObject, ClrDisposable {
  alignment: PenAlignment;
  brush: DrawingBrush;
  color: Color;
  compoundArray: ClrArray<number>;
  customEndCap: DrawingCustomLineCap;
  customStartCap: DrawingCustomLineCap;
  dashCap: DashCap;
  dashOffset: number;
  dashPattern: ClrArray<number>;
  dashStyle: DashStyle;
  endCap: LineCap;
  lineJoin: LineJoin;
  miterLimit: number;
  readonly penType: PenType;
  startCap: LineCap;
  transform: DrawingMatrix;
  width: number;
  clone(): unknown;
  /**
   * 将画笔几何变换与指定矩阵相乘
   * @param matrix 变换矩阵
   * @param order 矩阵乘法顺序
   */
  multiplyTransform(matrix: DrawingMatrix, order?: MatrixOrder): void;
  resetTransform(): void;
  /**
   * 旋转画笔几何变换
   * @param angle 旋转角度（度）
   * @param order 矩阵乘法顺序
   */
  rotateTransform(angle: number, order?: MatrixOrder): void;
  /**
   * 缩放画笔几何变换
   * @param sx X 轴缩放比例
   * @param sy Y 轴缩放比例
   * @param order 矩阵乘法顺序
   */
  scaleTransform(sx: number, sy: number, order?: MatrixOrder): void;
  /**
   * 设置线条起止端帽与虚线端帽样式
   * @param startCap 起始端帽样式
   * @param endCap 结束端帽样式
   * @param dashCap 虚线端帽样式
   */
  setLineCap(startCap: LineCap, endCap: LineCap, dashCap: DashCap): void;
  /**
   * 平移画笔几何变换
   * @param dx X 轴偏移量
   * @param dy Y 轴偏移量
   * @param order 矩阵乘法顺序
   */
  translateTransform(dx: number, dy: number, order?: MatrixOrder): void;
}

/**
 * `System.Drawing.Pen` 宿主构造函数
 * @since 0.63.0
 */
export interface PenConstructor {
  /**
   * 按颜色创建画笔
   * @param color 画笔颜色
   * @param width 画笔宽度，默认 `1`
   */
  new (color: Color, width?: number): Pen;
  /**
   * 按画刷创建画笔
   * @param brush 画刷对象
   * @param width 画笔宽度，默认 `1`
   */
  new (brush: DrawingBrush, width?: number): Pen;
}
