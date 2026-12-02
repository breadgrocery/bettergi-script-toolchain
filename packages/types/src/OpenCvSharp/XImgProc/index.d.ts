// OpenCvSharp 4.11.0.20250507 generated declarations
import type {
  ClrArray,
  ClrArray2D,
  ClrEnum,
  ClrEnumerable,
  ClrHostType,
  HostOut
} from "../../Microsoft/ClearScript";
import type { Algorithm } from "../Core";
import type { BorderTypes, DftFlags, MorphShapes, MorphTypes, ThresholdTypes } from "../Enums";
import type { Point, Point3i, Rect, Scalar, Size } from "../Geometry";
import type { InputArrayLike, InputOutputArrayLike, OutputArrayLike } from "../InputOutputArray";
import type { Mat, MatTypeLike } from "../Mat";
import type { Vec4f, Vec4i } from "../Vec";
import type {
  SelectiveSearchSegmentationStrategy,
  SelectiveSearchSegmentationStrategyColor,
  SelectiveSearchSegmentationStrategyFill,
  SelectiveSearchSegmentationStrategyMultiple,
  SelectiveSearchSegmentationStrategySize,
  SelectiveSearchSegmentationStrategyTexture
} from "./Segmentation";

/** Specifies the part of Hough space to calculate */
export type AngleRangeOption = ClrEnum<"OpenCvSharp.XImgProc.AngleRangeOption">;
export interface AngleRangeOptionHost extends ClrHostType<AngleRangeOption> {
  /** Vertical primarily direction and clockwise angle changes */
  readonly ARO_0_45: AngleRangeOption;
  /** Horizontal primarily direction and counterclockwise angle changes */
  readonly ARO_45_90: AngleRangeOption;
  /** Horizontal primarily direction and clockwise angle changes */
  readonly ARO_90_135: AngleRangeOption;
  /** Vertical primarily direction and counterclockwise angle changes */
  readonly ARO_315_0: AngleRangeOption;
  /** Vertical primarily direction */
  readonly ARO_315_45: AngleRangeOption;
  /** Horizontal primarily direction */
  readonly ARO_45_135: AngleRangeOption;
  /** Full set of directions */
  readonly ARO_315_135: AngleRangeOption;
  /** 90 +/- atan(0.5), interval approximately from 64.5 to 116.5 degrees */
  readonly ARO_CTR_HOR: AngleRangeOption;
  /** +/- atan(0.5), interval approximately from 333.5(-26.5) to 26.5 degrees It is used for calculating Fast Hough */
  readonly ARO_CTR_VER: AngleRangeOption;
}

/** one form three modes DTF_NC */
export type EdgeAwareFiltersList = ClrEnum<"OpenCvSharp.XImgProc.EdgeAwareFiltersList">;
export interface EdgeAwareFiltersListHost extends ClrHostType<EdgeAwareFiltersList> {
  readonly DTF_NC: EdgeAwareFiltersList;
  readonly DTF_IC: EdgeAwareFiltersList;
  readonly DTF_RF: EdgeAwareFiltersList;
  readonly GUIDED_FILTER: EdgeAwareFiltersList;
  readonly AM_FILTER: EdgeAwareFiltersList;
}

/** Specifies to do or not to do skewing of Hough transform image */
export type HoughDeskewOption = ClrEnum<"OpenCvSharp.XImgProc.HoughDeskewOption">;
export interface HoughDeskewOptionHost extends ClrHostType<HoughDeskewOption> {
  /** Use raw cyclic image */
  readonly RAW: HoughDeskewOption;
  /** Prepare deskewed image */
  readonly DESKEW: HoughDeskewOption;
}

/** Specifies binary operations */
export type HoughOP = ClrEnum<"OpenCvSharp.XImgProc.HoughOP">;
export interface HoughOPHost extends ClrHostType<HoughOP> {
  /** Binary minimum operation */
  readonly FHT_MIN: HoughOP;
  /** Binary maximum operation */
  readonly FHT_MAX: HoughOP;
  /** Binary addition operation */
  readonly FHT_ADD: HoughOP;
  /** Binary average operation */
  readonly FHT_AVE: HoughOP;
}

/** Specifies the binarization method to use in cv::ximgproc::niBlackThreshold */
export type LocalBinarizationMethods = ClrEnum<"OpenCvSharp.XImgProc.LocalBinarizationMethods">;
export interface LocalBinarizationMethodsHost extends ClrHostType<LocalBinarizationMethods> {
  /** Classic Niblack binarization */
  readonly niblack: LocalBinarizationMethods;
  /** Sauvola's technique */
  readonly sauvola: LocalBinarizationMethods;
  /** Wolf's technique */
  readonly wolf: LocalBinarizationMethods;
  /** NICK technique */
  readonly nick: LocalBinarizationMethods;
}

/** Specifies the degree of rules validation */
export type RulesOption = ClrEnum<"OpenCvSharp.XImgProc.RulesOption">;
export interface RulesOptionHost extends ClrHostType<RulesOption> {
  /** Validate each rule in a proper way */
  readonly STRICT: RulesOption;
  /** Skip validations of image borders */
  readonly IGNORE_BORDERS: RulesOption;
}

/** The algorithm variant to use for SuperpixelSLIC: SLIC segments image using a desired region_size */
export type SLICType = ClrEnum<"OpenCvSharp.XImgProc.SLICType">;
export interface SLICTypeHost extends ClrHostType<SLICType> {
  /** SLIC(Simple Linear Iterative Clustering) clusters pixels using pixel channels and image plane space */
  readonly SLIC: SLICType;
  /** SLICO stands for "Zero parameter SLIC" and it is an optimization of baseline SLIC described in */
  readonly SLICO: SLICType;
  /** MSLIC stands for "Manifold SLIC" and it is an optimization of baseline SLIC described in */
  readonly MSLIC: SLICType;
}

/** thinning algorithm */
export type ThinningTypes = ClrEnum<"OpenCvSharp.XImgProc.ThinningTypes">;
export interface ThinningTypesHost extends ClrHostType<ThinningTypes> {
  /** Thinning technique of Zhang-Suen */
  readonly ZHANGSUEN: ThinningTypes;
  /** Thinning technique of Guo-Hall */
  readonly GUOHALL: ThinningTypes;
}

