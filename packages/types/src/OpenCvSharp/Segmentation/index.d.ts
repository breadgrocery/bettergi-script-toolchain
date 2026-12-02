// OpenCvSharp 4.11.0.20250507 generated declarations
import type { ClrHostType } from "../../Microsoft/ClearScript";
import type { DisposableCvObject } from "../Core";
import type { Point } from "../Geometry";
import type { InputArrayLike, OutputArrayLike } from "../InputOutputArray";

/** Intelligent Scissors image segmentation This class is used to find the path */
export interface IntelligentScissorsMB extends DisposableCvObject {
  /**
   * Specify weights of feature functions Consider keeping weights normalized
   * @param weightNonEdge Specify cost of non-edge pixels (default: 0.43f)
   * @param weightGradientDirection Specify cost of gradient direction function (default: 0.43f)
   * @param weightGradientMagnitude Specify cost of gradient magnitude function (default: 0.14f)
   */
  setWeights(
    weightNonEdge: number,
    weightGradientDirection: number,
    weightGradientMagnitude: number
  ): IntelligentScissorsMB;
  /**
   * Specify gradient magnitude max value threshold Zero limit value is used to disable gradient magnitude
   * @param gradientMagnitudeThresholdMax Specify gradient magnitude max value threshold (default: 0, disabled)
   */
  setGradientMagnitudeMaxLimit(gradientMagnitudeThresholdMax?: number): IntelligentScissorsMB;
  /**
   * Switch to "Laplacian Zero-Crossing" edge feature extractor and specify its parameters This feature extractor
   * @param gradientMagnitudeMinValue Minimal gradient magnitude value for edge pixels (default: 0, check is disabled)
   */
  setEdgeFeatureZeroCrossingParameters(gradientMagnitudeMinValue?: number): IntelligentScissorsMB;
  /**
   * Switch edge feature extractor to use Canny edge detector Note: "Laplacian Zero-Crossing" feature extractor
   * @param threshold1 Threshold1
   * @param threshold2 Threshold2
   * @param apertureSize Aperture size
   * @param l2gradient L2gradient
   */
  setEdgeFeatureCannyParameters(
    threshold1: number,
    threshold2: number,
    apertureSize?: number,
    l2gradient?: boolean
  ): IntelligentScissorsMB;
  /**
   * Specify input image and extract image features
   * @param image input image
   */
  applyImage(image: InputArrayLike): IntelligentScissorsMB;
  /**
   * Specify custom features of imput image Customized advanced variant of applyImage() call
   * @param nonEdge Specify cost of non-edge pixels
   * @param gradientDirection Specify gradient direction feature
   * @param gradientMagnitude Specify cost of gradient magnitude function: Type is CV_32FC1
   * @param image Optional parameter
   */
  applyImageFeatures(
    nonEdge: InputArrayLike,
    gradientDirection: InputArrayLike,
    gradientMagnitude: InputArrayLike,
    image?: InputArrayLike | null
  ): IntelligentScissorsMB;
  /**
   * Prepares a map of optimal paths for the given source point on the image Note: applyImage() /
   * @param sourcePt The source point used to find the paths
   */
  buildMap(sourcePt: Point): void;
  /**
   * Extracts optimal contour for the given target point on the image Note: buildMap() must be called before this
   * @param targetPt The target point
   * @param contour contour The list of pixels which contains optimal path between the source and the target
   * @param backward Flag to indicate reverse order of retrived pixels
   */
  getContour(targetPt: Point, contour: OutputArrayLike, backward?: boolean): void;
}
export interface IntelligentScissorsMBHost extends ClrHostType<IntelligentScissorsMB> {
  /** Constructor */
  new (): IntelligentScissorsMB;
}
