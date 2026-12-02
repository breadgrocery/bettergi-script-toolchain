import type { ClrDisposable, ClrHostType, ValueTuple2 } from "../../../../Microsoft/ClearScript";
import type { Rect } from "../../../../OpenCvSharp/Geometry";
import type { Pen } from "../../../../System/Drawing/Pen";
import type {
  IMaskWindowDrawingBoard,
  MaskWindowDrawingLine,
  MaskWindowDrawingRect
} from "../../../Core/Mask/MaskWindowDrawingModels";
import type { INodeConverter } from "./Converter/INodeConverter";
import type { ImageRegion } from "./ImageRegion";

/**
 * 区域基类，描述矩形或点，支持坐标转换、点击与遮罩绘制
 * @since 0.43.1
 */
export interface Region extends ClrDisposable {
  /**
   * 左上角横坐标
   * @since 0.43.1
   */
  x: number;
  /**
   * 左上角纵坐标
   * @since 0.43.1
   */
  y: number;
  /**
   * 宽度
   * @since 0.43.1
   */
  width: number;
  /**
   * 高度
   * @since 0.43.1
   */
  height: number;
  /**
   * 上边界纵坐标（与 `y` 同步）
   * @since 0.43.1
   */
  top: number;
  /**
   * 下边界纵坐标（`y + height`）
   * @since 0.43.1
   */
  readonly bottom: number;
  /**
   * 左边界横坐标（与 `x` 同步）
   * @since 0.43.1
   */
  left: number;
  /**
   * 右边界横坐标（`x + width`）
   * @since 0.43.1
   */
  readonly right: number;
  /**
   * OCR 识别结果文本，默认 `""`
   * @since 0.43.1
   */
  text: string;
  /**
   * 模板匹配得分（越大越相似）；非模板匹配结果为 `null`
   * @since 0.63.0
   */
  matchScore: number | null;
  /**
   * 上一层区域节点，根节点为 `null`
   * @since 0.43.1
   */
  readonly prev: Region | null;
  /**
   * 本区域到上一层节点的坐标转换器
   * @since 0.43.1
   */
  readonly prevConverter: INodeConverter | null;
  /**
   * 遮罩窗口绘制入口；子区域自动继承，不在图像区域树下时为空实现
   * @since 0.67.0
   */
  readonly drawingBoard: IMaskWindowDrawingBoard;
  /**
   * 后台点击本区域中心
   * @since 0.43.1
   */
  backgroundClick(): void;
  /**
   * 点击本区域中心
   * @returns 当前区域
   * @since 0.43.1
   */
  click(): Region;
  /**
   * 双击本区域中心
   * @returns 当前区域
   * @since 0.48.0
   */
  doubleClick(): Region;
  /**
   * 点击本区域内指定位置（整数或浮点坐标）
   * @param x 相对横坐标
   * @param y 相对纵坐标
   * @since 0.43.1
   */
  clickTo(x: number, y: number): void;
  /**
   * 点击本区域内指定矩形的中心
   * @param x 相对横坐标
   * @param y 相对纵坐标
   * @param w 矩形宽度
   * @param h 矩形高度
   * @since 0.43.1
   */
  clickTo(x: number, y: number, w: number, h: number): void;
  /**
   * 移动鼠标到本区域中心
   * @since 0.43.1
   */
  move(): void;
  /**
   * 移动鼠标到本区域内指定位置
   * @param x 相对横坐标
   * @param y 相对纵坐标
   * @since 0.43.1
   */
  moveTo(x: number, y: number): void;
  /**
   * 移动鼠标到本区域内指定矩形的中心
   * @param x 相对横坐标
   * @param y 相对纵坐标
   * @param w 矩形宽度
   * @param h 矩形高度
   * @since 0.43.1
   */
  moveTo(x: number, y: number, w: number, h: number): void;
  /**
   * 直接在遮罩窗口绘制本区域
   * @param name 绘制分组名
   * @param pen 线条样式，默认 `null`（使用默认样式）
   * @since 0.43.1
   */
  drawSelf(name: string, pen?: Pen | null): void;
  /**
   * 直接在遮罩窗口绘制当前区域下的指定矩形
   * @param x 相对横坐标
   * @param y 相对纵坐标
   * @param w 矩形宽度
   * @param h 矩形高度
   * @param name 绘制分组名
   * @param pen 线条样式，默认 `null`（使用默认样式）
   * @since 0.43.1
   */
  drawRect(x: number, y: number, w: number, h: number, name: string, pen?: Pen | null): void;
  /**
   * 直接在遮罩窗口绘制当前区域下的指定矩形
   * @param rect 相对矩形
   * @param name 绘制分组名
   * @param pen 线条样式，默认 `null`（使用默认样式）
   * @since 0.43.1
   */
  drawRect(rect: Rect, name: string, pen?: Pen | null): void;
  /**
   * 转换本区域到遮罩窗口绘制矩形
   * @param pen 线条样式，默认 `null`（使用默认样式）
   * @since 0.67.0
   */
  selfToMaskWindowDrawingRect(pen?: Pen | null): MaskWindowDrawingRect;
  /**
   * 转换指定矩形到遮罩窗口绘制矩形
   * @param rect 相对矩形
   * @param pen 线条样式，默认 `null`（使用默认样式）
   * @since 0.67.0
   */
  toMaskWindowDrawingRect(rect: Rect, pen?: Pen | null): MaskWindowDrawingRect;
  /**
   * 转换指定矩形到遮罩窗口绘制矩形（坐标为游戏截图区域物理像素）
   * @param x 相对横坐标
   * @param y 相对纵坐标
   * @param w 矩形宽度
   * @param h 矩形高度
   * @param pen 线条样式，默认 `null`（使用默认样式）
   * @since 0.67.0
   */
  toMaskWindowDrawingRect(
    x: number,
    y: number,
    w: number,
    h: number,
    pen?: Pen | null
  ): MaskWindowDrawingRect;
  /**
   * 转换指定直线到遮罩窗口绘制直线（坐标为游戏截图区域物理像素）
   * @param x1 起点相对横坐标
   * @param y1 起点相对纵坐标
   * @param x2 终点相对横坐标
   * @param y2 终点相对纵坐标
   * @param pen 线条样式，默认 `null`（使用默认样式）
   * @since 0.67.0
   */
  toMaskWindowDrawingLine(
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    pen?: Pen | null
  ): MaskWindowDrawingLine;
  /**
   * 在遮罩窗口绘制当前区域下的指定直线
   * @param x1 起点相对横坐标
   * @param y1 起点相对纵坐标
   * @param x2 终点相对横坐标
   * @param y2 终点相对纵坐标
   * @param name 绘制分组名
   * @param pen 线条样式，默认 `null`（使用默认样式）
   * @since 0.43.1
   */
  drawLine(x1: number, y1: number, x2: number, y2: number, name: string, pen?: Pen | null): void;
  /**
   * 将本区域坐标转换到游戏截图区域
   * @since 0.43.1
   */
  convertSelfPositionToGameCaptureRegion(): Rect;
  /**
   * 将相对矩形转换到游戏截图区域坐标
   * @param x 相对横坐标
   * @param y 相对纵坐标
   * @param w 矩形宽度
   * @param h 矩形高度
   * @since 0.43.1
   */
  convertPositionToGameCaptureRegion(x: number, y: number, w: number, h: number): Rect;
  /**
   * 将相对点转换到游戏截图区域坐标
   * @param x 相对横坐标
   * @param y 相对纵坐标
   * @returns `(x, y)` 坐标元组（通过 `item1`/`item2` 访问）
   * @since 0.43.1
   */
  convertPositionToGameCaptureRegion(x: number, y: number): ValueTuple2<number, number>;
  /**
   * 将相对点转换到桌面区域坐标
   * @param x 相对横坐标
   * @param y 相对纵坐标
   * @returns `(x, y)` 坐标元组（通过 `item1`/`item2` 访问）
   * @since 0.43.1
   */
  convertPositionToDesktopRegion(x: number, y: number): ValueTuple2<number, number>;
  /**
   * 导出为 OpenCV 矩形
   * @since 0.43.1
   */
  toRect(): Rect;
  /**
   * 派生为图像区域；自身已是 `ImageRegion` 时返回自身，否则返回新裁剪实例（需 `dispose()`）
   * @since 0.43.1
   */
  toImageRegion(): ImageRegion;
  /**
   * 检查是否为空区域（`x/y/width/height` 均为 `0`）
   * @since 0.43.1
   */
  isEmpty(): boolean;
  /**
   * 检查区域是否非空
   * @since 0.43.1
   */
  isExist(): boolean;
  /**
   * 释放资源
   * @since 0.43.1
   */
  dispose(): void;
  /**
   * 派生点类型子区域
   * @param x 相对横坐标
   * @param y 相对纵坐标
   * @since 0.43.1
   */
  derive(x: number, y: number): Region;
  /**
   * 派生矩形类型子区域
   * @param x 相对横坐标
   * @param y 相对纵坐标
   * @param w 矩形宽度
   * @param h 矩形高度
   * @since 0.43.1
   */
  derive(x: number, y: number, w: number, h: number): Region;
  /**
   * 派生矩形类型子区域
   * @param rect 相对矩形
   * @since 0.43.1
   */
  derive(rect: Rect): Region;
}

/**
 * 区域 HostType
 * @since 0.43.1
 */
export interface RegionHost extends ClrHostType<Region> {
  /**
   * 构造空区域
   * @since 0.43.1
   */
  new (): Region;
  /**
   * 按坐标与尺寸构造区域
   * @param x 左上角横坐标
   * @param y 左上角纵坐标
   * @param width 宽度
   * @param height 高度
   * @param owner 父区域，默认 `null`
   * @param converter 到父区域的坐标转换器，默认 `null`
   * @param drawingBoard 遮罩窗口绘制入口，默认 `null`
   * @since 0.43.1
   */
  new (
    x: number,
    y: number,
    width: number,
    height: number,
    owner?: Region | null,
    converter?: INodeConverter | null,
    drawingBoard?: IMaskWindowDrawingBoard | null
  ): Region;
  /**
   * 按 OpenCV 矩形构造区域
   * @param rect 矩形
   * @param owner 父区域，默认 `null`
   * @param converter 到父区域的坐标转换器，默认 `null`
   * @since 0.43.1
   */
  new (rect: Rect, owner?: Region | null, converter?: INodeConverter | null): Region;
}