/** Specifies weight types of weighted median filter */
export type WMFWeightType = ClrEnum<"OpenCvSharp.XImgProc.WMFWeightType">;
export interface WMFWeightTypeHost extends ClrHostType<WMFWeightType> {
  readonly EXP: WMFWeightType;
  /** `(|I1-I2|+sigma)^-1` */
  readonly IV1: WMFWeightType;
  /** `(|I1-I2|^2+sigma^2)^-1` */
  readonly IV2: WMFWeightType;
  /** `dot(I1,I2)/(|I1|*|I2|)` */
  readonly COS: WMFWeightType;
  readonly JAC: WMFWeightType;
  /** unweighted */
  readonly OFF: WMFWeightType;
}

/** Interface for Adaptive Manifold Filter realizations */
export interface AdaptiveManifoldFilter extends Algorithm {
  sigmaS: number;
  sigmaR: number;
  treeHeight: number;
  pcaIterations: number;
  adjustOutliers: boolean;
  useRNG: boolean;
  /**
   * Apply high-dimensional filtering using adaptive manifolds
   * @param src filtering image with any numbers of channels
   * @param dst output image
   * @param joint optional joint (also called as guided) image with any numbers of channels
   */
  filter(src: InputArrayLike, dst: OutputArrayLike, joint?: InputArrayLike | null): void;
}
export interface AdaptiveManifoldFilterHost extends ClrHostType<AdaptiveManifoldFilter> {
  /**
   * Factory method, create instance of AdaptiveManifoldFilter and produce some initialization routines
   * @param sigmaS spatial standard deviation
   * @param sigmaR color space standard deviation
   * @param adjustOutliers optional, specify perform outliers adjust operation or not, (Eq
   */
  create(sigmaS: number, sigmaR: number, adjustOutliers?: boolean): AdaptiveManifoldFilter;
}

