// OpenCvSharp 4.11.0.20250507 generated declarations
import type { ClrArray, ClrHostType, HostOut } from "../../Microsoft/ClearScript";
import type { Rect } from "../Geometry";
import type { InputArrayLike, InputOutputArrayLike, OutputArrayLike } from "../InputOutputArray";

/** cv::optflow functions */
export interface CvOptFlowHost extends ClrHostType<unknown> {
  /**
   * Updates motion history image using the current silhouette
   * @param silhouette Silhouette mask that has non-zero pixels where the motion occurs
   * @param mhi Motion history image that is updated by the function (single-channel
   * @param timestamp Current time in milliseconds or other units
   * @param duration Maximal duration of the motion track in the same units as timestamp
   */
  updateMotionHistory(
    silhouette: InputArrayLike,
    mhi: InputOutputArrayLike,
    timestamp: number,
    duration: number
  ): void;
  /**
   * Computes the motion gradient orientation image from the motion history image
   * @param mhi Motion history single-channel floating-point image
   * @param mask Output mask image that has the type CV_8UC1 and the same size as mhi
   * @param orientation Output motion gradient orientation image that has the same type and the same size as mhi
   * @param delta1 Minimal (or maximal) allowed difference between mhi values within a pixel neighborhood
   * @param delta2 Maximal (or minimal) allowed difference between mhi values within a pixel neighborhood
   * @param apertureSize Aperture size
   */
  calcMotionGradient(
    mhi: InputArrayLike,
    mask: OutputArrayLike,
    orientation: OutputArrayLike,
    delta1: number,
    delta2: number,
    apertureSize?: number
  ): void;
  /**
   * Computes the global orientation of the selected motion history image part
   * @param orientation Motion gradient orientation image calculated by the function CalcMotionGradient()
   * @param mask Mask image
   * @param mhi Motion history image calculated by UpdateMotionHistory()
   * @param timestamp Timestamp passed to UpdateMotionHistory()
   * @param duration Maximum duration of a motion track in milliseconds, passed to UpdateMotionHistory()
   */
  calcGlobalOrientation(
    orientation: InputArrayLike,
    mask: InputArrayLike,
    mhi: InputArrayLike,
    timestamp: number,
    duration: number
  ): number;
  /**
   * Splits a motion history image into a few parts corresponding to separate independent motions (for example
   * @param mhi Motion history image
   * @param segmask Image where the found mask should be stored, single-channel, 32-bit floating-point
   * @param boundingRects Vector containing ROIs of motion connected components
   * @param timestamp Current time in milliseconds or other units
   * @param segThresh Segmentation threshold that is recommended to be equal to the interval between motion
   */
  segmentMotion(
    mhi: InputArrayLike,
    segmask: OutputArrayLike,
    boundingRects: HostOut<ClrArray<Rect>>,
    timestamp: number,
    segThresh: number
  ): void;
  /**
   * computes dense optical flow using Simple Flow algorithm
   * @param from First 8-bit 3-channel image
   * @param to Second 8-bit 3-channel image
   * @param flow Estimated flow
   * @param layers Number of layers
   * @param averagingBlockSize Size of block through which we sum up when calculate cost function for pixel
   * @param maxFlow maximal flow that we search at each level
   */
  calcOpticalFlowSF(
    from: InputArrayLike,
    to: InputArrayLike,
    flow: OutputArrayLike,
    layers: number,
    averagingBlockSize: number,
    maxFlow: number
  ): void;
  /**
   * computes dense optical flow using Simple Flow algorithm
   * @param from First 8-bit 3-channel image
   * @param to Second 8-bit 3-channel image
   * @param flow Estimated flow
   * @param layers Number of layers
   * @param averagingBlockSize Size of block through which we sum up when calculate cost function for pixel
   * @param maxFlow maximal flow that we search at each level
   * @param sigmaDist vector smooth spatial sigma parameter
   * @param sigmaColor vector smooth color sigma parameter
   * @param postprocessWindow window size for postprocess cross bilateral filter
   * @param sigmaDistFix spatial sigma for postprocess cross bilateralf filter
   * @param sigmaColorFix color sigma for postprocess cross bilateral filter
   * @param occThr threshold for detecting occlusions
   * @param upscaleAveragingRadius window size for bilateral upscale operation
   * @param upscaleSigmaDist spatial sigma for bilateral upscale operation
   * @param upscaleSigmaColor color sigma for bilateral upscale operation
   * @param speedUpThr threshold to detect point with irregular flow
   */
  calcOpticalFlowSF(
    from: InputArrayLike,
    to: InputArrayLike,
    flow: OutputArrayLike,
    layers: number,
    averagingBlockSize: number,
    maxFlow: number,
    sigmaDist: number,
    sigmaColor: number,
    postprocessWindow: number,
    sigmaDistFix: number,
    sigmaColorFix: number,
    occThr: number,
    upscaleAveragingRadius: number,
    upscaleSigmaDist: number,
    upscaleSigmaColor: number,
    speedUpThr: number
  ): void;
  /**
   * Fast dense optical flow based on PyrLK sparse matches interpolation
   * @param from first 8-bit 3-channel or 1-channel image
   * @param to second 8-bit 3-channel or 1-channel image of the same size as from
   * @param flow computed flow image that has the same size as from and CV_32FC2 type
   * @param gridStep stride used in sparse match computation
   * @param k number of nearest-neighbor matches considered, when fitting a locally affine model
   * @param sigma parameter defining how fast the weights decrease in the locally-weighted affine fitting
   * @param usePostProc defines whether the ximgproc::fastGlobalSmootherFilter() is used for post-processing after
   * @param fgsLambda see the respective parameter of the ximgproc::fastGlobalSmootherFilter()
   * @param fgsSigma see the respective parameter of the ximgproc::fastGlobalSmootherFilter()
   */
  calcOpticalFlowSparseToDense(
    from: InputArrayLike,
    to: InputArrayLike,
    flow: OutputArrayLike,
    gridStep?: number,
    k?: number,
    sigma?: number,
    usePostProc?: boolean,
    fgsLambda?: number,
    fgsSigma?: number
  ): void;
}
