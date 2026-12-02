// OpenCvSharp 4.11.0.20250507 generated declarations
import type { ClrEnum, ClrHostType, ClrObject } from "../../Microsoft/ClearScript";
import type { Tracker } from "../Core";
import type { InputArrayLike } from "../InputOutputArray";

export type TrackerTypes = ClrEnum<"OpenCvSharp.Tracking.TrackerTypes">;
export interface TrackerTypesHost extends ClrHostType<TrackerTypes> {
  readonly boosting: TrackerTypes;
  readonly GOTURN: TrackerTypes;
  readonly TLD: TrackerTypes;
  readonly KCF: TrackerTypes;
  readonly medianFlow: TrackerTypes;
  readonly MIL: TrackerTypes;
}

/** the CSRT tracker The implementation is based on Discriminative Correlation Filter with Channel and Spatial */
export interface TrackerCSRT extends Tracker {
  /**
   * @param mask Optional operation mask
   */
  setInitialMask(mask: InputArrayLike): void;
}
export interface TrackerCSRTHost extends ClrHostType<TrackerCSRT> {
  /** Constructor */
  create(): TrackerCSRT;
  /**
   * Constructor
   * @param parameters CSRT parameters
   */
  create(parameters: TrackerCSRT_Params): TrackerCSRT;
  readonly Params: TrackerCSRT_ParamsHost;
}

/** CSRT Params */
export interface TrackerCSRT_Params extends ClrObject {
  useHog: number;
  useColorNames: number;
  useGray: number;
  useRgb: number;
  useChannelWeights: number;
  useSegmentation: number;
  /** Window function: "hann", "cheb", "kaiser" */
  windowFunction: string;
  kaiserAlpha: number;
  chebAttenuation: number;
  templateSize: number;
  gslSigma: number;
  hogOrientations: number;
  hogClip: number;
  padding: number;
  filterLr: number;
  weightsLr: number;
  numHogChannelsUsed: number;
  admmIterations: number;
  histogramBins: number;
  histogramLr: number;
  backgroundRatio: number;
  numberOfScales: number;
  scaleSigmaFactor: number;
  scaleModelMaxArea: number;
  scaleLr: number;
  scaleStep: number;
  /** we lost the target, if the psr is lower than this */
  psrThreshold: number;
}
export interface TrackerCSRT_ParamsHost extends ClrHostType<TrackerCSRT_Params> {
  new (): TrackerCSRT_Params;
}

/** KCF is a novel tracking framework that utilizes properties of circulant matrix to enhance the processing speed */
export interface TrackerKCF extends Tracker {}
export interface TrackerKCFHost extends ClrHostType<TrackerKCF> {
  /** Constructor */
  create(): TrackerKCF;
  /**
   * Constructor
   * @param parameters KCF parameters TrackerKCF::Params
   */
  create(parameters: TrackerKCF_Params): TrackerKCF;
  readonly Params: TrackerKCF_ParamsHost;
}

export interface TrackerKCF_Params extends ClrObject {
  /** detection confidence threshold */
  detectThresh: number;
  /** gaussian kernel bandwidth */
  sigma: number;
  /** regularization */
  lambda: number;
  /** linear interpolation factor for adaptation */
  interpFactor: number;
  /** spatial bandwidth (proportional to target) */
  outputSigmaFactor: number;
  /** compression learning rate */
  pcaLearningRate: number;
  /** activate the resize feature to improve the processing speed */
  resize: boolean;
  /** split the training coefficients into two matrices */
  splitCoeff: boolean;
  /** wrap around the kernel values */
  wrapKernel: boolean;
  /** activate the pca method to compress the features */
  compressFeature: boolean;
  /** threshold for the ROI size */
  maxPatchSize: number;
  /** feature size after compression */
  compressedSize: number;
  /** compressed descriptors of TrackerKCF::MODE */
  descPca: number;
  /** non-compressed descriptors of TrackerKCF::MODE */
  descNpca: number;
}
export interface TrackerKCF_ParamsHost extends ClrHostType<TrackerKCF_Params> {
  new (): TrackerKCF_Params;
}