/** cv::ximgproc functions */
export interface CvXImgProcHost extends ClrHostType<unknown> {
  /**
   * Applies Niblack thresholding to input image
   * @param src Source 8-bit single-channel image
   * @param dst Destination image of the same size and the same type as src
   * @param maxValue Non-zero value assigned to the pixels for which the condition is satisfied
   * @param type Thresholding type, see cv::ThresholdTypes
   * @param blockSize Size of a pixel neighborhood that is used to calculate a threshold value for the pixel: 3
   * @param k The user-adjustable parameter used by Niblack and inspired techniques.For Niblack
   * @param binarizationMethod Binarization method to use
   * @param r The user-adjustable parameter used by Sauvola's technique
   */
  niblackThreshold(
    src: InputArrayLike,
    dst: OutputArrayLike,
    maxValue: number,
    type: ThresholdTypes,
    blockSize: number,
    k: number,
    binarizationMethod?: LocalBinarizationMethods,
    r?: number
  ): void;
  /**
   * Applies a binary blob thinning operation, to achieve a skeletization of the input image
   * @param src Source 8-bit single-channel image, containing binary blobs
   * @param dst Destination image of the same size and the same type as src
   * @param thinningType Value that defines which thinning algorithm should be used
   */
  thinning(src: InputArrayLike, dst: OutputArrayLike, thinningType?: ThinningTypes): void;
  /**
   * Performs anisotropic diffusian on an image
   * @param src Grayscale Source image
   * @param dst Destination image of the same size and the same number of channels as src
   * @param alpha The amount of time to step forward by on each iteration (normally, it's between 0 and 1)
   * @param k sensitivity to the edges
   * @param niters The number of iterations
   */
  anisotropicDiffusion(
    src: InputArrayLike,
    dst: OutputArrayLike,
    alpha: number,
    k: number,
    niters: number
  ): void;
  /**
   * @param original Original
   * @param edgeView Edge view
   * @param contrast Contrast
   * @param shortRange Short range
   * @param longRange Long range
   */
  brightEdges(
    original: Mat,
    edgeView: Mat,
    contrast?: number,
    shortRange?: number,
    longRange?: number
  ): void;
  /**
   * creates a quaternion image
   * @param img Source 8-bit, 32-bit or 64-bit image, with 3-channel image
   * @param qimg result CV_64FC4 a quaternion image( 4 chanels zero channel and B,G,R)
   */
  createQuaternionImage(img: InputArrayLike, qimg: OutputArrayLike): void;
  /**
   * calculates conjugate of a quaternion image
   * @param qimg quaternion image
   * @param qcimg conjugate of qimg
   */
  qConj(qimg: InputArrayLike, qcimg: OutputArrayLike): void;
  /**
   * divides each element by its modulus
   * @param qimg quaternion image
   * @param qnimg conjugate of qimg
   */
  qUnitary(qimg: InputArrayLike, qnimg: OutputArrayLike): void;
  /**
   * Calculates the per-element quaternion product of two arrays
   * @param src1 quaternion image
   * @param src2 quaternion image
   * @param dst product dst(I)=src1(I)
   */
  qMultiply(src1: InputArrayLike, src2: InputArrayLike, dst: OutputArrayLike): void;
  /**
   * Performs a forward or inverse Discrete quaternion Fourier transform of a 2D quaternion array
   * @param img quaternion image
   * @param qimg quaternion image in dual space
   * @param flags quaternion image in dual space
   * @param sideLeft true the hypercomplex exponential is to be multiplied on the left (false on the right )
   */
  qDft(img: InputArrayLike, qimg: OutputArrayLike, flags: DftFlags, sideLeft: boolean): void;
  /**
   * Compares a color template against overlapped color image regions
   * @param img Image where the search is running
   * @param templ Searched template
   * @param result Map of comparison results
   */
  colorMatchTemplate(img: InputArrayLike, templ: InputArrayLike, result: OutputArrayLike): void;
  /**
   * Applies Y Deriche filter to an image
   * @param op Source 8-bit or 16bit image, 1-channel or 3-channel image
   * @param dst result CV_32FC image with same number of channel than _op
   * @param alpha double see paper
   * @param omega double see paper
   */
  gradientDericheY(op: InputArrayLike, dst: OutputArrayLike, alpha: number, omega: number): void;
  /**
   * Applies X Deriche filter to an image
   * @param op Source 8-bit or 16bit image, 1-channel or 3-channel image
   * @param dst result CV_32FC image with same number of channel than _op
   * @param alpha double see paper
   * @param omega double see paper
   */
  gradientDericheX(op: InputArrayLike, dst: OutputArrayLike, alpha: number, omega: number): void;
  /**
   * Creates a EdgeBoxes
   * @param alpha step size of sliding window search
   * @param beta nms threshold for object proposals
   * @param eta adaptation rate for nms threshold
   * @param minScore min score of boxes to detect
   * @param maxBoxes max number of boxes to detect
   * @param edgeMinMag edge min magnitude
   * @param edgeMergeThr edge merge threshold
   * @param clusterMinMag cluster min magnitude
   * @param maxAspectRatio max aspect ratio of boxes
   * @param minBoxArea minimum area of boxes
   * @param gamma affinity sensitivity
   * @param kappa scale sensitivity
   */
  createEdgeBoxes(
    alpha?: number,
    beta?: number,
    eta?: number,
    minScore?: number,
    maxBoxes?: number,
    edgeMinMag?: number,
    edgeMergeThr?: number,
    clusterMinMag?: number,
    maxAspectRatio?: number,
    minBoxArea?: number,
    gamma?: number,
    kappa?: number
  ): EdgeBoxes;
  /**
   * Factory method, create instance of DTFilter and produce initialization routines
   * @param guide guided image (used to build transformed distance
   * @param sigmaSpatial sigma_H parameter in the original article
   * @param sigmaColor sigma_r parameter in the original article
   * @param mode one form three modes DTF_NC
   * @param numIters optional number of iterations used for filtering, 3 is quite enough
   */
  createDTFilter(
    guide: InputArrayLike,
    sigmaSpatial: number,
    sigmaColor: number,
    mode?: EdgeAwareFiltersList,
    numIters?: number
  ): DTFilter;
  /**
   * Simple one-line Domain Transform filter call
   * @param guide guided image (also called as joint image) with unsigned 8-bit or floating-point 32-bit
   * @param src filtering image with unsigned 8-bit or floating-point 32-bit depth and up to 4 channels
   * @param dst destination image
   * @param sigmaSpatial sigma_H parameter in the original article
   * @param sigmaColor sigma_r parameter in the original article
   * @param mode one form three modes DTF_NC
   * @param numIters optional number of iterations used for filtering, 3 is quite enough
   */
  dtFilter(
    guide: InputArrayLike,
    src: InputArrayLike,
    dst: OutputArrayLike,
    sigmaSpatial: number,
    sigmaColor: number,
    mode?: EdgeAwareFiltersList,
    numIters?: number
  ): void;
  /**
   * Factory method, create instance of GuidedFilter and produce initialization routines
   * @param guide guided image (or array of images) with up to 3 channels
   * @param radius radius of Guided Filter
   * @param eps regularization term of Guided Filter
   */
  createGuidedFilter(guide: InputArrayLike, radius: number, eps: number): GuidedFilter;
  /**
   * Simple one-line Guided Filter call
   * @param guide guided image (or array of images) with up to 3 channels
   * @param src filtering image with any numbers of channels
   * @param dst output image
   * @param radius radius of Guided Filter
   * @param eps regularization term of Guided Filter
   * @param dDepth optional depth of the output image
   */
  guidedFilter(
    guide: InputArrayLike,
    src: InputArrayLike,
    dst: OutputArrayLike,
    radius: number,
    eps: number,
    dDepth?: number
  ): void;
  /**
   * Factory method, create instance of AdaptiveManifoldFilter and produce some initialization routines
   * @param sigmaS spatial standard deviation
   * @param sigmaR color space standard deviation
   * @param adjustOutliers optional, specify perform outliers adjust operation or not, (Eq
   */
  createAMFilter(sigmaS: number, sigmaR: number, adjustOutliers?: boolean): AdaptiveManifoldFilter;
  /**
   * Simple one-line Adaptive Manifold Filter call
   * @param joint joint (also called as guided) image or array of images with any numbers of channels
   * @param src filtering image with any numbers of channels
   * @param dst output image
   * @param sigmaS spatial standard deviation
   * @param sigmaR color space standard deviation
   * @param adjustOutliers optional, specify perform outliers adjust operation or not, (Eq
   */
  amFilter(
    joint: InputArrayLike,
    src: InputArrayLike,
    dst: OutputArrayLike,
    sigmaS: number,
    sigmaR: number,
    adjustOutliers?: boolean
  ): void;
  /**
   * Applies the joint bilateral filter to an image
   * @param joint Joint 8-bit or floating-point, 1-channel or 3-channel image
   * @param src Source 8-bit or floating-point
   * @param dst Destination image of the same size and type as src
   * @param d Diameter of each pixel neighborhood that is used during filtering
   * @param sigmaColor Filter sigma in the color space
   * @param sigmaSpace Filter sigma in the coordinate space
   * @param borderType Pixel extrapolation method
   */
  jointBilateralFilter(
    joint: InputArrayLike,
    src: InputArrayLike,
    dst: OutputArrayLike,
    d: number,
    sigmaColor: number,
    sigmaSpace: number,
    borderType?: BorderTypes
  ): void;
  /**
   * Applies the bilateral texture filter to an image
   * @param src Source image whose depth is 8-bit UINT or 32-bit FLOAT
   * @param dst Destination image of the same size and type as src
   * @param fr Radius of kernel to be used for filtering
   * @param numIter Number of iterations of algorithm, It should be positive integer
   * @param sigmaAlpha Controls the sharpness of the weight transition from edges to smooth/texture regions
   * @param sigmaAvg Range blur parameter for texture blurring
   */
  bilateralTextureFilter(
    src: InputArrayLike,
    dst: OutputArrayLike,
    fr?: number,
    numIter?: number,
    sigmaAlpha?: number,
    sigmaAvg?: number
  ): void;
  /**
   * Applies the rolling guidance filter to an image
   * @param src 8-bit or floating-point, 1-channel or 3-channel image
   * @param dst Destination image of the same size and type as src
   * @param d Diameter of each pixel neighborhood that is used during filtering
   * @param sigmaColor Filter sigma in the color space
   * @param sigmaSpace Filter sigma in the coordinate space
   * @param numOfIter Number of iterations of joint edge-preserving filtering applied on the source image
   * @param borderType Pixel extrapolation method
   */
  rollingGuidanceFilter(
    src: InputArrayLike,
    dst: OutputArrayLike,
    d?: number,
    sigmaColor?: number,
    sigmaSpace?: number,
    numOfIter?: number,
    borderType?: BorderTypes
  ): void;
  /**
   * Simple one-line Fast Bilateral Solver filter call
   * @param guide image serving as guide for filtering
   * @param src source image for filtering with unsigned 8-bit or signed 16-bit or floating-point 32-bit
   * @param confidence confidence image with unsigned 8-bit or floating-point 32-bit confidence and 1 channel
   * @param dst destination image
   * @param sigmaSpatial parameter, that is similar to spatial space sigma (bandwidth) in bilateralFilter
   * @param sigmaLuma parameter, that is similar to luma space sigma (bandwidth) in bilateralFilter
   * @param sigmaChroma parameter, that is similar to chroma space sigma (bandwidth) in bilateralFilter
   * @param lambda smoothness strength parameter for solver
   * @param numIter number of iterations used for solver, 25 is usually enough
   * @param maxTol convergence tolerance used for solver
   */
  fastBilateralSolverFilter(
    guide: InputArrayLike,
    src: InputArrayLike,
    confidence: InputArrayLike,
    dst: OutputArrayLike,
    sigmaSpatial?: number,
    sigmaLuma?: number,
    sigmaChroma?: number,
    lambda?: number,
    numIter?: number,
    maxTol?: number
  ): void;
  /**
   * Factory method, create instance of FastGlobalSmootherFilter and execute the initialization routines
   * @param guide image serving as guide for filtering
   * @param lambda parameter defining the amount of regularization
   * @param sigmaColor parameter, that is similar to color space sigma in bilateralFilter
   * @param lambdaAttenuation internal parameter, defining how much lambda decreases after each iteration
   * @param numIter number of iterations used for filtering, 3 is usually enough
   */
  createFastGlobalSmootherFilter(
    guide: InputArrayLike,
    lambda: number,
    sigmaColor: number,
    lambdaAttenuation?: number,
    numIter?: number
  ): FastGlobalSmootherFilter;
  /**
   * Simple one-line Fast Global Smoother filter call
   * @param guide image serving as guide for filtering
   * @param src source image for filtering with unsigned 8-bit or signed 16-bit or floating-point 32-bit
   * @param dst destination image
   * @param lambda parameter defining the amount of regularization
   * @param sigmaColor parameter, that is similar to color space sigma in bilateralFilter
   * @param lambdaAttenuation internal parameter, defining how much lambda decreases after each iteration
   * @param numIter number of iterations used for filtering, 3 is usually enough
   */
  fastGlobalSmootherFilter(
    guide: InputArrayLike,
    src: InputArrayLike,
    dst: OutputArrayLike,
    lambda: number,
    sigmaColor: number,
    lambdaAttenuation?: number,
    numIter?: number
  ): void;
  /**
   * Global image smoothing via L0 gradient minimization
   * @param src source image for filtering with unsigned 8-bit or signed 16-bit or floating-point depth
   * @param dst destination image
   * @param lambda parameter defining the smooth term weight
   * @param kappa parameter defining the increasing factor of the weight of the gradient data term
   */
  l0Smooth(src: InputArrayLike, dst: OutputArrayLike, lambda?: number, kappa?: number): void;
  /**
   * Smoothes an image using the Edge-Preserving filter
   * @param src Source 8-bit 3-channel image
   * @param dst Destination image of the same size and type as src
   * @param d Diameter of each pixel neighborhood that is used during filtering
   * @param threshold Threshold, which distinguishes between noise, outliers, and data
   */
  edgePreservingFilter(
    src: InputArrayLike,
    dst: OutputArrayLike,
    d: number,
    threshold: number
  ): void;
  /**
   * Computes the estimated covariance matrix of an image using the sliding window forumlation
   * @param src The source image
   * @param dst The destination estimated covariance matrix
   * @param windowRows The number of rows in the window
   * @param windowCols The number of cols in the window
   */
  covarianceEstimation(
    src: InputArrayLike,
    dst: OutputArrayLike,
    windowRows: number,
    windowCols: number
  ): void;
  /**
   * Calculates 2D Fast Hough transform of an image
   * @param src The source (input) image
   * @param dst The destination image, result of transformation
   * @param dstMatDepth The depth of destination image
   * @param angleRange The part of Hough space to calculate, see cv::AngleRangeOption
   * @param op The operation to be applied, see cv::HoughOp
   * @param makeSkew Specifies to do or not to do image skewing, see cv::HoughDeskewOption
   */
  fastHoughTransform(
    src: InputArrayLike,
    dst: OutputArrayLike,
    dstMatDepth: MatTypeLike,
    angleRange?: AngleRangeOption,
    op?: HoughOP,
    makeSkew?: HoughDeskewOption
  ): void;
  /**
   * Calculates coordinates of line segment corresponded by point in Hough space
   * @param houghPoint Point in Hough space
   * @param srcImgInfo The source (input) image of Hough transform
   * @param angleRange The part of Hough space where point is situated, see cv::AngleRangeOption
   * @param makeSkew Specifies to do or not to do image skewing, see cv::HoughDeskewOption
   * @param rules Specifies strictness of line segment calculating, see cv::RulesOption
   */
  houghPoint2Line(
    houghPoint: Point,
    srcImgInfo: InputArrayLike,
    angleRange?: AngleRangeOption,
    makeSkew?: HoughDeskewOption,
    rules?: RulesOption
  ): Vec4i;
  /**
   * Creates a smart pointer to a FastLineDetector object and initializes it
   * @param lengthThreshold Segment shorter than this will be discarded
   * @param distanceThreshold A point placed from a hypothesis line segment farther than this will be regarded as
   * @param cannyTh1 First threshold for hysteresis procedure in Canny()
   * @param cannyTh2 Second threshold for hysteresis procedure in Canny()
   * @param cannyApertureSize Aperture size for the sobel operator in Canny()
   * @param doMerge If true, incremental merging of segments will be performed
   */
  createFastLineDetector(
    lengthThreshold?: number,
    distanceThreshold?: number,
    cannyTh1?: number,
    cannyTh2?: number,
    cannyApertureSize?: number,
    doMerge?: boolean
  ): FastLineDetector;
  /**
   * Class implementing the LSC (Linear Spectral Clustering) superpixels
   * @param image image Image to segment
   * @param regionSize Chooses an average superpixel size measured in pixels
   * @param ratio Chooses the enforcement of superpixel compactness factor of superpixel
   */
  createSuperpixelLSC(image: InputArrayLike, regionSize?: number, ratio?: number): SuperpixelLSC;
  /**
   * Applies Paillou filter to an image
   * @param op Source CV_8U(S) or CV_16U(S), 1-channel or 3-channels image
   * @param dst Result CV_32F image with same number of channel than op
   * @param alpha double see paper
   * @param omega double see paper
   */
  gradientPaillouY(op: InputArrayLike, dst: OutputArrayLike, alpha: number, omega: number): void;
  /**
   * Applies Paillou filter to an image
   * @param op Source CV_8U(S) or CV_16U(S), 1-channel or 3-channels image
   * @param dst Result CV_32F image with same number of channel than op
   * @param alpha double see paper
   * @param omega double see paper
   */
  gradientPaillouX(op: InputArrayLike, dst: OutputArrayLike, alpha: number, omega: number): void;
  /**
   * Calculates an affine transformation that normalize given image using Pei&Lin Normalization
   * @param i Given transformed image
   */
  peiLinNormalization(i: InputArrayLike): ClrArray2D<number>;
  /**
   * Calculates an affine transformation that normalize given image using Pei&Lin Normalization
   * @param i Given transformed image
   * @param t Inversed image transformation
   */
  peiLinNormalization(i: InputArrayLike, t: OutputArrayLike): void;
  /**
   * Initializes a SuperpixelSEEDS object
   * @param imageWidth Image width
   * @param imageHeight Image height
   * @param imageChannels Number of channels of the image
   * @param numSuperpixels Desired number of superpixels
   * @param numLevels Number of block levels
   * @param prior enable 3x3 shape smoothing term if \>0
   * @param histogramBins Number of histogram bins
   * @param doubleStep If true, iterate each block level twice for higher accuracy
   */
  createSuperpixelSEEDS(
    imageWidth: number,
    imageHeight: number,
    imageChannels: number,
    numSuperpixels: number,
    numLevels: number,
    prior?: number,
    histogramBins?: number,
    doubleStep?: boolean
  ): SuperpixelSEEDS;
  /** Creates a RFFeatureGetter */
  createRFFeatureGetter(): RFFeatureGetter;
  /**
   * Creates a StructuredEdgeDetection
   * @param model name of the file where the model is stored
   * @param howToGetFeatures optional object inheriting from RFFeatureGetter
   */
  createStructuredEdgeDetection(
    model: string,
    howToGetFeatures?: RFFeatureGetter | null
  ): StructuredEdgeDetection;
  /**
   * Applies weighted median filter to an image
   * @param joint Joint 8-bit, 1-channel or 3-channel image
   * @param src Source 8-bit or floating-point, 1-channel or 3-channel image
   * @param dst Destination image
   * @param r Radius of filtering kernel, should be a positive integer
   * @param sigma Filter range standard deviation for the joint image
   * @param weightType The type of weight definition, see WMFWeightType
   * @param mask A 0-1 mask that has the same size with I. This mask is used to ignore the effect of some
   */
  weightedMedianFilter(
    joint: InputArrayLike,
    src: InputArrayLike,
    dst: OutputArrayLike,
    r: number,
    sigma?: number,
    weightType?: WMFWeightType,
    mask?: Mat | null
  ): void;
  readonly RL: CvXImgProc_RLHost;
  readonly Segmentation: CvXImgProc_SegmentationHost;
}

