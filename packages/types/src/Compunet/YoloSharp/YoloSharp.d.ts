import type { ClrArray, ClrDisposable, ClrEnum } from "../../Microsoft/ClearScript";

/**
 * `Compunet.YoloSharp.Metadata.YoloTask` 枚举
 * @since 0.52.0
 */
export type YoloTask = ClrEnum<"Compunet.YoloSharp.Metadata.YoloTask">;

/**
 * `Compunet.YoloSharp.Metadata.YoloArchitecture` 枚举
 * @since 0.52.0
 */
export type YoloArchitecture = ClrEnum<"Compunet.YoloSharp.Metadata.YoloArchitecture">;

/**
 * YOLO 模型类别项
 * @since 0.52.0
 */
export interface YoloName {
  /**
   * 类别编号
   * @since 0.52.0
   */
  readonly id: number;
  /**
   * 类别名称
   * @since 0.52.0
   */
  readonly name: string;
}

/**
 * YOLO 推理配置对象
 * @since 0.52.0
 */
export interface YoloConfiguration {
  /**
   * 是否按图像 EXIF 方向自动旋转
   * @since 0.52.0
   */
  applyAutoOrient: boolean;
  /**
   * 置信度阈值（`0`–`1`）
   * @since 0.52.0
   */
  confidence: number;
  /**
   * 非极大值抑制 IoU 阈值（`0`–`1`）
   * @since 0.52.0
   */
  ioU: number;
  /**
   * 缩放输入图像时是否保持宽高比
   * @since 0.52.0
   */
  keepAspectRatio: boolean;
  /**
   * 是否禁用并行推理
   * @since 0.52.0
   */
  suppressParallelInference: boolean;
}

/**
 * YOLO 模型元数据
 * @since 0.52.0
 */
export interface YoloMetadata {
  /**
   * 模型架构类型
   * @since 0.52.0
   */
  readonly architecture: YoloArchitecture;
  /**
   * 模型作者
   * @since 0.52.0
   */
  readonly author: string;
  /**
   * 推理批大小
   * @since 0.52.0
   */
  readonly batchSize: number;
  /**
   * 模型描述
   * @since 0.52.0
   */
  readonly description: string;
  /**
   * 模型许可证
   * @since 0.52.0
   */
  readonly license: string;
  /**
   * 模型类别列表
   * @since 0.52.0
   */
  readonly names: ClrArray<YoloName>;
  /**
   * 模型任务类型
   * @since 0.52.0
   */
  readonly task: YoloTask;
  /**
   * 模型版本
   * @since 0.52.0
   */
  readonly version: string;
}

/**
 * `Compunet.YoloSharp.YoloPredictor` 底层预测器
 * @since 0.52.0
 */
export interface YoloPredictor extends ClrDisposable {
  /**
   * 当前推理配置
   * @since 0.52.0
   */
  readonly configuration: YoloConfiguration;
  /**
   * 已加载模型的元数据
   * @since 0.52.0
   */
  readonly metadata: YoloMetadata;
  /**
   * 释放底层 ONNX 推理会话资源
   * @since 0.52.0
   */
  dispose(): void;
}
