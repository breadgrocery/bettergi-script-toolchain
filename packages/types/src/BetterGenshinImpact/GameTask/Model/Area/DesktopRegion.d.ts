import type { ClrHostType } from "../../../../Microsoft/ClearScript";
import type { Rect } from "../../../../OpenCvSharp/Geometry";
import type { Mat } from "../../../../OpenCvSharp/Mat";
import type { IMaskWindowDrawingBoard } from "../../../Core/Mask/MaskWindowDrawingModels";
import type { GameCaptureRegion } from "./GameCaptureRegion";
import type { Region } from "./Region";

/**
 * 桌面区域，无缩放的桌面屏幕坐标系
 * @since 0.43.1
 */
export interface DesktopRegion extends Region {
  /**
   * 在桌面坐标系点击指定矩形中心
   * @param x 桌面横坐标
   * @param y 桌面纵坐标
   * @param w 矩形宽度
   * @param h 矩形高度
   * @since 0.43.1
   */
  desktopRegionClick(x: number, y: number, w: number, h: number): void;
  /**
   * 在桌面坐标系移动鼠标到指定矩形中心
   * @param x 桌面横坐标
   * @param y 桌面纵坐标
   * @param w 矩形宽度
   * @param h 矩形高度
   * @since 0.43.1
   */
  desktopRegionMove(x: number, y: number, w: number, h: number): void;
  /**
   * 由截图矩阵派生游戏截图区域
   * @param captureMat 游戏窗口截图矩阵
   * @param x 游戏窗口桌面横坐标
   * @param y 游戏窗口桌面纵坐标
   * @since 0.45.1
   */
  derive(captureMat: Mat, x: number, y: number): GameCaptureRegion;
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
 * 桌面区域 HostType
 * @since 0.43.1
 */
export interface DesktopRegionHost extends ClrHostType<DesktopRegion> {
  /**
   * 按主屏幕工作区构造桌面区域
   * @since 0.52.0
   */
  new (): DesktopRegion;
  /**
   * 按指定桌面尺寸构造桌面区域
   * @param w 桌面宽度
   * @param h 桌面高度
   * @since 0.52.0
   */
  new (w: number, h: number): DesktopRegion;
  /**
   * 按主屏幕工作区与遮罩窗口绘制入口构造桌面区域（图像区域树的根）
   * @param drawingBoard 遮罩窗口绘制入口
   * @since 0.67.0
   */
  new (drawingBoard: IMaskWindowDrawingBoard | null): DesktopRegion;
  /**
   * 按桌面坐标点击（每次重算主屏幕工作区尺寸）
   * @param cx 桌面横坐标
   * @param cy 桌面纵坐标
   * @since 0.43.1
   */
  desktopRegionClick(cx: number, cy: number): void;
  /**
   * 按桌面坐标移动鼠标（每次重算主屏幕工作区尺寸）
   * @param cx 桌面横坐标
   * @param cy 桌面纵坐标
   * @since 0.43.1
   */
  desktopRegionMove(cx: number, cy: number): void;
  /**
   * 按桌面像素偏移相对移动鼠标
   * @param dx 水平偏移
   * @param dy 垂直偏移
   * @since 0.43.1
   */
  desktopRegionMoveBy(dx: number, dy: number): void;
}