/** run_length_morphology.hpp */
export interface CvXImgProc_RLHost extends ClrHostType<unknown> {
  /**
   * Applies a fixed-level threshold to each array element
   * @param src input array (single-channel)
   * @param rlDest resulting run length encoded image
   * @param thresh threshold value
   * @param type thresholding type (only cv::THRESH_BINARY and cv::THRESH_BINARY_INV are supported)
   */
  threshold(
    src: InputArrayLike,
    rlDest: OutputArrayLike,
    thresh: number,
    type: ThresholdTypes
  ): void;
  /**
   * Dilates an run-length encoded binary image by using a specific structuring element
   * @param rlSrc input image
   * @param rlDest result
   * @param rlKernel kernel
   * @param anchor position of the anchor within the element; default value (0
   */
  dilate(
    rlSrc: InputArrayLike,
    rlDest: OutputArrayLike,
    rlKernel: InputArrayLike,
    anchor?: Point | null
  ): void;
  /**
   * Erodes an run-length encoded binary image by using a specific structuring element
   * @param rlSrc input image
   * @param rlDest result
   * @param rlKernel kernel
   * @param bBoundaryOn indicates whether pixel outside the image boundary are assumed to be on
   * @param anchor position of the anchor within the element; default value (0
   */
  erode(
    rlSrc: InputArrayLike,
    rlDest: OutputArrayLike,
    rlKernel: InputArrayLike,
    bBoundaryOn?: boolean,
    anchor?: Point | null
  ): void;
  /**
   * Returns a run length encoded structuring element of the specified size and shape
   * @param shape Element shape that can be one of cv::MorphShapes
   * @param ksize Size of the structuring element
   */
  getStructuringElement(shape: MorphShapes, ksize: Size): Mat;
  /**
   * Paint run length encoded binary image into an image
   * @param image image to paint into (currently only single channel images)
   * @param rlSrc run length encoded image
   * @param value all foreground pixel of the binary image are set to this value
   */
  paint(image: InputOutputArrayLike, rlSrc: InputArrayLike, value: Scalar): void;
  /**
   * Check whether a custom-made structuring element can be used with run length morphological operations
   * @param rlStructuringElement Rl structuring element
   */
  isRLMorphologyPossible(rlStructuringElement: InputArrayLike): boolean;
  /**
   * Creates a run-length encoded image from a vector of runs (column begin, column end, row)
   * @param runs vector of runs
   * @param res result
   * @param size image size (to be used if an "on" boundary should be used in erosion
   */
  createRLEImage(runs: ClrEnumerable<Point3i>, res: OutputArrayLike, size?: Size | null): void;
  /**
   * Applies a morphological operation to a run-length encoded binary image
   * @param rlSrc input image
   * @param rlDest result
   * @param op all operations supported by cv::morphologyEx (except cv::MORPH_HITMISS)
   * @param rlKernel kernel
   * @param bBoundaryOnForErosion indicates whether pixel outside the image boundary are assumed to be on for erosion
   * @param anchor position of the anchor within the element; default value (0
   */
  morphologyEx(
    rlSrc: InputArrayLike,
    rlDest: OutputArrayLike,
    op: MorphTypes,
    rlKernel: InputArrayLike,
    bBoundaryOnForErosion?: boolean,
    anchor?: Point | null
  ): void;
}

