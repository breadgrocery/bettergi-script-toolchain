import type { ClrDisposable, ClrList } from "../../../../Microsoft/ClearScript";
import type { Region } from "../../../GameTask/Model/Area/Region";

/**
 * YOLO ONNX 推理配置（对应 `YoloConfiguration` 可写属性，键名忽略大小写）
 * @since 0.67.0
 */
export interface YoloDetectionOptions {
  /**
   * 置信度阈值，默认 `0.3`
   * @since 0.67.0
   */
  confidence?: number;
  /**
   * NMS 的 IoU 阈值，默认 `0.45`
   * @since 0.67.0
   */
  iou?: number;
  /**
   * 是否保持宽高比并留边，默认 `true`
   * @since 0.67.0
   */
  keepAspectRatio?: boolean;
  /**
   * 是否按图像方向标记校正，默认 `true`
   * @since 0.67.0
   */
  applyAutoOrient?: boolean;
  /**
   * 是否等待并发推理，默认 `false`
   * @since 0.67.0
   */
  suppressParallelInference?: boolean;
  [key: string]: unknown;
}

/**
 * YOLO ONNX 目标检测区域，继承 `Region` 并携带类别与置信度
 * @since 0.67.0
 */
export interface YoloRegion extends Region {
  /**
   * 类别 ID
   * @since 0.67.0
   */
  readonly id: number;
  /**
   * 类别名称
   * @since 0.67.0
   */
  readonly name: string;
  /**
   * 置信度
   * @since 0.67.0
   */
  readonly confidence: number;
}

/**
 * YOLO ONNX 图像分类结果
 * @since 0.67.0
 */
export interface YoloClassification {
  /**
   * 类别 ID
   * @since 0.67.0
   */
  readonly id: number;
  /**
   * 类别名称
   * @since 0.67.0
   */
  readonly name: string;
  /**
   * 置信度
   * @since 0.67.0
   */
  readonly confidence: number;
}

/**
 * 脚本用 YOLO ONNX 推理预测器
 * @since 0.67.0
 */
export interface ScriptYoloPredictor extends ClrDisposable {
  /**
   * 对当前游戏画面执行目标检测
   * @param options 单次覆盖推理配置，默认 `null`
   * @since 0.67.0
   */
  detect(options?: YoloDetectionOptions | null): ClrList<YoloRegion>;
  /**
   * 对当前游戏画面执行图像分类（按置信度降序）
   * @param options 单次覆盖推理配置，默认 `null`
   * @since 0.67.0
   */
  classify(options?: YoloDetectionOptions | null): ClrList<YoloClassification>;
  /**
   * 释放预测器占用的 ONNX 推理资源
   * @since 0.67.0
   */
  dispose(): void;
}

/**
 * YOLO ONNX 预测器工厂
 * @since 0.67.0
 */
export interface YoloPredictorFactory {
  /**
   * 创建基于 ONNX 模型的 YOLO 预测器
   * @param modelPath 相对脚本根目录的 `.onnx` 模型路径
   * @param options 基准推理配置，默认 `null`（用 `YoloConfiguration.Default`）
   * @since 0.67.0
   */
  createPredictor(modelPath: string, options?: YoloDetectionOptions | null): ScriptYoloPredictor;
}
