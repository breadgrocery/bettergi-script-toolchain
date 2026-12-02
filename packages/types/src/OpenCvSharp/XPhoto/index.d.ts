// OpenCvSharp 4.11.0.20250507 generated declarations
import type { ClrEnum, ClrHostType } from "../../Microsoft/ClearScript";
import type { Algorithm, Tonemap } from "../Core";
import type { ColorConversionCodes, NormTypes } from "../Enums";
import type { InputArrayLike, InputOutputArrayLike, OutputArrayLike } from "../InputOutputArray";
import type { Mat } from "../Mat";

/** BM3D algorithm steps */
export type Bm3dSteps = ClrEnum<"OpenCvSharp.XPhoto.Bm3dSteps">;
export interface Bm3dStepsHost extends ClrHostType<Bm3dSteps> {
  /** Execute all steps of the algorithm */
  readonly STEPALL: Bm3dSteps;
  /** Execute only first step of the algorithm */
  readonly STEP1: Bm3dSteps;
  /** Execute only second step of the algorithm */
  readonly STEP2: Bm3dSteps;
}

/** various inpainting algorithms */
export type InpaintTypes = ClrEnum<"OpenCvSharp.XPhoto.InpaintTypes">;
export interface InpaintTypesHost extends ClrHostType<InpaintTypes> {
  /** This algorithm searches for dominant correspondences(transformations) of image patches and tries to seamlessly */
  readonly SHIFTMAP: InpaintTypes;
  /** Performs Frequency Selective Reconstruction (FSR) */
  readonly FSR_BEST: InpaintTypes;
  /** See #INPAINT_FSR_BEST */
  readonly FSR_FAST: InpaintTypes;
}

/** BM3D transform types */
export type TransformTypes = ClrEnum<"OpenCvSharp.XPhoto.TransformTypes">;
export interface TransformTypesHost extends ClrHostType<TransformTypes> {
  /** Un-normalized Haar transform */
  readonly HAAR: TransformTypes;
}

/** cv::xphoto functions */
export interface CvXPhotoHost extends ClrHostType<unknown> {
  /**
   * Performs image denoising using the Block-Matching and 3D-filtering algorithm
   * @param src Input 8-bit or 16-bit 1-channel image
   * @param dstStep1 Output image of the first step of BM3D with the same size and type as src
   * @param dstStep2 Output image of the second step of BM3D with the same size and type as src
   * @param h Parameter regulating filter strength
   * @param templateWindowSize Size in pixels of the template patch that is used for block-matching
   * @param searchWindowSize Size in pixels of the window that is used to perform block-matching
   * @param blockMatchingStep1 Block matching threshold for the first step of BM3D (hard thresholding)
   * @param blockMatchingStep2 Block matching threshold for the second step of BM3D (Wiener filtering)
   * @param groupSize Maximum size of the 3D group for collaborative filtering
   * @param slidingStep Sliding step to process every next reference block
   * @param beta Kaiser window parameter that affects the sidelobe attenuation of the transform of
   * @param normType Norm used to calculate distance between blocks
   * @param step Step of BM3D to be executed
   * @param transformType Type of the orthogonal transform used in collaborative filtering step
   */
  bm3dDenoising(
    src: InputArrayLike,
    dstStep1: InputOutputArrayLike,
    dstStep2: OutputArrayLike,
    h?: number,
    templateWindowSize?: number,
    searchWindowSize?: number,
    blockMatchingStep1?: number,
    blockMatchingStep2?: number,
    groupSize?: number,
    slidingStep?: number,
    beta?: number,
    normType?: NormTypes,
    step?: Bm3dSteps,
    transformType?: TransformTypes
  ): void;
  /**
   * Performs image denoising using the Block-Matching and 3D-filtering algorithm
   * @param src Input 8-bit or 16-bit 1-channel image
   * @param dst Output image with the same size and type as src
   * @param h Parameter regulating filter strength
   * @param templateWindowSize Size in pixels of the template patch that is used for block-matching
   * @param searchWindowSize Size in pixels of the window that is used to perform block-matching
   * @param blockMatchingStep1 Block matching threshold for the first step of BM3D (hard thresholding)
   * @param blockMatchingStep2 Block matching threshold for the second step of BM3D (Wiener filtering)
   * @param groupSize Maximum size of the 3D group for collaborative filtering
   * @param slidingStep Sliding step to process every next reference block
   * @param beta Kaiser window parameter that affects the sidelobe attenuation of the transform of
   * @param normType Norm used to calculate distance between blocks
   * @param step Step of BM3D to be executed
   * @param transformType Type of the orthogonal transform used in collaborative filtering step
   */
  bm3dDenoising(
    src: InputArrayLike,
    dst: OutputArrayLike,
    h?: number,
    templateWindowSize?: number,
    searchWindowSize?: number,
    blockMatchingStep1?: number,
    blockMatchingStep2?: number,
    groupSize?: number,
    slidingStep?: number,
    beta?: number,
    normType?: NormTypes,
    step?: Bm3dSteps,
    transformType?: TransformTypes
  ): void;
  /**
   * The function implements simple dct-based denoising
   * @param src source image
   * @param dst destination image
   * @param sigma expected noise standard deviation
   * @param psize size of block side where dct is computed
   */
  dctDenoising(src: Mat, dst: Mat, sigma: number, psize?: number): void;
  /**
   * The function implements different single-image inpainting algorithms
   * @param src source image, it could be of any type and any number of channels from 1 to 4
   * @param mask mask (CV_8UC1), where non-zero pixels indicate valid image area
   * @param dst destination image
   * @param algorithm see OpenCvSharp.XPhoto.InpaintTypes
   */
  inpaint(src: Mat, mask: Mat, dst: Mat, algorithm: InpaintTypes): void;
  /**
   * oilPainting
   * @param src Input three-channel or one channel image (either CV_8UC3 or CV_8UC1)
   * @param dst Output image of the same size and type as src
   * @param size neighbouring size is 2-size+1
   * @param dynRatio image is divided by dynRatio before histogram processing
   * @param code color space conversion code(see ColorConversionCodes)
   */
  oilPainting(
    src: InputArrayLike,
    dst: OutputArrayLike,
    size: number,
    dynRatio: number,
    code?: ColorConversionCodes | null
  ): void;
  /**
   * Implements an efficient fixed-point approximation for applying channel gains
   * @param src Input three-channel image in the BGR color space (either CV_8UC3 or CV_16UC3)
   * @param dst Output image of the same size and type as src
   * @param gainB gain for the B channel
   * @param gainG gain for the G channel
   * @param gainR gain for the R channel
   */
  applyChannelGains(
    src: InputArrayLike,
    dst: OutputArrayLike,
    gainB: number,
    gainG: number,
    gainR: number
  ): void;
  /** Creates an instance of GrayworldWB */
  createGrayworldWB(): GrayworldWB;
  /**
   * Creates an instance of LearningBasedWB
   * @param model Path to a.yml file with the model
   */
  createLearningBasedWB(model: string | null): LearningBasedWB;
  /** Creates an instance of SimpleWB */
  createSimpleWB(): SimpleWB;
}