/** Strategy for the selective search segmentation algorithm */
export interface CvXImgProc_SegmentationHost extends ClrHostType<unknown> {
  /** Create a new color-based strategy */
  createSelectiveSearchSegmentationStrategyColor(): SelectiveSearchSegmentationStrategyColor;
  /** Create a new size-based strategy */
  createSelectiveSearchSegmentationStrategySize(): SelectiveSearchSegmentationStrategySize;
  /** Create a new size-based strategy */
  createSelectiveSearchSegmentationStrategyTexture(): SelectiveSearchSegmentationStrategyTexture;
  /** Create a new fill-based strategy */
  createSelectiveSearchSegmentationStrategyFill(): SelectiveSearchSegmentationStrategyFill;
  /** Create a new multiple strategy */
  createSelectiveSearchSegmentationStrategyMultiple(): SelectiveSearchSegmentationStrategyMultiple;
  /**
   * Create a new multiple strategy and set one subtrategy
   * @param s1 The first strategy
   */
  createSelectiveSearchSegmentationStrategyMultiple(
    s1: SelectiveSearchSegmentationStrategy
  ): SelectiveSearchSegmentationStrategyMultiple;
  /**
   * Create a new multiple strategy and set one subtrategy
   * @param s1 The first strategy
   * @param s2 The second strategy
   */
  createSelectiveSearchSegmentationStrategyMultiple(
    s1: SelectiveSearchSegmentationStrategy,
    s2: SelectiveSearchSegmentationStrategy
  ): SelectiveSearchSegmentationStrategyMultiple;
  /**
   * Create a new multiple strategy and set one subtrategy
   * @param s1 The first strategy
   * @param s2 The second strategy
   * @param s3 The third strategy
   */
  createSelectiveSearchSegmentationStrategyMultiple(
    s1: SelectiveSearchSegmentationStrategy,
    s2: SelectiveSearchSegmentationStrategy,
    s3: SelectiveSearchSegmentationStrategy
  ): SelectiveSearchSegmentationStrategyMultiple;
  /**
   * Create a new multiple strategy and set one subtrategy
   * @param s1 The first strategy
   * @param s2 The second strategy
   * @param s3 The third strategy
   * @param s4 The forth strategy
   */
  createSelectiveSearchSegmentationStrategyMultiple(
    s1: SelectiveSearchSegmentationStrategy,
    s2: SelectiveSearchSegmentationStrategy,
    s3: SelectiveSearchSegmentationStrategy,
    s4: SelectiveSearchSegmentationStrategy
  ): SelectiveSearchSegmentationStrategyMultiple;
}

