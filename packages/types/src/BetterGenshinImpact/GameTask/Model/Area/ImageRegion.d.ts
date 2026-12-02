import type { ClrAction, ClrHostType, ClrList } from "../../../../Microsoft/ClearScript";
import type { Rect } from "../../../../OpenCvSharp/Geometry";
import type { Mat } from "../../../../OpenCvSharp/Mat";
import type { ImageSharpImage } from "../../../../SixLabors/ImageSharp/Image";
import type { IMaskWindowDrawingBoard } from "../../../Core/Mask/MaskWindowDrawingModels";
import type { RecognitionObject } from "../../../Core/Recognition/RecognitionObject";
import type { INodeConverter } from "./Converter/INodeConverter";
import type { Region } from "./Region";

/**
 * 图像区域，持有像素矩阵，支持模板匹配、OCR 与裁剪
 * @since 0.43.1
 */
export interface ImageRegion extends Region {
  /**
   * 源图像矩阵（BGR/BGRA）
   * @since 0.43.1
   */
  readonly srcMat: Mat;
  /**
   * 惰性缓存的灰度图像矩阵
   * @since 0.46.0
   */
  readonly cacheGreyMat: Mat;
  /**
   * 惰性缓存的 ImageSharp `Image<Rgb24>` 图像
   * @since 0.43.1
   */
  readonly cacheImage: ImageSharpImage;
  /**
   * 按坐标与宽高裁剪派生图像区域（自动裁剪至图像边界）
   * @param x 相对横坐标
   * @param y 相对纵坐标
   * @param w 裁剪宽度
   * @param h 裁剪高度
   * @since 0.43.1
   */
  deriveCrop(x: number, y: number, w: number, h: number): ImageRegion;
  /**
   * 按矩形裁剪派生图像区域
   * @param rect 相对裁剪矩形
   * @since 0.43.1
   */
  deriveCrop(rect: Rect): ImageRegion;
  /**
   * 查找最优识别对象；支持 `TemplateMatch`、`OcrMatch`、`Ocr` 与 `ColorRangeAndOcr`
   * @param ro 识别对象
   * @param successAction 匹配成功时的回调委托，默认 `null`
   * @param failAction 匹配失败时的回调委托，默认 `null`
   * @returns 最优结果区域；未找到时为空区域
   * @since 0.43.1
   */
  find(
    ro: RecognitionObject,
    successAction?: ClrAction<[region: Region]> | null,
    failAction?: ClrAction<[]> | null
  ): Region;
  /**
   * 查找全部识别结果；仅支持 `TemplateMatch` 与 `Ocr`
   * @param ro 识别对象
   * @param successAction 匹配成功时的回调委托，默认 `null`
   * @param failAction 匹配失败时的回调委托，默认 `null`
   * @returns 匹配结果区域列表
   * @since 0.43.1
   */
  findMulti(
    ro: RecognitionObject,
    successAction?: ClrAction<[regions: ClrList<Region>]> | null,
    failAction?: ClrAction<[]> | null
  ): ClrList<Region>;
  /**
   * 释放当前图像区域及缓存矩阵
   * @since 0.43.1
   */
  dispose(): void;
}

/**
 * 图像区域 HostType
 * @since 0.43.1
 */
export interface ImageRegionHost extends ClrHostType<ImageRegion> {
  /**
   * 由图像矩阵构造图像区域
   * @param mat 源图像矩阵
   * @param x 父坐标系横坐标
   * @param y 父坐标系纵坐标
   * @param owner 父区域，默认 `null`
   * @param converter 到父区域的坐标转换器，默认 `null`
   * @param drawingBoard 遮罩窗口绘制入口，默认 `null`
   * @since 0.45.1
   */
  new (
    mat: Mat,
    x: number,
    y: number,
    owner?: Region | null,
    converter?: INodeConverter | null,
    drawingBoard?: IMaskWindowDrawingBoard | null
  ): ImageRegion;
}
