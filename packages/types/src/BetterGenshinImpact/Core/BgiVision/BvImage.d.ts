import type { ClrHostType } from "../../../Microsoft/ClearScript";
import type { Rect } from "../../../OpenCvSharp/Geometry";
import type { RecognitionObject } from "../Recognition/RecognitionObject";

/**
 * BgiVision 模板图像
 * @since 0.57.0
 */
export interface BvImage {
  /**
   * 对应的识别对象
   * @since 0.57.0
   */
  readonly recognitionObject: RecognitionObject;
  /**
   * 获取对应的识别对象
   * @since 0.57.0
   */
  toRecognitionObject(): RecognitionObject;
}

/**
 * BgiVision 模板图像 HostType
 * @since 0.57.0
 */
export interface BvImageHost extends ClrHostType<BvImage> {
  /**
   * 由内置模板资源路径创建图像
   * @param templateAssert 模板资源路径（`featureName:assertName`）
   * @param roi 感兴趣区域，默认全画面
   * @param threshold 模板匹配阈值，默认 `0.8`
   * @since 0.57.0
   */
  new (templateAssert: string, roi?: Rect, threshold?: number): BvImage;
}
