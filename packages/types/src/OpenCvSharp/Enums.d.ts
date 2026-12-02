// OpenCvSharp 4.11.0.20250507 generated declarations
import type { ClrEnum, ClrHostType } from "../Microsoft/ClearScript";

/** cv::AKAZE descriptor type */
export type AKAZEDescriptorType = ClrEnum<"OpenCvSharp.AKAZEDescriptorType">;
export interface AKAZEDescriptorTypeHost extends ClrHostType<AKAZEDescriptorType> {
  /** Upright descriptors, not invariant to rotation */
  readonly kazeUpright: AKAZEDescriptorType;
  readonly KAZE: AKAZEDescriptorType;
  readonly mldbUpright: AKAZEDescriptorType;
  /** Upright descriptors, not invariant to rotation */
  readonly MLDB: AKAZEDescriptorType;
}

/** cv::AccessFlag ([Flags] combine via host.flags(...)) */
export type AccessFlag = ClrEnum<"OpenCvSharp.AccessFlag">;
export interface AccessFlagHost extends ClrHostType<AccessFlag> {
  readonly READ: AccessFlag;
  readonly WRITE: AccessFlag;
  readonly RW: AccessFlag;
  readonly MASK: AccessFlag;
  readonly FAST: AccessFlag;
}

/** Adaptive thresholding algorithms */
export type AdaptiveThresholdTypes = ClrEnum<"OpenCvSharp.AdaptiveThresholdTypes">;
export interface AdaptiveThresholdTypesHost extends ClrHostType<AdaptiveThresholdTypes> {
  /** It is a mean of block_size × block_size pixel neighborhood, subtracted by param1 */
  readonly meanC: AdaptiveThresholdTypes;
  /** it is a weighted sum (Gaussian) of block_size × block_size pixel neighborhood, subtracted by param1 */
  readonly gaussianC: AdaptiveThresholdTypes;
}

/** AGAST type one of the four neighborhoods as defined in the paper */
export type AgastFeatureDetector_DetectorType =
  ClrEnum<"OpenCvSharp.AgastFeatureDetector.DetectorType">;
export interface AgastFeatureDetector_DetectorTypeHost extends ClrHostType<AgastFeatureDetector_DetectorType> {
  readonly AGAST_5_8: AgastFeatureDetector_DetectorType;
  readonly AGAST_7_12d: AgastFeatureDetector_DetectorType;
  readonly AGAST_7_12s: AgastFeatureDetector_DetectorType;
  readonly OAST_9_16: AgastFeatureDetector_DetectorType;
}

/** cv::Algorithm parameter type */
export type AlgorithmParamType = ClrEnum<"OpenCvSharp.AlgorithmParamType">;
export interface AlgorithmParamTypeHost extends ClrHostType<AlgorithmParamType> {
  readonly int: AlgorithmParamType;
  readonly boolean: AlgorithmParamType;
  readonly real: AlgorithmParamType;
  readonly string: AlgorithmParamType;
  readonly mat: AlgorithmParamType;
  readonly matVector: AlgorithmParamType;
  readonly algorithm: AlgorithmParamType;
  readonly float: AlgorithmParamType;
  readonly unsignedInt: AlgorithmParamType;
  readonly uint64: AlgorithmParamType;
  readonly short: AlgorithmParamType;
  readonly uchar: AlgorithmParamType;
}

/** Type of the border to create around the copied source image rectangle */
export type BorderTypes = ClrEnum<"OpenCvSharp.BorderTypes">;
export interface BorderTypesHost extends ClrHostType<BorderTypes> {
  /** Border is filled with the fixed value, passed as last parameter of the function */
  readonly constant: BorderTypes;
  /** The pixels from the top and bottom rows */
  readonly replicate: BorderTypes;
  /** `fedcba|abcdefgh|hgfedcb` */
  readonly reflect: BorderTypes;
  /** `cdefgh|abcdefgh|abcdefg` */
  readonly wrap: BorderTypes;
  /** `gfedcb|abcdefgh|gfedcba` */
  readonly reflect101: BorderTypes;
  /** `uvwxyz|absdefgh|ijklmno` */
  readonly transparent: BorderTypes;
  /** same as BORDER_REFLECT_101 */
  readonly default: BorderTypes;
  /** do not look outside of ROI */
  readonly isolated: BorderTypes;
}

/** Button type flags (cv::createButton) */
export type ButtonType = ClrEnum<"OpenCvSharp.ButtonType">;
export interface ButtonTypeHost extends ClrHostType<ButtonType> {
  /** The button will be a push button */
  readonly pushButton: ButtonType;
  /** The button will be a checkbox button */
  readonly checkbox: ButtonType;
  /** The button will be a radiobox button */
  readonly radiobox: ButtonType;
}

/** Different flags for cvCalibrateCamera2 and cvStereoCalibrate ([Flags] combine via host.flags(...)) */
export type CalibrationFlags = ClrEnum<"OpenCvSharp.CalibrationFlags">;
export interface CalibrationFlagsHost extends ClrHostType<CalibrationFlags> {
  readonly none: CalibrationFlags;
  /** The flag allows the function to optimize some or all of the intrinsic parameters */
  readonly useIntrinsicGuess: CalibrationFlags;
  /** fyk is optimized, but the ratio fxk/fyk is fixed */
  readonly fixAspectRatio: CalibrationFlags;
  /** The principal points are fixed during the optimization */
  readonly fixPrincipalPoint: CalibrationFlags;
  /** Tangential distortion coefficients are set to zeros and do not change during the optimization */
  readonly zeroTangentDist: CalibrationFlags;
  /** fxk and fyk are fixed */
  readonly fixFocalLength: CalibrationFlags;
  /** The 0-th distortion coefficients (k1) are fixed */
  readonly fixK1: CalibrationFlags;
  /** The 1-th distortion coefficients (k2) are fixed */
  readonly fixK2: CalibrationFlags;
  /** The 4-th distortion coefficients (k3) are fixed */
  readonly fixK3: CalibrationFlags;
  /** Do not change the corresponding radial distortion coefficient during the optimization */
  readonly fixK4: CalibrationFlags;
  /** Do not change the corresponding radial distortion coefficient during the optimization */
  readonly fixK5: CalibrationFlags;
  /** Do not change the corresponding radial distortion coefficient during the optimization */
  readonly fixK6: CalibrationFlags;
  /** Enable coefficients k4, k5 and k6 */
  readonly rationalModel: CalibrationFlags;
  readonly thinPrismModel: CalibrationFlags;
  readonly fixS1S2S3S4: CalibrationFlags;
  /** If it is set, camera_matrix1,2, as well as dist_coeffs1,2 are fixed */
  readonly fixIntrinsic: CalibrationFlags;
  /** Enforces fx0=fx1 and fy0=fy1 */
  readonly sameFocalLength: CalibrationFlags;
  /** for stereo rectification */
  readonly zeroDisparity: CalibrationFlags;
}

/** channel indices for multi-head camera live streams */
export type CameraChannels = ClrEnum<"OpenCvSharp.CameraChannels">;
export interface CameraChannelsHost extends ClrHostType<CameraChannels> {
  /** Depth values in mm (CV_16UC1) */
  readonly OpenNI_DepthMap: CameraChannels;
  /** XYZ in meters (CV_32FC3) */
  readonly OpenNI_PointCloudMap: CameraChannels;
  /** Disparity in pixels (CV_8UC1) */
  readonly OpenNI_DisparityMap: CameraChannels;
  /** Disparity in pixels (CV_32FC1) */
  readonly OpenNI_DisparityMap32F: CameraChannels;
  /** CV_8UC1 */
  readonly OpenNI_ValidDepthMask: CameraChannels;
}

/** Position in relative units */
export type CapturePosAviRatio = ClrEnum<"OpenCvSharp.CapturePosAviRatio">;
export interface CapturePosAviRatioHost extends ClrHostType<CapturePosAviRatio> {
  /** Start of the file */
  readonly start: CapturePosAviRatio;
  /** End of the file */
  readonly end: CapturePosAviRatio;
}

/** Capture type of CvCapture (Camera or AVI file) */
export type CaptureType = ClrEnum<"OpenCvSharp.CaptureType">;
export interface CaptureTypeHost extends ClrHostType<CaptureType> {
  /** Captures from an AVI file */
  readonly file: CaptureType;
  /** Captures from digital camera */
  readonly camera: CaptureType;
  readonly notSpecified: CaptureType;
}

/** Various operation flags for cvFindChessboardCorners ([Flags] combine via host.flags(...)) */
export type ChessboardFlags = ClrEnum<"OpenCvSharp.ChessboardFlags">;
export interface ChessboardFlagsHost extends ClrHostType<ChessboardFlags> {
  readonly none: ChessboardFlags;
  /** Use adaptive thresholding to convert the image to black-n-white, rather than a fixed threshold level */
  readonly adaptiveThresh: ChessboardFlags;
  /** Normalize the image using cvNormalizeHist before applying fixed or adaptive thresholding */
  readonly normalizeImage: ChessboardFlags;
  /** Use additional criteria (like contour area, perimeter */
  readonly filterQuads: ChessboardFlags;
  /** Run a fast check on the image that looks for chessboard corners, and shortcut the call if none is found */
  readonly fastCheck: ChessboardFlags;
  /** Run an exhaustive search to improve detection rate */
  readonly exhaustive: ChessboardFlags;
  /** Up sample input image to improve sub-pixel accuracy due to aliasing effects */
  readonly accuracy: ChessboardFlags;
}

/** The flag specifying the relation between the elements to be checked */
export type CmpType = ClrEnum<"OpenCvSharp.CmpType">;
export interface CmpTypeHost extends ClrHostType<CmpType> {
  /** src1(I) "equal to" src2(I) */
  readonly EQ: CmpType;
  /** src1(I) "greater than" src2(I) */
  readonly GT: CmpType;
  /** src1(I) "greater or equal" src2(I) */
  readonly GE: CmpType;
  /** src1(I) "less than" src2(I) */
  readonly LT: CmpType;
  /** src1(I) "less or equal" src2(I) */
  readonly LE: CmpType;
  /** src1(I) "not equal to" src2(I) */
  readonly NE: CmpType;
}

