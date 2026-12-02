// OpenCvSharp 4.11.0.20250507 generated declarations
import type { ClrEnumerable, ClrHostType } from "../../Microsoft/ClearScript";
import type { Feature2D } from "../Core";

/** BRIEF Descriptor */
export interface BriefDescriptorExtractor extends Feature2D {}
export interface BriefDescriptorExtractorHost extends ClrHostType<BriefDescriptorExtractor> {
  readonly PATCH_SIZE: number;
  readonly KERNEL_SIZE: number;
  /**
   * bytes is a length of descriptor in bytes
   * @param bytes Bytes
   */
  create(bytes?: number): BriefDescriptorExtractor;
}

/** FREAK implementation */
export interface FREAK extends Feature2D {}
export interface FREAKHost extends ClrHostType<FREAK> {
  /**
   * Constructor
   * @param orientationNormalized enable orientation normalization
   * @param scaleNormalized enable scale normalization
   * @param patternScale scaling of the description pattern
   * @param nOctaves number of octaves covered by the detected keypoints
   * @param selectedPairs (optional) user defined selected pairs
   */
  create(
    orientationNormalized?: boolean,
    scaleNormalized?: boolean,
    patternScale?: number,
    nOctaves?: number,
    selectedPairs?: ClrEnumerable<number> | null
  ): FREAK;
}

/** LATCH Descriptor */
export interface LATCH extends Feature2D {}
export interface LATCHHost extends ClrHostType<LATCH> {
  /**
   * Constructor
   * @param bytes the size of the descriptor - can be 64, 32, 16, 8, 4, 2 or 1
   * @param rotationInvariance whether or not the descriptor should compansate for orientation changes
   * @param halfSsdSize the size of half of the mini-patches size
   * @param sigma sigma value for GaussianBlur smoothing of the source image
   */
  create(bytes?: number, rotationInvariance?: boolean, halfSsdSize?: number, sigma?: number): LATCH;
}

/** Class implementing the locally uniform comparison image descriptor */
export interface LUCID extends Feature2D {}
export interface LUCIDHost extends ClrHostType<LUCID> {
  /**
   * Constructor
   * @param lucidKernel kernel for descriptor construction, where 1=3x3, 2=5x5, 3=7x7 and so forth
   * @param blurKernel kernel for blurring image prior to descriptor construction, where 1=3x3, 2=5x5
   */
  create(lucidKernel?: number, blurKernel?: number): LUCID;
}

/** Class for extracting Speeded Up Robust Features from an image */
export interface SURF extends Feature2D {
  /** Threshold for the keypoint detector */
  hessianThreshold: number;
  /** The number of a gaussian pyramid octaves that the detector uses */
  nOctaves: number;
  /** The number of images within each octave of a gaussian pyramid */
  nOctaveLayers: number;
  /** false means that the basic descriptors (64 elements each) shall be computed */
  extended: boolean;
  /** false means that detector computes orientation of each feature */
  upright: boolean;
}
export interface SURFHost extends ClrHostType<SURF> {
  /**
   * The SURF constructor
   * @param hessianThreshold Only features with keypoint.hessian larger than that are extracted
   * @param nOctaves The number of a gaussian pyramid octaves that the detector uses
   * @param nOctaveLayers The number of images within each octave of a gaussian pyramid
   * @param extended false means basic descriptors (64 elements each), true means extended descriptors
   * @param upright false means that detector computes orientation of each feature
   */
  create(
    hessianThreshold: number,
    nOctaves?: number,
    nOctaveLayers?: number,
    extended?: boolean,
    upright?: boolean
  ): SURF;
}

/** The "Star" Detector */
export interface StarDetector extends Feature2D {}
export interface StarDetectorHost extends ClrHostType<StarDetector> {
  /**
   * Constructor
   * @param maxSize Max size
   * @param responseThreshold Response threshold
   * @param lineThresholdProjected Line threshold projected
   * @param lineThresholdBinarized Line threshold binarized
   * @param suppressNonmaxSize Suppress nonmax size
   */
  create(
    maxSize?: number,
    responseThreshold?: number,
    lineThresholdProjected?: number,
    lineThresholdBinarized?: number,
    suppressNonmaxSize?: number
  ): StarDetector;
}