/** Interface for realizations of Domain Transform filter */
export interface DTFilter extends Algorithm {
  /**
   * Simple one-line Domain Transform filter call
   * @param src Source array
   * @param dst Destination array
   * @param dDepth D depth
   */
  filter(src: InputArrayLike, dst: OutputArrayLike, dDepth?: number): void;
}
export interface DTFilterHost extends ClrHostType<DTFilter> {
  /**
   * Factory method, create instance of DTFilter and produce initialization routines
   * @param guide guided image (used to build transformed distance
   * @param sigmaSpatial sigma_H parameter in the original article
   * @param sigmaColor sigma_r parameter in the original article
   * @param mode one form three modes DTF_NC
   * @param numIters optional number of iterations used for filtering, 3 is quite enough
   */
  create(
    guide: InputArrayLike,
    sigmaSpatial: number,
    sigmaColor: number,
    mode?: EdgeAwareFiltersList,
    numIters?: number
  ): DTFilter;
}

/** Class implementing EdgeBoxes algorithm from */
export interface EdgeBoxes extends Algorithm {
  /** Gets or sets the step size of sliding window search */
  alpha: number;
  /** Gets or sets the nms threshold for object proposals */
  beta: number;
  /** Gets or sets adaptation rate for nms threshold */
  eta: number;
  /** Gets or sets the min score of boxes to detect */
  minScore: number;
  /** Gets or sets the max number of boxes to detect */
  maxBoxes: number;
  /** Gets or sets the edge min magnitude */
  edgeMinMag: number;
  /** Gets or sets the edge merge threshold */
  edgeMergeThr: number;
  /** Gets or sets the cluster min magnitude */
  clusterMinMag: number;
  /** Gets or sets the max aspect ratio of boxes */
  maxAspectRatio: number;
  /** Gets or sets the minimum area of boxes */
  minBoxArea: number;
  /** Gets or sets the affinity sensitivity */
  gamma: number;
  /** Gets or sets the scale sensitivity */
  kappa: number;
  /**
   * Returns array containing proposal boxes
   * @param edgeMap edge image
   * @param orientationMap orientation map
   * @param boxes proposal boxes
   */
  getBoundingBoxes(
    edgeMap: InputArrayLike,
    orientationMap: InputArrayLike,
    boxes: HostOut<ClrArray<Rect>>
  ): void;
}
export interface EdgeBoxesHost extends ClrHostType<EdgeBoxes> {
  /**
   * Creates a EdgeBoxes
   * @param alpha step size of sliding window search
   * @param beta nms threshold for object proposals
   * @param eta adaptation rate for nms threshold
   * @param minScore min score of boxes to detect
   * @param maxBoxes max number of boxes to detect
   * @param edgeMinMag edge min magnitude
   * @param edgeMergeThr edge merge threshold
   * @param clusterMinMag cluster min magnitude
   * @param maxAspectRatio max aspect ratio of boxes
   * @param minBoxArea minimum area of boxes
   * @param gamma affinity sensitivity
   * @param kappa scale sensitivity
   */
  create(
    alpha?: number,
    beta?: number,
    eta?: number,
    minScore?: number,
    maxBoxes?: number,
    edgeMinMag?: number,
    edgeMergeThr?: number,
    clusterMinMag?: number,
    maxAspectRatio?: number,
    minBoxArea?: number,
    gamma?: number,
    kappa?: number
  ): EdgeBoxes;
}

