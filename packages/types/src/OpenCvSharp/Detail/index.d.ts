// OpenCvSharp 4.11.0.20250507 generated declarations
import type {
  ClrArray,
  ClrDisposable,
  ClrEnum,
  ClrEnumerable,
  ClrHostType,
  ClrObject,
  ClrReadOnlyList
} from "../../Microsoft/ClearScript";
import type { DisposableCvObject, Feature2D } from "../Core";
import type { DMatch, KeyPoint, Size } from "../Geometry";
import type { InputArrayLike } from "../InputOutputArray";
import type { Mat } from "../Mat";

export type WaveCorrectKind = ClrEnum<"OpenCvSharp.Detail.WaveCorrectKind">;
export interface WaveCorrectKindHost extends ClrHostType<WaveCorrectKind> {
  readonly horizontal: WaveCorrectKind;
  readonly vertical: WaveCorrectKind;
}

/** Features matcher similar to cv::detail::BestOf2NearestMatcher which finds two best matches for each feature */
export interface AffineBestOf2NearestMatcher extends BestOf2NearestMatcher {}
export interface AffineBestOf2NearestMatcherHost extends ClrHostType<AffineBestOf2NearestMatcher> {
  /**
   * Constructs a "best of 2 nearest" matcher that expects affine transformation between images
   * @param fullAffine whether to use full affine transformation with 6 degress of freedom or reduced
   * @param tryUseGpu Should try to use GPU or not
   * @param matchConf Match distances ration threshold
   * @param numMatchesThresh1 Minimum number of matches required for the 2D affine transform estimation used in
   */
  new (
    fullAffine?: boolean,
    tryUseGpu?: boolean,
    matchConf?: number,
    numMatchesThresh1?: number
  ): AffineBestOf2NearestMatcher;
}

/** Features matcher which finds two best matches for each feature and leaves the best one only if the ratio */
export interface BestOf2NearestMatcher extends Omit<FeaturesMatcher, "collectGarbage"> {
  /** Frees unused memory allocated before if there is any */
  collectGarbage(): void;
}
export interface BestOf2NearestMatcherHost extends ClrHostType<BestOf2NearestMatcher> {
  /**
   * Constructs a "best of 2 nearest" matcher
   * @param tryUseGpu Should try to use GPU or not
   * @param matchConf Match distances ration threshold
   * @param numMatchesThresh1 Minimum number of matches required for the 2D projective transform estimation used in
   * @param numMatchesThresh2 Minimum number of matches required for the 2D projective transform re-estimation
   */
  new (
    tryUseGpu?: boolean,
    matchConf?: number,
    numMatchesThresh1?: number,
    numMatchesThresh2?: number
  ): BestOf2NearestMatcher;
}

export interface Blender extends ClrObject {}
export interface BlenderHost extends ClrHostType<Blender> {
  new (): Blender;
}

export interface BundleAdjusterBase extends ClrObject {}
export interface BundleAdjusterBaseHost extends ClrHostType<BundleAdjusterBase> {
  new (): BundleAdjusterBase;
}

export interface CameraParams extends ClrObject {}
export interface CameraParamsHost extends ClrHostType<CameraParams> {
  new (): CameraParams;
}

/** cv::detail functions */
export interface CvDetailHost extends ClrHostType<unknown> {
  /**
   * @param featuresFinder Features finder
   * @param images Images
   * @param masks Masks
   */
  computeImageFeatures(
    featuresFinder: Feature2D,
    images: ClrEnumerable<Mat>,
    masks?: ClrEnumerable<Mat> | null
  ): ClrArray<ImageFeatures>;
  /**
   * @param featuresFinder Features finder
   * @param image Input image
   * @param mask Optional operation mask
   */
  computeImageFeatures(
    featuresFinder: Feature2D,
    image: InputArrayLike,
    mask?: InputArrayLike | null
  ): ImageFeatures;
}

export interface ExposureCompensator extends ClrObject {}
export interface ExposureCompensatorHost extends ClrHostType<ExposureCompensator> {
  new (): ExposureCompensator;
}

export interface FeaturesFinder extends ClrObject {}
export interface FeaturesFinderHost extends ClrHostType<FeaturesFinder> {
  new (): FeaturesFinder;
}

/** Feature matchers base class */
export interface FeaturesMatcher extends DisposableCvObject {
  /**
   * Performs images matching
   * @param features1 First image features
   * @param features2 Second image features
   */
  apply(features1: ImageFeatures, features2: ImageFeatures): MatchesInfo;
  /**
   * Performs images matching
   * @param features Features of the source images
   * @param mask Mask indicating which image pairs must be matched
   */
  apply(features: ClrEnumerable<ImageFeatures>, mask?: Mat | null): ClrArray<MatchesInfo>;
  /** True, if it's possible to use the same matcher instance in parallel, false otherwise */
  isThreadSafe(): boolean;
  /** Frees unused memory allocated before if there is any */
  collectGarbage(): void;
}
export interface FeaturesMatcherHost extends ClrHostType<FeaturesMatcher> {}

/** Structure containing image keypoints and descriptors */
export interface ImageFeatures extends ClrObject {
  readonly imgIdx: number;
  readonly imgSize: Size;
  readonly keypoints: ClrReadOnlyList<KeyPoint>;
  readonly descriptors: Mat;
  dispose(): void;
}
export interface ImageFeaturesHost extends ClrHostType<ImageFeatures> {
  /**
   * Constructor
   * @param imgIdx Img idx
   * @param imgSize Img size
   * @param keypoints Keypoints
   * @param descriptors Descriptors
   */
  new (
    imgIdx: number,
    imgSize: Size,
    keypoints: ClrReadOnlyList<KeyPoint>,
    descriptors: Mat
  ): ImageFeatures;
}

/** Structure containing information about matches between two images */
export interface MatchesInfo extends ClrObject {
  /** Images indices (optional) */
  readonly srcImgIdx: number;
  /** Images indices (optional) */
  readonly dstImgIdx: number;
  readonly matches: ClrReadOnlyList<DMatch>;
  /** Geometrically consistent matches mask */
  readonly inliersMask: ClrReadOnlyList<number>;
  /** Number of geometrically consistent matches */
  readonly numInliers: number;
  /** Estimated transformation */
  readonly h: Mat;
  /** Confidence two images are from the same panorama */
  readonly confidence: number;
  /** Dispose H */
  dispose(): void;
}
export interface MatchesInfoHost extends ClrHostType<MatchesInfo> {
  /**
   * Constructor
   * @param srcImgIdx Src img idx
   * @param dstImgIdx Dst img idx
   * @param matches Matches
   * @param inliersMask Inliers mask
   * @param numInliers Num inliers
   * @param h Height
   * @param confidence Confidence
   */
  new (
    srcImgIdx: number,
    dstImgIdx: number,
    matches: ClrReadOnlyList<DMatch>,
    inliersMask: ClrReadOnlyList<number>,
    numInliers: number,
    h: Mat,
    confidence: number
  ): MatchesInfo;
  /**
   * Copy constructor
   * @param other Other instance
   */
  new (other: MatchesInfo): MatchesInfo;
}

export interface SeamFinder extends ClrObject {}
export interface SeamFinderHost extends ClrHostType<SeamFinder> {
  new (): SeamFinder;
}

export interface WImageFeatures extends ClrObject {
  imgIdx: number;
  imgSize: Size;
}
export interface WImageFeaturesHost extends ClrHostType<WImageFeatures> {
  new (): WImageFeatures;
}

export interface WarperCreator extends ClrObject {}
export interface WarperCreatorHost extends ClrHostType<WarperCreator> {
  new (): WarperCreator;
}
