import type { ClrFunc, ClrHostType, ValueTuple2 } from "../../../../Microsoft/ClearScript";
import type { Size } from "../../../../OpenCvSharp/Geometry";
import type { Mat } from "../../../../OpenCvSharp/Mat";
import type { IMaskWindowDrawingBoard } from "../../../Core/Mask/MaskWindowDrawingModels";
import type { INodeConverter } from "./Converter/INodeConverter";
import type { ImageRegion } from "./ImageRegion";
import type { Region } from "./Region";

/**
 * 游戏截图区域，位于桌面坐标系中的游戏画面截图
 * @since 0.43.1
 */
export interface GameCaptureRegion extends ImageRegion {
  /**
   * 大于 1080P 时按比例缩放到 1080P 并返回新 `ImageRegion`（释放原截图）；不大于 1080P 时直接返回自身
   * @since 0.43.1
   */
  deriveTo1080P(): ImageRegion;
}

/**
 * 游戏截图区域 HostType
 * @since 0.43.1
 */
export interface GameCaptureRegionHost extends ClrHostType<GameCaptureRegion> {
  /**
   * 由截图矩阵构造游戏截图区域
   * @param mat 游戏窗口截图矩阵
   * @param initX 游戏窗口桌面横坐标
   * @param initY 游戏窗口桌面纵坐标
   * @param owner 父区域，默认 `null`（通常为桌面区域）
   * @param converter 到父区域的坐标转换器，默认 `null`
   * @param drawingBoard 遮罩窗口绘制入口，默认 `null`
   * @since 0.45.1
   */
  new (
    mat: Mat,
    initX: number,
    initY: number,
    owner?: Region | null,
    converter?: INodeConverter | null,
    drawingBoard?: IMaskWindowDrawingBoard | null
  ): GameCaptureRegion;
  /**
   * 在游戏截图区域维度点击
   * @deprecated JS 无法构造该委托，请改用 `gameRegion1080PPosClick` 或 `click`
   * @param posFunc 接收区域尺寸与 1080P 缩放比的坐标计算委托
   * @since 0.43.1
   */
  gameRegionClick(posFunc: ClrFunc<[size: Size, scale: number], ValueTuple2<number, number>>): void;
  /**
   * 在游戏截图区域维度移动鼠标
   * @deprecated JS 无法构造该委托，请改用 `gameRegion1080PPosMove` 或 `moveMouseTo`
   * @param posFunc 接收区域尺寸与 1080P 缩放比的坐标计算委托
   * @since 0.43.1
   */
  gameRegionMove(posFunc: ClrFunc<[size: Size, scale: number], ValueTuple2<number, number>>): void;
  /**
   * 在游戏截图区域维度按偏移移动鼠标
   * @deprecated JS 无法构造该委托，请改用 `moveMouseBy`
   * @param deltaFunc 接收区域尺寸与 1080P 缩放比的偏移计算委托
   * @since 0.43.1
   */
  gameRegionMoveBy(
    deltaFunc: ClrFunc<[size: Size, scale: number], ValueTuple2<number, number>>
  ): void;
  /**
   * 将 1080P 坐标换算到当前游戏截图区域并点击
   * @param cx 1080P 横坐标
   * @param cy 1080P 纵坐标
   * @since 0.43.1
   */
  gameRegion1080PPosClick(cx: number, cy: number): void;
  /**
   * 将 1080P 坐标换算到当前游戏截图区域并移动鼠标
   * @param cx 1080P 横坐标
   * @param cy 1080P 纵坐标
   * @since 0.43.1
   */
  gameRegion1080PPosMove(cx: number, cy: number): void;
}
