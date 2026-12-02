// OpenCvSharp 4.11.0.20250507 generated declarations
import type { ClrArray, ClrEnum, ClrHostType } from "../../Microsoft/ClearScript";
import type { Algorithm } from "../Core";
import type { InputArrayLike, OutputArrayLike } from "../InputOutputArray";

export type BlockMeanHashMode = ClrEnum<"OpenCvSharp.ImgHash.BlockMeanHashMode">;
export interface BlockMeanHashModeHost extends ClrHostType<BlockMeanHashMode> {
  /** use fewer block and generate 16*16/8 uchar hash value */
  readonly mode0: BlockMeanHashMode;
  /** use block blocks(step sizes/2), generate 31*31/8 + 1 uchar hash value */
  readonly mode1: BlockMeanHashMode;
}

/** Computes average hash value of the input image */
export interface AverageHash extends ImgHashBase {}
export interface AverageHashHost extends ClrHostType<AverageHash> {
  /** Constructor */
  create(): AverageHash;
}

/** Image hash based on block mean */
export interface BlockMeanHash extends ImgHashBase {
  /**
   * @param mode Mode
   */
  setMode(mode: BlockMeanHashMode): void;
  getMean(): ClrArray<number>;
}
export interface BlockMeanHashHost extends ClrHostType<BlockMeanHash> {
  /**
   * Create BlockMeanHash object
   * @param mode Mode
   */
  create(mode?: BlockMeanHashMode): BlockMeanHash;
}

/** Image hash based on color moments */
export interface ColorMomentHash extends Omit<ImgHashBase, "compute"> {
  /**
   * Computes color moment hash of the input
   * @param inputArr input image want to compute hash value, type should be CV_8UC4, CV_8UC3 or CV_8UC1
   * @param outputArr 42 hash values with type CV_64F(double)
   */
  compute(inputArr: InputArrayLike, outputArr: OutputArrayLike): void;
}
export interface ColorMomentHashHost extends ClrHostType<ColorMomentHash> {
  /** Constructor */
  create(): ColorMomentHash;
}

/** The base class for image hash algorithms */
export interface ImgHashBase extends Algorithm {
  /**
   * Computes hash of the input image
   * @param inputArr input image want to compute hash value
   * @param outputArr hash of the image
   */
  compute(inputArr: InputArrayLike, outputArr: OutputArrayLike): void;
  /**
   * Compare the hash value between inOne and inTwo
   * @param hashOne Hash value one
   * @param hashTwo Hash value two
   */
  compare(hashOne: InputArrayLike, hashTwo: InputArrayLike): number;
}
export interface ImgHashBaseHost extends ClrHostType<ImgHashBase> {}

/** Marr-Hildreth Operator Based Hash, slowest but more discriminative */
export interface MarrHildrethHash extends Omit<ImgHashBase, "compute"> {
  /** int scale factor for marr wavelet (default=2) */
  alpha: number;
  /** int level of scale factor (default = 1) */
  scale: number;
  /**
   * @param alpha int scale factor for marr wavelet (default=2)
   * @param scale int level of scale factor (default = 1)
   */
  setKernelParam(alpha?: number, scale?: number): void;
  /**
   * Computes average hash value of the input image
   * @param inputArr input image want to compute hash value, type should be CV_8UC4, CV_8UC3, CV_8UC1
   * @param outputArr Hash value of input, it will contain 16 hex decimal number, return type is CV_8U
   */
  compute(inputArr: InputArrayLike, outputArr: OutputArrayLike): void;
}
export interface MarrHildrethHashHost extends ClrHostType<MarrHildrethHash> {
  /**
   * Create BlockMeanHash object
   * @param alpha int scale factor for marr wavelet (default=2)
   * @param scale int level of scale factor (default = 1)
   */
  create(alpha?: number, scale?: number): MarrHildrethHash;
}

/** pHash: Slower than average_hash, but tolerant of minor modifications */
export interface PHash extends Omit<ImgHashBase, "compute"> {
  /**
   * Computes pHash value of the input image
   * @param inputArr input image want to compute hash value, type should be CV_8UC4, CV_8UC3, CV_8UC1
   * @param outputArr Hash value of input, it will contain 8 uchar value
   */
  compute(inputArr: InputArrayLike, outputArr: OutputArrayLike): void;
}
export interface PHashHost extends ClrHostType<PHash> {
  /** Constructor */
  create(): PHash;
}

/** Image hash based on Radon transform */
export interface RadialVarianceHash extends Omit<ImgHashBase, "compute"> {
  /** Gaussian kernel standard deviation */
  sigma: number;
  /** The number of angles to consider */
  numOfAngleLine: number;
  /**
   * Computes average hash value of the input image
   * @param inputArr input image want to compute hash value, type should be CV_8UC4, CV_8UC3, CV_8UC1
   * @param outputArr Hash value of input
   */
  compute(inputArr: InputArrayLike, outputArr: OutputArrayLike): void;
}
export interface RadialVarianceHashHost extends ClrHostType<RadialVarianceHash> {
  /**
   * Create BlockMeanHash object
   * @param sigma Gaussian kernel standard deviation
   * @param numOfAngleLine The number of angles to consider
   */
  create(sigma?: number, numOfAngleLine?: number): RadialVarianceHash;
}