/** Interface for implementations of Fast Bilateral Solver */
export interface FastBilateralSolverFilter extends Algorithm {
  /**
   * Apply smoothing operation to the source image
   * @param src source image for filtering with unsigned 8-bit or signed 16-bit or floating-point 32-bit
   * @param confidence confidence image with unsigned 8-bit or floating-point 32-bit confidence and 1 channel
   * @param dst destination image
   */
  filter(src: InputArrayLike, confidence: InputArrayLike, dst: OutputArrayLike): void;
}
export interface FastBilateralSolverFilterHost extends ClrHostType<FastBilateralSolverFilter> {
  /**
   * Factory method, create instance of FastBilateralSolverFilter and execute the initialization routines
   * @param guide image serving as guide for filtering
   * @param sigmaSpatial parameter, that is similar to spatial space sigma (bandwidth) in bilateralFilter
   * @param sigmaLuma parameter, that is similar to luma space sigma (bandwidth) in bilateralFilter
   * @param sigmaChroma parameter, that is similar to chroma space sigma (bandwidth) in bilateralFilter
   * @param lambda smoothness strength parameter for solver
   * @param numIter number of iterations used for solver, 25 is usually enough
   * @param maxTol convergence tolerance used for solver
   */
  create(
    guide: InputArrayLike,
    sigmaSpatial: number,
    sigmaLuma: number,
    sigmaChroma: number,
    lambda?: number,
    numIter?: number,
    maxTol?: number
  ): FastBilateralSolverFilter;
}

/** Interface for implementations of Fast Global Smoother filter */
export interface FastGlobalSmootherFilter extends Algorithm {
  /**
   * Apply smoothing operation to the source image
   * @param src source image for filtering with unsigned 8-bit or signed 16-bit or floating-point 32-bit
   * @param dst destination image
   */
  filter(src: InputArrayLike, dst: OutputArrayLike): void;
}
export interface FastGlobalSmootherFilterHost extends ClrHostType<FastGlobalSmootherFilter> {
  /**
   * Factory method, create instance of FastGlobalSmootherFilter and execute the initialization routines
   * @param guide image serving as guide for filtering
   * @param lambda parameter defining the amount of regularization
   * @param sigmaColor parameter, that is similar to color space sigma in bilateralFilter
   * @param lambdaAttenuation internal parameter, defining how much lambda decreases after each iteration
   * @param numIter number of iterations used for filtering, 3 is usually enough
   */
  create(
    guide: InputArrayLike,
    lambda: number,
    sigmaColor: number,
    lambdaAttenuation?: number,
    numIter?: number
  ): FastGlobalSmootherFilter;
}

/** Class implementing the FLD (Fast Line Detector) algorithm described in */
export interface FastLineDetector extends Algorithm {
  /**
   * Finds lines in the input image
   * @param image A grayscale (CV_8UC1) input image
   * @param lines A vector of Vec4f elements specifying the beginning and ending point of a line
   */
  detect(image: InputArrayLike, lines: OutputArrayLike): void;
  /**
   * Finds lines in the input image
   * @param image A grayscale (CV_8UC1) input image
   */
  detect(image: InputArrayLike): ClrArray<Vec4f>;
  /**
   * Draws the line segments on a given image
   * @param image The image, where the lines will be drawn
   * @param lines A vector of the lines that needed to be drawn
   * @param drawArrow If true, arrow heads will be drawn
   */
  drawSegments(image: InputOutputArrayLike, lines: InputArrayLike, drawArrow?: boolean): void;
  /**
   * Draws the line segments on a given image
   * @param image The image, where the lines will be drawn
   * @param lines A vector of the lines that needed to be drawn
   * @param drawArrow If true, arrow heads will be drawn
   */
  drawSegments(image: InputOutputArrayLike, lines: ClrEnumerable<Vec4f>, drawArrow?: boolean): void;
}
export interface FastLineDetectorHost extends ClrHostType<FastLineDetector> {
  /**
   * Creates a smart pointer to a FastLineDetector object and initializes it
   * @param lengthThreshold Segment shorter than this will be discarded
   * @param distanceThreshold A point placed from a hypothesis line segment farther than this will be regarded as
   * @param cannyTh1 First threshold for hysteresis procedure in Canny()
   * @param cannyTh2 Second threshold for hysteresis procedure in Canny()
   * @param cannyApertureSize Aperturesize for the sobel operator in Canny()
   * @param doMerge If true, incremental merging of segments will be perfomred
   */
  create(
    lengthThreshold?: number,
    distanceThreshold?: number,
    cannyTh1?: number,
    cannyTh2?: number,
    cannyApertureSize?: number,
    doMerge?: boolean
  ): FastLineDetector;
}

/** Interface for realizations of Guided Filter */
export interface GuidedFilter extends Algorithm {
  /**
   * Apply Guided Filter to the filtering image
   * @param src filtering image with any numbers of channels
   * @param dst output image
   * @param dDepth optional depth of the output image
   */
  filter(src: InputArrayLike, dst: OutputArrayLike, dDepth?: number): void;
}
export interface GuidedFilterHost extends ClrHostType<GuidedFilter> {
  /**
   * Factory method, create instance of GuidedFilter and produce initialization routines
   * @param guide guided image (or array of images) with up to 3 channels
   * @param radius radius of Guided Filter
   * @param eps regularization term of Guided Filter
   */
  create(guide: InputArrayLike, radius: number, eps: number): GuidedFilter;
}

/** Helper class for training part of [P */
export interface RFFeatureGetter extends Algorithm {
  /**
   * Extracts feature channels from src
   * @param src source image to extract features
   * @param features output n-channel floating point feature matrix
   * @param gnrmRad gradientNormalizationRadius
   * @param gsmthRad gradientSmoothingRadius
   * @param shrink shrinkNumber
   * @param outNum numberOfOutputChannels
   * @param gradNum numberOfGradientOrientations
   */
  getFeatures(
    src: Mat,
    features: Mat,
    gnrmRad: number,
    gsmthRad: number,
    shrink: number,
    outNum: number,
    gradNum: number
  ): void;
}
export interface RFFeatureGetterHost extends ClrHostType<RFFeatureGetter> {
  /** Creates a RFFeatureGetter */
  create(): RFFeatureGetter;
}