/** Color conversion operation for cv::cvtColor */
export type ColorConversionCodes = ClrEnum<"OpenCvSharp.ColorConversionCodes">;
export interface ColorConversionCodesHost extends ClrHostType<ColorConversionCodes> {
  readonly BGR2BGRA: ColorConversionCodes;
  readonly RGB2RGBA: ColorConversionCodes;
  readonly BGRA2BGR: ColorConversionCodes;
  readonly RGBA2RGB: ColorConversionCodes;
  readonly BGR2RGBA: ColorConversionCodes;
  readonly RGB2BGRA: ColorConversionCodes;
  readonly RGBA2BGR: ColorConversionCodes;
  readonly BGRA2RGB: ColorConversionCodes;
  readonly BGR2RGB: ColorConversionCodes;
  readonly RGB2BGR: ColorConversionCodes;
  readonly BGRA2RGBA: ColorConversionCodes;
  readonly RGBA2BGRA: ColorConversionCodes;
  readonly BGR2GRAY: ColorConversionCodes;
  readonly RGB2GRAY: ColorConversionCodes;
  readonly GRAY2BGR: ColorConversionCodes;
  readonly GRAY2RGB: ColorConversionCodes;
  readonly GRAY2BGRA: ColorConversionCodes;
  readonly GRAY2RGBA: ColorConversionCodes;
  readonly BGRA2GRAY: ColorConversionCodes;
  readonly RGBA2GRAY: ColorConversionCodes;
  readonly BGR2BGR565: ColorConversionCodes;
  readonly RGB2BGR565: ColorConversionCodes;
  readonly BGR5652BGR: ColorConversionCodes;
  readonly BGR5652RGB: ColorConversionCodes;
  readonly BGRA2BGR565: ColorConversionCodes;
  readonly RGBA2BGR565: ColorConversionCodes;
  readonly BGR5652BGRA: ColorConversionCodes;
  readonly BGR5652RGBA: ColorConversionCodes;
  readonly GRAY2BGR565: ColorConversionCodes;
  readonly BGR5652GRAY: ColorConversionCodes;
  readonly BGR2BGR555: ColorConversionCodes;
  readonly RGB2BGR555: ColorConversionCodes;
  readonly BGR5552BGR: ColorConversionCodes;
  readonly BGR5552RGB: ColorConversionCodes;
  readonly BGRA2BGR555: ColorConversionCodes;
  readonly RGBA2BGR555: ColorConversionCodes;
  readonly BGR5552BGRA: ColorConversionCodes;
  readonly BGR5552RGBA: ColorConversionCodes;
  readonly GRAY2BGR555: ColorConversionCodes;
  readonly BGR5552GRAY: ColorConversionCodes;
  readonly BGR2XYZ: ColorConversionCodes;
  readonly RGB2XYZ: ColorConversionCodes;
  readonly XYZ2BGR: ColorConversionCodes;
  readonly XYZ2RGB: ColorConversionCodes;
  readonly BGR2YCrCb: ColorConversionCodes;
  readonly RGB2YCrCb: ColorConversionCodes;
  readonly YCrCb2BGR: ColorConversionCodes;
  readonly YCrCb2RGB: ColorConversionCodes;
  readonly BGR2HSV: ColorConversionCodes;
  readonly RGB2HSV: ColorConversionCodes;
  readonly BGR2Lab: ColorConversionCodes;
  readonly RGB2Lab: ColorConversionCodes;
  readonly BGR2Luv: ColorConversionCodes;
  readonly RGB2Luv: ColorConversionCodes;
  readonly BGR2HLS: ColorConversionCodes;
  readonly RGB2HLS: ColorConversionCodes;
  readonly HSV2BGR: ColorConversionCodes;
  readonly HSV2RGB: ColorConversionCodes;
  readonly Lab2BGR: ColorConversionCodes;
  readonly Lab2RGB: ColorConversionCodes;
  readonly Luv2BGR: ColorConversionCodes;
  readonly Luv2RGB: ColorConversionCodes;
  readonly HLS2BGR: ColorConversionCodes;
  readonly HLS2RGB: ColorConversionCodes;
  readonly BGR2HSV_FULL: ColorConversionCodes;
  readonly RGB2HSV_FULL: ColorConversionCodes;
  readonly BGR2HLS_FULL: ColorConversionCodes;
  readonly RGB2HLS_FULL: ColorConversionCodes;
  readonly HSV2BGR_FULL: ColorConversionCodes;
  readonly HSV2RGB_FULL: ColorConversionCodes;
  readonly HLS2BGR_FULL: ColorConversionCodes;
  readonly HLS2RGB_FULL: ColorConversionCodes;
  readonly LBGR2Lab: ColorConversionCodes;
  readonly LRGB2Lab: ColorConversionCodes;
  readonly LBGR2Luv: ColorConversionCodes;
  readonly LRGB2Luv: ColorConversionCodes;
  readonly Lab2LBGR: ColorConversionCodes;
  readonly Lab2LRGB: ColorConversionCodes;
  readonly Luv2LBGR: ColorConversionCodes;
  readonly Luv2LRGB: ColorConversionCodes;
  readonly BGR2YUV: ColorConversionCodes;
  readonly RGB2YUV: ColorConversionCodes;
  readonly YUV2BGR: ColorConversionCodes;
  readonly YUV2RGB: ColorConversionCodes;
  readonly YUV2RGB_NV12: ColorConversionCodes;
  readonly YUV2BGR_NV12: ColorConversionCodes;
  readonly YUV2RGB_NV21: ColorConversionCodes;
  readonly YUV2BGR_NV21: ColorConversionCodes;
  readonly YUV420sp2RGB: ColorConversionCodes;
  readonly YUV420sp2BGR: ColorConversionCodes;
  readonly YUV2RGBA_NV12: ColorConversionCodes;
  readonly YUV2BGRA_NV12: ColorConversionCodes;
  readonly YUV2RGBA_NV21: ColorConversionCodes;
  readonly YUV2BGRA_NV21: ColorConversionCodes;
  readonly YUV420sp2RGBA: ColorConversionCodes;
  readonly YUV420sp2BGRA: ColorConversionCodes;
  readonly YUV2RGB_YV12: ColorConversionCodes;
  readonly YUV2BGR_YV12: ColorConversionCodes;
  readonly YUV2RGB_IYUV: ColorConversionCodes;
  readonly YUV2BGR_IYUV: ColorConversionCodes;
  readonly YUV2RGB_I420: ColorConversionCodes;
  readonly YUV2BGR_I420: ColorConversionCodes;
  readonly YUV420p2RGB: ColorConversionCodes;
  readonly YUV420p2BGR: ColorConversionCodes;
  readonly YUV2RGBA_YV12: ColorConversionCodes;
  readonly YUV2BGRA_YV12: ColorConversionCodes;
  readonly YUV2RGBA_IYUV: ColorConversionCodes;
  readonly YUV2BGRA_IYUV: ColorConversionCodes;
  readonly YUV2RGBA_I420: ColorConversionCodes;
  readonly YUV2BGRA_I420: ColorConversionCodes;
  readonly YUV420p2RGBA: ColorConversionCodes;
  readonly YUV420p2BGRA: ColorConversionCodes;
  readonly YUV2GRAY_420: ColorConversionCodes;
  readonly YUV2GRAY_NV21: ColorConversionCodes;
  readonly YUV2GRAY_NV12: ColorConversionCodes;
  readonly YUV2GRAY_YV12: ColorConversionCodes;
  readonly YUV2GRAY_IYUV: ColorConversionCodes;
  readonly YUV2GRAY_I420: ColorConversionCodes;
  readonly YUV420sp2GRAY: ColorConversionCodes;
  readonly YUV420p2GRAY: ColorConversionCodes;
  readonly YUV2RGB_UYVY: ColorConversionCodes;
  readonly YUV2BGR_UYVY: ColorConversionCodes;
  readonly YUV2RGB_Y422: ColorConversionCodes;
  readonly YUV2BGR_Y422: ColorConversionCodes;
  readonly YUV2RGB_UYNV: ColorConversionCodes;
  readonly YUV2BGR_UYNV: ColorConversionCodes;
  readonly YUV2RGBA_UYVY: ColorConversionCodes;
  readonly YUV2BGRA_UYVY: ColorConversionCodes;
  readonly YUV2RGBA_Y422: ColorConversionCodes;
  readonly YUV2BGRA_Y422: ColorConversionCodes;
  readonly YUV2RGBA_UYNV: ColorConversionCodes;
  readonly YUV2BGRA_UYNV: ColorConversionCodes;
  readonly YUV2RGB_YUY2: ColorConversionCodes;
  readonly YUV2BGR_YUY2: ColorConversionCodes;
  readonly YUV2RGB_YVYU: ColorConversionCodes;
  readonly YUV2BGR_YVYU: ColorConversionCodes;
  readonly YUV2RGB_YUYV: ColorConversionCodes;
  readonly YUV2BGR_YUYV: ColorConversionCodes;
  readonly YUV2RGB_YUNV: ColorConversionCodes;
  readonly YUV2BGR_YUNV: ColorConversionCodes;
  readonly YUV2RGBA_YUY2: ColorConversionCodes;
  readonly YUV2BGRA_YUY2: ColorConversionCodes;
  readonly YUV2RGBA_YVYU: ColorConversionCodes;
  readonly YUV2BGRA_YVYU: ColorConversionCodes;
  readonly YUV2RGBA_YUYV: ColorConversionCodes;
  readonly YUV2BGRA_YUYV: ColorConversionCodes;
  readonly YUV2RGBA_YUNV: ColorConversionCodes;
  readonly YUV2BGRA_YUNV: ColorConversionCodes;
  readonly YUV2GRAY_UYVY: ColorConversionCodes;
  readonly YUV2GRAY_YUY2: ColorConversionCodes;
  readonly YUV2GRAY_Y422: ColorConversionCodes;
  readonly YUV2GRAY_UYNV: ColorConversionCodes;
  readonly YUV2GRAY_YVYU: ColorConversionCodes;
  readonly YUV2GRAY_YUYV: ColorConversionCodes;
  readonly YUV2GRAY_YUNV: ColorConversionCodes;
  readonly RGBA2mRGBA: ColorConversionCodes;
  readonly mRGBA2RGBA: ColorConversionCodes;
  readonly RGB2YUV_I420: ColorConversionCodes;
  readonly BGR2YUV_I420: ColorConversionCodes;
  readonly RGB2YUV_IYUV: ColorConversionCodes;
  readonly BGR2YUV_IYUV: ColorConversionCodes;
  readonly RGBA2YUV_I420: ColorConversionCodes;
  readonly BGRA2YUV_I420: ColorConversionCodes;
  readonly RGBA2YUV_IYUV: ColorConversionCodes;
  readonly BGRA2YUV_IYUV: ColorConversionCodes;
  readonly RGB2YUV_YV12: ColorConversionCodes;
  readonly BGR2YUV_YV12: ColorConversionCodes;
  readonly RGBA2YUV_YV12: ColorConversionCodes;
  readonly BGRA2YUV_YV12: ColorConversionCodes;
  readonly BayerBG2BGR: ColorConversionCodes;
  readonly BayerGB2BGR: ColorConversionCodes;
  readonly BayerRG2BGR: ColorConversionCodes;
  readonly BayerGR2BGR: ColorConversionCodes;
  readonly BayerBG2RGB: ColorConversionCodes;
  readonly BayerGB2RGB: ColorConversionCodes;
  readonly BayerRG2RGB: ColorConversionCodes;
  readonly BayerGR2RGB: ColorConversionCodes;
  readonly BayerBG2GRAY: ColorConversionCodes;
  readonly BayerGB2GRAY: ColorConversionCodes;
  readonly BayerRG2GRAY: ColorConversionCodes;
  readonly BayerGR2GRAY: ColorConversionCodes;
  readonly BayerBG2BGR_VNG: ColorConversionCodes;
  readonly BayerGB2BGR_VNG: ColorConversionCodes;
  readonly BayerRG2BGR_VNG: ColorConversionCodes;
  readonly BayerGR2BGR_VNG: ColorConversionCodes;
  readonly BayerBG2RGB_VNG: ColorConversionCodes;
  readonly BayerGB2RGB_VNG: ColorConversionCodes;
  readonly BayerRG2RGB_VNG: ColorConversionCodes;
  readonly BayerGR2RGB_VNG: ColorConversionCodes;
  readonly BayerBG2BGR_EA: ColorConversionCodes;
  readonly BayerGB2BGR_EA: ColorConversionCodes;
  readonly BayerRG2BGR_EA: ColorConversionCodes;
  readonly BayerGR2BGR_EA: ColorConversionCodes;
  readonly BayerBG2RGB_EA: ColorConversionCodes;
  readonly BayerGB2RGB_EA: ColorConversionCodes;
  readonly BayerRG2RGB_EA: ColorConversionCodes;
  readonly BayerGR2RGB_EA: ColorConversionCodes;
  readonly COLORCVT_MAX: ColorConversionCodes;
}

/** GNU Octave/MATLAB equivalent colormaps */
export type ColormapTypes = ClrEnum<"OpenCvSharp.ColormapTypes">;
export interface ColormapTypesHost extends ClrHostType<ColormapTypes> {
  readonly autumn: ColormapTypes;
  readonly bone: ColormapTypes;
  readonly jet: ColormapTypes;
  readonly winter: ColormapTypes;
  readonly rainbow: ColormapTypes;
  readonly ocean: ColormapTypes;
  readonly summer: ColormapTypes;
  readonly spring: ColormapTypes;
  readonly cool: ColormapTypes;
  readonly hsv: ColormapTypes;
  readonly pink: ColormapTypes;
  readonly hot: ColormapTypes;
  readonly parula: ColormapTypes;
  readonly magma: ColormapTypes;
  readonly inferno: ColormapTypes;
  readonly plasma: ColormapTypes;
  readonly viridis: ColormapTypes;
  readonly cividis: ColormapTypes;
  readonly twilight: ColormapTypes;
  readonly twilightShifted: ColormapTypes;
  readonly turbo: ColormapTypes;
  readonly deepGreen: ColormapTypes;
}

/** connected components algorithm */
export type ConnectedComponentsAlgorithmsTypes =
  ClrEnum<"OpenCvSharp.ConnectedComponentsAlgorithmsTypes">;
export interface ConnectedComponentsAlgorithmsTypesHost extends ClrHostType<ConnectedComponentsAlgorithmsTypes> {
  /** SAUF algorithm for 8-way connectivity, SAUF algorithm for 4-way connectivity */
  readonly WU: ConnectedComponentsAlgorithmsTypes;
  /** BBDT algorithm for 8-way connectivity, SAUF algorithm for 4-way connectivity */
  readonly default: ConnectedComponentsAlgorithmsTypes;
  /** BBDT algorithm for 8-way connectivity, SAUF algorithm for 4-way connectivity */
  readonly GRANA: ConnectedComponentsAlgorithmsTypes;
  /** Spaghetti algorithm for 8-way connectivity, SAUF algorithm for 4-way connectivity */
  readonly BOLELLI: ConnectedComponentsAlgorithmsTypes;
  /** Same as CCL_WU */
  readonly SAUF: ConnectedComponentsAlgorithmsTypes;
  /** Same as CCL_GRANA */
  readonly BBDT: ConnectedComponentsAlgorithmsTypes;
  /** Same as CCL_BOLELLI */
  readonly SPAGHETTI: ConnectedComponentsAlgorithmsTypes;
}

/** components algorithm output formats */
export type ConnectedComponentsTypes = ClrEnum<"OpenCvSharp.ConnectedComponentsTypes">;
export interface ConnectedComponentsTypesHost extends ClrHostType<ConnectedComponentsTypes> {
  /** The leftmost (x) coordinate which is the inclusive start of the bounding box in the horizontal direction */
  readonly left: ConnectedComponentsTypes;
  /** The topmost (y) coordinate which is the inclusive start of the bounding box in the vertical direction */
  readonly top: ConnectedComponentsTypes;
  /** The horizontal size of the bounding box */
  readonly width: ConnectedComponentsTypes;
  /** The vertical size of the bounding box */
  readonly height: ConnectedComponentsTypes;
  /** The total area (in pixels) of the connected component */
  readonly area: ConnectedComponentsTypes;
}

/** Approximation method (for all the modes, except CV_RETR_RUNS, which uses built-in approximation) */
export type ContourApproximationModes = ClrEnum<"OpenCvSharp.ContourApproximationModes">;
export interface ContourApproximationModesHost extends ClrHostType<ContourApproximationModes> {
  /** CHAIN_APPROX_NONE - translate all the points from the chain code into points */
  readonly approxNone: ContourApproximationModes;
  /** CHAIN_APPROX_SIMPLE - compress horizontal, vertical, and diagonal segments, that is */
  readonly approxSimple: ContourApproximationModes;
  /** CHAIN_APPROX_TC89_L1 - apply one of the flavors of Teh-Chin chain approximation algorithm */
  readonly approxTC89L1: ContourApproximationModes;
  /** CHAIN_APPROX_TC89_KCOS - apply one of the flavors of Teh-Chin chain approximation algorithm */
  readonly approxTC89KCOS: ContourApproximationModes;
}

export type ConvertImageModes = ClrEnum<"OpenCvSharp.ConvertImageModes">;
export interface ConvertImageModesHost extends ClrHostType<ConvertImageModes> {
  readonly none: ConvertImageModes;
  readonly flip: ConvertImageModes;
  readonly swapRB: ConvertImageModes;
}

