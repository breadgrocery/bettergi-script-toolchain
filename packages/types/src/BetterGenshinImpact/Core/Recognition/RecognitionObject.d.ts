import type {
  ClrArray,
  ClrDictionary,
  ClrEnum,
  ClrHostType,
  ClrList
} from "../../../Microsoft/ClearScript";
import type { ColorConversionCodes, TemplateMatchModes } from "../../../OpenCvSharp/Enums";
import type { Rect, Scalar, Size } from "../../../OpenCvSharp/Geometry";
import type { Mat } from "../../../OpenCvSharp/Mat";
import type { Color } from "../../../System/Drawing/Color";
import type { Pen } from "../../../System/Drawing/Pen";
import type { SearchOptions } from "./SearchOptions";

/**
 * 识别类型枚举
 * @since 0.43.1
 */
export type RecognitionTypes = ClrEnum<"BetterGenshinImpact.Core.Recognition.RecognitionTypes">;

/**
 * 识别类型 HostType
 * @since 0.43.1
 */
export interface RecognitionTypesHost extends ClrHostType<RecognitionTypes> {
  /**
   * 无识别
   * @since 0.43.1
   */
  readonly none: RecognitionTypes;
  /**
   * 模板匹配
   * @since 0.43.1
   */
  readonly templateMatch: RecognitionTypes;
  /**
   * 颜色匹配
   * @since 0.43.1
   */
  readonly colorMatch: RecognitionTypes;
  /**
   * 文字识别并匹配
   * @since 0.43.1
   */
  readonly ocrMatch: RecognitionTypes;
  /**
   * 仅文字识别
   * @since 0.43.1
   */
  readonly ocr: RecognitionTypes;
  /**
   * 提取指定颜色后文字识别
   * @since 0.43.1
   */
  readonly colorRangeAndOcr: RecognitionTypes;
  /**
   * 目标检测
   * @since 0.43.1
   */
  readonly detect: RecognitionTypes;
}

/**
 * OCR 引擎类型枚举
 * @since 0.43.1
 */
export type OcrEngineTypes = ClrEnum<"BetterGenshinImpact.Core.Recognition.OcrEngineTypes">;

/**
 * OCR 引擎类型 HostType
 * @since 0.43.1
 */
export interface OcrEngineTypesHost extends ClrHostType<OcrEngineTypes> {
  /**
   * Paddle OCR 引擎
   * @since 0.43.1
   */
  readonly paddle: OcrEngineTypes;
  /**
   * Yas 专用 OCR 模型
   * @since 0.43.1
   */
  readonly yasModel: OcrEngineTypes;
  /**
   * Yap 专用 OCR 模型
   * @since 0.43.1
   */
  readonly yapModel: OcrEngineTypes;
}

/**
 * 识别对象，配置模板匹配、颜色匹配与 OCR 参数
 * @since 0.43.1
 */