/** Gray-world white balance algorithm */
export interface GrayworldWB extends Omit<WhiteBalancer, "balanceWhite"> {
  /** Maximum saturation for a pixel to be included in the gray-world assumption */
  saturationThreshold: number;
  /**
   * Applies white balancing to the input image
   * @param src Input image
   * @param dst White balancing result
   */
  balanceWhite(src: InputArrayLike, dst: OutputArrayLike): void;
}
export interface GrayworldWBHost extends ClrHostType<GrayworldWB> {
  /** Creates an instance of GrayworldWB */
  create(): GrayworldWB;
}

/** More sophisticated learning-based automatic white balance algorithm */
export interface LearningBasedWB extends Omit<WhiteBalancer, "balanceWhite"> {
  /** Defines the size of one dimension of a three-dimensional RGB histogram that is used internally by */
  histBinNum: number;
  /** Maximum possible value of the input image (e.g. 255 for 8 bit images, 4095 for 12 bit images) */
  rangeMaxVal: number;
  /** Threshold that is used to determine saturated pixels, i.e. pixels where at least one of the channels exceeds */
  saturationThreshold: number;
  /**
   * Applies white balancing to the input image
   * @param src Input image
   * @param dst White balancing result
   */
  balanceWhite(src: InputArrayLike, dst: OutputArrayLike): void;
  /**
   * Implements the feature extraction part of the algorithm
   * @param src Input three-channel image (BGR color space is assumed)
   * @param dst An array of four (r,g) chromaticity tuples corresponding to the features listed above
   */
  extractSimpleFeatures(src: InputArrayLike, dst: OutputArrayLike): void;
}
export interface LearningBasedWBHost extends ClrHostType<LearningBasedWB> {
  /**
   * Creates an instance of LearningBasedWB
   * @param model Path to a.yml file with the model
   */
  create(model: string | null): LearningBasedWB;
}

/** A simple white balance algorithm that works by independently stretching each of the input image channels */
export interface SimpleWB extends Omit<WhiteBalancer, "balanceWhite"> {
  /** Input image range maximum value */
  inputMax: number;
  /** Input image range minimum value */
  inputMin: number;
  /** Output image range maximum value */
  outputMax: number;
  /** Output image range minimum value */
  outputMin: number;
  /** Percent of top/bottom values to ignore */
  p: number;
  /**
   * Applies white balancing to the input image
   * @param src Input image
   * @param dst White balancing result
   */
  balanceWhite(src: InputArrayLike, dst: OutputArrayLike): void;
}
export interface SimpleWBHost extends ClrHostType<SimpleWB> {
  /** Creates an instance of SimpleWB */
  create(): SimpleWB;
}

/** This algorithm decomposes image into two layers: base layer and detail layer using bilateral filter */
export interface TonemapDurand extends Tonemap {
  /** Gets or sets positive saturation enhancement value */
  saturation: number;
  /** Gets or sets resulting contrast on logarithmic scale, i. e. log(max / min), where max and min */
  contrast: number;
  /** Gets or sets bilateral filter sigma in coordinate space */
  sigmaSpace: number;
  /** Gets or sets bilateral filter sigma in color space */
  sigmaColor: number;
}
export interface TonemapDurandHost extends ClrHostType<TonemapDurand> {
  /**
   * Creates TonemapDurand object
   * @param gamma positive value for gamma correction
   * @param contrast resulting contrast on logarithmic scale, i. e. log(max / min), where max and min
   * @param saturation positive saturation enhancement value
   * @param sigmaSpace bilateral filter sigma in coordinate space
   * @param sigmaColor bilateral filter sigma in color space
   */
  create(
    gamma?: number,
    contrast?: number,
    saturation?: number,
    sigmaSpace?: number,
    sigmaColor?: number
  ): TonemapDurand;
}

/** The base class for auto white balance algorithms */
export interface WhiteBalancer extends Algorithm {
  /**
   * Applies white balancing to the input image
   * @param src Input image
   * @param dst White balancing result
   */
  balanceWhite(src: InputArrayLike, dst: OutputArrayLike): void;
}
export interface WhiteBalancerHost extends ClrHostType<WhiteBalancer> {}