/** Operation flags for Covariation ([Flags] combine via host.flags(...)) */
export type CovarFlags = ClrEnum<"OpenCvSharp.CovarFlags">;
export interface CovarFlagsHost extends ClrHostType<CovarFlags> {
  /** scale * [vects[0]-avg,vects[1]-avg,...]^T * [vects[0]-avg,vects[1]-avg,...] that is */
  readonly scrambled: CovarFlags;
  /** scale * [vects[0]-avg,vects[1]-avg,...]*[vects[0]-avg,vects[1]-avg,...]^T that is */
  readonly normal: CovarFlags;
  /** If the flag is specified, the function does not calculate avg from the input vectors, but, instead */
  readonly useAvg: CovarFlags;
  /** If the flag is specified, the covariation matrix is scaled by the number of input vectors */
  readonly scale: CovarFlags;
  /** Means that all the input vectors are stored as rows of a single matrix */
  readonly rows: CovarFlags;
  /** Means that all the input vectors are stored as columns of a single matrix */
  readonly cols: CovarFlags;
}

export type CpuFeatures = ClrEnum<"OpenCvSharp.CpuFeatures">;
export interface CpuFeaturesHost extends ClrHostType<CpuFeatures> {
  readonly MMX: CpuFeatures;
  readonly SSE: CpuFeatures;
  readonly SSE2: CpuFeatures;
  readonly SSE3: CpuFeatures;
  readonly SSSE3: CpuFeatures;
  readonly SSE4_1: CpuFeatures;
  readonly SSE4_2: CpuFeatures;
  readonly POPCNT: CpuFeatures;
  readonly FP16: CpuFeatures;
  readonly AVX: CpuFeatures;
  readonly AVX2: CpuFeatures;
  readonly FMA3: CpuFeatures;
  readonly AVX_512F: CpuFeatures;
  readonly AVX_512BW: CpuFeatures;
  readonly AVX_512CD: CpuFeatures;
  readonly AVX_512DQ: CpuFeatures;
  readonly AVX_512ER: CpuFeatures;
  readonly AVX_512IFMA512: CpuFeatures;
  readonly AVX_512IFMA: CpuFeatures;
  readonly AVX_512PF: CpuFeatures;
  readonly AVX_512VBMI: CpuFeatures;
  readonly AVX_512VL: CpuFeatures;
  readonly AVX_512VBMI2: CpuFeatures;
  readonly AVX_512VNNI: CpuFeatures;
  readonly AVX_512BITALG: CpuFeatures;
  readonly AVX_512VPOPCNTDQ: CpuFeatures;
  readonly AVX_5124VNNIW: CpuFeatures;
  readonly AVX_5124FMAPS: CpuFeatures;
  readonly NEON: CpuFeatures;
  readonly VSX: CpuFeatures;
  readonly VSX3: CpuFeatures;
  readonly AVX512_SKX: CpuFeatures;
  readonly AVX512_COMMON: CpuFeatures;
  readonly AVX512_KNL: CpuFeatures;
  readonly AVX512_KNM: CpuFeatures;
  readonly AVX512_CNL: CpuFeatures;
  readonly AVX512_CEL: CpuFeatures;
  readonly AVX512_ICL: CpuFeatures;
  readonly MAX_FEATURE: CpuFeatures;
}

/** Type of termination criteria ([Flags] combine via host.flags(...)) */
export type CriteriaTypes = ClrEnum<"OpenCvSharp.CriteriaTypes">;
export interface CriteriaTypesHost extends ClrHostType<CriteriaTypes> {
  /** the maximum number of iterations or elements to compute */
  readonly count: CriteriaTypes;
  /** the maximum number of iterations or elements to compute */
  readonly maxIter: CriteriaTypes;
  /** the desired accuracy or change in parameters at which the iterative algorithm stops */
  readonly eps: CriteriaTypes;
}

/** Transformation flags for cv::dct ([Flags] combine via host.flags(...)) */
export type DctFlags = ClrEnum<"OpenCvSharp.DctFlags">;
export interface DctFlagsHost extends ClrHostType<DctFlags> {
  readonly none: DctFlags;
  /** Do inverse 1D or 2D transform */
  readonly inverse: DctFlags;
  /** Do forward or inverse transform of every individual row of the input matrix */
  readonly rows: DctFlags;
}

/** Inversion methods */
export type DecompTypes = ClrEnum<"OpenCvSharp.DecompTypes">;
export interface DecompTypesHost extends ClrHostType<DecompTypes> {
  /** Gaussian elimination with the optimal pivot element chosen */
  readonly LU: DecompTypes;
  /** singular value decomposition (SVD) method */
  readonly SVD: DecompTypes;
  /** eigenvalue decomposition; the matrix src1 must be symmetrical */
  readonly eig: DecompTypes;
  /** Cholesky `LL^T` factorization; the matrix src1 must be symmetrical and positively defined */
  readonly cholesky: DecompTypes;
  /** QR factorization; the system can be over-defined and/or the matrix src1 can be singular */
  readonly QR: DecompTypes;
  /** while all the previous flags are mutually exclusive, this flag can be used together with any of the previous */
  readonly normal: DecompTypes;
}

/** Transformation flags for cvDFT ([Flags] combine via host.flags(...)) */
export type DftFlags = ClrEnum<"OpenCvSharp.DftFlags">;
export interface DftFlagsHost extends ClrHostType<DftFlags> {
  readonly none: DftFlags;
  /** Do inverse 1D or 2D transform */
  readonly inverse: DftFlags;
  /** Scale the result: divide it by the number of array elements */
  readonly scale: DftFlags;
  /** Do forward or inverse transform of every individual row of the input matrix */
  readonly rows: DftFlags;
  /** performs a forward transformation of 1D or 2D real array; the result, though being a complex array */
  readonly complexOutput: DftFlags;
  /** performs an inverse transformation of a 1D or 2D complex array */
  readonly realOutput: DftFlags;
}

/** distanceTransform algorithm flags */
export type DistanceTransformLabelTypes = ClrEnum<"OpenCvSharp.DistanceTransformLabelTypes">;
export interface DistanceTransformLabelTypesHost extends ClrHostType<DistanceTransformLabelTypes> {
  /** each connected component of zeros in src */
  readonly ccomp: DistanceTransformLabelTypes;
  /** each zero pixel (and all the non-zero pixels closest to it) gets its own label */
  readonly pixel: DistanceTransformLabelTypes;
}

/** Mask size for distance transform ([Flags] combine via host.flags(...)) */
export type DistanceTransformMasks = ClrEnum<"OpenCvSharp.DistanceTransformMasks">;
export interface DistanceTransformMasksHost extends ClrHostType<DistanceTransformMasks> {
  readonly mask3: DistanceTransformMasks;
  readonly mask5: DistanceTransformMasks;
  readonly precise: DistanceTransformMasks;
}

/** Type of distance for cvDistTransform */
export type DistanceTypes = ClrEnum<"OpenCvSharp.DistanceTypes">;
export interface DistanceTypesHost extends ClrHostType<DistanceTypes> {
  /** User defined distance [CV_DIST_USER] */
  readonly user: DistanceTypes;
  /** distance = |x1-x2| + |y1-y2| [CV_DIST_L1] */
  readonly l1: DistanceTypes;
  /** the simple euclidean distance [CV_DIST_L2] */
  readonly l2: DistanceTypes;
  /** distance = max(|x1-x2|,|y1-y2|) [CV_DIST_C] */
  readonly c: DistanceTypes;
  /** L1-L2 metric: distance = 2(sqrt(1+x*x/2) - 1)) [CV_DIST_L12] */
  readonly l12: DistanceTypes;
  /** distance = c^2(|x|/c-log(1+|x|/c)), c = 1.3998 [CV_DIST_FAIR] */
  readonly fair: DistanceTypes;
  /** distance = c^2/2(1-exp(-(x/c)^2)), c = 2.9846 [CV_DIST_WELSCH] */
  readonly welsch: DistanceTypes;
  /** distance = |x|<c ? x^2/2: c(|x|-c/2), c=1.345 [CV_DIST_HUBER] */
  readonly huber: DistanceTypes;
}

/** Distribution type for cvRandArr, etc */
export type DistributionType = ClrEnum<"OpenCvSharp.DistributionType">;
export interface DistributionTypeHost extends ClrHostType<DistributionType> {
  /** Uniform distribution */
  readonly uniform: DistributionType;
  /** Normal or Gaussian distribution */
  readonly normal: DistributionType;
}

/** [Flags] combine via host.flags(...) */
export type DrawMatchesFlags = ClrEnum<"OpenCvSharp.DrawMatchesFlags">;
export interface DrawMatchesFlagsHost extends ClrHostType<DrawMatchesFlags> {
  /** Output image matrix will be created (Mat::create), i.e. existing memory of output image may be reused */
  readonly default: DrawMatchesFlags;
  /** Output image matrix will not be created (Mat::create) */
  readonly drawOverOutImg: DrawMatchesFlags;
  /** Single keypoints will not be drawn */
  readonly notDrawSinglePoints: DrawMatchesFlags;
  /** For each keypoint the circle around keypoint with keypoint size and orientation will be drawn */
  readonly drawRichKeypoints: DrawMatchesFlags;
}

/** The initial step the algorithm starts from */
export type EMStartStep = ClrEnum<"OpenCvSharp.EMStartStep">;
export interface EMStartStepHost extends ClrHostType<EMStartStep> {
  /** The algorithm starts with E-step */
  readonly e: EMStartStep;
  /** The algorithm starts with M-step */
  readonly m: EMStartStep;
  /** No values are required from the user, k-means algorithm is used to estimate initial mixtures parameters */
  readonly auto: EMStartStep;
}

/** Type of covariation matrices */
export type EMTypes = ClrEnum<"OpenCvSharp.EMTypes">;
export interface EMTypesHost extends ClrHostType<EMTypes> {
  /** A scaled identity matrix */
  readonly covMatSpherical: EMTypes;
  /** A diagonal matrix with positive diagonal elements */
  readonly covMatDiagonal: EMTypes;
  /** A symmetric positively defined matrix */
  readonly covMatGeneric: EMTypes;
  readonly covMatDefault: EMTypes;
}

/** Edge preserving filters */
export type EdgePreservingMethods = ClrEnum<"OpenCvSharp.EdgePreservingMethods">;
export interface EdgePreservingMethodsHost extends ClrHostType<EdgePreservingMethods> {
  /** Recursive Filtering */
  readonly recursFilter: EdgePreservingMethods;
  /** Normalized Convolution Filtering */
  readonly normconvFilter: EdgePreservingMethods;
}

/** Error status codes */
export type ErrorCode = ClrEnum<"OpenCvSharp.ErrorCode">;
export interface ErrorCodeHost extends ClrHostType<ErrorCode> {
  /** everithing is ok [CV_StsOk] */
  readonly stsOk: ErrorCode;
  /** pseudo error for back trace [CV_StsBackTrace] */
  readonly stsBackTrace: ErrorCode;
  /** unknown /unspecified error [CV_StsError] */
  readonly stsError: ErrorCode;
  /** internal error (bad state) [CV_StsInternal] */
  readonly stsInternal: ErrorCode;
  /** insufficient memory [CV_StsNoMem] */
  readonly stsNoMem: ErrorCode;
  /** function arg/param is bad [CV_StsBadArg] */
  readonly stsBadArg: ErrorCode;
  /** unsupported function [CV_StsBadFunc] */
  readonly stsBadFunc: ErrorCode;
  /** iter */
  readonly stsNoConv: ErrorCode;
  /** tracing [CV_StsAutoTrace] */
  readonly stsAutoTrace: ErrorCode;
  /** image header is NULL [CV_HeaderIsNull] */
  readonly headerIsNull: ErrorCode;
  /** image size is invalid [CV_BadImageSize] */
  readonly badImageSize: ErrorCode;
  /** offset is invalid [CV_BadOffset] */
  readonly badOffset: ErrorCode;
  /** [CV_BadOffset] */
  readonly badDataPtr: ErrorCode;
  /** [CV_BadStep] */
  readonly badStep: ErrorCode;
  /** [CV_BadModelOrChSeq] */
  readonly badModelOrChSeq: ErrorCode;
  /** [CV_BadNumChannels] */
  readonly badNumChannels: ErrorCode;
  /** [CV_BadNumChannel1U] */
  readonly badNumChannel1U: ErrorCode;
  /** [CV_BadDepth] */
  readonly badDepth: ErrorCode;
  /** [CV_BadAlphaChannel] */
  readonly badAlphaChannel: ErrorCode;
  /** [CV_BadOrder] */
  readonly badOrder: ErrorCode;
  /** [CV_BadOrigin] */
  readonly badOrigin: ErrorCode;
  /** [CV_BadAlign] */
  readonly badAlign: ErrorCode;
  /** [CV_BadCallBack] */
  readonly badCallBack: ErrorCode;
  /** [CV_BadTileSize] */
  readonly badTileSize: ErrorCode;
  /** [CV_BadCOI] */
  readonly badCOI: ErrorCode;
  /** [CV_BadROISize] */
  readonly badROISize: ErrorCode;
  /** [CV_MaskIsTiled] */
  readonly maskIsTiled: ErrorCode;
  /** null pointer [CV_StsNullPtr] */
  readonly stsNullPtr: ErrorCode;
  /** incorrect vector length [CV_StsVecLengthErr] */
  readonly stsVecLengthErr: ErrorCode;
  /** incorr */
  readonly stsFilterStructContentErr: ErrorCode;
  /** incorr */
  readonly stsKernelStructContentErr: ErrorCode;
  /** incorrect filter ofset value [CV_StsFilterOffsetErr] */
  readonly stsFilterOffsetErr: ErrorCode;
  /** the input/output structure size is incorrect [CV_StsBadSize] */
  readonly stsBadSize: ErrorCode;
  /** division by zero [CV_StsDivByZero] */
  readonly stsDivByZero: ErrorCode;
  /** in-place operation is not supported [CV_StsInplaceNotSupported] */
  readonly stsInplaceNotSupported: ErrorCode;
  /** request can't be completed [CV_StsObjectNotFound] */
  readonly stsObjectNotFound: ErrorCode;
  /** formats of input/output arrays differ [CV_StsUnmatchedFormats] */
  readonly stsUnmatchedFormats: ErrorCode;
  /** flag is wrong or not supported [CV_StsBadFlag] */
  readonly stsBadFlag: ErrorCode;
  /** bad CvPoint [CV_StsBadPoint] */
  readonly stsBadPoint: ErrorCode;
  /** bad format of mask (neither 8uC1 nor 8sC1) [CV_StsBadMask] */
  readonly stsBadMask: ErrorCode;
  /** sizes of input/output structures do not match [CV_StsUnmatchedSizes] */
  readonly stsUnmatchedSizes: ErrorCode;
  /** the data format/type is not supported by the function [CV_StsUnsupportedFormat] */
  readonly stsUnsupportedFormat: ErrorCode;
  /** some of parameters are out of range [CV_StsOutOfRange] */
  readonly stsOutOfRange: ErrorCode;
  /** invalid syntax/structure of the parsed file [CV_StsParseError] */
  readonly stsParseError: ErrorCode;
  /** the requested function/feature is not implemented [CV_StsNotImplemented] */
  readonly stsNotImplemented: ErrorCode;
  /** an allocated block has been corrupted [CV_StsBadMemBlock] */
  readonly stsBadMemBlock: ErrorCode;
  /** assertion failed */
  readonly stsAssert: ErrorCode;
  readonly gpuNotSupported: ErrorCode;
  readonly gpuApiCallError: ErrorCode;
  readonly openGlNotSupported: ErrorCode;
  readonly openGlApiCallError: ErrorCode;
  readonly openCLApiCallError: ErrorCode;
  readonly openCLDoubleNotSupported: ErrorCode;
  readonly openCLInitError: ErrorCode;
  readonly openCLNoAMDBlasFft: ErrorCode;
}

