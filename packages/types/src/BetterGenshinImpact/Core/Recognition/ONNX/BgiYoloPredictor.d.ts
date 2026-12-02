import type { YoloPredictor } from "../../../../Compunet/YoloSharp/YoloSharp";
import type { ClrDictionary, ClrDisposable, ClrList } from "../../../../Microsoft/ClearScript";
import type { Rect } from "../../../../OpenCvSharp/Geometry";
import type { ImageRegion } from "../../../GameTask/Model/Area/ImageRegion";

/**
 * BetterGI 内部 YOLO 预测器封装
 * @since 0.52.0
 */
export interface BgiYoloPredictor extends ClrDisposable {
  /**
   * 底层 `YoloPredictor` 实例
   * @since 0.52.0
   */
  readonly predictor: YoloPredictor;
  /**
   * 对图像区域执行目标检测
   * @param region 待检测图像区域
   * @returns 类别名称到检测框列表的字典
   * @since 0.52.0
   */
  detect(region: ImageRegion): ClrDictionary<string, ClrList<Rect>>;
  /**
   * 释放推理会话与资源
   * @since 0.52.0
   */
  dispose(): void;
}