export interface RecognitionObject {
  /**
   * 识别类型，默认 `None`
   * @since 0.43.1
   */
  recognitionType: RecognitionTypes;
  /**
   * 感兴趣区域，指定后仅在该区域内搜索
   * @since 0.43.1
   */
  regionOfInterest: Rect;
  /**
   * 识别对象名称，默认 `null`
   * @since 0.43.1
   */
  name: string | null;
  /**
   * 参考来源画布尺寸（如 1920×1080），默认 `null`
   * @since 0.63.0
   */
  referenceImageSize: Size | null;
  /**
   * 目标在参考画布中的位置与大小，默认 `null`
   * @since 0.63.0
   */
  referenceBoundingBox: Rect | null;
  /**
   * 参考画布锚定搜索选项，默认 `null`
   * @since 0.63.0
   */
  searchOptions: SearchOptions | null;
  /**
   * 彩色模板图，默认 `null`
   * @since 0.43.1
   */
  templateImageMat: Mat | null;
  /**
   * 灰度模板图，默认 `null`
   * @since 0.43.1
   */
  templateImageGreyMat: Mat | null;
  /**
   * 模板匹配阈值，默认 `0.8`
   * @since 0.43.1
   */
  threshold: number;
  /**
   * 是否使用 3 通道匹配，默认 `false`
   * @since 0.43.1
   */
  use3Channels: boolean;
  /**
   * 模板匹配算法，默认 `CCoeffNormed`
   * @since 0.43.1
   */
  templateMatchMode: TemplateMatchModes;
  /**
   * 是否启用模板遮罩忽略指定色，默认 `false`
   * @since 0.43.1
   */
  useMask: boolean;
  /**
   * 遮罩忽略色（`useMask` 为 `true` 时生效），默认绿色 `(0, 255, 0)`
   * @since 0.43.1
   */
  maskColor: Color;
  /**
   * 遮罩矩阵，默认 `null`
   * @since 0.43.1
   */
  maskMat: Mat | null;
  /**
   * 匹配成功时是否在遮罩绘制框（需设 `name`），默认 `false`
   * @since 0.43.1
   */
  drawOnWindow: boolean;
  /**
   * 绘制矩形框所用画笔，默认红色 `2px`
   * @since 0.43.1
   */
  drawOnWindowPen: Pen;
  /**
   * 多结果模板匹配最大数量，默认 `-1`（不限制）
   * @since 0.43.1
   */
  maxMatchCount: number;
  /**
   * 是否启用二值化后模板匹配，默认 `false`
   * @since 0.52.0
   */
  useBinaryMatch: boolean;
  /**
   * 二值化阈值，默认 `128`
   * @since 0.52.0
   */
  binaryThreshold: number;
  /**
   * 颜色匹配色彩空间转换码，默认 `BGR2RGB`
   * @since 0.43.1
   */
  colorConversionCode: ColorConversionCodes;
  /**
   * 颜色匹配下界
   * @since 0.43.1
   */
  lowerColor: Scalar;
  /**
   * 颜色匹配上界
   * @since 0.43.1
   */
  upperColor: Scalar;
  /**
   * 颜色匹配最少命中像素数，默认 `1`
   * @since 0.43.1
   */
  matchCount: number;
  /**
   * OCR 引擎，默认 `Paddle`
   * @since 0.43.1
   */
  ocrEngine: OcrEngineTypes;
  /**
   * OCR 纠错替换表，默认空字典
   * @since 0.43.1
   */
  replaceDictionary: ClrDictionary<string, ClrArray<string>>;
  /**
   * 全包含匹配文本列表（全部命中才成功），默认空列表
   * @since 0.43.1
   */
  allContainMatchText: ClrList<string>;
  /**
   * 任一包含匹配文本列表（任一命中即成功），默认空列表
   * @since 0.43.1
   */
  oneContainMatchText: ClrList<string>;
  /**
   * 正则匹配文本列表（全部命中才成功），默认空列表
   * @since 0.43.1
   */
  regexMatchText: ClrList<string>;
  /**
   * 多 OCR 结果的匹配目标文本，默认 `""`
   * @since 0.48.0
   */
  text: string;
  /**
   * 初始化灰度模板与遮罩矩阵并返回自身
   * @since 0.43.1
   */
  initTemplate(): RecognitionObject;
  /**
   * 克隆识别对象（`Mat` 与集合共享，`drawOnWindowPen` 与 `searchOptions` 新建副本）
   * @since 0.49.0
   */
  clone(): RecognitionObject;
}

/**
 * 识别对象 HostType
 * @since 0.43.1
 */
export interface RecognitionObjectHost extends ClrHostType<RecognitionObject> {
  /**
   * 创建空识别对象
   * @since 0.43.1
   */
  new (): RecognitionObject;
  /**
   * 对整幅画面执行 OCR 的预置识别对象
   * @since 0.43.1
   */
  ocrThis: RecognitionObject;
  /**
   * 创建模板匹配识别对象
   * @param mat 模板图
   * @since 0.48.0
   */
  templateMatch(mat: Mat): RecognitionObject;
  /**
   * 创建带遮罩的模板匹配识别对象
   * @param mat 模板图
   * @param useMask 是否启用遮罩
   * @param maskColor 遮罩忽略色，默认绿色 `(0, 255, 0)`
   * @since 0.48.0
   */
  templateMatch(mat: Mat, useMask: boolean, maskColor?: Color): RecognitionObject;
  /**
   * 创建限定感兴趣区域的模板匹配识别对象
   * @param mat 模板图
   * @param x 感兴趣区域 X
   * @param y 感兴趣区域 Y
   * @param w 感兴趣区域宽度
   * @param h 感兴趣区域高度
   * @since 0.48.0
   */
  templateMatch(mat: Mat, x: number, y: number, w: number, h: number): RecognitionObject;
  /**
   * 创建限定感兴趣区域的 OCR 识别对象
   * @param x 感兴趣区域 X
   * @param y 感兴趣区域 Y
   * @param w 感兴趣区域宽度
   * @param h 感兴趣区域高度
   * @since 0.43.1
   */
  ocr(x: number, y: number, w: number, h: number): RecognitionObject;
  /**
   * 创建限定感兴趣区域的 OCR 识别对象
   * @param rect 感兴趣区域矩形
   * @since 0.43.1
   */
  ocr(rect: Rect): RecognitionObject;
  /**
   * 创建 OCR 包含匹配识别对象
   * @param x 感兴趣区域 X
   * @param y 感兴趣区域 Y
   * @param w 感兴趣区域宽度
   * @param h 感兴趣区域高度
   * @param matchTexts 任一命中即成功的文本（变长参数）
   * @since 0.48.0
   */
  ocrMatch(x: number, y: number, w: number, h: number, ...matchTexts: string[]): RecognitionObject;
  /**
   * 创建 OCR 包含匹配识别对象（CLR 数组重载）
   * @param x 感兴趣区域 X
   * @param y 感兴趣区域 Y
   * @param w 感兴趣区域宽度
   * @param h 感兴趣区域高度
   * @param matchTexts 任一命中即成功的文本 CLR 数组
   * @since 0.48.0
   */
  ocrMatch(
    x: number,
    y: number,
    w: number,
    h: number,
    matchTexts: ClrArray<string>
  ): RecognitionObject;
}