/** Method for computing the essential matrix ([Flags] combine via host.flags(...)) */
export type EssentialMatMethod = ClrEnum<"OpenCvSharp.EssentialMatMethod">;
export interface EssentialMatMethodHost extends ClrHostType<EssentialMatMethod> {
  /** for LMedS algorithm */
  readonly lmeds: EssentialMatMethod;
  /** for RANSAC algorithm */
  readonly ransac: EssentialMatMethod;
}

/** AGAST type one of the four neighborhoods as defined in the paper */
export type FASTType = ClrEnum<"OpenCvSharp.FASTType">;
export interface FASTTypeHost extends ClrHostType<FASTType> {
  readonly TYPE_5_8: FASTType;
  readonly TYPE_7_12: FASTType;
  readonly TYPE_9_16: FASTType;
}

/** type of the file storage node ([Flags] combine via host.flags(...)) */
export type FileNode_Types = ClrEnum<"OpenCvSharp.FileNode.Types">;
export interface FileNode_TypesHost extends ClrHostType<FileNode_Types> {
  /** empty node */
  readonly none: FileNode_Types;
  /** an integer */
  readonly int: FileNode_Types;
  /** floating-point number */
  readonly real: FileNode_Types;
  /** synonym or REAL */
  readonly float: FileNode_Types;
  /** text string in UTF-8 encoding */
  readonly str: FileNode_Types;
  /** synonym for STR */
  readonly string: FileNode_Types;
  /** sequence */
  readonly seq: FileNode_Types;
  /** mapping */
  readonly map: FileNode_Types;
  readonly typeMask: FileNode_Types;
  /** compact representation of a sequence or mapping */
  readonly flow: FileNode_Types;
  /** if set, means that all the collection elements are numbers of the same type (real's or int's) */
  readonly uniform: FileNode_Types;
  /** empty structure (sequence or mapping) */
  readonly empty: FileNode_Types;
  /** the node has a name (i.e. it is element of a mapping) */
  readonly named: FileNode_Types;
}

/** File storage mode ([Flags] combine via host.flags(...)) */
export type FileStorage_Modes = ClrEnum<"OpenCvSharp.FileStorage.Modes">;
export interface FileStorage_ModesHost extends ClrHostType<FileStorage_Modes> {
  /** The storage is open for reading */
  readonly read: FileStorage_Modes;
  /** The storage is open for writing */
  readonly write: FileStorage_Modes;
  /** The storage is open for appending */
  readonly append: FileStorage_Modes;
  /** flag, read data from source or write data to the internal buffer (which is returned by FileStorage::release) */
  readonly memory: FileStorage_Modes;
  /** flag, auto format */
  readonly formatAuto: FileStorage_Modes;
  /** flag, XML format */
  readonly formatXml: FileStorage_Modes;
  /** flag, YAML format */
  readonly formatYaml: FileStorage_Modes;
  /** flag, write rawdata in Base64 by default */
  readonly base64: FileStorage_Modes;
  /** flag, enable both WRITE and BASE64 */
  readonly writeBase64: FileStorage_Modes;
}

/** [Flags] combine via host.flags(...) */
export type FileStorage_States = ClrEnum<"OpenCvSharp.FileStorage.States">;
export interface FileStorage_StatesHost extends ClrHostType<FileStorage_States> {
  readonly undefined: FileStorage_States;
  readonly valueExpected: FileStorage_States;
  readonly nameExpected: FileStorage_States;
  readonly insideMap: FileStorage_States;
}

/** Method for solving a PnP problem ([Flags] combine via host.flags(...)) */
export type FindCirclesGridFlags = ClrEnum<"OpenCvSharp.FindCirclesGridFlags">;
export interface FindCirclesGridFlagsHost extends ClrHostType<FindCirclesGridFlags> {
  /** uses symmetric pattern of circles */
  readonly symmetricGrid: FindCirclesGridFlags;
  /** uses asymmetric pattern of circles */
  readonly asymmetricGrid: FindCirclesGridFlags;
  /** uses a special algorithm for grid detection */
  readonly clustering: FindCirclesGridFlags;
}

/** [Flags] combine via host.flags(...) */
export type FishEyeCalibrationFlags = ClrEnum<"OpenCvSharp.FishEyeCalibrationFlags">;
export interface FishEyeCalibrationFlagsHost extends ClrHostType<FishEyeCalibrationFlags> {
  readonly none: FishEyeCalibrationFlags;
  readonly useIntrinsicGuess: FishEyeCalibrationFlags;
  readonly recomputeExtrinsic: FishEyeCalibrationFlags;
  readonly checkCond: FishEyeCalibrationFlags;
  readonly fixSkew: FishEyeCalibrationFlags;
  readonly fixK1: FishEyeCalibrationFlags;
  readonly fixK2: FishEyeCalibrationFlags;
  readonly fixK3: FishEyeCalibrationFlags;
  readonly fixK4: FishEyeCalibrationFlags;
  readonly fixIntrinsic: FishEyeCalibrationFlags;
  readonly fixPrincipalPoint: FishEyeCalibrationFlags;
}

/** Specifies how to flip the array */
export type FlipMode = ClrEnum<"OpenCvSharp.FlipMode">;
export interface FlipModeHost extends ClrHostType<FlipMode> {
  /** means flipping around x-axis */
  readonly x: FlipMode;
  /** means flipping around y-axis */
  readonly y: FlipMode;
  /** means flipping around both axises */
  readonly XY: FlipMode;
}

/** floodFill Operation flags ([Flags] combine via host.flags(...)) */
export type FloodFillFlags = ClrEnum<"OpenCvSharp.FloodFillFlags">;
export interface FloodFillFlagsHost extends ClrHostType<FloodFillFlags> {
  /** 4-connected line */
  readonly link4: FloodFillFlags;
  /** 8-connected line */
  readonly link8: FloodFillFlags;
  /** If set, the difference between the current pixel and seed pixel is considered */
  readonly fixedRange: FloodFillFlags;
  /** If set, the function does not change the image ( newVal is ignored), but fills the mask */
  readonly maskOnly: FloodFillFlags;
}

/** Output string format of Mat.Dump() */
export type FormatType = ClrEnum<"OpenCvSharp.FormatType">;
export interface FormatTypeHost extends ClrHostType<FormatType> {
  /** Default format */
  readonly default: FormatType;
  readonly MATLAB: FormatType;
  /** CSV format */
  readonly CSV: FormatType;
  /** Python format */
  readonly python: FormatType;
  /** NumPy format */
  readonly numPy: FormatType;
  /** C language format */
  readonly c: FormatType;
}

/** Method for computing the fundamental matrix ([Flags] combine via host.flags(...)) */
export type FundamentalMatMethods = ClrEnum<"OpenCvSharp.FundamentalMatMethods">;
export interface FundamentalMatMethodsHost extends ClrHostType<FundamentalMatMethods> {
  /** for 7-point algorithm */
  readonly point7: FundamentalMatMethods;
  /** for 8-point algorithm */
  readonly point8: FundamentalMatMethods;
  /** for LMedS algorithm */
  readonly lmeds: FundamentalMatMethods;
  /** for RANSAC algorithm */
  readonly ransac: FundamentalMatMethods;
}

/** The operation flags for cv::GEMM ([Flags] combine via host.flags(...)) */
export type GemmFlags = ClrEnum<"OpenCvSharp.GemmFlags">;
export interface GemmFlagsHost extends ClrHostType<GemmFlags> {
  readonly none: GemmFlags;
  /** Transpose src1 */
  readonly A_T: GemmFlags;
  /** Transpose src2 */
  readonly B_T: GemmFlags;
  /** Transpose src3 */
  readonly C_T: GemmFlags;
}

/** class of the pixel in GrabCut algorithm */
export type GrabCutClasses = ClrEnum<"OpenCvSharp.GrabCutClasses">;
export interface GrabCutClassesHost extends ClrHostType<GrabCutClasses> {
  /** an obvious background pixels */
  readonly BGD: GrabCutClasses;
  /** an obvious foreground (object) pixel */
  readonly FGD: GrabCutClasses;
  /** a possible background pixel */
  readonly PR_BGD: GrabCutClasses;
  /** a possible foreground pixel */
  readonly PR_FGD: GrabCutClasses;
}

/** GrabCut algorithm flags ([Flags] combine via host.flags(...)) */
export type GrabCutModes = ClrEnum<"OpenCvSharp.GrabCutModes">;
export interface GrabCutModesHost extends ClrHostType<GrabCutModes> {
  /** The function initializes the state and the mask using the provided rectangle */
  readonly initWithRect: GrabCutModes;
  /** The function initializes the state using the provided mask */
  readonly initWithMask: GrabCutModes;
  /** The value means that the algorithm should just resume */
  readonly eval: GrabCutModes;
}

/** Modes of operation for cvHaarDetectObjects ([Flags] combine via host.flags(...)) */
export type HaarDetectionTypes = ClrEnum<"OpenCvSharp.HaarDetectionTypes">;
export interface HaarDetectionTypesHost extends ClrHostType<HaarDetectionTypes> {
  /** If it is set, the function uses Canny edge detector to reject some image regions that contain too few or too */
  readonly doCannyPruning: HaarDetectionTypes;
  /** For each scale factor used the function will downscale the image rather than "zoom" the feature coordinates */
  readonly scaleImage: HaarDetectionTypes;
  /** If it is set, the function finds the largest object (if any) in the image */
  readonly findBiggestObject: HaarDetectionTypes;
  /** It should be used only when FindBiggestObject is set and min_neighbors > 0 */
  readonly doRoughSearch: HaarDetectionTypes;
}

/** method One of the implemented Hand-Eye calibration method */
export type HandEyeCalibrationMethod = ClrEnum<"OpenCvSharp.HandEyeCalibrationMethod">;
export interface HandEyeCalibrationMethodHost extends ClrHostType<HandEyeCalibrationMethod> {
  /** A New Technique for Fully Autonomous and Efficient 3D Robotics Hand/Eye Calibration */
  readonly TSAI: HandEyeCalibrationMethod;
  /** Robot Sensor Calibration: Solving AX = XB on the Euclidean Group */
  readonly PARK: HandEyeCalibrationMethod;
  /** Hand-eye Calibration */
  readonly HORAUD: HandEyeCalibrationMethod;
  /** On-line Hand-Eye Calibration */
  readonly ANDREFF: HandEyeCalibrationMethod;
  /** Hand-Eye Calibration Using Dual Quaternions */
  readonly DANIILIDIS: HandEyeCalibrationMethod;
}

/** Font name identifier ([Flags] combine via host.flags(...)) */
export type HersheyFonts = ClrEnum<"OpenCvSharp.HersheyFonts">;
export interface HersheyFontsHost extends ClrHostType<HersheyFonts> {
  /** normal size sans-serif font */
  readonly hersheySimplex: HersheyFonts;
  /** small size sans-serif font */
  readonly hersheyPlain: HersheyFonts;
  /** normal size sans-serif font (more complex than HERSHEY_SIMPLEX) */
  readonly hersheyDuplex: HersheyFonts;
  /** normal size serif font */
  readonly hersheyComplex: HersheyFonts;
  /** normal size serif font (more complex than HERSHEY_COMPLEX) */
  readonly hersheyTriplex: HersheyFonts;
  /** smaller version of HERSHEY_COMPLEX */
  readonly hersheyComplexSmall: HersheyFonts;
  /** hand-writing style font */
  readonly hersheyScriptSimplex: HersheyFonts;
  /** more complex variant of HERSHEY_SCRIPT_SIMPLEX */
  readonly hersheyScriptComplex: HersheyFonts;
  /** flag for italic font */
  readonly italic: HersheyFonts;
}

/** Comparison methods for cvCompareHist */
export type HistCompMethods = ClrEnum<"OpenCvSharp.HistCompMethods">;
export interface HistCompMethodsHost extends ClrHostType<HistCompMethods> {
  /** Correlation [CV_COMP_CORREL] */
  readonly correl: HistCompMethods;
  /** Chi-Square [CV_COMP_CHISQR] */
  readonly chisqr: HistCompMethods;
  /** Intersection [CV_COMP_INTERSECT] */
  readonly intersect: HistCompMethods;
  /** Bhattacharyya distance [CV_COMP_BHATTACHARYYA] */
  readonly bhattacharyya: HistCompMethods;
  /** Synonym for HISTCMP_BHATTACHARYYA */
  readonly hellinger: HistCompMethods;
  /** Alternative Chi-Square This alternative formula is regularly used for texture comparison */
  readonly chisqrAlt: HistCompMethods;
  /** Kullback-Leibler divergence */
  readonly klDiv: HistCompMethods;
}