/** Class implementing edge detection algorithm from */
export interface StructuredEdgeDetection extends Algorithm {
  /**
   * Returns array containing proposal boxes
   * @param edgeMap edge image
   * @param orientationMap orientation map
   * @param boxes proposal boxes
   */
  getBoundingBoxes(
    edgeMap: InputArrayLike,
    orientationMap: InputArrayLike,
    boxes: HostOut<ClrArray<Rect>>
  ): void;
  /**
   * The function detects edges in src and draw them to dst
   * @param src source image (RGB, float, in [0;1]) to detect edges
   * @param dst destination image (grayscale, float, in [0;1]) where edges are drawn
   */
  detectEdges(src: InputArrayLike, dst: OutputArrayLike): void;
  /**
   * The function computes orientation from edge image
   * @param src edge image
   * @param dst orientation image
   */
  computeOrientation(src: InputArrayLike, dst: OutputArrayLike): void;
  /**
   * The function edgenms in edge image and suppress edges where edge is stronger in orthogonal direction
   * @param edgeImage edge image from detectEdges function
   * @param orientationImage orientation image from computeOrientation function
   * @param dst suppressed image (grayscale, float, in [0;1])
   * @param r radius for NMS suppression
   * @param s radius for boundary suppression
   * @param m multiplier for conservative suppression
   * @param isParallel enables/disables parallel computing
   */
  edgesNms(
    edgeImage: InputArrayLike,
    orientationImage: InputArrayLike,
    dst: OutputArrayLike,
    r?: number,
    s?: number,
    m?: number,
    isParallel?: boolean
  ): void;
}
export interface StructuredEdgeDetectionHost extends ClrHostType<StructuredEdgeDetection> {
  /**
   * Creates a StructuredEdgeDetection
   * @param model name of the file where the model is stored
   * @param howToGetFeatures optional object inheriting from RFFeatureGetter
   */
  create(model: string, howToGetFeatures?: RFFeatureGetter | null): StructuredEdgeDetection;
}

/** Class implementing the LSC */
export interface SuperpixelLSC extends Algorithm {
  /** Calculates the actual amount of superpixels on a given segmentation computed and stored in SuperpixelLSC */
  getNumberOfSuperpixels(): number;
  /**
   * Calculates the superpixel segmentation on a given image with the initialized parameters in the SuperpixelLSC
   * @param numIterations Number of iterations
   */
  iterate(numIterations?: number): void;
  /**
   * Returns the segmentation labeling of the image
   * @param labelsOut Return: A CV_32SC1 integer array containing the labels of the superpixel segmentation.The
   */
  getLabels(labelsOut: OutputArrayLike): void;
  /**
   * Returns the mask of the superpixel segmentation stored in SuperpixelLSC object
   * @param image Return: CV_8U1 image mask where -1 indicates that the pixel is a superpixel border
   * @param thickLine If false, the border is only one pixel wide, otherwise all pixels at the border are masked
   */
  getLabelContourMask(image: OutputArrayLike, thickLine?: boolean): void;
  /**
   * Enforce label connectivity
   * @param minElementSize The minimum element size in percents that should be absorbed into a bigger
   */
  enforceLabelConnectivity(minElementSize?: number): void;
}
export interface SuperpixelLSCHost extends ClrHostType<SuperpixelLSC> {
  /**
   * Class implementing the LSC (Linear Spectral Clustering) superpixels
   * @param image image Image to segment
   * @param regionSize Chooses an average superpixel size measured in pixels
   * @param ratio Chooses the enforcement of superpixel compactness factor of superpixel
   */
  create(image: InputArrayLike, regionSize?: number, ratio?: number): SuperpixelLSC;
}

/** Class implementing the SEEDS */
export interface SuperpixelSEEDS extends Algorithm {
  /** Calculates the superpixel segmentation on a given image stored in SuperpixelSEEDS object */
  getNumberOfSuperpixels(): number;
  /**
   * Input image
   * @param img Supported formats: CV_8U, CV_16U, CV_32F
   * @param numIterations Number of pixel level iterations
   */
  iterate(img: InputArrayLike, numIterations?: number): void;
  /**
   * Returns the segmentation labeling of the image
   * @param labelsOut Return: A CV_32UC1 integer array containing the labels of the superpixel segmentation.The
   */
  getLabels(labelsOut: OutputArrayLike): void;
  /**
   * Returns the mask of the superpixel segmentation stored in SuperpixelSEEDS object
   * @param image Return: CV_8U1 image mask where -1 indicates that the pixel is a superpixel border
   * @param thickLine If false, the border is only one pixel wide, otherwise all pixels at the border are masked
   */
  getLabelContourMask(image: OutputArrayLike, thickLine?: boolean): void;
}
export interface SuperpixelSEEDSHost extends ClrHostType<SuperpixelSEEDS> {
  /**
   * Initializes a SuperpixelSEEDS object
   * @param imageWidth Image width
   * @param imageHeight Image height
   * @param imageChannels Number of channels of the image
   * @param numSuperpixels Desired number of superpixels
   * @param numLevels Number of block levels
   * @param prior enable 3x3 shape smoothing term if \>0
   * @param histogramBins Number of histogram bins
   * @param doubleStep If true, iterate each block level twice for higher accuracy
   */
  create(
    imageWidth: number,
    imageHeight: number,
    imageChannels: number,
    numSuperpixels: number,
    numLevels: number,
    prior?: number,
    histogramBins?: number,
    doubleStep?: boolean
  ): SuperpixelSEEDS;
}

/** Class implementing the SLIC (Simple Linear Iterative Clustering) superpixels algorithm described in */
export interface SuperpixelSLIC extends Algorithm {
  /** Calculates the actual amount of superpixels on a given segmentation computed and stored in SuperpixelSLIC */
  getNumberOfSuperpixels(): number;
  /**
   * Calculates the superpixel segmentation on a given image with the initialized parameters in the SuperpixelSLIC
   * @param numIterations Number of iterations
   */
  iterate(numIterations?: number): void;
  /**
   * Returns the segmentation labeling of the image
   * @param labelsOut Labels out
   */
  getLabels(labelsOut: OutputArrayLike): void;
  /**
   * Returns the mask of the superpixel segmentation stored in SuperpixelSLIC object
   * @param image Return: CV_8U1 image mask where -1 indicates that the pixel is a superpixel border
   * @param thickLine If false, the border is only one pixel wide, otherwise all pixels at the border are masked
   */
  getLabelContourMask(image: OutputArrayLike, thickLine?: boolean): void;
  /**
   * Enforce label connectivity
   * @param minElementSize The minimum element size in percents that should be absorbed into a bigger
   */
  enforceLabelConnectivity(minElementSize?: number): void;
}
export interface SuperpixelSLICHost extends ClrHostType<SuperpixelSLIC> {
  /**
   * Initialize a SuperpixelSLIC object
   * @param image Image to segment
   * @param algorithm Chooses the algorithm variant to use: SLIC segments image using a desired region_size
   * @param regionSize Chooses an average superpixel size measured in pixels
   * @param ruler Chooses the enforcement of superpixel smoothness factor of superpixel
   */
  create(
    image: InputArrayLike,
    algorithm?: SLICType,
    regionSize?: number,
    ruler?: number
  ): SuperpixelSLIC;
}
