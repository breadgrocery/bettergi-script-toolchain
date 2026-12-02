// OpenCvSharp 4.11.0.20250507 generated declarations
import type { ClrHostType } from "../../Microsoft/ClearScript";
import type { Algorithm } from "../Core";
import type { Scalar } from "../Geometry";
import type { InputArrayLike, OutputArrayLike } from "../InputOutputArray";
import type { SVM } from "../ML";
import type { Mat } from "../Mat";

/** BRISQUE (Blind/Referenceless Image Spatial Quality Evaluator) is a No Reference Image Quality Assessment */
export interface QualityBRISQUE extends QualityBase {}
export interface QualityBRISQUEHost extends ClrHostType<QualityBRISQUE> {
  /**
   * Create an object which calculates quality
   * @param modelFilePath String which contains a path to the BRISQUE model data, eg
   * @param rangeFilePath String which contains a path to the BRISQUE range data, eg
   */
  create(modelFilePath: string, rangeFilePath: string): QualityBRISQUE;
  /**
   * Create an object which calculates quality
   * @param model cv::ml::SVM* which contains a loaded BRISQUE model
   * @param range cv::Mat which contains BRISQUE range data
   */
  create(model: SVM, range: Mat): QualityBRISQUE;
  /**
   * static method for computing quality
   * @param img image for which to compute quality
   * @param modelFilePath String which contains a path to the BRISQUE model data, eg
   * @param rangeFilePath cv::String which contains a path to the BRISQUE range data, eg
   */
  compute(img: InputArrayLike, modelFilePath: string, rangeFilePath: string): Scalar;
  /**
   * static method for computing image features used by the BRISQUE algorithm
   * @param img image (BGR(A) or grayscale) for which to compute features
   * @param features output row vector of features to cv::Mat or cv::UMat
   */
  computeFeatures(img: InputArrayLike, features: OutputArrayLike): void;
}

/** Quality Base Class */
export interface QualityBase extends Omit<Algorithm, "empty"> {
  /** Implements Algorithm::empty() */
  readonly empty: boolean;
  /**
   * Returns output quality map that was generated during computation, if supported by the algorithm
   * @param dst Destination array
   */
  getQualityMap(dst: OutputArrayLike): void;
  /**
   * Compute quality score per channel with the per-channel score in each element of the resulting cv::Scalar
   * @param img comparison image, or image to evaluate for no-reference quality algorithms
   */
  compute(img: InputArrayLike): Scalar;
  /** Implements Algorithm::clear() */
  clear(): void;
}
export interface QualityBaseHost extends ClrHostType<QualityBase> {}

/** Full reference GMSD algorithm */
export interface QualityGMSD extends QualityBase {}
export interface QualityGMSDHost extends ClrHostType<QualityGMSD> {
  /**
   * Create an object which calculates quality
   * @param ref input image to use as the source for comparison
   */
  create(ref: InputArrayLike): QualityGMSD;
  /**
   * static method for computing quality
   * @param ref Ref
   * @param cmp Cmp
   * @param qualityMap output quality map, or null
   */
  compute(ref: InputArrayLike, cmp: InputArrayLike, qualityMap: OutputArrayLike | null): Scalar;
}

/** Full reference mean square error algorithm https://en.wikipedia.org/wiki/Mean_squared_error */
export interface QualityMSE extends QualityBase {}
export interface QualityMSEHost extends ClrHostType<QualityMSE> {
  /**
   * Create an object which calculates quality
   * @param ref input image to use as the source for comparison
   */
  create(ref: InputArrayLike): QualityMSE;
  /**
   * static method for computing quality
   * @param ref Ref
   * @param cmp Cmp
   * @param qualityMap output quality map, or null
   */
  compute(ref: InputArrayLike, cmp: InputArrayLike, qualityMap: OutputArrayLike | null): Scalar;
}

/** Full reference peak signal to noise ratio */
export interface QualityPSNR extends QualityBase {
  /** get or set the maximum pixel value used for PSNR computation */
  maxPixelValue: number;
}
export interface QualityPSNRHost extends ClrHostType<QualityPSNR> {
  /**
   * Create an object which calculates quality
   * @param ref input image to use as the source for comparison
   * @param maxPixelValue maximum per-channel value for any individual pixel; eg 255 for uint8 image
   */
  create(ref: InputArrayLike, maxPixelValue?: number): QualityPSNR;
  /**
   * static method for computing quality
   * @param ref Ref
   * @param cmp Cmp
   * @param qualityMap output quality map, or null
   * @param maxPixelValue maximum per-channel value for any individual pixel; eg 255 for uint8 image
   */
  compute(
    ref: InputArrayLike,
    cmp: InputArrayLike,
    qualityMap: OutputArrayLike | null,
    maxPixelValue?: number
  ): Scalar;
}

/** Full reference structural similarity algorithm https://en.wikipedia.org/wiki/Structural_similarity */
export interface QualitySSIM extends QualityBase {}
export interface QualitySSIMHost extends ClrHostType<QualitySSIM> {
  /**
   * Create an object which calculates quality
   * @param ref input image to use as the source for comparison
   */
  create(ref: InputArrayLike): QualitySSIM;
  /**
   * static method for computing quality
   * @param ref Ref
   * @param cmp Cmp
   * @param qualityMap output quality map, or null
   */
  compute(ref: InputArrayLike, cmp: InputArrayLike, qualityMap: OutputArrayLike | null): Scalar;
}