/** L2-Hys normalization method */
export type HistogramNormType = ClrEnum<"OpenCvSharp.HistogramNormType">;
export interface HistogramNormTypeHost extends ClrHostType<HistogramNormType> {
  /** [HOGDescriptor::L2Hys] */
  readonly l2Hys: HistogramNormType;
}

/** The method used to computed homography matrix */
export type HomographyMethods = ClrEnum<"OpenCvSharp.HomographyMethods">;
export interface HomographyMethodsHost extends ClrHostType<HomographyMethods> {
  /** Regular method using all the point pairs */
  readonly none: HomographyMethods;
  /** Least-Median robust method */
  readonly lmeds: HomographyMethods;
  /** RANSAC-based robust method */
  readonly ransac: HomographyMethods;
  /** RHO algorithm */
  readonly rho: HomographyMethods;
  /** USAC algorithm, default settings */
  readonly USAC_DEFAULT: HomographyMethods;
  /** USAC, parallel version */
  readonly USAC_PARALLEL: HomographyMethods;
  /** USAC, fundamental matrix 8 points */
  readonly USAC_FM_8PTS: HomographyMethods;
  /** USAC, fast settings */
  readonly USAC_FAST: HomographyMethods;
  /** USAC, accurate settings */
  readonly USAC_ACCURATE: HomographyMethods;
  /** USAC, sorted points, runs PROSAC */
  readonly USAC_PROSAC: HomographyMethods;
  /** USAC, runs MAGSAC++ */
  readonly USAC_MAGSAC: HomographyMethods;
}

/** Variants of a Hough transform */
export type HoughModes = ClrEnum<"OpenCvSharp.HoughModes">;
export interface HoughModesHost extends ClrHostType<HoughModes> {
  /** classical or standard Hough transform */
  readonly standard: HoughModes;
  /** probabilistic Hough transform (more efficient in case if the picture contains a few long linear segments) */
  readonly probabilistic: HoughModes;
  /** multi-scale variant of the classical Hough transform */
  readonly multiScale: HoughModes;
  /** basically *21HT*, described in */
  readonly gradient: HoughModes;
  /** variation of HOUGH_GRADIENT to get better accuracy */
  readonly gradientAlt: HoughModes;
}

/** Specifies colorness and Depth of the loaded image ([Flags] combine via host.flags(...)) */
export type ImreadModes = ClrEnum<"OpenCvSharp.ImreadModes">;
export interface ImreadModesHost extends ClrHostType<ImreadModes> {
  /** If set, return the loaded image as is (with alpha channel, otherwise it gets cropped) */
  readonly unchanged: ImreadModes;
  /** If set, always convert image to the single channel grayscale image */
  readonly grayscale: ImreadModes;
  /** If set, always convert image to the 3 channel BGR color image */
  readonly color: ImreadModes;
  /** If set, return 16-bit/32-bit image when the input has the corresponding depth, otherwise convert it to 8-bit */
  readonly anyDepth: ImreadModes;
  /** If set, the image is read in any possible color format */
  readonly anyColor: ImreadModes;
  /** If set, use the gdal driver for loading the image */
  readonly loadGdal: ImreadModes;
  /** If set, always convert image to the single channel grayscale image and the image size reduced 1/2 */
  readonly reducedGrayscale2: ImreadModes;
  /** If set, always convert image to the 3 channel BGR color image and the image size reduced 1/2 */
  readonly reducedColor2: ImreadModes;
  /** If set, always convert image to the single channel grayscale image and the image size reduced 1/4 */
  readonly reducedGrayscale4: ImreadModes;
  /** If set, always convert image to the 3 channel BGR color image and the image size reduced 1/4 */
  readonly reducedColor4: ImreadModes;
  /** If set, always convert image to the single channel grayscale image and the image size reduced 1/8 */
  readonly reducedGrayscale8: ImreadModes;
  /** If set, always convert image to the 3 channel BGR color image and the image size reduced 1/8 */
  readonly reducedColor8: ImreadModes;
  /** If set, do not rotate the image according to EXIF's orientation flag */
  readonly ignoreOrientation: ImreadModes;
}

export type ImwriteEXRTypeFlags = ClrEnum<"OpenCvSharp.ImwriteEXRTypeFlags">;
export interface ImwriteEXRTypeFlagsHost extends ClrHostType<ImwriteEXRTypeFlags> {
  /** store as HALF (FP16) */
  readonly typeHalf: ImwriteEXRTypeFlags;
  /** store as FP32 (default) */
  readonly typeFloat: ImwriteEXRTypeFlags;
}

/** The format type IDs for cv::imwrite and cv::inencode */
export type ImwriteFlags = ClrEnum<"OpenCvSharp.ImwriteFlags">;
export interface ImwriteFlagsHost extends ClrHostType<ImwriteFlags> {
  /** For JPEG, it can be a quality from 0 to 100 (the higher is the better) */
  readonly jpegQuality: ImwriteFlags;
  /** Enable JPEG features, 0 or 1, default is False */
  readonly jpegProgressive: ImwriteFlags;
  /** Enable JPEG features, 0 or 1, default is False */
  readonly jpegOptimize: ImwriteFlags;
  /** JPEG restart interval, 0 - 65535, default is 0 - no restart */
  readonly jpegRstInterval: ImwriteFlags;
  /** Separate luma quality level, 0 - 100, default is 0 - don't use */
  readonly jpegLumaQuality: ImwriteFlags;
  /** Separate chroma quality level, 0 - 100, default is 0 - don't use */
  readonly jpegChromaQuality: ImwriteFlags;
  /** For PNG, it can be the compression level from 0 to 9 */
  readonly pngCompression: ImwriteFlags;
  /** One of cv::ImwritePNGFlags, default is IMWRITE_PNG_StrategyDEFAULT */
  readonly pngStrategy: ImwriteFlags;
  /** Binary level PNG, 0 or 1, default is 0 */
  readonly pngBilevel: ImwriteFlags;
  /** For PPM, PGM, or PBM, it can be a binary format flag, 0 or 1 */
  readonly pxmBinary: ImwriteFlags;
  /** [48] override EXR storage type (FLOAT (FP32) is default) */
  readonly exrType: ImwriteFlags;
  /** For WEBP, it can be a quality from 1 to 100 (the higher is the better) */
  readonly webPQuality: ImwriteFlags;
  /** For PAM, sets the TUPLETYPE field to the corresponding string value that is defined for the format */
  readonly pamTupleType: ImwriteFlags;
  /** For TIFF, use to specify which DPI resolution unit to set; see libtiff documentation for valid values */
  readonly tiffResUnit: ImwriteFlags;
  /** For TIFF, use to specify the X direction DPI */
  readonly tiffXDpi: ImwriteFlags;
  /** For TIFF, use to specify the Y direction DPI */
  readonly tiffYDpi: ImwriteFlags;
  /** For TIFF, use to specify the image compression scheme */
  readonly tiffCompression: ImwriteFlags;
  /** For JPEG2000, use to specify the target compression rate (multiplied by 1000) */
  readonly jpeg2000CompressionX1000: ImwriteFlags;
}

/** Imwrite PAM specific tupletype flags used to define the 'TUPETYPE' field of a PAM file */
export type ImwritePAMFlags = ClrEnum<"OpenCvSharp.ImwritePAMFlags">;
export interface ImwritePAMFlagsHost extends ClrHostType<ImwritePAMFlags> {
  readonly formatNull: ImwritePAMFlags;
  readonly formatBlackAndWhite: ImwritePAMFlags;
  readonly formatGrayscale: ImwritePAMFlags;
  readonly formatGrayscaleAlpha: ImwritePAMFlags;
  readonly formatRgb: ImwritePAMFlags;
  readonly formatRgbAlpha: ImwritePAMFlags;
}

/** Imwrite PNG specific flags used to tune the compression algorithm */
export type ImwritePNGFlags = ClrEnum<"OpenCvSharp.ImwritePNGFlags">;
export interface ImwritePNGFlagsHost extends ClrHostType<ImwritePNGFlags> {
  /** Use this value for normal data */
  readonly strategyDefault: ImwritePNGFlags;
  /** Use this value for data produced by a filter */
  readonly strategyFiltered: ImwritePNGFlags;
  /** Use this value to force Huffman encoding only (no string match) */
  readonly strategyHuffmanOnly: ImwritePNGFlags;
  /** Use this value to limit match distances to one (run-length encoding) */
  readonly strategyRLE: ImwritePNGFlags;
  /** Using this value prevents the use of dynamic Huffman codes */
  readonly strategyFixed: ImwritePNGFlags;
}

/** [Flags] combine via host.flags(...) */
export type InOutArrayKind = ClrEnum<"OpenCvSharp.InOutArrayKind">;
export interface InOutArrayKindHost extends ClrHostType<InOutArrayKind> {
  readonly none: InOutArrayKind;
  readonly mat: InOutArrayKind;
  readonly matx: InOutArrayKind;
  readonly stdVector: InOutArrayKind;
  readonly vectorVector: InOutArrayKind;
  readonly vectorMat: InOutArrayKind;
  readonly expr: InOutArrayKind;
  readonly openGLBuffer: InOutArrayKind;
  readonly cudaHostMem: InOutArrayKind;
  readonly cudaGpuMat: InOutArrayKind;
  readonly umat: InOutArrayKind;
  readonly stdVectorUMat: InOutArrayKind;
  readonly stdBoolVector: InOutArrayKind;
  readonly stdVectorCudaGpuMat: InOutArrayKind;
  readonly fixedType: InOutArrayKind;
  readonly fixedSize: InOutArrayKind;
}

/** The inpainting method */
export type InpaintMethod = ClrEnum<"OpenCvSharp.InpaintMethod">;
export interface InpaintMethodHost extends ClrHostType<InpaintMethod> {
  /** Navier-Stokes based method */
  readonly NS: InpaintMethod;
  /** The method by Alexandru Telea */
  readonly telea: InpaintMethod;
}

/** Interpolation algorithm ([Flags] combine via host.flags(...)) */
export type InterpolationFlags = ClrEnum<"OpenCvSharp.InterpolationFlags">;
export interface InterpolationFlagsHost extends ClrHostType<InterpolationFlags> {
  /** Nearest-neighbor interpolation */
  readonly nearest: InterpolationFlags;
  /** Bilinear interpolation (used by default) */
  readonly linear: InterpolationFlags;
  /** Bicubic interpolation */
  readonly cubic: InterpolationFlags;
  /** Resampling using pixel area relation */
  readonly area: InterpolationFlags;
  /** Lanczos interpolation over 8x8 neighborhood */
  readonly lanczos4: InterpolationFlags;
  /** Bit exact bilinear interpolation */
  readonly linearExact: InterpolationFlags;
  /** mask for interpolation codes */
  readonly max: InterpolationFlags;
  /** Fill all the destination image pixels */
  readonly warpFillOutliers: InterpolationFlags;
  /** Indicates that matrix is inverse transform from destination image to source and, thus */
  readonly warpInverseMap: InterpolationFlags;
}

/** cv::KAZE diffusivity type */
export type KAZEDiffusivityType = ClrEnum<"OpenCvSharp.KAZEDiffusivityType">;
export interface KAZEDiffusivityTypeHost extends ClrHostType<KAZEDiffusivityType> {
  readonly diffPmG1: KAZEDiffusivityType;
  readonly diffPmG2: KAZEDiffusivityType;
  readonly diffWeickert: KAZEDiffusivityType;
  readonly diffCharbonnier: KAZEDiffusivityType;
}

/** Miscellaneous flags for cv::kmeans ([Flags] combine via host.flags(...)) */
export type KMeansFlags = ClrEnum<"OpenCvSharp.KMeansFlags">;
export interface KMeansFlagsHost extends ClrHostType<KMeansFlags> {
  /** Select random initial centers in each attempt */
  readonly randomCenters: KMeansFlags;
  /** Use kmeans++ center initialization by Arthur and Vassilvitskii [Arthur2007] */
  readonly ppCenters: KMeansFlags;
  /** During the first (and possibly the only) attempt */
  readonly useInitialLabels: KMeansFlags;
}

/** Variants of Line Segment %Detector ([Flags] combine via host.flags(...)) */
export type LineSegmentDetectorModes = ClrEnum<"OpenCvSharp.LineSegmentDetectorModes">;
export interface LineSegmentDetectorModesHost extends ClrHostType<LineSegmentDetectorModes> {
  /** No refinement applied */
  readonly refineNone: LineSegmentDetectorModes;
  /** Standard refinement is applied */
  readonly refineStd: LineSegmentDetectorModes;
  /** Advanced refinement */
  readonly refineAdv: LineSegmentDetectorModes;
}

/** Type of the line */
export type LineTypes = ClrEnum<"OpenCvSharp.LineTypes">;
export interface LineTypesHost extends ClrHostType<LineTypes> {
  /** 8-connected line */
  readonly link8: LineTypes;
  /** 4-connected line */
  readonly link4: LineTypes;
  /** Anti-aliased line */
  readonly antiAlias: LineTypes;
}

export type LocalOptimMethod = ClrEnum<"OpenCvSharp.LocalOptimMethod">;
export interface LocalOptimMethodHost extends ClrHostType<LocalOptimMethod> {
  readonly NULL: LocalOptimMethod;
  readonly INNER_LO: LocalOptimMethod;
  readonly INNER_AND_ITER_LO: LocalOptimMethod;
  readonly GC: LocalOptimMethod;
  readonly SIGMA: LocalOptimMethod;
}

/** cv::utils::logging::LogLevel */
export type LogLevel = ClrEnum<"OpenCvSharp.LogLevel">;
export interface LogLevelHost extends ClrHostType<LogLevel> {
  /** for using in setLogVevel() call */
  readonly SILENT: LogLevel;
  /** Fatal (critical) error (unrecoverable internal error) */
  readonly FATAL: LogLevel;
  /** Error message */
  readonly ERROR: LogLevel;
  /** Warning message */
  readonly WARNING: LogLevel;
  /** Info message */
  readonly INFO: LogLevel;
  /** Debug message */
  readonly DEBUG: LogLevel;
  /** Verbose (trace) messages */
  readonly VERBOSE: LogLevel;
}

