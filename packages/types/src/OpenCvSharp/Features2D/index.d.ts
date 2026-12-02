// OpenCvSharp 4.11.0.20250507 generated declarations
import type { ClrHostType } from "../../Microsoft/ClearScript";
import type { Feature2D } from "../Core";

/** SIFT implementation */
export interface SIFT extends Feature2D {}
export interface SIFTHost extends ClrHostType<SIFT> {
  /**
   * The SIFT constructor
   * @param nFeatures The number of best features to retain
   * @param nOctaveLayers The number of layers in each octave
   * @param contrastThreshold The contrast threshold used to filter out weak features in semi-uniform
   * @param edgeThreshold The threshold used to filter out edge-like features
   * @param sigma The sigma of the Gaussian applied to the input image at the octave #0
   */
  create(
    nFeatures?: number,
    nOctaveLayers?: number,
    contrastThreshold?: number,
    edgeThreshold?: number,
    sigma?: number
  ): SIFT;
}