/** Possible set of marker types used for the cv::drawMarker function */
export type MarkerTypes = ClrEnum<"OpenCvSharp.MarkerTypes">;
export interface MarkerTypesHost extends ClrHostType<MarkerTypes> {
  /** A crosshair marker shape */
  readonly cross: MarkerTypes;
  /** A 45 degree tilted crosshair marker shape */
  readonly tiltedCross: MarkerTypes;
  /** A star marker shape, combination of cross and tilted cross */
  readonly star: MarkerTypes;
  /** A diamond marker shape */
  readonly diamond: MarkerTypes;
  /** A square marker shape */
  readonly square: MarkerTypes;
  /** An upwards pointing triangle marker shape */
  readonly triangleUp: MarkerTypes;
  /** A downwards pointing triangle marker shape */
  readonly triangleDown: MarkerTypes;
}

/** diagonal type */
export type MatDiagType = ClrEnum<"OpenCvSharp.MatDiagType">;
export interface MatDiagTypeHost extends ClrHostType<MatDiagType> {
  /** a diagonal from the upper half [< 0] */
  readonly upper: MatDiagType;
  /** Main diagonal [= 0] */
  readonly main: MatDiagType;
  /** a diagonal from the lower half [> 0] */
  readonly lower: MatDiagType;
}

/** Shape of the structuring element */
export type MorphShapes = ClrEnum<"OpenCvSharp.MorphShapes">;
export interface MorphShapesHost extends ClrHostType<MorphShapes> {
  /** A rectangular element */
  readonly rect: MorphShapes;
  /** A cross-shaped element */
  readonly cross: MorphShapes;
  /** An elliptic element */
  readonly ellipse: MorphShapes;
}

/** Type of morphological operation */
export type MorphTypes = ClrEnum<"OpenCvSharp.MorphTypes">;
export interface MorphTypesHost extends ClrHostType<MorphTypes> {
  readonly erode: MorphTypes;
  readonly dilate: MorphTypes;
  /** an opening operation */
  readonly open: MorphTypes;
  /** a closing operation */
  readonly close: MorphTypes;
  /** Morphological gradient */
  readonly gradient: MorphTypes;
  /** "Top hat" */
  readonly topHat: MorphTypes;
  /** "Black hat" */
  readonly blackHat: MorphTypes;
  /** "hit and miss" */
  readonly hitMiss: MorphTypes;
}

/** [findTransformECC] specifying the type of motion */
export type MotionTypes = ClrEnum<"OpenCvSharp.MotionTypes">;
export interface MotionTypesHost extends ClrHostType<MotionTypes> {
  /** sets a translational motion model */
  readonly translation: MotionTypes;
  /** sets a Euclidean (rigid) transformation as motion model; three parameters are estimated; warpMatrix */
  readonly euclidean: MotionTypes;
  /** sets an affine motion model (DEFAULT); six parameters are estimated; warpMatrix */
  readonly affine: MotionTypes;
  /** sets a homography as a motion model; eight parameters are estimated;\`warpMatrix\` */
  readonly homography: MotionTypes;
}

/** Mouse Event Flags see cv::MouseCallback ([Flags] combine via host.flags(...)) */
export type MouseEventFlags = ClrEnum<"OpenCvSharp.MouseEventFlags">;
export interface MouseEventFlagsHost extends ClrHostType<MouseEventFlags> {
  /** indicates that the left mouse button is down */
  readonly lButton: MouseEventFlags;
  /** indicates that the right mouse button is down */
  readonly rButton: MouseEventFlags;
  /** indicates that the middle mouse button is down */
  readonly mButton: MouseEventFlags;
  /** indicates that CTRL Key is pressed */
  readonly ctrlKey: MouseEventFlags;
  /** indicates that SHIFT Key is pressed */
  readonly shiftKey: MouseEventFlags;
  /** indicates that ALT Key is pressed */
  readonly altKey: MouseEventFlags;
}

/** Mouse Events */
export type MouseEventTypes = ClrEnum<"OpenCvSharp.MouseEventTypes">;
export interface MouseEventTypesHost extends ClrHostType<MouseEventTypes> {
  /** indicates that the mouse pointer has moved over the window */
  readonly mouseMove: MouseEventTypes;
  /** indicates that the left mouse button is pressed */
  readonly lButtonDown: MouseEventTypes;
  /** indicates that the right mouse button is pressed */
  readonly rButtonDown: MouseEventTypes;
  /** indicates that the middle mouse button is pressed */
  readonly mButtonDown: MouseEventTypes;
  /** indicates that left mouse button is released */
  readonly lButtonUp: MouseEventTypes;
  /** indicates that right mouse button is released */
  readonly rButtonUp: MouseEventTypes;
  /** indicates that middle mouse button is released */
  readonly mButtonUp: MouseEventTypes;
  /** indicates that left mouse button is double clicked */
  readonly lButtonDoubleClick: MouseEventTypes;
  /** indicates that right mouse button is double clicked */
  readonly rButtonDoubleClick: MouseEventTypes;
  /** indicates that middle mouse button is double clicked */
  readonly mButtonDoubleClick: MouseEventTypes;
  /** positive and negative values mean forward and backward scrolling, respectively */
  readonly mouseWheel: MouseEventTypes;
  /** positive and negative values mean right and left scrolling, respectively */
  readonly mouseHWheel: MouseEventTypes;
}

export type NeighborSearchMethod = ClrEnum<"OpenCvSharp.NeighborSearchMethod">;
export interface NeighborSearchMethodHost extends ClrHostType<NeighborSearchMethod> {
  readonly FLANN_KNN: NeighborSearchMethod;
  readonly GRID: NeighborSearchMethod;
  readonly FLANN_RADIUS: NeighborSearchMethod;
}

/** Parameter for Subdiv2D.GetEdge() specifying which of the related edges to return */
export type NextEdgeType = ClrEnum<"OpenCvSharp.NextEdgeType">;
export interface NextEdgeTypeHost extends ClrHostType<NextEdgeType> {
  /** next around the edge origin ( eOnext on the picture below if e is the input edge) */
  readonly NEXT_AROUND_ORG: NextEdgeType;
  /** next around the edge vertex ( eDnext ) */
  readonly NEXT_AROUND_DST: NextEdgeType;
  /** previous around the edge origin (reversed eRnext ) */
  readonly PREV_AROUND_ORG: NextEdgeType;
  /** previous around the edge destination (reversed eLnext ) */
  readonly PREV_AROUND_DST: NextEdgeType;
  /** next around the left facet ( eLnext ) */
  readonly NEXT_AROUND_LEFT: NextEdgeType;
  /** next around the right facet ( eRnext ) */
  readonly NEXT_AROUND_RIGHT: NextEdgeType;
  /** previous around the left facet (reversed eOnext ) */
  readonly PREV_AROUND_LEFT: NextEdgeType;
  /** previous around the right facet (reversed eDnext ) */
  readonly PREV_AROUND_RIGHT: NextEdgeType;
}

/** Type of norm ([Flags] combine via host.flags(...)) */
export type NormTypes = ClrEnum<"OpenCvSharp.NormTypes">;
export interface NormTypesHost extends ClrHostType<NormTypes> {
  readonly INF: NormTypes;
  /** The L1-norm (sum of absolute values) of the array is normalized */
  readonly l1: NormTypes;
  /** The (Euclidean) L2-norm of the array is normalized */
  readonly l2: NormTypes;
  readonly L2SQR: NormTypes;
  readonly hamming: NormTypes;
  readonly hamming2: NormTypes;
  readonly relative: NormTypes;
  /** The array values are scaled and shifted to the specified range */
  readonly minMax: NormTypes;
}

/** cv::ORB score flags */
export type ORBScoreType = ClrEnum<"OpenCvSharp.ORBScoreType">;
export interface ORBScoreTypeHost extends ClrHostType<ORBScoreType> {
  readonly fast: ORBScoreType;
  readonly harris: ORBScoreType;
}

/** cv::calcOpticalFlowPyrLK flags ([Flags] combine via host.flags(...)) */
export type OpticalFlowFlags = ClrEnum<"OpenCvSharp.OpticalFlowFlags">;
export interface OpticalFlowFlagsHost extends ClrHostType<OpticalFlowFlags> {
  readonly none: OpticalFlowFlags;
  readonly pyrAReady: OpticalFlowFlags;
  readonly pyrBReady: OpticalFlowFlags;
  readonly useInitialFlow: OpticalFlowFlags;
  readonly lkGetMinEigenvals: OpticalFlowFlags;
  readonly farnebackGaussian: OpticalFlowFlags;
}

/** Flags for PCA operations ([Flags] combine via host.flags(...)) */
export type PCA_Flags = ClrEnum<"OpenCvSharp.PCA.Flags">;
export interface PCA_FlagsHost extends ClrHostType<PCA_Flags> {
  /** The vectors are stored as rows (i.e. all the components of a certain vector are stored continously) */
  readonly dataAsRow: PCA_Flags;
  /** The vectors are stored as columns (i.e. values of a certain vector component are stored continuously) */
  readonly dataAsCol: PCA_Flags;
  /** Use pre-computed average vector */
  readonly useAvg: PCA_Flags;
}

/** PixelConnectivity for LineIterator */
export type PixelConnectivity = ClrEnum<"OpenCvSharp.PixelConnectivity">;
export interface PixelConnectivityHost extends ClrHostType<PixelConnectivity> {
  /** Connectivity 4 (N,S,E,W) */
  readonly connectivity4: PixelConnectivity;
  /** Connectivity 8 (N,S,E,W,NE,SE,SW,NW) */
  readonly connectivity8: PixelConnectivity;
}

/** cv::initWideAngleProjMap flags */
export type ProjectionType = ClrEnum<"OpenCvSharp.ProjectionType">;
export interface ProjectionTypeHost extends ClrHostType<ProjectionType> {
  readonly sphericalOrtho: ProjectionType;
  readonly sphericalEqRect: ProjectionType;
}

/** types of intersection between rectangles */
export type RectanglesIntersectTypes = ClrEnum<"OpenCvSharp.RectanglesIntersectTypes">;
export interface RectanglesIntersectTypesHost extends ClrHostType<RectanglesIntersectTypes> {
  /** No intersection */
  readonly none: RectanglesIntersectTypes;
  /** There is a partial intersection */
  readonly partial: RectanglesIntersectTypes;
  /** One of the rectangle is fully enclosed in the other */
  readonly full: RectanglesIntersectTypes;
}

/** The dimension index along which the matrix is reduce */
export type ReduceDimension = ClrEnum<"OpenCvSharp.ReduceDimension">;
export interface ReduceDimensionHost extends ClrHostType<ReduceDimension> {
  /** The matrix is reduced to a single row */
  readonly row: ReduceDimension;
  /** The matrix is reduced to a single column */
  readonly column: ReduceDimension;
  /** The dimension is chosen automatically by analysing the dst size */
  readonly auto: ReduceDimension;
}

/** The reduction operations for cvReduce */
export type ReduceTypes = ClrEnum<"OpenCvSharp.ReduceTypes">;
export interface ReduceTypesHost extends ClrHostType<ReduceTypes> {
  /** The output is the sum of all the matrix rows/columns */
  readonly sum: ReduceTypes;
  /** The output is the mean vector of all the matrix rows/columns */
  readonly avg: ReduceTypes;
  /** The output is the maximum (column/row-wise) of all the matrix rows/columns */
  readonly max: ReduceTypes;
  /** The output is the minimum (column/row-wise) of all the matrix rows/columns */
  readonly min: ReduceTypes;
}

/** mode of the contour retrieval algorithm */
export type RetrievalModes = ClrEnum<"OpenCvSharp.RetrievalModes">;
export interface RetrievalModesHost extends ClrHostType<RetrievalModes> {
  /** retrieves only the extreme outer contours */
  readonly external: RetrievalModes;
  /** retrieves all of the contours without establishing any hierarchical relationships */
  readonly list: RetrievalModes;
  /** retrieves all of the contours and organizes them into a two-level hierarchy */
  readonly ccomp: RetrievalModes;
  /** retrieves all of the contours and reconstructs a full hierarchy of nested contours */
  readonly tree: RetrievalModes;
  readonly floodFill: RetrievalModes;
}

/** One of the implemented Robot-World/Hand-Eye calibration method */
export type RobotWorldHandEyeCalibrationMethod =
  ClrEnum<"OpenCvSharp.RobotWorldHandEyeCalibrationMethod">;
export interface RobotWorldHandEyeCalibrationMethodHost extends ClrHostType<RobotWorldHandEyeCalibrationMethod> {
  /** Solving the robot-world/hand-eye calibration problem using the kronecker product */
  readonly SHAH: RobotWorldHandEyeCalibrationMethod;
  /** Simultaneous robot-world and hand-eye calibration using dual-quaternions and kronecker product */
  readonly LI: RobotWorldHandEyeCalibrationMethod;
}

/** type of the robust estimation algorithm */
export type RobustEstimationAlgorithms = ClrEnum<"OpenCvSharp.RobustEstimationAlgorithms">;
export interface RobustEstimationAlgorithmsHost extends ClrHostType<RobustEstimationAlgorithms> {
  /** least-median of squares algorithm */
  readonly LMEDS: RobustEstimationAlgorithms;
  /** RANSAC algorithm */
  readonly RANSAC: RobustEstimationAlgorithms;
  /** RHO algorithm */
  readonly RHO: RobustEstimationAlgorithms;
  /** USAC algorithm, default settings */
  readonly USAC_DEFAULT: RobustEstimationAlgorithms;
  /** USAC, parallel version */
  readonly USAC_PARALLEL: RobustEstimationAlgorithms;
  /** USAC, fundamental matrix 8 points */
  readonly USAC_FM_8PTS: RobustEstimationAlgorithms;
  /** USAC, fast settings */
  readonly USAC_FAST: RobustEstimationAlgorithms;
  /** USAC, accurate settings */
  readonly USAC_ACCURATE: RobustEstimationAlgorithms;
  /** USAC, sorted points, runs PROSAC */
  readonly USAC_PROSAC: RobustEstimationAlgorithms;
  /** USAC, runs MAGSAC++ */
  readonly USAC_MAGSAC: RobustEstimationAlgorithms;
}

/** an enum to specify how to rotate the array */
export type RotateFlags = ClrEnum<"OpenCvSharp.RotateFlags">;
export interface RotateFlagsHost extends ClrHostType<RotateFlags> {
  /** Rotate 90 degrees clockwise */
  readonly rotate90Clockwise: RotateFlags;
  /** Rotate 180 degrees clockwise */
  readonly rotate180: RotateFlags;
  /** Rotate 270 degrees clockwise */
  readonly rotate90Counterclockwise: RotateFlags;
}

/** Operation flags for SVD ([Flags] combine via host.flags(...)) */
export type SVD_Flags = ClrEnum<"OpenCvSharp.SVD.Flags">;
export interface SVD_FlagsHost extends ClrHostType<SVD_Flags> {
  readonly none: SVD_Flags;
  /** enables modification of matrix src1 during the operation */
  readonly modifyA: SVD_Flags;
  /** indicates that only a vector of singular values `w` is to be processed */
  readonly noUV: SVD_Flags;
  /** when the matrix is not square */
  readonly fullUV: SVD_Flags;
}

export type SamplingMethod = ClrEnum<"OpenCvSharp.SamplingMethod">;
export interface SamplingMethodHost extends ClrHostType<SamplingMethod> {
  readonly UNIFORM: SamplingMethod;
  readonly PROGRESSIVE_NAPSAC: SamplingMethod;
  readonly NAPSAC: SamplingMethod;
  readonly PROSAC: SamplingMethod;
}

export type ScoreMethod = ClrEnum<"OpenCvSharp.ScoreMethod">;
export interface ScoreMethodHost extends ClrHostType<ScoreMethod> {
  readonly RANSAC: ScoreMethod;
  readonly MSAC: ScoreMethod;
  readonly MAGSAC: ScoreMethod;
  readonly LMEDS: ScoreMethod;
}

/** SeamlessClone method */
export type SeamlessCloneMethods = ClrEnum<"OpenCvSharp.SeamlessCloneMethods">;
export interface SeamlessCloneMethodsHost extends ClrHostType<SeamlessCloneMethods> {
  /** The power of the method is fully expressed when inserting objects with complex outlines into a new background */
  readonly normalClone: SeamlessCloneMethods;
  /** The classic method, color-based selection and alpha masking might be time consuming and often leaves */
  readonly mixedClone: SeamlessCloneMethods;
  /** Feature exchange allows the user to easily replace certain features of one object by alternative features */
  readonly monochromeTransfer: SeamlessCloneMethods;
}

/** Comparison methods for cv::matchShapes */
export type ShapeMatchModes = ClrEnum<"OpenCvSharp.ShapeMatchModes">;
export interface ShapeMatchModesHost extends ClrHostType<ShapeMatchModes> {
  readonly i1: ShapeMatchModes;
  readonly i2: ShapeMatchModes;
  readonly i3: ShapeMatchModes;
}

/** return codes for cv::solveLP() function */
export type SolveLPResult = ClrEnum<"OpenCvSharp.SolveLPResult">;
export interface SolveLPResultHost extends ClrHostType<SolveLPResult> {
  /** problem is unbounded (target function can achieve arbitrary high values) */
  readonly unbounded: SolveLPResult;
  /** problem is unfeasible (there are no points that satisfy all the constraints imposed) */
  readonly unfeasible: SolveLPResult;
  /** there is only one maximum for target function */
  readonly single: SolveLPResult;
  /** there are multiple maxima for target function - the arbitrary one is returned */
  readonly multi: SolveLPResult;
}

/** Method for solving a PnP problem */
export type SolvePnPFlags = ClrEnum<"OpenCvSharp.SolvePnPFlags">;
export interface SolvePnPFlagsHost extends ClrHostType<SolvePnPFlags> {
  /** Iterative method is based on Levenberg-Marquardt optimization */
  readonly iterative: SolvePnPFlags;
  /** Method has been introduced by F.Moreno-Noguer */
  readonly EPNP: SolvePnPFlags;
  /** Method is based on the paper of X.S */
  readonly P3P: SolvePnPFlags;
  /** Joel A. Hesch and Stergios I. Roumeliotis */
  readonly DLS: SolvePnPFlags;
  /** A.Penate-Sanchez, J.Andrade-Cetto, F.Moreno-Noguer */
  readonly UPNP: SolvePnPFlags;
}

/** Signals an error and raises the exception ([Flags] combine via host.flags(...)) */
export type SortFlags = ClrEnum<"OpenCvSharp.SortFlags">;
export interface SortFlagsHost extends ClrHostType<SortFlags> {
  /** each matrix row is sorted independently */
  readonly everyRow: SortFlags;
  /** each matrix column is sorted independently; this flag and the previous one are mutually exclusive */
  readonly everyColumn: SortFlags;
  /** each matrix row is sorted in the ascending order */
  readonly ascending: SortFlags;
  /** each matrix row is sorted in the descending order; this flag and the previous one are also mutually exclusive */
  readonly descending: SortFlags;
}

/** The operation flags for cvStereoRectify ([Flags] combine via host.flags(...)) */
export type StereoRectificationFlags = ClrEnum<"OpenCvSharp.StereoRectificationFlags">;
export interface StereoRectificationFlagsHost extends ClrHostType<StereoRectificationFlags> {
  /** Default value (=0) */
  readonly none: StereoRectificationFlags;
  /** the function makes the principal points of each camera have the same pixel coordinates in the rectified views */
  readonly zeroDisparity: StereoRectificationFlags;
}

export type StereoSGBMMode = ClrEnum<"OpenCvSharp.StereoSGBMMode">;
export interface StereoSGBMModeHost extends ClrHostType<StereoSGBMMode> {
  readonly SGBM: StereoSGBMMode;
  readonly HH: StereoSGBMMode;
}

export type Stitcher_Mode = ClrEnum<"OpenCvSharp.Stitcher.Mode">;
export interface Stitcher_ModeHost extends ClrHostType<Stitcher_Mode> {
  /** Mode for creating photo panoramas */
  readonly panorama: Stitcher_Mode;
  /** Mode for composing scans */
  readonly scans: Stitcher_Mode;
}

/** Status code */
export type Stitcher_Status = ClrEnum<"OpenCvSharp.Stitcher.Status">;
export interface Stitcher_StatusHost extends ClrHostType<Stitcher_Status> {
  readonly OK: Stitcher_Status;
  readonly errorNeedMoreImgs: Stitcher_Status;
  readonly errorHomographyEstFail: Stitcher_Status;
  readonly errorCameraParamsAdjustFail: Stitcher_Status;
}

/** Specifies the way the template must be compared with image regions */
export type TemplateMatchModes = ClrEnum<"OpenCvSharp.TemplateMatchModes">;
export interface TemplateMatchModesHost extends ClrHostType<TemplateMatchModes> {
  readonly sqDiff: TemplateMatchModes;
  readonly sqDiffNormed: TemplateMatchModes;
  readonly ccorr: TemplateMatchModes;
  readonly ccorrNormed: TemplateMatchModes;
  readonly ccoeff: TemplateMatchModes;
  readonly ccoeffNormed: TemplateMatchModes;
}

/** Thresholding type ([Flags] combine via host.flags(...)) */
export type ThresholdTypes = ClrEnum<"OpenCvSharp.ThresholdTypes">;
export interface ThresholdTypesHost extends ClrHostType<ThresholdTypes> {
  readonly binary: ThresholdTypes;
  readonly binaryInv: ThresholdTypes;
  readonly trunc: ThresholdTypes;
  readonly tozero: ThresholdTypes;
  readonly tozeroInv: ThresholdTypes;
  readonly mask: ThresholdTypes;
  /** flag, use Otsu algorithm to choose the optimal threshold value */
  readonly otsu: ThresholdTypes;
  /** flag, use Triangle algorithm to choose the optimal threshold value */
  readonly triangle: ThresholdTypes;
}

/** cv::UMatUsageFlags ([Flags] combine via host.flags(...)) */
export type UMatUsageFlags = ClrEnum<"OpenCvSharp.UMatUsageFlags">;
export interface UMatUsageFlagsHost extends ClrHostType<UMatUsageFlags> {
  readonly none: UMatUsageFlags;
  readonly hostMemory: UMatUsageFlags;
  readonly deviceMemory: UMatUsageFlags;
  readonly sharedMemory: UMatUsageFlags;
}

/** Video Acceleration type Used as value in #CAP_PROP_HW_ACCELERATION and #VIDEOWRITER_PROP_HW_ACCELERATION note */
export type VideoAccelerationType = ClrEnum<"OpenCvSharp.VideoAccelerationType">;
export interface VideoAccelerationTypeHost extends ClrHostType<VideoAccelerationType> {
  /** Do not require any specific H/W acceleration, prefer software processing */
  readonly none: VideoAccelerationType;
  /** Prefer to use H/W acceleration */
  readonly any: VideoAccelerationType;
  /** DirectX 11 */
  readonly D3D11: VideoAccelerationType;
  /** VAAPI */
  readonly VAAPI: VideoAccelerationType;
  /** libmfx (Intel MediaSDK/oneVPL) */
  readonly MFX: VideoAccelerationType;
}

/** Camera device types */
export type VideoCaptureAPIs = ClrEnum<"OpenCvSharp.VideoCaptureAPIs">;
export interface VideoCaptureAPIsHost extends ClrHostType<VideoCaptureAPIs> {
  /** Auto detect == 0 */
  readonly ANY: VideoCaptureAPIs;
  /** V4L/V4L2 capturing support */
  readonly V4L: VideoCaptureAPIs;
  /** Same as CAP_V4L */
  readonly V4L2: VideoCaptureAPIs;
  /** IEEE 1394 drivers */
  readonly FIREWIRE: VideoCaptureAPIs;
  /** Same value as CAP_FIREWIRE */
  readonly FIREWARE: VideoCaptureAPIs;
  /** Same value as CAP_FIREWIRE */
  readonly IEEE1394: VideoCaptureAPIs;
  /** Same value as CAP_FIREWIRE */
  readonly DC1394: VideoCaptureAPIs;
  /** Same value as CAP_FIREWIRE */
  readonly CMU1394: VideoCaptureAPIs;
  /** DirectShow (via videoInput) */
  readonly DSHOW: VideoCaptureAPIs;
  /** PvAPI, Prosilica GigE SDK */
  readonly PVAPI: VideoCaptureAPIs;
  /** OpenNI (for Kinect) */
  readonly OPENNI: VideoCaptureAPIs;
  /** OpenNI (for Asus Xtion) */
  readonly OPENNI_ASUS: VideoCaptureAPIs;
  /** Android - not used */
  readonly ANDROID: VideoCaptureAPIs;
  /** XIMEA Camera API */
  readonly XIAPI: VideoCaptureAPIs;
  /** AVFoundation framework for iOS (OS X Lion will have the same API) */
  readonly AVFOUNDATION: VideoCaptureAPIs;
  /** Smartek Giganetix GigEVisionSDK */
  readonly GIGANETIX: VideoCaptureAPIs;
  /** Microsoft Media Foundation (via videoInput) */
  readonly MSMF: VideoCaptureAPIs;
  /** Microsoft Windows Runtime using Media Foundation */
  readonly WINRT: VideoCaptureAPIs;
  /** RealSense (former Intel Perceptual Computing SDK) */
  readonly INTELPERC: VideoCaptureAPIs;
  /** Synonym for CAP_INTELPERC */
  readonly REALSENSE: VideoCaptureAPIs;
  /** OpenNI2 (for Kinect) */
  readonly OPENNI2: VideoCaptureAPIs;
  /** OpenNI2 (for Asus Xtion and Occipital Structure sensors) */
  readonly OPENNI2_ASUS: VideoCaptureAPIs;
  /** gPhoto2 connection */
  readonly GPHOTO2: VideoCaptureAPIs;
  /** GStreamer */
  readonly GSTREAMER: VideoCaptureAPIs;
  /** Open and record video file or stream using the FFMPEG library */
  readonly FFMPEG: VideoCaptureAPIs;
  /** OpenCV Image Sequence (e.g. img_%02d.jpg) */
  readonly IMAGES: VideoCaptureAPIs;
  /** Aravis SDK */
  readonly ARAVIS: VideoCaptureAPIs;
  /** Built-in OpenCV MotionJPEG codec */
  readonly OPENCV_MJPEG: VideoCaptureAPIs;
  /** Intel MediaSDK */
  readonly INTEL_MFX: VideoCaptureAPIs;
  /** XINE engine (Linux) */
  readonly XINE: VideoCaptureAPIs;
  /** uEye Camera API */
  readonly CAP_UEYE: VideoCaptureAPIs;
}

/** Property identifiers for CvCapture */
export type VideoCaptureProperties = ClrEnum<"OpenCvSharp.VideoCaptureProperties">;
export interface VideoCapturePropertiesHost extends ClrHostType<VideoCaptureProperties> {
  /** Position in milliseconds from the file beginning */
  readonly posMsec: VideoCaptureProperties;
  /** Position in frames (only for video files) */
  readonly posFrames: VideoCaptureProperties;
  /** Position in relative units (0 - start of the file, 1 - end of the file) */
  readonly posAviRatio: VideoCaptureProperties;
  /** Width of frames in the video stream (only for cameras) */
  readonly frameWidth: VideoCaptureProperties;
  /** Height of frames in the video stream (only for cameras) */
  readonly frameHeight: VideoCaptureProperties;
  /** Frame rate (only for cameras) */
  readonly fps: VideoCaptureProperties;
  /** 4-character code of codec (only for cameras) */
  readonly fourCC: VideoCaptureProperties;
  /** Number of frames in the video stream */
  readonly frameCount: VideoCaptureProperties;
  /** The format of the Mat objects returned by retrieve() */
  readonly format: VideoCaptureProperties;
  /** A backend-specific value indicating the current capture mode */
  readonly mode: VideoCaptureProperties;
  /** Brightness of image (only for cameras) */
  readonly brightness: VideoCaptureProperties;
  /** contrast of image (only for cameras) */
  readonly contrast: VideoCaptureProperties;
  /** Saturation of image (only for cameras) */
  readonly saturation: VideoCaptureProperties;
  /** hue of image (only for cameras) */
  readonly hue: VideoCaptureProperties;
  /** Gain of the image (only for cameras) */
  readonly gain: VideoCaptureProperties;
  /** Exposure (only for cameras) */
  readonly exposure: VideoCaptureProperties;
  /** Boolean flags indicating whether images should be converted to RGB */
  readonly convertRgb: VideoCaptureProperties;
  readonly whiteBalanceBlueU: VideoCaptureProperties;
  /** TOWRITE (note: only supported by DC1394 v 2.x backend currently) */
  readonly rectification: VideoCaptureProperties;
  readonly monocrome: VideoCaptureProperties;
  readonly sharpness: VideoCaptureProperties;
  /** exposure control done by camera, user can adjust refernce level using this feature */
  readonly autoExposure: VideoCaptureProperties;
  readonly gamma: VideoCaptureProperties;
  readonly temperature: VideoCaptureProperties;
  readonly trigger: VideoCaptureProperties;
  readonly triggerDelay: VideoCaptureProperties;
  readonly whiteBalanceRedV: VideoCaptureProperties;
  readonly zoom: VideoCaptureProperties;
  readonly focus: VideoCaptureProperties;
  readonly guid: VideoCaptureProperties;
  readonly isoSpeed: VideoCaptureProperties;
  readonly backLight: VideoCaptureProperties;
  readonly pan: VideoCaptureProperties;
  readonly tilt: VideoCaptureProperties;
  readonly roll: VideoCaptureProperties;
  readonly iris: VideoCaptureProperties;
  /** Pop up video/camera filter dialog (note: only supported by DSHOW backend currently */
  readonly settings: VideoCaptureProperties;
  readonly bufferSize: VideoCaptureProperties;
  readonly autoFocus: VideoCaptureProperties;
  /** Sample aspect ratio: num/den (num) */
  readonly sarNum: VideoCaptureProperties;
  /** Sample aspect ratio: num/den (den) */
  readonly sarDen: VideoCaptureProperties;
  /** Current backend (enum VideoCaptureAPIs) */
  readonly backend: VideoCaptureProperties;
  /** Video input or Channel Number (only for those cameras that support) */
  readonly channel: VideoCaptureProperties;
  /** enable/ disable auto white-balance */
  readonly autoWB: VideoCaptureProperties;
  /** white-balance color temperature */
  readonly wbTemperature: VideoCaptureProperties;
  /** (read-only) codec's pixel format */
  readonly codecPixelFormat: VideoCaptureProperties;
  /** (read-only) Video bitrate in kbits/s */
  readonly bitRate: VideoCaptureProperties;
  /** (read-only) Frame rotation defined by stream meta (applicable for FFmpeg back-end only) */
  readonly orientationMeta: VideoCaptureProperties;
  /** if true - rotates output frames of CvCapture considering video file's metadata */
  readonly orientationAuto: VideoCaptureProperties;
  /** (open-only) Hardware acceleration type (see VideoAccelerationType) */
  readonly hwAcceleration: VideoCaptureProperties;
  /** (open-only) Hardware device index (select GPU if multiple available) */
  readonly hwDevice: VideoCaptureProperties;
  readonly OpenNI_OutputMode: VideoCaptureProperties;
  /** in mm */
  readonly OpenNI_FrameMaxDepth: VideoCaptureProperties;
  /** in mm */
  readonly OpenNI_Baseline: VideoCaptureProperties;
  /** in pixels */
  readonly OpenNI_FocalLength: VideoCaptureProperties;
  /** flag that synchronizes the remapping depth map to image map by changing depth generator's view point */
  readonly OpenNI_Registration: VideoCaptureProperties;
  readonly OPENNI_ApproxFrameSync: VideoCaptureProperties;
  readonly OPENNI_MaxBufferSize: VideoCaptureProperties;
  readonly OPENNI_CircleBuffer: VideoCaptureProperties;
  readonly OPENNI_MaxTimeDuration: VideoCaptureProperties;
  readonly OPENNI_GeneratorPresent: VideoCaptureProperties;
  readonly OPENNI2_Sync: VideoCaptureProperties;
  readonly OPENNI2_Mirror: VideoCaptureProperties;
  readonly OpenNI_DepthGenerator: VideoCaptureProperties;
  readonly OpenNI_ImageGenerator: VideoCaptureProperties;
  readonly OpenNI_ImageGeneratorPresent: VideoCaptureProperties;
  readonly OpenNI_ImageGeneratorOutputMode: VideoCaptureProperties;
  readonly OpenNI_DepthGeneratorBaseline: VideoCaptureProperties;
  readonly OpenNI_DepthGeneratorFocalLength: VideoCaptureProperties;
  readonly OpenNI_DepthGeneratorRegistrationON: VideoCaptureProperties;
  /** default is 1 */
  readonly gstreamerQueueLength: VideoCaptureProperties;
  /** ip for anable multicast master mode */
  readonly pvAPIMulticastIP: VideoCaptureProperties;
  /** Determines how a frame is initiated */
  readonly PVAPI_FrameStartTriggerMode: VideoCaptureProperties;
  /** Horizontal sub-sampling of the image */
  readonly PVAPI_DecimationHorizontal: VideoCaptureProperties;
  /** Vertical sub-sampling of the image */
  readonly PVAPI_DecimationVertical: VideoCaptureProperties;
  /** Horizontal binning factor */
  readonly PVAPI_BinningX: VideoCaptureProperties;
  /** Vertical binning factor */
  readonly PVAPI_BinningY: VideoCaptureProperties;
  /** Pixel format */
  readonly PVAPI_PixelFormat: VideoCaptureProperties;
  /** Change image resolution by binning or skipping */
  readonly XI_Downsampling: VideoCaptureProperties;
  /** Output data format */
  readonly XI_DataFormat: VideoCaptureProperties;
  /** Horizontal offset from the origin to the area of interest (in pixels) */
  readonly XI_OffsetX: VideoCaptureProperties;
  /** Vertical offset from the origin to the area of interest (in pixels) */
  readonly XI_OffsetY: VideoCaptureProperties;
  /** Defines source of trigger */
  readonly XI_TrgSource: VideoCaptureProperties;
  /** Generates an internal trigger */
  readonly XI_TrgSoftware: VideoCaptureProperties;
  /** Selects general purpose input */
  readonly XI_GpiSelector: VideoCaptureProperties;
  /** Set general purpose input mode */
  readonly XI_GpiMode: VideoCaptureProperties;
  /** Get general purpose level */
  readonly XI_GpiLevel: VideoCaptureProperties;
  /** Selects general purpose output */
  readonly XI_GpoSelector: VideoCaptureProperties;
  /** Set general purpose output mode */
  readonly XI_GpoMode: VideoCaptureProperties;
  /** Selects camera signalling LED */
  readonly XI_LedSelector: VideoCaptureProperties;
  /** Define camera signalling LED functionality */
  readonly XI_LedMode: VideoCaptureProperties;
  /** Calculates White Balance(must be called during acquisition) */
  readonly XI_ManualWB: VideoCaptureProperties;
  /** Automatic white balance */
  readonly XI_AutoWB: VideoCaptureProperties;
  /** Automatic exposure/gain */
  readonly XI_AEAG: VideoCaptureProperties;
  /** Exposure priority (0.5 - exposure 50%, gain 50%) */
  readonly XI_ExpPriority: VideoCaptureProperties;
  /** Maximum limit of exposure in AEAG procedure */
  readonly XI_AEMaxLimit: VideoCaptureProperties;
  /** Maximum limit of gain in AEAG procedure */
  readonly XI_AGMaxLimit: VideoCaptureProperties;
  /** Average intensity of output signal AEAG should achieve(in %) */
  readonly XI_AEAGLevel: VideoCaptureProperties;
  /** Image capture timeout in milliseconds */
  readonly XI_Timeout: VideoCaptureProperties;
  readonly IOS_DeviceFocus: VideoCaptureProperties;
  readonly IOS_DeviceExposure: VideoCaptureProperties;
  readonly IOS_DeviceFlash: VideoCaptureProperties;
  readonly IOS_DeviceWhiteBalance: VideoCaptureProperties;
  readonly IOS_DeviceTorch: VideoCaptureProperties;
  readonly GIGA_FrameOffsetX: VideoCaptureProperties;
  readonly GIGA_FrameOffsetY: VideoCaptureProperties;
  readonly GIGA_FrameWidthMax: VideoCaptureProperties;
  readonly GIGA_FrameHeightMax: VideoCaptureProperties;
  readonly GIGA_FrameSensWidth: VideoCaptureProperties;
  readonly GIGA_FrameSensHeight: VideoCaptureProperties;
  readonly INTELPERC_ProfileCount: VideoCaptureProperties;
  readonly INTELPERC_ProfileIdx: VideoCaptureProperties;
  readonly INTELPERC_DepthLowConfidenceValue: VideoCaptureProperties;
  readonly INTELPERC_DepthSaturationValue: VideoCaptureProperties;
  readonly INTELPERC_DepthConfidenceThreshold: VideoCaptureProperties;
  readonly INTELPERC_DepthFocalLengthHorz: VideoCaptureProperties;
  readonly INTELPERC_DepthFocalLengthVert: VideoCaptureProperties;
  /** Capture only preview from liveview mode */
  readonly GPhoto2_Preview: VideoCaptureProperties;
  /** Readonly, returns (const char *) */
  readonly GPhoto2_WidgetEnumerate: VideoCaptureProperties;
  /** Trigger, only by set */
  readonly GPhoto2_ReloadConfig: VideoCaptureProperties;
  /** Reload all settings on set */
  readonly GPhoto2_ReloadOnChange: VideoCaptureProperties;
  /** Collect messages with details */
  readonly GPhoto2_CollectMsgs: VideoCaptureProperties;
  /** Readonly, returns (const char *) */
  readonly GPhoto2_FlushMsgs: VideoCaptureProperties;
  /** Exposure speed */
  readonly speed: VideoCaptureProperties;
  /** Aperture */
  readonly aperture: VideoCaptureProperties;
  /** Camera exposure program */
  readonly exposureProgram: VideoCaptureProperties;
  /** Enter liveview mode */
  readonly viewFinder: VideoCaptureProperties;
}

/** VideoWriter generic properties identifier */
export type VideoWriterProperties = ClrEnum<"OpenCvSharp.VideoWriterProperties">;
export interface VideoWriterPropertiesHost extends ClrHostType<VideoWriterProperties> {
  /** Current quality (0..100%) of the encoded video stream */
  readonly quality: VideoWriterProperties;
  /** (Read-only): Size of just encoded video frame */
  readonly frameBytes: VideoWriterProperties;
  /** Number of stripes for parallel encoding */
  readonly nStripes: VideoWriterProperties;
  /** If it is not zero, the encoder will expect and encode color frames */
  readonly isColor: VideoWriterProperties;
  /** Defaults to CV_8U */
  readonly depth: VideoWriterProperties;
  /** (open-only) Hardware acceleration type (see VideoAccelerationType) */
  readonly hwAcceleration: VideoWriterProperties;
  /** (open-only) Hardware device index (select GPU if multiple available) */
  readonly hwDevice: VideoWriterProperties;
}

/** Specify the polar mapping mode ([Flags] combine via host.flags(...)) */
export type WarpPolarMode = ClrEnum<"OpenCvSharp.WarpPolarMode">;
export interface WarpPolarModeHost extends ClrHostType<WarpPolarMode> {
  /** Remaps an image to/from polar space */
  readonly linear: WarpPolarMode;
  /** Remaps an image to/from semilog-polar space */
  readonly log: WarpPolarMode;
}

/** Flags for cv::namedWindow ([Flags] combine via host.flags(...)) */
export type WindowFlags = ClrEnum<"OpenCvSharp.WindowFlags">;
export interface WindowFlagsHost extends ClrHostType<WindowFlags> {
  /** the user can resize the window (no constraint) / also use to switch a fullscreen window to a normal size */
  readonly normal: WindowFlags;
  /** the user cannot resize the window, the size is constrainted by the image displayed */
  readonly autoSize: WindowFlags;
  /** window with opengl support */
  readonly openGL: WindowFlags;
  /** change the window to fullscreen */
  readonly fullScreen: WindowFlags;
  /** the image expends as much as it can (no ratio constraint) */
  readonly freeRatio: WindowFlags;
  /** the ratio of the image is respected */
  readonly keepRatio: WindowFlags;
  /** status bar and tool bar */
  readonly guiExpanded: WindowFlags;
  /** old fashious way */
  readonly guiNormal: WindowFlags;
}

/** Property identifiers for cvGetWindowProperty/cvSetWindowProperty */
export type WindowPropertyFlags = ClrEnum<"OpenCvSharp.WindowPropertyFlags">;
export interface WindowPropertyFlagsHost extends ClrHostType<WindowPropertyFlags> {
  /** fullscreen property (can be WINDOW_NORMAL or WINDOW_FULLSCREEN) */
  readonly fullscreen: WindowPropertyFlags;
  /** autosize property (can be WINDOW_NORMAL or WINDOW_AUTOSIZE) */
  readonly autoSize: WindowPropertyFlags;
  /** window's aspect ration (can be set to WINDOW_FREERATIO or WINDOW_KEEPRATIO) */
  readonly aspectRatio: WindowPropertyFlags;
  /** opengl support */
  readonly openGL: WindowPropertyFlags;
  /** checks whether the window exists and is visible */
  readonly visible: WindowPropertyFlags;
  /** property to toggle normal window being topmost or not */
  readonly topmost: WindowPropertyFlags;
}
