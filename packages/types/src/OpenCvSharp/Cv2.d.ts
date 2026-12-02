// OpenCvSharp 4.11.0.20250507 generated declarations
import type {
  ClrArray,
  ClrArray2D,
  ClrDelegate,
  ClrEnumerable,
  ClrHostType,
  ClrList,
  HostOut,
  HostRef,
  HostType
} from "../Microsoft/ClearScript";
import type {
  CLAHE,
  ConnectedComponents,
  DenseOpticalFlowExt,
  Feature2D,
  FrameSource,
  ImageEncodingParam,
  RNG,
  SuperResolution,
  UsacParams
} from "./Core";
import type {
  AdaptiveThresholdTypes,
  AgastFeatureDetector_DetectorType,
  BorderTypes,
  CalibrationFlags,
  ChessboardFlags,
  CmpType,
  ColorConversionCodes,
  ColormapTypes,
  ConnectedComponentsAlgorithmsTypes,
  ContourApproximationModes,
  CovarFlags,
  CpuFeatures,
  DctFlags,
  DecompTypes,
  DftFlags,
  DistanceTransformLabelTypes,
  DistanceTransformMasks,
  DistanceTypes,
  DrawMatchesFlags,
  EdgePreservingMethods,
  EssentialMatMethod,
  FASTType,
  FindCirclesGridFlags,
  FishEyeCalibrationFlags,
  FlipMode,
  FloodFillFlags,
  FormatType,
  FundamentalMatMethods,
  GemmFlags,
  GrabCutModes,
  HandEyeCalibrationMethod,
  HersheyFonts,
  HistCompMethods,
  HomographyMethods,
  HoughModes,
  ImreadModes,
  InpaintMethod,
  InterpolationFlags,
  KMeansFlags,
  LineTypes,
  LogLevel,
  MarkerTypes,
  MorphShapes,
  MorphTypes,
  MotionTypes,
  MouseEventFlags,
  NormTypes,
  OpticalFlowFlags,
  PixelConnectivity,
  ProjectionType,
  RectanglesIntersectTypes,
  ReduceDimension,
  ReduceTypes,
  RetrievalModes,
  RobotWorldHandEyeCalibrationMethod,
  RobustEstimationAlgorithms,
  RotateFlags,
  SVD_Flags,
  SeamlessCloneMethods,
  ShapeMatchModes,
  SolveLPResult,
  SolvePnPFlags,
  SortFlags,
  StereoRectificationFlags,
  TemplateMatchModes,
  ThresholdTypes,
  WarpPolarMode,
  WindowFlags,
  WindowPropertyFlags
} from "./Enums";
import type {
  CircleSegment,
  DMatch,
  HierarchyIndex,
  KeyPoint,
  Line2D,
  Line3D,
  LineSegmentPoint,
  LineSegmentPolar,
  Moments,
  Point,
  Point2d,
  Point2f,
  Point3d,
  Point3f,
  Point3i,
  Rangef,
  Rect,
  RotatedRect,
  Scalar,
  Size,
  Size2d,
  TermCriteria
} from "./Geometry";
import type {
  InputArray,
  InputArrayLike,
  InputOutputArrayLike,
  OutputArrayLike
} from "./InputOutputArray";
import type { Mat, MatExpr, MatOf, MatTypeLike } from "./Mat";
import type { Vec2f, Vec3d, Vec3f, Vec4d, Vec4f, Vec4i } from "./Vec";

/** The methods in this class use a so-called fisheye camera model */
export interface Cv2_FishEyeHost extends ClrHostType<unknown> {
  /**
   * Projects points using fisheye model
   * @param objectPoints Array of object points, 1xN/Nx1 3-channel (or vector<Point3f> )
   * @param imagePoints Output array of image points, 2xN/Nx2 1-channel or 1xN/Nx1 2-channel, or vector<Point2f>
   * @param rvec Rvec
   * @param tvec Tvec
   * @param k Camera matrix
   * @param d Input vector of distortion coefficients
   * @param alpha The skew coefficient
   * @param jacobian Optional output 2Nx15 jacobian matrix of derivatives of image points with respect
   */
  projectPoints(
    objectPoints: InputArrayLike,
    imagePoints: OutputArrayLike,
    rvec: InputArrayLike,
    tvec: InputArrayLike,
    k: InputArrayLike,
    d: InputArrayLike,
    alpha?: number,
    jacobian?: OutputArrayLike | null
  ): void;
  /**
   * Distorts 2D points using fisheye model
   * @param undistorted Array of object points, 1xN/Nx1 2-channel (or vector<Point2f> )
   * @param distorted Output array of image points, 1xN/Nx1 2-channel, or vector<Point2f>
   * @param k Camera matrix
   * @param d Input vector of distortion coefficients
   * @param alpha The skew coefficient
   */
  distortPoints(
    undistorted: InputArrayLike,
    distorted: OutputArrayLike,
    k: InputArrayLike,
    d: InputArrayLike,
    alpha?: number
  ): void;
  /**
   * Undistorts 2D points using fisheye model
   * @param distorted Array of object points, 1xN/Nx1 2-channel (or vector<Point2f> )
   * @param undistorted Output array of image points, 1xN/Nx1 2-channel, or vector>Point2f>
   * @param k Camera matrix
   * @param d Input vector of distortion coefficients (k_1, k_2, k_3, k_4)
   * @param r Rectification transformation in the object space: 3x3 1-channel
   * @param p New camera matrix (3x3) or new projection matrix (3x4)
   */
  undistortPoints(
    distorted: InputArrayLike,
    undistorted: OutputArrayLike,
    k: InputArrayLike,
    d: InputArrayLike,
    r?: InputArrayLike | null,
    p?: InputArrayLike | null
  ): void;
  /**
   * Computes undistortion and rectification maps for image transform by cv::remap()
   * @param k Camera matrix
   * @param d Input vector of distortion coefficients (k_1, k_2, k_3, k_4)
   * @param r Rectification transformation in the object space: 3x3 1-channel
   * @param p New camera matrix (3x3) or new projection matrix (3x4)
   * @param size Undistorted image size
   * @param m1type Type of the first output map that can be CV_32FC1 or CV_16SC2
   * @param map1 The first output map
   * @param map2 The second output map
   */
  initUndistortRectifyMap(
    k: InputArrayLike,
    d: InputArrayLike,
    r: InputArrayLike,
    p: InputArrayLike,
    size: Size,
    m1type: number,
    map1: OutputArrayLike,
    map2: OutputArrayLike
  ): void;
  /**
   * Transforms an image to compensate for fisheye lens distortion
   * @param distorted image with fisheye lens distortion
   * @param undistorted Output image with compensated fisheye lens distortion
   * @param k Camera matrix
   * @param d Input vector of distortion coefficients (k_1, k_2, k_3, k_4)
   * @param knew Camera matrix of the distorted image
   * @param newSize New size
   */
  undistortImage(
    distorted: InputArrayLike,
    undistorted: OutputArrayLike,
    k: InputArrayLike,
    d: InputArrayLike,
    knew?: InputArrayLike | null,
    newSize?: Size | null
  ): void;
  /**
   * Estimates new camera matrix for undistortion or rectification
   * @param k Camera matrix
   * @param d Input vector of distortion coefficients (k_1, k_2, k_3, k_4)
   * @param imageSize Image size
   * @param r Rectification transformation in the object space: 3x3 1-channel
   * @param p New camera matrix (3x3) or new projection matrix (3x4)
   * @param balance Sets the new focal length in range between the min focal length and the max focal
   * @param newSize New size
   * @param fovScale Divisor for new focal length
   */
  estimateNewCameraMatrixForUndistortRectify(
    k: InputArrayLike,
    d: InputArrayLike,
    imageSize: Size,
    r: InputArrayLike,
    p: OutputArrayLike,
    balance?: number,
    newSize?: Size | null,
    fovScale?: number
  ): void;
  /**
   * Performs camera calibaration
   * @param objectPoints vector of vectors of calibration pattern points in the calibration pattern coordinate
   * @param imagePoints vector of vectors of the projections of calibration pattern points
   * @param imageSize Size of the image used only to initialize the intrinsic camera matrix
   * @param k Output 3x3 floating-point camera matrix
   * @param d Output vector of distortion coefficients (k_1, k_2, k_3, k_4)
   * @param rvecs Output vector of rotation vectors (see Rodrigues ) estimated for each pattern view
   * @param tvecs Output vector of translation vectors estimated for each pattern view
   * @param flags Different flags that may be zero or a combination of flag values
   * @param criteria Termination criteria for the iterative optimization algorithm
   */
  calibrate(
    objectPoints: ClrEnumerable<Mat>,
    imagePoints: ClrEnumerable<Mat>,
    imageSize: Size,
    k: InputOutputArrayLike,
    d: InputOutputArrayLike,
    rvecs: HostOut<ClrEnumerable<Mat>>,
    tvecs: HostOut<ClrEnumerable<Mat>>,
    flags?: FishEyeCalibrationFlags,
    criteria?: TermCriteria | null
  ): number;
  /**
   * Stereo rectification for fisheye camera model
   * @param k1 First camera matrix
   * @param d1 First camera distortion parameters
   * @param k2 Second camera matrix
   * @param d2 Second camera distortion parameters
   * @param imageSize Size of the image used for stereo calibration
   * @param r Rotation matrix between the coordinate systems of the first and the second cameras
   * @param tvec Translation vector between coordinate systems of the cameras
   * @param r1 Output 3x3 rectification transform (rotation matrix) for the first camera
   * @param r2 Output 3x3 rectification transform (rotation matrix) for the second camera
   * @param p1 Output 3x4 projection matrix in the new
   * @param p2 Output 3x4 projection matrix in the new
   * @param q Output 4x4 disparity-to-depth mapping matrix (see reprojectImageTo3D )
   * @param flags Operation flags that may be zero or CALIB_ZERO_DISPARITY
   * @param newImageSize New image resolution after rectification
   * @param balance Sets the new focal length in range between the min focal length and the max focal
   * @param fovScale Divisor for new focal length
   */
  stereoRectify(
    k1: InputArrayLike,
    d1: InputArrayLike,
    k2: InputArrayLike,
    d2: InputArrayLike,
    imageSize: Size,
    r: InputArrayLike,
    tvec: InputArrayLike,
    r1: OutputArrayLike,
    r2: OutputArrayLike,
    p1: OutputArrayLike,
    p2: OutputArrayLike,
    q: OutputArrayLike,
    flags: FishEyeCalibrationFlags,
    newImageSize?: Size | null,
    balance?: number,
    fovScale?: number
  ): void;
  /**
   * Performs stereo calibration
   * @param objectPoints Vector of vectors of the calibration pattern points
   * @param imagePoints1 Vector of vectors of the projections of the calibration pattern points
   * @param imagePoints2 Vector of vectors of the projections of the calibration pattern points
   * @param k1 Input/output first camera matrix
   * @param d1 Input/output vector of distortion coefficients (k_1, k_2, k_3, k_4) of 4 elements
   * @param k2 Input/output second camera matrix
   * @param d2 Input/output lens distortion coefficients for the second camera
   * @param imageSize Size of the image used only to initialize intrinsic camera matrix
   * @param r Output rotation matrix between the 1st and the 2nd camera coordinate systems
   * @param t Output translation vector between the coordinate systems of the cameras
   * @param flags Different flags that may be zero or a combination of the FishEyeCalibrationFlags values
   * @param criteria Termination criteria for the iterative optimization algorithm
   */
  stereoCalibrate(
    objectPoints: ClrEnumerable<Mat>,
    imagePoints1: ClrEnumerable<Mat>,
    imagePoints2: ClrEnumerable<Mat>,
    k1: InputOutputArrayLike,
    d1: InputOutputArrayLike,
    k2: InputOutputArrayLike,
    d2: InputOutputArrayLike,
    imageSize: Size,
    r: OutputArrayLike,
    t: OutputArrayLike,
    flags?: FishEyeCalibrationFlags,
    criteria?: TermCriteria | null
  ): number;
}

/** Equivalence predicate (a boolean function of two arguments) */
export type Cv2_PartitionPredicate<T> = ClrDelegate<[t1: T, t2: T], boolean>;
export interface Cv2_PartitionPredicateHost<T> extends ClrHostType<Cv2_PartitionPredicate<T>> {}

/** OpenCV Functions of C++ I/F (cv::xxx) */
export interface Cv2Host extends ClrHostType<unknown> {
  /** The ratio of a circle's circumference to its diameter */
  readonly PI: number;
  readonly LOG2: number;
  readonly FILLED: number;
  /**
   * converts rotation vector to rotation matrix or vice versa using Rodrigues transformation
   * @param src Input rotation vector (3x1 or 1x3) or rotation matrix (3x3)
   * @param dst Output rotation matrix (3x3) or rotation vector (3x1 or 1x3), respectively
   * @param jacobian Optional output Jacobian matrix, 3x9 or 9x3
   */
  rodrigues(src: InputArrayLike, dst: OutputArrayLike, jacobian?: OutputArrayLike | null): void;
  /**
   * converts rotation vector to rotation matrix using Rodrigues transformation
   * @param vector Input rotation vector (3x1)
   * @param matrix Output rotation matrix (3x3)
   * @param jacobian Optional output Jacobian matrix, 3x9
   */
  rodrigues(
    vector: ClrArray<number>,
    matrix: HostOut<ClrArray2D<number>>,
    jacobian: HostOut<ClrArray2D<number>>
  ): void;
  /**
   * converts rotation matrix to rotation vector using Rodrigues transformation
   * @param matrix Input rotation matrix (3x3)
   * @param vector Output rotation vector (3x1)
   * @param jacobian Optional output Jacobian matrix, 3x9
   */
  rodrigues(
    matrix: ClrArray2D<number>,
    vector: HostOut<ClrArray<number>>,
    jacobian: HostOut<ClrArray2D<number>>
  ): void;
  /**
   * computes the best-fit perspective transformation mapping srcPoints to dstPoints
   * @param srcPoints Coordinates of the points in the original plane, a matrix of the type CV_32FC2
   * @param dstPoints Coordinates of the points in the target plane, a matrix of the type CV_32FC2
   * @param method Method used to computed a homography matrix
   * @param ransacReprojThreshold Maximum allowed reprojection error to treat a point pair as an inlier
   * @param mask Optional output mask set by a robust method ( CV_RANSAC or CV_LMEDS )
   * @param maxIters The maximum number of RANSAC iterations
   * @param confidence Confidence level, between 0 and 1
   */
  findHomography(
    srcPoints: InputArrayLike,
    dstPoints: InputArrayLike,
    method?: HomographyMethods,
    ransacReprojThreshold?: number,
    mask?: OutputArrayLike | null,
    maxIters?: number,
    confidence?: number
  ): Mat;
  /**
   * computes the best-fit perspective transformation mapping srcPoints to dstPoints
   * @param srcPoints Coordinates of the points in the original plane
   * @param dstPoints Coordinates of the points in the target plane
   * @param method Method used to computed a homography matrix
   * @param ransacReprojThreshold Maximum allowed reprojection error to treat a point pair as an inlier
   * @param mask Optional output mask set by a robust method ( CV_RANSAC or CV_LMEDS )
   * @param maxIters The maximum number of RANSAC iterations
   * @param confidence Confidence level, between 0 and 1
   */
  findHomography(
    srcPoints: ClrEnumerable<Point2d>,
    dstPoints: ClrEnumerable<Point2d>,
    method?: HomographyMethods,
    ransacReprojThreshold?: number,
    mask?: OutputArrayLike | null,
    maxIters?: number,
    confidence?: number
  ): Mat;
  /**
   * computes the best-fit perspective transformation mapping srcPoints to dstPoints
   * @param srcPoints Coordinates of the points in the original plane, a matrix of the type CV_32FC2
   * @param dstPoints Coordinates of the points in the target plane, a matrix of the type CV_32FC2
   * @param mask Optional output mask set by a robust method ( CV_RANSAC or CV_LMEDS )
   * @param params Additional parameters
   */
  findHomography(
    srcPoints: InputArrayLike,
    dstPoints: InputArrayLike,
    mask: OutputArrayLike,
    params: UsacParams | null
  ): Mat;
  /**
   * Computes RQ decomposition of 3x3 matrix
   * @param src 3x3 input matrix
   * @param mtxR Output 3x3 upper-triangular matrix
   * @param mtxQ Output 3x3 orthogonal matrix
   * @param qx Optional output 3x3 rotation matrix around x-axis
   * @param qy Optional output 3x3 rotation matrix around y-axis
   * @param qz Optional output 3x3 rotation matrix around z-axis
   */
  rqDecomp3x3(
    src: InputArrayLike,
    mtxR: OutputArrayLike,
    mtxQ: OutputArrayLike,
    qx?: OutputArrayLike | null,
    qy?: OutputArrayLike | null,
    qz?: OutputArrayLike | null
  ): Vec3d;
  /**
   * Computes RQ decomposition of 3x3 matrix
   * @param src 3x3 input matrix
   * @param mtxR Output 3x3 upper-triangular matrix
   * @param mtxQ Output 3x3 orthogonal matrix
   */
  rqDecomp3x3(
    src: ClrArray2D<number>,
    mtxR: HostOut<ClrArray2D<number>>,
    mtxQ: HostOut<ClrArray2D<number>>
  ): Vec3d;
  /**
   * Computes RQ decomposition of 3x3 matrix
   * @param src 3x3 input matrix
   * @param mtxR Output 3x3 upper-triangular matrix
   * @param mtxQ Output 3x3 orthogonal matrix
   * @param qx Optional output 3x3 rotation matrix around x-axis
   * @param qy Optional output 3x3 rotation matrix around y-axis
   * @param qz Optional output 3x3 rotation matrix around z-axis
   */
  rqDecomp3x3(
    src: ClrArray2D<number>,
    mtxR: HostOut<ClrArray2D<number>>,
    mtxQ: HostOut<ClrArray2D<number>>,
    qx: HostOut<ClrArray2D<number>>,
    qy: HostOut<ClrArray2D<number>>,
    qz: HostOut<ClrArray2D<number>>
  ): Vec3d;
  /**
   * Decomposes the projection matrix into camera matrix and the rotation martix and the translation vector
   * @param projMatrix 3x4 input projection matrix P
   * @param cameraMatrix Output 3x3 camera matrix K
   * @param rotMatrix Output 3x3 external rotation matrix R
   * @param transVect Output 4x1 translation vector T
   * @param rotMatrixX Optional 3x3 rotation matrix around x-axis
   * @param rotMatrixY Optional 3x3 rotation matrix around y-axis
   * @param rotMatrixZ Optional 3x3 rotation matrix around z-axis
   * @param eulerAngles ptional three-element vector containing three Euler angles of rotation in degrees
   */
  decomposeProjectionMatrix(
    projMatrix: InputArrayLike,
    cameraMatrix: OutputArrayLike,
    rotMatrix: OutputArrayLike,
    transVect: OutputArrayLike,
    rotMatrixX?: OutputArrayLike | null,
    rotMatrixY?: OutputArrayLike | null,
    rotMatrixZ?: OutputArrayLike | null,
    eulerAngles?: OutputArrayLike | null
  ): void;
  /**
   * Decomposes the projection matrix into camera matrix and the rotation martix and the translation vector
   * @param projMatrix 3x4 input projection matrix P
   * @param cameraMatrix Output 3x3 camera matrix K
   * @param rotMatrix Output 3x3 external rotation matrix R
   * @param transVect Output 4x1 translation vector T
   * @param rotMatrixX Optional 3x3 rotation matrix around x-axis
   * @param rotMatrixY Optional 3x3 rotation matrix around y-axis
   * @param rotMatrixZ Optional 3x3 rotation matrix around z-axis
   * @param eulerAngles ptional three-element vector containing three Euler angles of rotation in degrees
   */
  decomposeProjectionMatrix(
    projMatrix: ClrArray2D<number>,
    cameraMatrix: HostOut<ClrArray2D<number>>,
    rotMatrix: HostOut<ClrArray2D<number>>,
    transVect: HostOut<ClrArray<number>>,
    rotMatrixX: HostOut<ClrArray2D<number>>,
    rotMatrixY: HostOut<ClrArray2D<number>>,
    rotMatrixZ: HostOut<ClrArray2D<number>>,
    eulerAngles: HostOut<ClrArray<number>>
  ): void;
  /**
   * Decomposes the projection matrix into camera matrix and the rotation martix and the translation vector
   * @param projMatrix 3x4 input projection matrix P
   * @param cameraMatrix Output 3x3 camera matrix K
   * @param rotMatrix Output 3x3 external rotation matrix R
   * @param transVect Output 4x1 translation vector T
   */
  decomposeProjectionMatrix(
    projMatrix: ClrArray2D<number>,
    cameraMatrix: HostOut<ClrArray2D<number>>,
    rotMatrix: HostOut<ClrArray2D<number>>,
    transVect: HostOut<ClrArray<number>>
  ): void;
  /**
   * computes derivatives of the matrix product w.r.t each of the multiplied matrix coefficients
   * @param a First multiplied matrix
   * @param b Second multiplied matrix
   * @param dABdA First output derivative matrix d(A*B)/dA of size A.rows*B.cols X A.rows*A.cols
   * @param dABdB Second output derivative matrix d(A*B)/dB of size A.rows*B.cols X B.rows*B.cols
   */
  matMulDeriv(
    a: InputArrayLike,
    b: InputArrayLike,
    dABdA: OutputArrayLike,
    dABdB: OutputArrayLike
  ): void;
  /**
   * composes 2 [R|t] transformations together
   * @param rvec1 First rotation vector
   * @param tvec1 First translation vector
   * @param rvec2 Second rotation vector
   * @param tvec2 Second translation vector
   * @param rvec3 Output rotation vector of the superposition
   * @param tvec3 Output translation vector of the superposition
   * @param dr3dr1 Optional output derivatives of rvec3 or tvec3 with regard to rvec1, rvec2
   * @param dr3dt1 Optional output derivatives of rvec3 or tvec3 with regard to rvec1, rvec2
   * @param dr3dr2 Optional output derivatives of rvec3 or tvec3 with regard to rvec1, rvec2
   * @param dr3dt2 Optional output derivatives of rvec3 or tvec3 with regard to rvec1, rvec2
   * @param dt3dr1 Optional output derivatives of rvec3 or tvec3 with regard to rvec1, rvec2
   * @param dt3dt1 Optional output derivatives of rvec3 or tvec3 with regard to rvec1, rvec2
   * @param dt3dr2 Optional output derivatives of rvec3 or tvec3 with regard to rvec1, rvec2
   * @param dt3dt2 Optional output derivatives of rvec3 or tvec3 with regard to rvec1, rvec2
   */
  composeRT(
    rvec1: InputArrayLike,
    tvec1: InputArrayLike,
    rvec2: InputArrayLike,
    tvec2: InputArrayLike,
    rvec3: OutputArrayLike,
    tvec3: OutputArrayLike,
    dr3dr1?: OutputArrayLike | null,
    dr3dt1?: OutputArrayLike | null,
    dr3dr2?: OutputArrayLike | null,
    dr3dt2?: OutputArrayLike | null,
    dt3dr1?: OutputArrayLike | null,
    dt3dt1?: OutputArrayLike | null,
    dt3dr2?: OutputArrayLike | null,
    dt3dt2?: OutputArrayLike | null
  ): void;
  /**
   * composes 2 [R|t] transformations together
   * @param rvec1 First rotation vector
   * @param tvec1 First translation vector
   * @param rvec2 Second rotation vector
   * @param tvec2 Second translation vector
   * @param rvec3 Output rotation vector of the superposition
   * @param tvec3 Output translation vector of the superposition
   * @param dr3dr1 Optional output derivatives of rvec3 or tvec3 with regard to rvec1, rvec2
   * @param dr3dt1 Optional output derivatives of rvec3 or tvec3 with regard to rvec1, rvec2
   * @param dr3dr2 Optional output derivatives of rvec3 or tvec3 with regard to rvec1, rvec2
   * @param dr3dt2 Optional output derivatives of rvec3 or tvec3 with regard to rvec1, rvec2
   * @param dt3dr1 Optional output derivatives of rvec3 or tvec3 with regard to rvec1, rvec2
   * @param dt3dt1 Optional output derivatives of rvec3 or tvec3 with regard to rvec1, rvec2
   * @param dt3dr2 Optional output derivatives of rvec3 or tvec3 with regard to rvec1, rvec2
   * @param dt3dt2 Optional output derivatives of rvec3 or tvec3 with regard to rvec1, rvec2
   */
  composeRT(
    rvec1: ClrArray<number>,
    tvec1: ClrArray<number>,
    rvec2: ClrArray<number>,
    tvec2: ClrArray<number>,
    rvec3: HostOut<ClrArray<number>>,
    tvec3: HostOut<ClrArray<number>>,
    dr3dr1: HostOut<ClrArray2D<number>>,
    dr3dt1: HostOut<ClrArray2D<number>>,
    dr3dr2: HostOut<ClrArray2D<number>>,
    dr3dt2: HostOut<ClrArray2D<number>>,
    dt3dr1: HostOut<ClrArray2D<number>>,
    dt3dt1: HostOut<ClrArray2D<number>>,
    dt3dr2: HostOut<ClrArray2D<number>>,
    dt3dt2: HostOut<ClrArray2D<number>>
  ): void;
  /**
   * composes 2 [R|t] transformations together
   * @param rvec1 First rotation vector
   * @param tvec1 First translation vector
   * @param rvec2 Second rotation vector
   * @param tvec2 Second translation vector
   * @param rvec3 Output rotation vector of the superposition
   * @param tvec3 Output translation vector of the superposition
   */
  composeRT(
    rvec1: ClrArray<number>,
    tvec1: ClrArray<number>,
    rvec2: ClrArray<number>,
    tvec2: ClrArray<number>,
    rvec3: HostOut<ClrArray<number>>,
    tvec3: HostOut<ClrArray<number>>
  ): void;
  /**
   * projects points from the model coordinate space to the image coordinates
   * @param objectPoints Array of object points, 3xN/Nx3 1-channel or 1xN/Nx1 3-channel
   * @param rvec Rotation vector (3x1)
   * @param tvec Translation vector (3x1)
   * @param cameraMatrix Camera matrix (3x3)
   * @param distCoeffs Input vector of distortion coefficients (k_1, k_2, p_1, p_2[, k_3[, k_4, k_5, k_6]]) of 4
   * @param imagePoints Output array of image points, 2xN/Nx2 1-channel or 1xN/Nx1 2-channel
   * @param jacobian Optional output 2Nx(10 + numDistCoeffs) jacobian matrix of derivatives of image points
   * @param aspectRatio Optional “fixed aspect ratio” parameter
   */
  projectPoints(
    objectPoints: InputArrayLike,
    rvec: InputArrayLike,
    tvec: InputArrayLike,
    cameraMatrix: InputArrayLike,
    distCoeffs: InputArrayLike,
    imagePoints: OutputArrayLike,
    jacobian?: OutputArrayLike | null,
    aspectRatio?: number
  ): void;
  /**
   * projects points from the model coordinate space to the image coordinates
   * @param objectPoints Array of object points, 3xN/Nx3 1-channel or 1xN/Nx1 3-channel
   * @param rvec Rotation vector (3x1)
   * @param tvec Translation vector (3x1)
   * @param cameraMatrix Camera matrix (3x3)
   * @param distCoeffs Input vector of distortion coefficients (k_1, k_2, p_1, p_2[, k_3[, k_4, k_5, k_6]]) of 4
   * @param imagePoints Output array of image points, 2xN/Nx2 1-channel or 1xN/Nx1 2-channel
   * @param jacobian Optional output 2Nx(10 + numDistCoeffs) jacobian matrix of derivatives of image points
   * @param aspectRatio Optional “fixed aspect ratio” parameter
   */
  projectPoints(
    objectPoints: ClrEnumerable<Point3f>,
    rvec: ClrArray<number>,
    tvec: ClrArray<number>,
    cameraMatrix: ClrArray2D<number>,
    distCoeffs: ClrArray<number>,
    imagePoints: HostOut<ClrArray<Point2f>>,
    jacobian: HostOut<ClrArray2D<number>>,
    aspectRatio?: number
  ): void;
  /**
   * Finds an object pose from 3D-2D point correspondences
   * @param objectPoints Array of object points in the object coordinate space
   * @param imagePoints Array of corresponding image points, 2xN/Nx2 1-channel or 1xN/Nx1 2-channel
   * @param cameraMatrix Input camera matrix
   * @param distCoeffs Input vector of distortion coefficients (k_1, k_2, p_1, p_2[, k_3[, k_4, k_5, k_6]]) of 4
   * @param rvec Output rotation vector that, together with tvec
   * @param tvec Output translation vector
   * @param useExtrinsicGuess If true, the function uses the provided rvec and tvec values as initial approximations
   * @param flags Method for solving a PnP problem
   */
  solvePnP(
    objectPoints: InputArrayLike,
    imagePoints: InputArrayLike,
    cameraMatrix: InputArrayLike,
    distCoeffs: InputArrayLike,
    rvec: OutputArrayLike,
    tvec: OutputArrayLike,
    useExtrinsicGuess?: boolean,
    flags?: SolvePnPFlags
  ): void;
  /**
   * Finds an object pose from 3D-2D point correspondences
   * @param objectPoints Array of object points in the object coordinate space
   * @param imagePoints Array of corresponding image points, 2xN/Nx2 1-channel or 1xN/Nx1 2-channel
   * @param cameraMatrix Input camera matrix
   * @param distCoeffs Input vector of distortion coefficients (k_1, k_2, p_1, p_2[, k_3[, k_4, k_5, k_6]]) of 4
   * @param rvec Output rotation vector that, together with tvec
   * @param tvec Output translation vector
   * @param useExtrinsicGuess If true, the function uses the provided rvec and tvec values as initial approximations
   * @param flags Method for solving a PnP problem
   */
  solvePnP(
    objectPoints: ClrEnumerable<Point3f>,
    imagePoints: ClrEnumerable<Point2f>,
    cameraMatrix: ClrArray2D<number>,
    distCoeffs: ClrEnumerable<number> | null,
    rvec: HostRef<ClrArray<number>>,
    tvec: HostRef<ClrArray<number>>,
    useExtrinsicGuess?: boolean,
    flags?: SolvePnPFlags
  ): void;
  /**
   * computes the camera pose from a few 3D points and the corresponding projections
   * @param objectPoints Array of object points in the object coordinate space
   * @param imagePoints Array of corresponding image points, 2xN/Nx2 1-channel or 1xN/Nx1 2-channel
   * @param cameraMatrix Input 3x3 camera matrix
   * @param distCoeffs Input vector of distortion coefficients (k_1, k_2, p_1, p_2[, k_3[, k_4, k_5, k_6]]) of 4
   * @param rvec Output rotation vector that, together with tvec
   * @param tvec Output translation vector
   * @param useExtrinsicGuess If true, the function uses the provided rvec and tvec values as initial approximations
   * @param iterationsCount Number of iterations
   * @param reprojectionError Inlier threshold value used by the RANSAC procedure
   * @param confidence The probability that the algorithm produces a useful result
   * @param inliers Output vector that contains indices of inliers in objectPoints and imagePoints
   * @param flags Method for solving a PnP problem
   */
  solvePnPRansac(
    objectPoints: InputArrayLike,
    imagePoints: InputArrayLike,
    cameraMatrix: InputArrayLike,
    distCoeffs: InputArrayLike,
    rvec: OutputArrayLike | null,
    tvec: OutputArrayLike | null,
    useExtrinsicGuess?: boolean,
    iterationsCount?: number,
    reprojectionError?: number,
    confidence?: number,
    inliers?: OutputArrayLike | null,
    flags?: SolvePnPFlags
  ): void;
  /**
   * computes the camera pose from a few 3D points and the corresponding projections
   * @param objectPoints Array of object points in the object coordinate space
   * @param imagePoints Array of corresponding image points, 2xN/Nx2 1-channel or 1xN/Nx1 2-channel
   * @param cameraMatrix Input 3x3 camera matrix
   * @param distCoeffs Input vector of distortion coefficients (k_1, k_2, p_1, p_2[, k_3[, k_4, k_5, k_6]]) of 4
   * @param rvec Output rotation vector that, together with tvec
   * @param tvec Output translation vector
   */
  solvePnPRansac(
    objectPoints: ClrEnumerable<Point3f>,
    imagePoints: ClrEnumerable<Point2f>,
    cameraMatrix: ClrArray2D<number>,
    distCoeffs: ClrEnumerable<number>,
    rvec: HostOut<ClrArray<number>>,
    tvec: HostOut<ClrArray<number>>
  ): void;
  /**
   * computes the camera pose from a few 3D points and the corresponding projections
   * @param objectPoints Array of object points in the object coordinate space
   * @param imagePoints Array of corresponding image points, 2xN/Nx2 1-channel or 1xN/Nx1 2-channel
   * @param cameraMatrix Input 3x3 camera matrix
   * @param distCoeffs Input vector of distortion coefficients (k_1, k_2, p_1, p_2[, k_3[, k_4, k_5, k_6]]) of 4
   * @param rvec Output rotation vector that, together with tvec
   * @param tvec Output translation vector
   * @param inliers Output vector that contains indices of inliers in objectPoints and imagePoints
   * @param useExtrinsicGuess If true, the function uses the provided rvec and tvec values as initial approximations
   * @param iterationsCount Number of iterations
   * @param reprojectionError Inlier threshold value used by the RANSAC procedure
   * @param confidence The probability that the algorithm produces a useful result
   * @param flags Method for solving a PnP problem
   */
  solvePnPRansac(
    objectPoints: ClrEnumerable<Point3f>,
    imagePoints: ClrEnumerable<Point2f>,
    cameraMatrix: ClrArray2D<number>,
    distCoeffs: ClrEnumerable<number> | null,
    rvec: HostOut<ClrArray<number>>,
    tvec: HostOut<ClrArray<number>>,
    inliers: HostOut<ClrArray<number>>,
    useExtrinsicGuess?: boolean,
    iterationsCount?: number,
    reprojectionError?: number,
    confidence?: number,
    flags?: SolvePnPFlags
  ): void;
  /**
   * initializes camera matrix from a few 3D points and the corresponding projections
   * @param objectPoints Vector of vectors (vector<vector<Point3d>>) of the calibration pattern points in
   * @param imagePoints Vector of vectors (vector<vector<Point2d>>) of the projections of the calibration pattern
   * @param imageSize Image size in pixels used to initialize the principal point
   * @param aspectRatio If it is zero or negative, both f_x and f_y are estimated independently
   */
  initCameraMatrix2D(
    objectPoints: ClrEnumerable<Mat>,
    imagePoints: ClrEnumerable<Mat>,
    imageSize: Size,
    aspectRatio?: number
  ): Mat;
  /**
   * initializes camera matrix from a few 3D points and the corresponding projections
   * @param objectPoints Vector of vectors of the calibration pattern points in the calibration pattern coordinate
   * @param imagePoints Vector of vectors of the projections of the calibration pattern points
   * @param imageSize Image size in pixels used to initialize the principal point
   * @param aspectRatio If it is zero or negative, both f_x and f_y are estimated independently
   */
  initCameraMatrix2D(
    objectPoints: ClrEnumerable<ClrEnumerable<Point3f>>,
    imagePoints: ClrEnumerable<ClrEnumerable<Point2f>>,
    imageSize: Size,
    aspectRatio?: number
  ): Mat;
  /**
   * Finds the positions of internal corners of the chessboard
   * @param image Source chessboard view
   * @param patternSize Number of inner corners per a chessboard row and column
   * @param corners Output array of detected corners
   * @param flags Various operation flags that can be zero or a combination of the ChessboardFlag values
   */
  findChessboardCorners(
    image: InputArrayLike,
    patternSize: Size,
    corners: OutputArrayLike,
    flags?: ChessboardFlags
  ): boolean;
  /**
   * Finds the positions of internal corners of the chessboard
   * @param image Source chessboard view
   * @param patternSize Number of inner corners per a chessboard row and column
   * @param corners Output array of detected corners
   * @param flags Various operation flags that can be zero or a combination of the ChessboardFlag values
   */
  findChessboardCorners(
    image: InputArrayLike,
    patternSize: Size,
    corners: HostOut<ClrArray<Point2f>>,
    flags?: ChessboardFlags
  ): boolean;
  /**
   * Checks whether the image contains chessboard of the specific size or not
   * @param img Input image
   * @param size Size
   */
  checkChessboard(img: InputArrayLike, size: Size): boolean;
  /**
   * Finds the positions of internal corners of the chessboard using a sector based approach
   * @param image image Source chessboard view
   * @param patternSize Number of inner corners per a chessboard row and column
   * @param corners Output array of detected corners
   * @param flags flags Various operation flags that can be zero or a combination of the ChessboardFlags
   */
  findChessboardCornersSB(
    image: InputArrayLike,
    patternSize: Size,
    corners: OutputArrayLike,
    flags?: ChessboardFlags
  ): boolean;
  /**
   * Finds the positions of internal corners of the chessboard using a sector based approach
   * @param image image Source chessboard view
   * @param patternSize Number of inner corners per a chessboard row and column
   * @param corners Output array of detected corners
   * @param flags flags Various operation flags that can be zero or a combination of the ChessboardFlags
   */
  findChessboardCornersSB(
    image: InputArrayLike,
    patternSize: Size,
    corners: HostOut<ClrArray<Point2f>>,
    flags?: ChessboardFlags
  ): boolean;
  /**
   * finds subpixel-accurate positions of the chessboard corners
   * @param img Input image
   * @param corners Corners
   * @param regionSize Region size
   */
  find4QuadCornerSubpix(
    img: InputArrayLike,
    corners: InputOutputArrayLike,
    regionSize: Size
  ): boolean;
  /**
   * finds subpixel-accurate positions of the chessboard corners
   * @param img Input image
   * @param corners Corners
   * @param regionSize Region size
   */
  find4QuadCornerSubpix(img: InputArrayLike, corners: ClrArray<Point2f>, regionSize: Size): boolean;
  /**
   * Renders the detected chessboard corners
   * @param image Destination image
   * @param patternSize Number of inner corners per a chessboard row and column
   * @param corners Array of detected corners, the output of findChessboardCorners
   * @param patternWasFound Parameter indicating whether the complete board was found or not
   */
  drawChessboardCorners(
    image: InputOutputArrayLike,
    patternSize: Size,
    corners: InputArrayLike,
    patternWasFound: boolean
  ): void;
  /**
   * Renders the detected chessboard corners
   * @param image Destination image
   * @param patternSize Number of inner corners per a chessboard row and column
   * @param corners Array of detected corners, the output of findChessboardCorners
   * @param patternWasFound Parameter indicating whether the complete board was found or not
   */
  drawChessboardCorners(
    image: InputOutputArrayLike,
    patternSize: Size,
    corners: ClrEnumerable<Point2f>,
    patternWasFound: boolean
  ): void;
  /**
   * Draw axes of the world/object coordinate system from pose estimation
   * @param image Input/output image
   * @param cameraMatrix Input 3x3 floating-point matrix of camera intrinsic parameters
   * @param distCoeffs Input vector of distortion coefficients of 4, 5, 8
   * @param rvec Rotation vector (see `Rodrigues` ) that, together with tvec
   * @param tvec Translation vector
   * @param length Length of the painted axes in the same unit than tvec (usually in meters)
   * @param thickness Line thickness of the painted axes
   */
  drawFrameAxes(
    image: InputOutputArrayLike,
    cameraMatrix: InputArrayLike,
    distCoeffs: InputArrayLike,
    rvec: InputArrayLike,
    tvec: InputArrayLike,
    length: number,
    thickness?: number
  ): void;
  /**
   * Finds centers in the grid of circles
   * @param image grid view of input circles; it must be an 8-bit grayscale or color image
   * @param patternSize number of circles per row and column ( patternSize = Size(points_per_row
   * @param centers output array of detected centers
   * @param flags various operation flags that can be one of the FindCirclesGridFlag values
   * @param blobDetector feature detector that finds blobs like dark circles on light background
   */
  findCirclesGrid(
    image: InputArrayLike,
    patternSize: Size,
    centers: OutputArrayLike,
    flags?: FindCirclesGridFlags,
    blobDetector?: Feature2D | null
  ): boolean;
  /**
   * Finds centers in the grid of circles
   * @param image grid view of input circles; it must be an 8-bit grayscale or color image
   * @param patternSize number of circles per row and column ( patternSize = Size(points_per_row
   * @param centers output array of detected centers
   * @param flags various operation flags that can be one of the FindCirclesGridFlag values
   * @param blobDetector feature detector that finds blobs like dark circles on light background
   */
  findCirclesGrid(
    image: InputArrayLike,
    patternSize: Size,
    centers: HostOut<ClrArray<Point2f>>,
    flags?: FindCirclesGridFlags,
    blobDetector?: Feature2D | null
  ): boolean;
  /**
   * finds intrinsic and extrinsic camera parameters from several fews of a known calibration pattern
   * @param objectPoints In the new interface it is a vector of vectors of calibration pattern points in
   * @param imagePoints In the new interface it is a vector of vectors of the projections of calibration pattern
   * @param imageSize Size of the image used only to initialize the intrinsic camera matrix
   * @param cameraMatrix Output 3x3 floating-point camera matrix
   * @param distCoeffs Output vector of distortion coefficients (k_1, k_2, p_1, p_2[, k_3[, k_4, k_5
   * @param rvecs Output vector of rotation vectors (see Rodrigues() ) estimated for each pattern view
   * @param tvecs Output vector of translation vectors estimated for each pattern view
   * @param flags Different flags that may be zero or a combination of the CalibrationFlag values
   * @param criteria Termination criteria for the iterative optimization algorithm
   */
  calibrateCamera(
    objectPoints: ClrEnumerable<Mat>,
    imagePoints: ClrEnumerable<Mat>,
    imageSize: Size,
    cameraMatrix: InputOutputArrayLike,
    distCoeffs: InputOutputArrayLike,
    rvecs: HostOut<ClrArray<Mat>>,
    tvecs: HostOut<ClrArray<Mat>>,
    flags?: CalibrationFlags,
    criteria?: TermCriteria | null
  ): number;
  /**
   * finds intrinsic and extrinsic camera parameters from several fews of a known calibration pattern
   * @param objectPoints In the new interface it is a vector of vectors of calibration pattern points in
   * @param imagePoints In the new interface it is a vector of vectors of the projections of calibration pattern
   * @param imageSize Size of the image used only to initialize the intrinsic camera matrix
   * @param cameraMatrix Output 3x3 floating-point camera matrix
   * @param distCoeffs Output vector of distortion coefficients (k_1, k_2, p_1, p_2[, k_3[, k_4, k_5
   * @param rvecs Output vector of rotation vectors (see Rodrigues() ) estimated for each pattern view
   * @param tvecs Output vector of translation vectors estimated for each pattern view
   * @param flags Different flags that may be zero or a combination of the CalibrationFlag values
   * @param criteria Termination criteria for the iterative optimization algorithm
   */
  calibrateCamera(
    objectPoints: ClrEnumerable<ClrEnumerable<Point3f>>,
    imagePoints: ClrEnumerable<ClrEnumerable<Point2f>>,
    imageSize: Size,
    cameraMatrix: ClrArray2D<number>,
    distCoeffs: ClrArray<number>,
    rvecs: HostOut<ClrArray<Vec3d>>,
    tvecs: HostOut<ClrArray<Vec3d>>,
    flags?: CalibrationFlags,
    criteria?: TermCriteria | null
  ): number;
  /**
   * computes several useful camera characteristics from the camera matrix
   * @param cameraMatrix Input camera matrix that can be estimated by calibrateCamera() or stereoCalibrate()
   * @param imageSize Input image size in pixels
   * @param apertureWidth Physical width of the sensor
   * @param apertureHeight Physical height of the sensor
   * @param fovx Output field of view in degrees along the horizontal sensor axis
   * @param fovy Output field of view in degrees along the vertical sensor axis
   * @param focalLength Focal length of the lens in mm
   * @param principalPoint Principal point in pixels
   * @param aspectRatio fy / fx
   */
  calibrationMatrixValues(
    cameraMatrix: InputArrayLike,
    imageSize: Size,
    apertureWidth: number,
    apertureHeight: number,
    fovx: HostOut<number>,
    fovy: HostOut<number>,
    focalLength: HostOut<number>,
    principalPoint: HostOut<Point2d>,
    aspectRatio: HostOut<number>
  ): void;
  /**
   * computes several useful camera characteristics from the camera matrix
   * @param cameraMatrix Input camera matrix that can be estimated by calibrateCamera() or stereoCalibrate()
   * @param imageSize Input image size in pixels
   * @param apertureWidth Physical width of the sensor
   * @param apertureHeight Physical height of the sensor
   * @param fovx Output field of view in degrees along the horizontal sensor axis
   * @param fovy Output field of view in degrees along the vertical sensor axis
   * @param focalLength Focal length of the lens in mm
   * @param principalPoint Principal point in pixels
   * @param aspectRatio fy / fx
   */
  calibrationMatrixValues(
    cameraMatrix: ClrArray2D<number>,
    imageSize: Size,
    apertureWidth: number,
    apertureHeight: number,
    fovx: HostOut<number>,
    fovy: HostOut<number>,
    focalLength: HostOut<number>,
    principalPoint: HostOut<Point2d>,
    aspectRatio: HostOut<number>
  ): void;
  /**
   * finds intrinsic and extrinsic parameters of a stereo camera
   * @param objectPoints Vector of vectors of the calibration pattern points
   * @param imagePoints1 Vector of vectors of the projections of the calibration pattern points
   * @param imagePoints2 Vector of vectors of the projections of the calibration pattern points
   * @param cameraMatrix1 Input/output first camera matrix
   * @param distCoeffs1 Input/output vector of distortion coefficients (k_1, k_2, p_1, p_2[, k_3[, k_4, k_5
   * @param cameraMatrix2 Input/output second camera matrix
   * @param distCoeffs2 Input/output lens distortion coefficients for the second camera
   * @param imageSize Size of the image used only to initialize intrinsic camera matrix
   * @param r Output rotation matrix between the 1st and the 2nd camera coordinate systems
   * @param t Output translation vector between the coordinate systems of the cameras
   * @param e Output essential matrix
   * @param f Output fundamental matrix
   * @param flags Different flags that may be zero or a combination of the CalibrationFlag values
   * @param criteria Termination criteria for the iterative optimization algorithm
   */
  stereoCalibrate(
    objectPoints: ClrEnumerable<InputArray>,
    imagePoints1: ClrEnumerable<InputArray>,
    imagePoints2: ClrEnumerable<InputArray>,
    cameraMatrix1: InputOutputArrayLike,
    distCoeffs1: InputOutputArrayLike,
    cameraMatrix2: InputOutputArrayLike,
    distCoeffs2: InputOutputArrayLike,
    imageSize: Size,
    r: OutputArrayLike,
    t: OutputArrayLike,
    e: OutputArrayLike,
    f: OutputArrayLike,
    flags?: CalibrationFlags,
    criteria?: TermCriteria | null
  ): number;
  /**
   * finds intrinsic and extrinsic parameters of a stereo camera
   * @param objectPoints Vector of vectors of the calibration pattern points
   * @param imagePoints1 Vector of vectors of the projections of the calibration pattern points
   * @param imagePoints2 Vector of vectors of the projections of the calibration pattern points
   * @param cameraMatrix1 Input/output first camera matrix
   * @param distCoeffs1 Input/output vector of distortion coefficients (k_1, k_2, p_1, p_2[, k_3[, k_4, k_5
   * @param cameraMatrix2 Input/output second camera matrix
   * @param distCoeffs2 Input/output lens distortion coefficients for the second camera
   * @param imageSize Size of the image used only to initialize intrinsic camera matrix
   * @param r Output rotation matrix between the 1st and the 2nd camera coordinate systems
   * @param t Output translation vector between the coordinate systems of the cameras
   * @param e Output essential matrix
   * @param f Output fundamental matrix
   * @param flags Different flags that may be zero or a combination of the CalibrationFlag values
   * @param criteria Termination criteria for the iterative optimization algorithm
   */
  stereoCalibrate(
    objectPoints: ClrEnumerable<ClrEnumerable<Point3f>>,
    imagePoints1: ClrEnumerable<ClrEnumerable<Point2f>>,
    imagePoints2: ClrEnumerable<ClrEnumerable<Point2f>>,
    cameraMatrix1: ClrArray2D<number>,
    distCoeffs1: ClrArray<number>,
    cameraMatrix2: ClrArray2D<number>,
    distCoeffs2: ClrArray<number>,
    imageSize: Size,
    r: OutputArrayLike,
    t: OutputArrayLike,
    e: OutputArrayLike,
    f: OutputArrayLike,
    flags?: CalibrationFlags,
    criteria?: TermCriteria | null
  ): number;
  /**
   * computes the rectification transformation for a stereo camera from its intrinsic and extrinsic parameters
   * @param cameraMatrix1 First camera matrix
   * @param distCoeffs1 First camera distortion parameters
   * @param cameraMatrix2 Second camera matrix
   * @param distCoeffs2 Second camera distortion parameters
   * @param imageSize Size of the image used for stereo calibration
   * @param r Rotation matrix between the coordinate systems of the first and the second cameras
   * @param t Translation vector between coordinate systems of the cameras
   * @param r1 Output 3x3 rectification transform (rotation matrix) for the first camera
   * @param r2 Output 3x3 rectification transform (rotation matrix) for the second camera
   * @param p1 Output 3x4 projection matrix in the new
   * @param p2 Output 3x4 projection matrix in the new
   * @param q Output 4x4 disparity-to-depth mapping matrix (see reprojectImageTo3D() )
   * @param flags Operation flags that may be zero or CV_CALIB_ZERO_DISPARITY
   * @param alpha Free scaling parameter
   * @param newImageSize New image resolution after rectification
   */
  stereoRectify(
    cameraMatrix1: InputArrayLike,
    distCoeffs1: InputArrayLike,
    cameraMatrix2: InputArrayLike,
    distCoeffs2: InputArrayLike,
    imageSize: Size,
    r: InputArrayLike,
    t: InputArrayLike,
    r1: OutputArrayLike,
    r2: OutputArrayLike,
    p1: OutputArrayLike,
    p2: OutputArrayLike,
    q: OutputArrayLike,
    flags?: StereoRectificationFlags,
    alpha?: number,
    newImageSize?: Size | null
  ): void;
  /**
   * computes the rectification transformation for a stereo camera from its intrinsic and extrinsic parameters
   * @param cameraMatrix1 First camera matrix
   * @param distCoeffs1 First camera distortion parameters
   * @param cameraMatrix2 Second camera matrix
   * @param distCoeffs2 Second camera distortion parameters
   * @param imageSize Size of the image used for stereo calibration
   * @param r Rotation matrix between the coordinate systems of the first and the second cameras
   * @param t Translation vector between coordinate systems of the cameras
   * @param r1 Output 3x3 rectification transform (rotation matrix) for the first camera
   * @param r2 Output 3x3 rectification transform (rotation matrix) for the second camera
   * @param p1 Output 3x4 projection matrix in the new
   * @param p2 Output 3x4 projection matrix in the new
   * @param q Output 4x4 disparity-to-depth mapping matrix (see reprojectImageTo3D() )
   * @param flags Operation flags that may be zero or CV_CALIB_ZERO_DISPARITY
   * @param alpha Free scaling parameter
   * @param newImageSize New image resolution after rectification
   * @param validPixROI1 Optional output rectangles inside the rectified images where all the pixels are valid
   * @param validPixROI2 Optional output rectangles inside the rectified images where all the pixels are valid
   */
  stereoRectify(
    cameraMatrix1: InputArrayLike,
    distCoeffs1: InputArrayLike,
    cameraMatrix2: InputArrayLike,
    distCoeffs2: InputArrayLike,
    imageSize: Size,
    r: InputArrayLike,
    t: InputArrayLike,
    r1: OutputArrayLike,
    r2: OutputArrayLike,
    p1: OutputArrayLike,
    p2: OutputArrayLike,
    q: OutputArrayLike,
    flags: StereoRectificationFlags,
    alpha: number,
    newImageSize: Size,
    validPixROI1: HostOut<Rect>,
    validPixROI2: HostOut<Rect>
  ): void;
  /**
   * computes the rectification transformation for a stereo camera from its intrinsic and extrinsic parameters
   * @param cameraMatrix1 First camera matrix
   * @param distCoeffs1 First camera distortion parameters
   * @param cameraMatrix2 Second camera matrix
   * @param distCoeffs2 Second camera distortion parameters
   * @param imageSize Size of the image used for stereo calibration
   * @param r Rotation matrix between the coordinate systems of the first and the second cameras
   * @param t Translation vector between coordinate systems of the cameras
   * @param r1 Output 3x3 rectification transform (rotation matrix) for the first camera
   * @param r2 Output 3x3 rectification transform (rotation matrix) for the second camera
   * @param p1 Output 3x4 projection matrix in the new
   * @param p2 Output 3x4 projection matrix in the new
   * @param q Output 4x4 disparity-to-depth mapping matrix (see reprojectImageTo3D() )
   * @param flags Operation flags that may be zero or CV_CALIB_ZERO_DISPARITY
   * @param alpha Free scaling parameter
   * @param newImageSize New image resolution after rectification
   */
  stereoRectify(
    cameraMatrix1: ClrArray2D<number>,
    distCoeffs1: ClrArray<number>,
    cameraMatrix2: ClrArray2D<number>,
    distCoeffs2: ClrArray<number>,
    imageSize: Size,
    r: ClrArray2D<number>,
    t: ClrArray<number>,
    r1: HostOut<ClrArray2D<number>>,
    r2: HostOut<ClrArray2D<number>>,
    p1: HostOut<ClrArray2D<number>>,
    p2: HostOut<ClrArray2D<number>>,
    q: HostOut<ClrArray2D<number>>,
    flags?: StereoRectificationFlags,
    alpha?: number,
    newImageSize?: Size | null
  ): void;
  /**
   * computes the rectification transformation for a stereo camera from its intrinsic and extrinsic parameters
   * @param cameraMatrix1 First camera matrix
   * @param distCoeffs1 First camera distortion parameters
   * @param cameraMatrix2 Second camera matrix
   * @param distCoeffs2 Second camera distortion parameters
   * @param imageSize Size of the image used for stereo calibration
   * @param r Rotation matrix between the coordinate systems of the first and the second cameras
   * @param t Translation vector between coordinate systems of the cameras
   * @param r1 Output 3x3 rectification transform (rotation matrix) for the first camera
   * @param r2 Output 3x3 rectification transform (rotation matrix) for the second camera
   * @param p1 Output 3x4 projection matrix in the new
   * @param p2 Output 3x4 projection matrix in the new
   * @param q Output 4x4 disparity-to-depth mapping matrix (see reprojectImageTo3D() )
   * @param flags Operation flags that may be zero or CV_CALIB_ZERO_DISPARITY
   * @param alpha Free scaling parameter
   * @param newImageSize New image resolution after rectification
   * @param validPixROI1 Optional output rectangles inside the rectified images where all the pixels are valid
   * @param validPixROI2 Optional output rectangles inside the rectified images where all the pixels are valid
   */
  stereoRectify(
    cameraMatrix1: ClrArray2D<number>,
    distCoeffs1: ClrArray<number>,
    cameraMatrix2: ClrArray2D<number>,
    distCoeffs2: ClrArray<number>,
    imageSize: Size,
    r: ClrArray2D<number>,
    t: ClrArray<number>,
    r1: HostOut<ClrArray2D<number>>,
    r2: HostOut<ClrArray2D<number>>,
    p1: HostOut<ClrArray2D<number>>,
    p2: HostOut<ClrArray2D<number>>,
    q: HostOut<ClrArray2D<number>>,
    flags: StereoRectificationFlags,
    alpha: number,
    newImageSize: Size,
    validPixROI1: HostOut<Rect>,
    validPixROI2: HostOut<Rect>
  ): void;
  /**
   * computes the rectification transformation for an uncalibrated stereo camera (zero distortion is assumed)
   * @param points1 Array of feature points in the first image
   * @param points2 The corresponding points in the second image
   * @param f Input fundamental matrix
   * @param imgSize Size of the image
   * @param h1 Output rectification homography matrix for the first image
   * @param h2 Output rectification homography matrix for the second image
   * @param threshold Optional threshold used to filter out the outliers
   */
  stereoRectifyUncalibrated(
    points1: InputArrayLike,
    points2: InputArrayLike,
    f: InputArrayLike,
    imgSize: Size,
    h1: OutputArrayLike,
    h2: OutputArrayLike,
    threshold?: number
  ): boolean;
  /**
   * computes the rectification transformation for an uncalibrated stereo camera (zero distortion is assumed)
   * @param points1 Array of feature points in the first image
   * @param points2 The corresponding points in the second image
   * @param f Input fundamental matrix
   * @param imgSize Size of the image
   * @param h1 Output rectification homography matrix for the first image
   * @param h2 Output rectification homography matrix for the second image
   * @param threshold Optional threshold used to filter out the outliers
   */
  stereoRectifyUncalibrated(
    points1: ClrEnumerable<Point2d>,
    points2: ClrEnumerable<Point2d>,
    f: ClrArray2D<number>,
    imgSize: Size,
    h1: HostOut<ClrArray2D<number>>,
    h2: HostOut<ClrArray2D<number>>,
    threshold?: number
  ): boolean;
  /**
   * computes the rectification transformations for 3-head camera, where all the heads are on the same line
   * @param cameraMatrix1 Camera matrix1
   * @param distCoeffs1 Dist coeffs1
   * @param cameraMatrix2 Camera matrix2
   * @param distCoeffs2 Dist coeffs2
   * @param cameraMatrix3 Camera matrix3
   * @param distCoeffs3 Dist coeffs3
   * @param imgpt1 Imgpt1
   * @param imgpt3 Imgpt3
   * @param imageSize Image size
   * @param r12 R12
   * @param t12 T12
   * @param r13 R13
   * @param t13 T13
   * @param r1 R1
   * @param r2 R2
   * @param r3 R3
   * @param p1 First point
   * @param p2 Second point
   * @param p3 P3
   * @param q Parameter `q`
   * @param alpha Scale factor
   * @param newImgSize New img size
   * @param roi1 Roi1
   * @param roi2 Roi2
   * @param flags Operation flags
   */
  rectify3Collinear(
    cameraMatrix1: InputArrayLike,
    distCoeffs1: InputArrayLike,
    cameraMatrix2: InputArrayLike,
    distCoeffs2: InputArrayLike,
    cameraMatrix3: InputArrayLike,
    distCoeffs3: InputArrayLike,
    imgpt1: ClrEnumerable<InputArray>,
    imgpt3: ClrEnumerable<InputArray>,
    imageSize: Size,
    r12: InputArrayLike,
    t12: InputArrayLike,
    r13: InputArrayLike,
    t13: InputArrayLike,
    r1: OutputArrayLike,
    r2: OutputArrayLike,
    r3: OutputArrayLike,
    p1: OutputArrayLike,
    p2: OutputArrayLike,
    p3: OutputArrayLike,
    q: OutputArrayLike,
    alpha: number,
    newImgSize: Size,
    roi1: HostOut<Rect>,
    roi2: HostOut<Rect>,
    flags: StereoRectificationFlags
  ): number;
  /**
   * Returns the new camera matrix based on the free scaling parameter
   * @param cameraMatrix Input camera matrix
   * @param distCoeffs Input vector of distortion coefficients (k_1, k_2, p_1, p_2[, k_3[, k_4, k_5, k_6]]) of 4
   * @param imageSize Original image size
   * @param alpha Free scaling parameter between 0
   * @param newImgSize Image size after rectification
   * @param validPixROI Optional output rectangle that outlines all-good-pixels region in the undistorted image
   * @param centerPrincipalPoint Optional flag that indicates whether in the new camera matrix the principal point should
   */
  getOptimalNewCameraMatrix(
    cameraMatrix: InputArrayLike,
    distCoeffs: InputArrayLike | null,
    imageSize: Size,
    alpha: number,
    newImgSize: Size,
    validPixROI: HostOut<Rect>,
    centerPrincipalPoint?: boolean
  ): Mat;
  /**
   * Returns the new camera matrix based on the free scaling parameter
   * @param cameraMatrix Input camera matrix
   * @param distCoeffs Input vector of distortion coefficients (k_1, k_2, p_1, p_2[, k_3[, k_4, k_5, k_6]]) of 4
   * @param imageSize Original image size
   * @param alpha Free scaling parameter between 0
   * @param newImgSize Image size after rectification
   * @param validPixROI Optional output rectangle that outlines all-good-pixels region in the undistorted image
   * @param centerPrincipalPoint Optional flag that indicates whether in the new camera matrix the principal point should
   */
  getOptimalNewCameraMatrix(
    cameraMatrix: ClrArray2D<number>,
    distCoeffs: ClrArray<number>,
    imageSize: Size,
    alpha: number,
    newImgSize: Size,
    validPixROI: HostOut<Rect>,
    centerPrincipalPoint?: boolean
  ): ClrArray2D<number> | null;
  /**
   * Computes Hand-Eye calibration
   * @param r_gripper2base Rotation part extracted from the homogeneous matrix that transforms a pointexpressed
   * @param t_gripper2base Translation part extracted from the homogeneous matrix that transforms a point expressed
   * @param r_target2cam Rotation part extracted from the homogeneous matrix that transforms a point expressed
   * @param t_target2cam Rotation part extracted from the homogeneous matrix that transforms a point expressed
   * @param r_cam2gripper Estimated rotation part extracted from the homogeneous matrix that transforms a point
   * @param t_cam2gripper Estimated translation part extracted from the homogeneous matrix that transforms a point
   * @param method One of the implemented Hand-Eye calibration method
   */
  calibrateHandEye(
    r_gripper2base: ClrEnumerable<Mat>,
    t_gripper2base: ClrEnumerable<Mat>,
    r_target2cam: ClrEnumerable<Mat>,
    t_target2cam: ClrEnumerable<Mat>,
    r_cam2gripper: OutputArrayLike,
    t_cam2gripper: OutputArrayLike,
    method?: HandEyeCalibrationMethod
  ): void;
  /**
   * Computes Robot-World/Hand-Eye calibration
   * @param r_world2cam [in] R_world2cam Rotation part extracted from the homogeneous matrix that transforms
   * @param t_world2cam [in] Translation part extracted from the homogeneous matrix that transforms a point
   * @param r_base2gripper [in] Rotation part extracted from the homogeneous matrix that transforms a point expressed
   * @param t_base2gripper [in] Rotation part extracted from the homogeneous matrix that transforms a point expressed
   * @param r_base2world [out] R_base2world Estimated `(3x3)` rotation part extracted from the homogeneous matrix
   * @param t_base2world [out] t_base2world Estimated `(3x1)` translation part extracted from the homogeneous
   * @param r_gripper2cam [out] R_gripper2cam Estimated `(3x3)` rotation part extracted from the homogeneous matrix
   * @param t_gripper2cam [out] Estimated `(3x1)` translation part extracted from the homogeneous matrix
   * @param method One of the implemented Robot-World/Hand-Eye calibration method
   */
  calibrateRobotWorldHandEye(
    r_world2cam: ClrEnumerable<Mat>,
    t_world2cam: ClrEnumerable<Mat>,
    r_base2gripper: ClrEnumerable<Mat>,
    t_base2gripper: ClrEnumerable<Mat>,
    r_base2world: OutputArrayLike,
    t_base2world: OutputArrayLike,
    r_gripper2cam: OutputArrayLike,
    t_gripper2cam: OutputArrayLike,
    method?: RobotWorldHandEyeCalibrationMethod
  ): void;
  /**
   * omputes Robot-World/Hand-Eye calibration
   * @param r_world2cam [in] R_world2cam Rotation part extracted from the homogeneous matrix that transforms
   * @param t_world2cam [in] Translation part extracted from the homogeneous matrix that transforms a point
   * @param r_base2gripper [in] Rotation part extracted from the homogeneous matrix that transforms a point expressed
   * @param t_base2gripper [in] Rotation part extracted from the homogeneous matrix that transforms a point expressed
   * @param r_base2world [out] R_base2world Estimated `(3x3)` rotation part extracted from the homogeneous matrix
   * @param t_base2world [out] t_base2world Estimated `(3x1)` translation part extracted from the homogeneous
   * @param r_gripper2cam [out] R_gripper2cam Estimated `(3x3)` rotation part extracted from the homogeneous matrix
   * @param t_gripper2cam [out] Estimated `(3x1)` translation part extracted from the homogeneous matrix
   * @param method One of the implemented Robot-World/Hand-Eye calibration method
   */
  calibrateRobotWorldHandEye(
    r_world2cam: ClrEnumerable<Mat>,
    t_world2cam: ClrEnumerable<Mat>,
    r_base2gripper: ClrEnumerable<Mat>,
    t_base2gripper: ClrEnumerable<Mat>,
    r_base2world: HostOut<ClrArray2D<number>>,
    t_base2world: HostOut<ClrArray<number>>,
    r_gripper2cam: HostOut<ClrArray2D<number>>,
    t_gripper2cam: HostOut<ClrArray<number>>,
    method?: RobotWorldHandEyeCalibrationMethod
  ): void;
  /**
   * converts point coordinates from normal pixel coordinates to homogeneous coordinates ((x,y)->(x,y,1))
   * @param src Input vector of N-dimensional points
   * @param dst Output vector of N+1-dimensional points
   */
  convertPointsToHomogeneous(src: InputArrayLike, dst: OutputArrayLike): void;
  /**
   * converts point coordinates from normal pixel coordinates to homogeneous coordinates ((x,y)->(x,y,1))
   * @param src Input vector of N-dimensional points
   */
  convertPointsToHomogeneous(src: ClrEnumerable<Vec2f>): ClrArray<Vec3f>;
  /**
   * converts point coordinates from normal pixel coordinates to homogeneous coordinates ((x,y)->(x,y,1))
   * @param src Input vector of N-dimensional points
   */
  convertPointsToHomogeneous(src: ClrEnumerable<Vec3f>): ClrArray<Vec4f>;
  /**
   * converts point coordinates from homogeneous to normal pixel coordinates ((x,y,z)->(x/z, y/z))
   * @param src Input vector of N-dimensional points
   * @param dst Output vector of N-1-dimensional points
   */
  convertPointsFromHomogeneous(src: InputArrayLike, dst: OutputArrayLike): void;
  /**
   * converts point coordinates from homogeneous to normal pixel coordinates ((x,y,z)->(x/z, y/z))
   * @param src Input vector of N-dimensional points
   */
  convertPointsFromHomogeneous(src: ClrEnumerable<Vec3f>): ClrArray<Vec2f>;
  /**
   * converts point coordinates from homogeneous to normal pixel coordinates ((x,y,z)->(x/z, y/z))
   * @param src Input vector of N-dimensional points
   */
  convertPointsFromHomogeneous(src: ClrEnumerable<Vec4f>): ClrArray<Vec3f>;
  /**
   * Converts points to/from homogeneous coordinates
   * @param src Input array or vector of 2D, 3D, or 4D points
   * @param dst Output vector of 2D, 3D, or 4D points
   */
  convertPointsHomogeneous(src: InputArrayLike, dst: OutputArrayLike): void;
  /**
   * Calculates a fundamental matrix from the corresponding points in two images
   * @param points1 Array of N points from the first image
   * @param points2 Array of the second image points of the same size and format as points1
   * @param method Method for computing a fundamental matrix
   * @param param1 Parameter used for RANSAC
   * @param param2 Parameter used for the RANSAC or LMedS methods only
   * @param mask Output array of N elements
   */
  findFundamentalMat(
    points1: InputArrayLike,
    points2: InputArrayLike,
    method?: FundamentalMatMethods,
    param1?: number,
    param2?: number,
    mask?: OutputArrayLike | null
  ): Mat;
  /**
   * Calculates a fundamental matrix from the corresponding points in two images
   * @param points1 Array of N points from the first image
   * @param points2 Array of the second image points of the same size and format as points1
   * @param method Method for computing a fundamental matrix
   * @param param1 Parameter used for RANSAC
   * @param param2 Parameter used for the RANSAC or LMedS methods only
   * @param mask Output array of N elements
   */
  findFundamentalMat(
    points1: ClrEnumerable<Point2f>,
    points2: ClrEnumerable<Point2f>,
    method?: FundamentalMatMethods,
    param1?: number,
    param2?: number,
    mask?: OutputArrayLike | null
  ): Mat;
  /**
   * Calculates a fundamental matrix from the corresponding points in two images
   * @param points1 Array of N points from the first image
   * @param points2 Array of the second image points of the same size and format as points1
   * @param method Method for computing a fundamental matrix
   * @param param1 Parameter used for RANSAC
   * @param param2 Parameter used for the RANSAC or LMedS methods only
   * @param mask Output array of N elements
   */
  findFundamentalMat(
    points1: ClrEnumerable<Point2d>,
    points2: ClrEnumerable<Point2d>,
    method?: FundamentalMatMethods,
    param1?: number,
    param2?: number,
    mask?: OutputArrayLike | null
  ): Mat;
  /**
   * For points in an image of a stereo pair, computes the corresponding epilines in the other image
   * @param points Input points
   * @param whichImage Index of the image (1 or 2) that contains the points
   * @param f Fundamental matrix that can be estimated using findFundamentalMat() or stereoRectify()
   * @param lines Output vector of the epipolar lines corresponding to the points in the other image
   */
  computeCorrespondEpilines(
    points: InputArrayLike,
    whichImage: number,
    f: InputArrayLike,
    lines: OutputArrayLike
  ): void;
  /**
   * For points in an image of a stereo pair, computes the corresponding epilines in the other image
   * @param points Input points
   * @param whichImage Index of the image (1 or 2) that contains the points
   * @param f Fundamental matrix that can be estimated using findFundamentalMat() or stereoRectify()
   */
  computeCorrespondEpilines(
    points: ClrEnumerable<Point2d>,
    whichImage: number,
    f: ClrArray2D<number>
  ): ClrArray<Point3f>;
  /**
   * For points in an image of a stereo pair, computes the corresponding epilines in the other image
   * @param points Input points
   * @param whichImage Index of the image (1 or 2) that contains the points
   * @param f Fundamental matrix that can be estimated using findFundamentalMat() or stereoRectify()
   */
  computeCorrespondEpilines(
    points: ClrEnumerable<Point3d>,
    whichImage: number,
    f: ClrArray2D<number>
  ): ClrArray<Point3f>;
  /**
   * Reconstructs points by triangulation
   * @param projMatr1 3x4 projection matrix of the first camera
   * @param projMatr2 3x4 projection matrix of the second camera
   * @param projPoints1 2xN array of feature points in the first image
   * @param projPoints2 2xN array of corresponding points in the second image
   * @param points4D 4xN array of reconstructed points in homogeneous coordinates
   */
  triangulatePoints(
    projMatr1: InputArrayLike,
    projMatr2: InputArrayLike,
    projPoints1: InputArrayLike,
    projPoints2: InputArrayLike,
    points4D: OutputArrayLike
  ): void;
  /**
   * Reconstructs points by triangulation
   * @param projMatr1 3x4 projection matrix of the first camera
   * @param projMatr2 3x4 projection matrix of the second camera
   * @param projPoints1 2xN array of feature points in the first image
   * @param projPoints2 2xN array of corresponding points in the second image
   */
  triangulatePoints(
    projMatr1: ClrArray2D<number>,
    projMatr2: ClrArray2D<number>,
    projPoints1: ClrEnumerable<Point2d>,
    projPoints2: ClrEnumerable<Point2d>
  ): ClrArray<Vec4d>;
  /**
   * Refines coordinates of corresponding points
   * @param f 3x3 fundamental matrix
   * @param points1 1xN array containing the first set of points
   * @param points2 1xN array containing the second set of points
   * @param newPoints1 The optimized points1
   * @param newPoints2 The optimized points2
   */
  correctMatches(
    f: InputArrayLike,
    points1: InputArrayLike,
    points2: InputArrayLike,
    newPoints1: OutputArrayLike,
    newPoints2: OutputArrayLike
  ): void;
  /**
   * Refines coordinates of corresponding points
   * @param f 3x3 fundamental matrix
   * @param points1 1xN array containing the first set of points
   * @param points2 1xN array containing the second set of points
   * @param newPoints1 The optimized points1
   * @param newPoints2 The optimized points2
   */
  correctMatches(
    f: ClrArray2D<number>,
    points1: ClrEnumerable<Point2d>,
    points2: ClrEnumerable<Point2d>,
    newPoints1: HostOut<ClrArray<Point2d>>,
    newPoints2: HostOut<ClrArray<Point2d>>
  ): void;
  /**
   * Recover relative camera rotation and translation from an estimated essential matrix and the corresponding
   * @param e The input essential matrix
   * @param points1 Array of N 2D points from the first image
   * @param points2 Array of the second image points of the same size and format as points1
   * @param cameraMatrix Camera matrix K=⎡⎣⎢fx000fy0cxcy1⎤⎦⎥
   * @param r Recovered relative rotation
   * @param t Recovered relative translation
   * @param mask Input/output mask for inliers in points1 and points2.: If it is not empty
   */
  recoverPose(
    e: InputArrayLike,
    points1: InputArrayLike,
    points2: InputArrayLike,
    cameraMatrix: InputArrayLike,
    r: OutputArrayLike,
    t: OutputArrayLike,
    mask?: InputOutputArrayLike | null
  ): number;
  /**
   * Recover relative camera rotation and translation from an estimated essential matrix and the corresponding
   * @param e The input essential matrix
   * @param points1 Array of N 2D points from the first image
   * @param points2 Array of the second image points of the same size and format as points1
   * @param r Recovered relative rotation
   * @param t Recovered relative translation
   * @param focal Focal length of the camera
   * @param pp principal point of the camera
   * @param mask Input/output mask for inliers in points1 and points2.: If it is not empty
   */
  recoverPose(
    e: InputArrayLike,
    points1: InputArrayLike,
    points2: InputArrayLike,
    r: OutputArrayLike,
    t: OutputArrayLike,
    focal: number,
    pp: Point2d,
    mask?: InputOutputArrayLike | null
  ): number;
  /**
   * Recover relative camera rotation and translation from an estimated essential matrix and the corresponding
   * @param e The input essential matrix
   * @param points1 Array of N 2D points from the first image
   * @param points2 Array of the second image points of the same size and format as points1
   * @param cameraMatrix Camera matrix K=⎡⎣⎢fx000fy0cxcy1⎤⎦⎥
   * @param r Recovered relative rotation
   * @param t Recovered relative translation
   * @param distanceTresh threshold distance which is used to filter out far away points (i.e. infinite points)
   * @param mask Input/output mask for inliers in points1 and points2.: If it is not empty
   * @param triangulatedPoints 3d points which were reconstructed by triangulation
   */
  recoverPose(
    e: InputArrayLike,
    points1: InputArrayLike,
    points2: InputArrayLike,
    cameraMatrix: InputArrayLike,
    r: OutputArrayLike,
    t: OutputArrayLike,
    distanceTresh: number,
    mask?: InputOutputArrayLike | null,
    triangulatedPoints?: OutputArrayLike | null
  ): number;
  /**
   * Calculates an essential matrix from the corresponding points in two images
   * @param points1 Array of N (N >= 5) 2D points from the first image
   * @param points2 Array of the second image points of the same size and format as points1
   * @param cameraMatrix Camera matrix K=⎡⎣⎢fx000fy0cxcy1⎤⎦⎥
   * @param method Method for computing an essential matrix
   * @param prob Parameter used for the RANSAC or LMedS methods only
   * @param threshold Parameter used for RANSAC
   * @param mask Output array of N elements
   */
  findEssentialMat(
    points1: InputArrayLike,
    points2: InputArrayLike,
    cameraMatrix: InputArrayLike,
    method?: EssentialMatMethod,
    prob?: number,
    threshold?: number,
    mask?: OutputArrayLike | null
  ): Mat;
  /**
   * Calculates an essential matrix from the corresponding points in two images
   * @param points1 Array of N (N >= 5) 2D points from the first image
   * @param points2 Array of the second image por LMedS methods only
   * @param focal Focal length of the camera
   * @param pp principal point of the camera
   * @param method Method for computing an essential matrix
   * @param prob Parameter used for the RANSAC othe accuracy of the point localization, image resolution
   * @param threshold Parameter used for RANSAC
   * @param mask Output array of N elements
   */
  findEssentialMat(
    points1: InputArrayLike,
    points2: InputArrayLike,
    focal: number,
    pp: Point2d,
    method?: EssentialMatMethod,
    prob?: number,
    threshold?: number,
    mask?: OutputArrayLike | null
  ): Mat;
  /**
   * filters off speckles (small regions of incorrectly computed disparity)
   * @param img The input 16-bit signed disparity image
   * @param newVal The disparity value used to paint-off the speckles
   * @param maxSpeckleSize The maximum speckle size to consider it a speckle
   * @param maxDiff Maximum difference between neighbor disparity pixels to put them into the same blob
   * @param buf The optional temporary buffer to avoid memory allocation within the function
   */
  filterSpeckles(
    img: InputOutputArrayLike,
    newVal: number,
    maxSpeckleSize: number,
    maxDiff: number,
    buf?: InputOutputArrayLike | null
  ): void;
  /**
   * computes valid disparity ROI from the valid ROIs of the rectified images
   * @param roi1 Roi1
   * @param roi2 Roi2
   * @param minDisparity Min disparity
   * @param numberOfDisparities Number of disparities
   * @param sadWindowSize Sad window size
   */
  getValidDisparityROI(
    roi1: Rect,
    roi2: Rect,
    minDisparity: number,
    numberOfDisparities: number,
    sadWindowSize: number
  ): Rect;
  /**
   * validates disparity using the left-right check
   * @param disparity Disparity
   * @param cost Cost
   * @param minDisparity Min disparity
   * @param numberOfDisparities Number of disparities
   * @param disp12MaxDisp Disp12 max disp
   */
  validateDisparity(
    disparity: InputOutputArrayLike,
    cost: InputArrayLike,
    minDisparity: number,
    numberOfDisparities: number,
    disp12MaxDisp?: number
  ): void;
  /**
   * reprojects disparity image to 3D: (x,y,d)->(X,Y,Z) using the matrix Q returned by cv::stereoRectify
   * @param disparity Input single-channel 8-bit unsigned, 16-bit signed
   * @param _3dImage Output 3-channel floating-point image of the same size as disparity
   * @param q 4 x 4 perspective transformation matrix that can be obtained with stereoRectify()
   * @param handleMissingValues Indicates, whether the function should handle missing values
   * @param ddepth he optional output array depth
   */
  reprojectImageTo3D(
    disparity: InputArrayLike,
    _3dImage: OutputArrayLike,
    q: InputArrayLike,
    handleMissingValues?: boolean,
    ddepth?: number
  ): void;
  /**
   * Computes an optimal affine transformation between two 3D point sets
   * @param src First input 3D point set
   * @param dst Second input 3D point set
   * @param outVal Output 3D affine transformation matrix 3 x 4
   * @param inliers Output vector indicating which points are inliers
   * @param ransacThreshold Maximum reprojection error in the RANSAC algorithm to consider a point as an inlier
   * @param confidence Confidence level, between 0 and 1, for the estimated transformation
   */
  estimateAffine3D(
    src: InputArrayLike,
    dst: InputArrayLike,
    outVal: OutputArrayLike,
    inliers: OutputArrayLike,
    ransacThreshold?: number,
    confidence?: number
  ): number;
  /**
   * Calculates the Sampson Distance between two points
   * @param pt1 first homogeneous 2d point
   * @param pt2 second homogeneous 2d point
   * @param f F fundamental matrix
   */
  sampsonDistance(pt1: InputArrayLike, pt2: InputArrayLike, f: InputArrayLike): number;
  /**
   * Calculates the Sampson Distance between two points
   * @param pt1 first homogeneous 2d point
   * @param pt2 second homogeneous 2d point
   * @param f F fundamental matrix
   */
  sampsonDistance(pt1: Point3d, pt2: Point3d, f: ClrArray2D<number>): number;
  /**
   * Computes an optimal affine transformation between two 2D point sets
   * @param from First input 2D point set containing (X,Y)
   * @param to Second input 2D point set containing (x,y)
   * @param inliers Output vector indicating which points are inliers (1-inlier, 0-outlier)
   * @param method Robust method used to compute transformation
   * @param ransacReprojThreshold Maximum reprojection error in the RANSAC algorithm to consider a point as
   * @param maxIters The maximum number of robust method iterations
   * @param confidence Confidence level, between 0 and 1, for the estimated transformation
   * @param refineIters Maximum number of iterations of refining algorithm (Levenberg-Marquardt)
   */
  estimateAffine2D(
    from: InputArrayLike,
    to: InputArrayLike,
    inliers?: OutputArrayLike | null,
    method?: RobustEstimationAlgorithms,
    ransacReprojThreshold?: number,
    maxIters?: number,
    confidence?: number,
    refineIters?: number
  ): Mat | null;
  /**
   * Computes an optimal limited affine transformation with 4 degrees of freedom between two 2D point sets
   * @param from First input 2D point set
   * @param to Second input 2D point set
   * @param inliers Output vector indicating which points are inliers
   * @param method Robust method used to compute transformation
   * @param ransacReprojThreshold Maximum reprojection error in the RANSAC algorithm to consider a point as
   * @param maxIters The maximum number of robust method iterations
   * @param confidence Confidence level, between 0 and 1, for the estimated transformation
   * @param refineIters Refine iters
   */
  estimateAffinePartial2D(
    from: InputArrayLike,
    to: InputArrayLike,
    inliers?: OutputArrayLike | null,
    method?: RobustEstimationAlgorithms,
    ransacReprojThreshold?: number,
    maxIters?: number,
    confidence?: number,
    refineIters?: number
  ): Mat | null;
  /**
   * Decompose a homography matrix to rotation(s), translation(s) and plane normal(s)
   * @param h The input homography matrix between two images
   * @param k The input intrinsic camera calibration matrix
   * @param rotations Array of rotation matrices
   * @param translations Array of translation matrices
   * @param normals Array of plane normal matrices
   */
  decomposeHomographyMat(
    h: InputArrayLike,
    k: InputArrayLike,
    rotations: HostOut<ClrArray<Mat>>,
    translations: HostOut<ClrArray<Mat>>,
    normals: HostOut<ClrArray<Mat>>
  ): number;
  /**
   * Filters homography decompositions based on additional information
   * @param rotations Vector of rotation matrices
   * @param normals Vector of plane normal matrices
   * @param beforePoints Vector of (rectified) visible reference points before the homography is applied
   * @param afterPoints Vector of (rectified) visible reference points after the homography is applied
   * @param possibleSolutions Vector of int indices representing the viable solution set after filtering
   * @param pointsMask optional Mat/Vector of 8u type representing the mask for the inliers as given by
   */
  filterHomographyDecompByVisibleRefpoints(
    rotations: ClrEnumerable<Mat>,
    normals: ClrEnumerable<Mat>,
    beforePoints: InputArrayLike,
    afterPoints: InputArrayLike,
    possibleSolutions: OutputArrayLike,
    pointsMask?: InputArrayLike | null
  ): void;
  /**
   * corrects lens distortion for the given camera matrix and distortion coefficients
   * @param src Input (distorted) image
   * @param dst Output (corrected) image that has the same size and type as src
   * @param cameraMatrix Input camera matrix
   * @param distCoeffs Input vector of distortion coefficients (k_1, k_2, p_1, p_2[, k_3[, k_4, k_5, k_6]]) of 4
   * @param newCameraMatrix Camera matrix of the distorted image
   */
  undistort(
    src: InputArrayLike,
    dst: OutputArrayLike,
    cameraMatrix: InputArrayLike,
    distCoeffs: InputArrayLike,
    newCameraMatrix?: InputArrayLike | null
  ): void;
  /**
   * initializes maps for cv::remap() to correct lens distortion and optionally rectify the image
   * @param cameraMatrix Camera matrix
   * @param distCoeffs Dist coeffs
   * @param r Parameter `r`
   * @param newCameraMatrix New camera matrix
   * @param size Size
   * @param m1Type M1 type
   * @param map1 Map1
   * @param map2 Map2
   */
  initUndistortRectifyMap(
    cameraMatrix: InputArrayLike,
    distCoeffs: InputArrayLike,
    r: InputArrayLike,
    newCameraMatrix: InputArrayLike,
    size: Size,
    m1Type: MatTypeLike,
    map1: OutputArrayLike,
    map2: OutputArrayLike
  ): void;
  /**
   * initializes maps for cv::remap() for wide-angle
   * @param cameraMatrix Camera matrix
   * @param distCoeffs Dist coeffs
   * @param imageSize Image size
   * @param destImageWidth Dest image width
   * @param m1Type M1 type
   * @param map1 Map1
   * @param map2 Map2
   * @param projType Proj type
   * @param alpha Scale factor
   */
  initWideAngleProjMap(
    cameraMatrix: InputArrayLike,
    distCoeffs: InputArrayLike,
    imageSize: Size,
    destImageWidth: number,
    m1Type: MatTypeLike,
    map1: OutputArrayLike,
    map2: OutputArrayLike,
    projType: ProjectionType,
    alpha?: number
  ): number;
  /**
   * returns the default new camera matrix
   * @param cameraMatrix Input camera matrix
   * @param imgSize Camera view image size in pixels
   * @param centerPrincipalPoint Location of the principal point in the new camera matrix
   */
  getDefaultNewCameraMatrix(
    cameraMatrix: InputArrayLike,
    imgSize?: Size | null,
    centerPrincipalPoint?: boolean
  ): Mat;
  /**
   * Computes the ideal point coordinates from the observed point coordinates
   * @param src Observed point coordinates, 1xN or Nx1 2-channel (CV_32FC2 or CV_64FC2)
   * @param dst Output ideal point coordinates after undistortion and reverse perspective transformation
   * @param cameraMatrix Camera matrix
   * @param distCoeffs Input vector of distortion coefficients (k_1, k_2, p_1, p_2[, k_3[, k_4, k_5, k_6]]) of 4
   * @param r Rectification transformation in the object space (3x3 matrix)
   * @param p New camera matrix (3x3) or new projection matrix (3x4)
   */
  undistortPoints(
    src: InputArrayLike,
    dst: OutputArrayLike,
    cameraMatrix: InputArrayLike,
    distCoeffs: InputArrayLike,
    r?: InputArrayLike | null,
    p?: InputArrayLike | null
  ): void;
  /**
   * Computes the ideal point coordinates from the observed point coordinates
   * @param src Observed point coordinates, 1xN or Nx1 2-channel (CV_32FC2 or CV_64FC2)
   * @param dst Output ideal point coordinates after undistortion and reverse perspective transformation
   * @param cameraMatrix Camera matrix
   * @param distCoeffs Input vector of distortion coefficients (k_1, k_2, p_1, p_2[, k_3[, k_4, k_5, k_6]]) of 4
   * @param r Rectification transformation in the object space (3x3 matrix)
   * @param p New camera matrix (3x3) or new projection matrix (3x4)
   * @param termCriteria Term criteria
   */
  undistortPointsIter(
    src: InputArrayLike,
    dst: OutputArrayLike,
    cameraMatrix: InputArrayLike,
    distCoeffs: InputArrayLike,
    r?: InputArrayLike | null,
    p?: InputArrayLike | null,
    termCriteria?: TermCriteria | null
  ): void;
  /**
   * Computes the source location of an extrapolated pixel
   * @param p 0-based coordinate of the extrapolated pixel along one of the axes, likely <0 or >= len
   * @param len Length of the array along the corresponding axis
   * @param borderType Border type, one of the #BorderTypes, except for #BORDER_TRANSPARENT and BORDER_ISOLATED
   */
  borderInterpolate(p: number, len: number, borderType: BorderTypes): number;
  /**
   * Forms a border around the image
   * @param src The source image
   * @param dst The destination image; will have the same type as src and the size
   * @param top Specify how much pixels in each direction from the source image rectangle one needs
   * @param bottom Specify how much pixels in each direction from the source image rectangle one needs
   * @param left Specify how much pixels in each direction from the source image rectangle one needs
   * @param right Specify how much pixels in each direction from the source image rectangle one needs
   * @param borderType The border type
   * @param value The border value if borderType == Constant
   */
  copyMakeBorder(
    src: InputArrayLike,
    dst: OutputArrayLike,
    top: number,
    bottom: number,
    left: number,
    right: number,
    borderType: BorderTypes,
    value?: Scalar | null
  ): void;
  /**
   * Computes the per-element sum of two arrays or an array and a scalar
   * @param src1 The first source array
   * @param src2 The second source array
   * @param dst The destination array; it will have the same size and same type as src1
   * @param mask The optional operation mask, 8-bit single channel array
   * @param dtype Dtype
   */
  add(
    src1: InputArrayLike,
    src2: InputArrayLike,
    dst: OutputArrayLike,
    mask?: InputArrayLike | null,
    dtype?: number
  ): void;
  /**
   * Calculates per-element difference between two arrays or array and a scalar
   * @param src1 The first source array
   * @param src2 The second source array
   * @param dst The destination array; it will have the same size and same type as src1
   * @param mask The optional operation mask, 8-bit single channel array
   * @param dtype Dtype
   */
  subtract(
    src1: InputArrayLike,
    src2: InputArrayLike,
    dst: OutputArrayLike,
    mask?: InputArrayLike | null,
    dtype?: number
  ): void;
  /**
   * Calculates per-element difference between two arrays or array and a scalar
   * @param src1 The first source array
   * @param src2 The second source array
   * @param dst The destination array; it will have the same size and same type as src1
   * @param mask The optional operation mask, 8-bit single channel array
   * @param dtype Dtype
   */
  subtract(
    src1: InputArrayLike,
    src2: Scalar,
    dst: OutputArrayLike,
    mask?: InputArrayLike | null,
    dtype?: number
  ): void;
  /**
   * Calculates per-element difference between two arrays or array and a scalar
   * @param src1 The first source array
   * @param src2 The second source array
   * @param dst The destination array; it will have the same size and same type as src1
   * @param mask The optional operation mask, 8-bit single channel array
   * @param dtype Dtype
   */
  subtract(
    src1: Scalar,
    src2: InputArrayLike,
    dst: OutputArrayLike,
    mask?: InputArrayLike | null,
    dtype?: number
  ): void;
  /**
   * Calculates the per-element scaled product of two arrays
   * @param src1 The first source array
   * @param src2 The second source array of the same size and the same type as src1
   * @param dst The destination array; will have the same size and the same type as src1
   * @param scale The optional scale factor
   * @param dtype Dtype
   */
  multiply(
    src1: InputArrayLike,
    src2: InputArrayLike,
    dst: OutputArrayLike,
    scale?: number,
    dtype?: number
  ): void;
  /**
   * Performs per-element division of two arrays or a scalar by an array
   * @param src1 The first source array
   * @param src2 The second source array; should have the same size and same type as src1
   * @param dst The destination array; will have the same size and same type as src2
   * @param scale Scale factor [By default this is 1]
   * @param dtype Dtype
   */
  divide(
    src1: InputArrayLike,
    src2: InputArrayLike,
    dst: OutputArrayLike,
    scale?: number,
    dtype?: MatTypeLike | null
  ): void;
  /**
   * Performs per-element division of two arrays or a scalar by an array
   * @param scale Scale factor
   * @param src2 The first source array
   * @param dst The destination array; will have the same size and same type as src2
   * @param dtype Dtype
   */
  divide(scale: number, src2: InputArrayLike, dst: OutputArrayLike, dtype?: number): void;
  /**
   * adds scaled array to another one (dst = alpha*src1 + src2)
   * @param src1 First source array
   * @param alpha Scale factor
   * @param src2 Second source array
   * @param dst Destination array
   */
  scaleAdd(src1: InputArrayLike, alpha: number, src2: InputArrayLike, dst: OutputArrayLike): void;
  /**
   * computes weighted sum of two arrays (dst = alpha*src1 + beta*src2 + gamma)
   * @param src1 First source array
   * @param alpha Scale factor
   * @param src2 Second source array
   * @param beta Second scale factor
   * @param gamma Scalar added to sum
   * @param dst Destination array
   * @param dtype Dtype
   */
  addWeighted(
    src1: InputArrayLike,
    alpha: number,
    src2: InputArrayLike,
    beta: number,
    gamma: number,
    dst: OutputArrayLike,
    dtype?: number
  ): void;
  /**
   * Scales, computes absolute values and converts the result to 8-bit
   * @param src The source array
   * @param dst The destination array
   * @param alpha The optional scale factor
   * @param beta The optional delta added to the scaled values
   */
  convertScaleAbs(src: InputArrayLike, dst: OutputArrayLike, alpha?: number, beta?: number): void;
  /**
   * Converts an array to half precision floating number
   * @param src input array
   * @param dst output array
   */
  convertFp16(src: InputArrayLike, dst: OutputArrayLike): void;
  /**
   * transforms array of numbers using a lookup table: dst(i)=lut(src(i))
   * @param src Source array of 8-bit elements
   * @param lut Look-up table of 256 elements
   * @param dst Destination array; will have the same size and the same number of channels as src
   */
  lut(src: InputArrayLike, lut: InputArrayLike, dst: OutputArrayLike): void;
  /**
   * transforms array of numbers using a lookup table: dst(i)=lut(src(i))
   * @param src Source array of 8-bit elements
   * @param lut Look-up table of 256 elements
   * @param dst Destination array; will have the same size and the same number of channels as src
   */
  lut(src: InputArrayLike, lut: ClrArray<number>, dst: OutputArrayLike): void;
  /**
   * computes sum of array elements
   * @param src The source array; must have 1 to 4 channels
   */
  sum(src: InputArrayLike): Scalar;
  /**
   * computes the number of nonzero array elements
   * @param mtx Single-channel array
   */
  countNonZero(mtx: InputArrayLike): number;
  /**
   * returns the list of locations of non-zero pixels
   * @param src Source array
   * @param idx Index
   */
  findNonZero(src: InputArrayLike, idx: OutputArrayLike): void;
  /**
   * computes mean value of selected array elements
   * @param src The source array; it should have 1 to 4 channels
   * @param mask The optional operation mask
   */
  mean(src: InputArrayLike, mask?: InputArrayLike | null): Scalar;
  /**
   * computes mean value and standard deviation of all or selected array elements
   * @param src The source array; it should have 1 to 4 channels
   * @param mean The output parameter: computed mean value
   * @param stddev The output parameter: computed standard deviation
   * @param mask The optional operation mask
   */
  meanStdDev(
    src: InputArrayLike,
    mean: OutputArrayLike,
    stddev: OutputArrayLike,
    mask?: InputArrayLike | null
  ): void;
  /**
   * computes mean value and standard deviation of all or selected array elements
   * @param src The source array; it should have 1 to 4 channels
   * @param mean The output parameter: computed mean value
   * @param stddev The output parameter: computed standard deviation
   * @param mask The optional operation mask
   */
  meanStdDev(
    src: InputArrayLike,
    mean: HostOut<Scalar>,
    stddev: HostOut<Scalar>,
    mask?: InputArrayLike | null
  ): void;
  /**
   * Calculates absolute array norm, absolute difference norm, or relative difference norm
   * @param src1 The first source array
   * @param normType Type of the norm
   * @param mask The optional operation mask
   */
  norm(src1: InputArrayLike, normType?: NormTypes, mask?: InputArrayLike | null): number;
  /**
   * computes norm of selected part of the difference between two arrays
   * @param src1 The first source array
   * @param src2 The second source array of the same size and the same type as src1
   * @param normType Type of the norm
   * @param mask The optional operation mask
   */
  norm(
    src1: InputArrayLike,
    src2: InputArrayLike,
    normType?: NormTypes,
    mask?: InputArrayLike | null
  ): number;
  /**
   * Computes the Peak Signal-to-Noise Ratio (PSNR) image quality metric
   * @param src1 first input array
   * @param src2 second input array of the same size as src1
   * @param r the maximum pixel value (255 by default)
   */
  psnr(src1: InputArrayLike, src2: InputArrayLike, r?: number): number;
  /**
   * naive nearest neighbor finder
   * @param src1 First source array
   * @param src2 Second source array
   * @param dist Dist
   * @param dtype Dtype
   * @param nidx Nidx
   * @param normType Norm type
   * @param k Parameter `k`
   * @param mask Optional operation mask
   * @param update Update
   * @param crosscheck Crosscheck
   */
  batchDistance(
    src1: InputArrayLike,
    src2: InputArrayLike,
    dist: OutputArrayLike,
    dtype: number,
    nidx: OutputArrayLike,
    normType?: NormTypes,
    k?: number,
    mask?: InputArrayLike | null,
    update?: number,
    crosscheck?: boolean
  ): void;
  /**
   * scales and shifts array elements so that either the specified norm (alpha) or the minimum (alpha) and maximum
   * @param src The source array
   * @param dst The destination array; will have the same size as src
   * @param alpha The norm value to normalize to or the lower range boundary in the case of range
   * @param beta The upper range boundary in the case of range normalization
   * @param normType The normalization type
   * @param dtype When the parameter is negative, the destination array will have the same type as src
   * @param mask The optional operation mask
   */
  normalize(
    src: InputArrayLike,
    dst: InputOutputArrayLike,
    alpha?: number,
    beta?: number,
    normType?: NormTypes,
    dtype?: number,
    mask?: InputArrayLike | null
  ): void;
  /**
   * Finds indices of max elements along provided axis
   * @param src Input single-channel array
   * @param dst Output array of type CV_32SC1 with the same dimensionality as src
   * @param axis Axis to reduce along
   * @param lastIndex Whether to get the index of first or last occurrence of max
   */
  reduceArgMax(src: InputArrayLike, dst: OutputArrayLike, axis: number, lastIndex?: boolean): void;
  /**
   * Finds indices of min elements along provided axis
   * @param src Input single-channel array
   * @param dst Output array of type CV_32SC1 with the same dimensionality as src
   * @param axis Axis to reduce along
   * @param lastIndex Whether to get the index of first or last occurrence of min
   */
  reduceArgMin(src: InputArrayLike, dst: OutputArrayLike, axis: number, lastIndex?: boolean): void;
  /**
   * finds global minimum and maximum array elements and returns their values and their locations
   * @param src The source single-channel array
   * @param minVal Pointer to returned minimum value
   * @param maxVal Pointer to returned maximum value
   */
  minMaxLoc(src: InputArrayLike, minVal: HostOut<number>, maxVal: HostOut<number>): void;
  /**
   * finds global minimum and maximum array elements and returns their values and their locations
   * @param src The source single-channel array
   * @param minLoc Pointer to returned minimum location
   * @param maxLoc Pointer to returned maximum location
   */
  minMaxLoc(src: InputArrayLike, minLoc: HostOut<Point>, maxLoc: HostOut<Point>): void;
  /**
   * finds global minimum and maximum array elements and returns their values and their locations
   * @param src The source single-channel array
   * @param minVal Pointer to returned minimum value
   * @param maxVal Pointer to returned maximum value
   * @param minLoc Pointer to returned minimum location
   * @param maxLoc Pointer to returned maximum location
   * @param mask The optional mask used to select a sub-array
   */
  minMaxLoc(
    src: InputArrayLike,
    minVal: HostOut<number>,
    maxVal: HostOut<number>,
    minLoc: HostOut<Point>,
    maxLoc: HostOut<Point>,
    mask?: InputArrayLike | null
  ): void;
  /**
   * finds global minimum and maximum array elements and returns their values and their locations
   * @param src The source single-channel array
   * @param minVal Pointer to returned minimum value
   * @param maxVal Pointer to returned maximum value
   */
  minMaxIdx(src: InputArrayLike, minVal: HostOut<number>, maxVal: HostOut<number>): void;
  /**
   * finds global minimum and maximum array elements and returns their values and their locations
   * @param src The source single-channel array
   * @param minIdx Min idx
   * @param maxIdx Max idx
   */
  minMaxIdx(src: InputArrayLike, minIdx: ClrArray<number>, maxIdx: ClrArray<number>): void;
  /**
   * finds global minimum and maximum array elements and returns their values and their locations
   * @param src The source single-channel array
   * @param minVal Pointer to returned minimum value
   * @param maxVal Pointer to returned maximum value
   * @param minIdx Min idx
   * @param maxIdx Max idx
   * @param mask Optional operation mask
   */
  minMaxIdx(
    src: InputArrayLike,
    minVal: HostOut<number>,
    maxVal: HostOut<number>,
    minIdx: ClrArray<number>,
    maxIdx: ClrArray<number>,
    mask?: InputArrayLike | null
  ): void;
  /**
   * transforms 2D matrix to 1D row or column vector by taking sum, minimum
   * @param src The source 2D matrix
   * @param dst The destination vector
   * @param dim The dimension index along which the matrix is reduced
   * @param rtype Rtype
   * @param dtype When it is negative, the destination vector will have the same type as the source matrix
   */
  reduce(
    src: InputArrayLike,
    dst: OutputArrayLike,
    dim: ReduceDimension,
    rtype: ReduceTypes,
    dtype: number
  ): void;
  /**
   * makes multi-channel array out of several single-channel arrays
   * @param mv Mv
   * @param dst Destination array
   */
  merge(mv: ClrArray<Mat>, dst: Mat): void;
  /**
   * Copies each plane of a multi-channel array to a dedicated array
   * @param src The source multi-channel array
   * @param mv The destination array or vector of arrays; The number of arrays must match mtx.channels()
   */
  split(src: Mat, mv: HostOut<ClrArray<Mat>>): void;
  /**
   * Copies each plane of a multi-channel array to a dedicated array
   * @param src The source multi-channel array
   */
  split(src: Mat): ClrArray<Mat>;
  /**
   * copies selected channels from the input arrays to the selected channels of the output arrays
   * @param src Source array
   * @param dst Destination array
   * @param fromTo From to
   */
  mixChannels(src: ClrArray<Mat>, dst: ClrArray<Mat>, fromTo: ClrArray<number>): void;
  /**
   * extracts a single channel from src (coi is 0-based index)
   * @param src Source array
   * @param dst Destination array
   * @param coi Coi
   */
  extractChannel(src: InputArrayLike, dst: OutputArrayLike, coi: number): void;
  /**
   * inserts a single channel to dst (coi is 0-based index)
   * @param src Source array
   * @param dst Destination array
   * @param coi Coi
   */
  insertChannel(src: InputArrayLike, dst: InputOutputArrayLike, coi: number): void;
  /**
   * reverses the order of the rows, columns or both in a matrix
   * @param src The source array
   * @param dst The destination array; will have the same size and same type as src
   * @param flipCode Specifies how to flip the array: 0 means flipping around the x-axis, positive (e.g
   */
  flip(src: InputArrayLike, dst: OutputArrayLike, flipCode: FlipMode): void;
  /**
   * Rotates a 2D array in multiples of 90 degrees
   * @param src input array
   * @param dst output array of the same type as src
   * @param rotateCode an enum to specify how to rotate the array
   */
  rotate(src: InputArrayLike, dst: OutputArrayLike, rotateCode: RotateFlags): void;
  /**
   * replicates the input matrix the specified number of times in the horizontal and/or vertical direction
   * @param src The source array to replicate
   * @param ny How many times the src is repeated along the vertical axis
   * @param nx How many times the src is repeated along the horizontal axis
   * @param dst The destination array; will have the same type as src
   */
  repeat(src: InputArrayLike, ny: number, nx: number, dst: OutputArrayLike): void;
  /**
   * replicates the input matrix the specified number of times in the horizontal and/or vertical direction
   * @param src The source array to replicate
   * @param ny How many times the src is repeated along the vertical axis
   * @param nx How many times the src is repeated along the horizontal axis
   */
  repeat(src: Mat, ny: number, nx: number): Mat;
  /**
   * Applies horizontal concatenation to given matrices
   * @param src input array or vector of matrices
   * @param dst output array
   */
  hConcat(src: ClrEnumerable<Mat>, dst: OutputArrayLike): void;
  /**
   * Applies horizontal concatenation to given matrices
   * @param src1 first input array to be considered for horizontal concatenation
   * @param src2 second input array to be considered for horizontal concatenation
   * @param dst output array
   */
  hConcat(src1: InputArrayLike, src2: InputArrayLike, dst: OutputArrayLike): void;
  /**
   * Applies vertical concatenation to given matrices
   * @param src input array or vector of matrices
   * @param dst output array
   */
  vConcat(src: ClrEnumerable<Mat>, dst: OutputArrayLike): void;
  /**
   * Applies vertical concatenation to given matrices
   * @param src1 first input array to be considered for vertical concatenation
   * @param src2 second input array to be considered for vertical concatenation
   * @param dst output array
   */
  vConcat(src1: InputArrayLike, src2: InputArrayLike, dst: OutputArrayLike): void;
  /**
   * computes bitwise conjunction of the two arrays (dst = src1 & src2)
   * @param src1 first input array or a scalar
   * @param src2 second input array or a scalar
   * @param dst output array that has the same size and type as the input
   * @param mask optional operation mask, 8-bit single channel array
   */
  bitwiseAnd(
    src1: InputArrayLike,
    src2: InputArrayLike,
    dst: OutputArrayLike,
    mask?: InputArrayLike | null
  ): void;
  /**
   * computes bitwise disjunction of the two arrays (dst = src1 | src2)
   * @param src1 first input array or a scalar
   * @param src2 second input array or a scalar
   * @param dst output array that has the same size and type as the input
   * @param mask optional operation mask, 8-bit single channel array
   */
  bitwiseOr(
    src1: InputArrayLike,
    src2: InputArrayLike,
    dst: OutputArrayLike,
    mask?: InputArrayLike | null
  ): void;
  /**
   * computes bitwise exclusive-or of the two arrays (dst = src1 ^ src2)
   * @param src1 first input array or a scalar
   * @param src2 second input array or a scalar
   * @param dst output array that has the same size and type as the input
   * @param mask optional operation mask, 8-bit single channel array
   */
  bitwiseXor(
    src1: InputArrayLike,
    src2: InputArrayLike,
    dst: OutputArrayLike,
    mask?: InputArrayLike | null
  ): void;
  /**
   * inverts each bit of array (dst = ~src)
   * @param src input array
   * @param dst output array that has the same size and type as the input
   * @param mask optional operation mask, 8-bit single channel array
   */
  bitwiseNot(src: InputArrayLike, dst: OutputArrayLike, mask?: InputArrayLike | null): void;
  /**
   * Calculates the per-element absolute difference between two arrays or between an array and a scalar
   * @param src1 first input array or a scalar
   * @param src2 second input array or a scalar
   * @param dst output array that has the same size and type as input arrays
   */
  absdiff(src1: InputArrayLike, src2: InputArrayLike, dst: OutputArrayLike): void;
  /**
   * Copies the matrix to another one
   * @param src Source matrix
   * @param dst Destination matrix
   * @param mask Operation mask of the same size as \*this
   */
  copyTo(src: InputArrayLike, dst: OutputArrayLike, mask?: InputArrayLike | null): void;
  /**
   * Checks if array elements lie between the elements of two other arrays
   * @param src first input array
   * @param lowerb inclusive lower boundary array or a scalar
   * @param upperb inclusive upper boundary array or a scalar
   * @param dst output array of the same size as src and CV_8U type
   */
  inRange(
    src: InputArrayLike,
    lowerb: InputArrayLike,
    upperb: InputArrayLike,
    dst: OutputArrayLike
  ): void;
  /**
   * Checks if array elements lie between the elements of two other arrays
   * @param src first input array
   * @param lowerb inclusive lower boundary array or a scalar
   * @param upperb inclusive upper boundary array or a scalar
   * @param dst output array of the same size as src and CV_8U type
   */
  inRange(src: InputArrayLike, lowerb: Scalar, upperb: Scalar, dst: OutputArrayLike): void;
  /**
   * Performs the per-element comparison of two arrays or an array and scalar value
   * @param src1 first input array or a scalar; when it is an array, it must have a single channel
   * @param src2 second input array or a scalar; when it is an array, it must have a single channel
   * @param dst output array of type ref CV_8U that has the same size and the same number of channels
   * @param cmpop a flag, that specifies correspondence between the arrays (cv::CmpTypes)
   */
  compare(src1: InputArrayLike, src2: InputArrayLike, dst: OutputArrayLike, cmpop: CmpType): void;
  /**
   * computes per-element minimum of two arrays (dst = min(src1, src2))
   * @param src1 First source array
   * @param src2 Second source array
   * @param dst Destination array
   */
  min(src1: InputArrayLike, src2: InputArrayLike, dst: OutputArrayLike): void;
  /**
   * computes per-element minimum of two arrays (dst = min(src1, src2))
   * @param src1 First source array
   * @param src2 Second source array
   * @param dst Destination array
   */
  min(src1: Mat, src2: Mat, dst: Mat): void;
  /**
   * computes per-element minimum of array and scalar (dst = min(src1, src2))
   * @param src1 First source array
   * @param src2 Second source array
   * @param dst Destination array
   */
  min(src1: Mat, src2: number, dst: Mat): void;
  /**
   * computes per-element maximum of two arrays (dst = max(src1, src2))
   * @param src1 First source array
   * @param src2 Second source array
   * @param dst Destination array
   */
  max(src1: InputArrayLike, src2: InputArrayLike, dst: OutputArrayLike): void;
  /**
   * computes per-element maximum of two arrays (dst = max(src1, src2))
   * @param src1 First source array
   * @param src2 Second source array
   * @param dst Destination array
   */
  max(src1: Mat, src2: Mat, dst: Mat): void;
  /**
   * computes per-element maximum of array and scalar (dst = max(src1, src2))
   * @param src1 First source array
   * @param src2 Second source array
   * @param dst Destination array
   */
  max(src1: Mat, src2: number, dst: Mat): void;
  /**
   * computes square root of each matrix element (dst = src**0.5)
   * @param src The source floating-point array
   * @param dst The destination array; will have the same size and the same type as src
   */
  sqrt(src: InputArrayLike, dst: OutputArrayLike): void;
  /**
   * raises the input matrix elements to the specified power (b = a**power)
   * @param src The source array
   * @param power The exponent of power
   * @param dst The destination array; will have the same size and the same type as src
   */
  pow(src: InputArrayLike, power: number, dst: OutputArrayLike): void;
  /**
   * computes exponent of each matrix element (dst = e**src)
   * @param src The source array
   * @param dst The destination array; will have the same size and same type as src
   */
  exp(src: InputArrayLike, dst: OutputArrayLike): void;
  /**
   * computes natural logarithm of absolute value of each matrix element: dst = log(abs(src))
   * @param src The source array
   * @param dst The destination array; will have the same size and same type as src
   */
  log(src: InputArrayLike, dst: OutputArrayLike): void;
  /**
   * Calculates x and y coordinates of 2D vectors from their magnitude and angle
   * @param magnitude input floating-point array of magnitudes of 2D vectors; it can be an empty matrix(=Mat())
   * @param angle input floating-point array of angles of 2D vectors
   * @param x output array of x-coordinates of 2D vectors; it has the same size and type as angle
   * @param y output array of y-coordinates of 2D vectors; it has the same size and type as angle
   * @param angleInDegrees when true, the input angles are measured in degrees, otherwise
   */
  polarToCart(
    magnitude: InputArrayLike,
    angle: InputArrayLike,
    x: OutputArrayLike,
    y: OutputArrayLike,
    angleInDegrees?: boolean
  ): void;
  /**
   * Calculates the magnitude and angle of 2D vectors
   * @param x array of x-coordinates; this must be a single-precision or double-precision floating-point
   * @param y array of y-coordinates, that must have the same size and same type as x
   * @param magnitude output array of magnitudes of the same size and type as x
   * @param angle output array of angles that has the same size and type as x
   * @param angleInDegrees a flag, indicating whether the angles are measured in radians(which is by default)
   */
  cartToPolar(
    x: InputArrayLike,
    y: InputArrayLike,
    magnitude: OutputArrayLike,
    angle: OutputArrayLike,
    angleInDegrees?: boolean
  ): void;
  /**
   * Calculates the rotation angle of 2D vectors
   * @param x input floating-point array of x-coordinates of 2D vectors
   * @param y input array of y-coordinates of 2D vectors
   * @param angle output array of vector angles; it has the same size and same type as x
   * @param angleInDegrees when true, the function calculates the angle in degrees, otherwise
   */
  phase(
    x: InputArrayLike,
    y: InputArrayLike,
    angle: OutputArrayLike,
    angleInDegrees?: boolean
  ): void;
  /**
   * Calculates the magnitude of 2D vectors
   * @param x floating-point array of x-coordinates of the vectors
   * @param y floating-point array of y-coordinates of the vectors; it must have the same size as x
   * @param magnitude output array of the same size and type as x
   */
  magnitude(x: InputArrayLike, y: InputArrayLike, magnitude: OutputArrayLike): void;
  /**
   * checks that each matrix element is within the specified range
   * @param src The array to check
   * @param quiet The flag indicating whether the functions quietly return false when the array elements
   */
  checkRange(src: InputArrayLike, quiet?: boolean): boolean;
  /**
   * checks that each matrix element is within the specified range
   * @param src The array to check
   * @param quiet The flag indicating whether the functions quietly return false when the array elements
   * @param pos The optional output parameter, where the position of the first outlier is stored
   * @param minVal The inclusive lower boundary of valid values range
   * @param maxVal The exclusive upper boundary of valid values range
   */
  checkRange(
    src: InputArrayLike,
    quiet: boolean,
    pos: HostOut<Point>,
    minVal?: number,
    maxVal?: number
  ): boolean;
  /**
   * converts NaN's to the given number
   * @param a Parameter `a`
   * @param val Value
   */
  patchNaNs(a: InputOutputArrayLike, val?: number): void;
  /**
   * implements generalized matrix product algorithm GEMM from BLAS
   * @param src1 First source array
   * @param src2 Second source array
   * @param alpha Scale factor
   * @param src3 Src3
   * @param gamma Scalar added to sum
   * @param dst Destination array
   * @param flags Operation flags
   */
  gemm(
    src1: InputArrayLike,
    src2: InputArrayLike,
    alpha: number,
    src3: InputArrayLike,
    gamma: number,
    dst: OutputArrayLike,
    flags?: GemmFlags
  ): void;
  /**
   * multiplies matrix by its transposition from the left or from the right
   * @param src The source matrix
   * @param dst The destination square matrix
   * @param aTa Specifies the multiplication ordering; see the description below
   * @param delta The optional delta matrix, subtracted from src before the multiplication
   * @param scale The optional scale factor for the matrix product
   * @param dtype When it’s negative, the destination matrix will have the same type as src
   */
  mulTransposed(
    src: InputArrayLike,
    dst: OutputArrayLike,
    aTa: boolean,
    delta?: InputArrayLike | null,
    scale?: number,
    dtype?: number
  ): void;
  /**
   * transposes the matrix
   * @param src The source array
   * @param dst The destination array of the same type as src
   */
  transpose(src: InputArrayLike, dst: OutputArrayLike): void;
  /**
   * performs affine transformation of each element of multi-channel input matrix
   * @param src The source array; must have as many channels (1 to 4) as mtx.cols or mtx.cols-1
   * @param dst The destination array; will have the same size and depth as src and as many channels
   * @param m The transformation matrix
   */
  transform(src: InputArrayLike, dst: OutputArrayLike, m: InputArrayLike): void;
  /**
   * performs perspective transformation of each element of multi-channel input matrix
   * @param src The source two-channel or three-channel floating-point array
   * @param dst The destination array; it will have the same size and same type as src
   * @param m 3x3 or 4x4 transformation matrix
   */
  perspectiveTransform(src: InputArrayLike, dst: OutputArrayLike, m: InputArrayLike): void;
  /**
   * performs perspective transformation of each element of multi-channel input matrix
   * @param src The source two-channel or three-channel floating-point array
   * @param m 3x3 or 4x4 transformation matrix
   */
  perspectiveTransform(src: ClrEnumerable<Point2f>, m: Mat): ClrArray<Point2f>;
  /**
   * performs perspective transformation of each element of multi-channel input matrix
   * @param src The source two-channel or three-channel floating-point array
   * @param m 3x3 or 4x4 transformation matrix
   */
  perspectiveTransform(src: ClrEnumerable<Point2d>, m: Mat): ClrArray<Point2d>;
  /**
   * performs perspective transformation of each element of multi-channel input matrix
   * @param src The source two-channel or three-channel floating-point array
   * @param m 3x3 or 4x4 transformation matrix
   */
  perspectiveTransform(src: ClrEnumerable<Point3f>, m: Mat): ClrArray<Point3f>;
  /**
   * performs perspective transformation of each element of multi-channel input matrix
   * @param src The source two-channel or three-channel floating-point array
   * @param m 3x3 or 4x4 transformation matrix
   */
  perspectiveTransform(src: ClrEnumerable<Point3d>, m: Mat): ClrArray<Point3d>;
  /**
   * extends the symmetrical matrix from the lower half or from the upper half
   * @param mtx Input-output floating-point square matrix
   * @param lowerToUpper If true, the lower half is copied to the upper half
   */
  completeSymm(mtx: InputOutputArrayLike, lowerToUpper?: boolean): void;
  /**
   * initializes scaled identity matrix
   * @param mtx The matrix to initialize (not necessarily square)
   * @param s The value to assign to the diagonal elements
   */
  setIdentity(mtx: InputOutputArrayLike, s?: Scalar | null): void;
  /**
   * computes determinant of a square matrix
   * @param mtx The input matrix; must have CV_32FC1 or CV_64FC1 type and square size
   */
  determinant(mtx: InputArrayLike): number;
  /**
   * computes trace of a matrix
   * @param mtx The source matrix
   */
  trace(mtx: InputArrayLike): Scalar;
  /**
   * computes inverse or pseudo-inverse matrix
   * @param src The source floating-point MxN matrix
   * @param dst The destination matrix; will have NxM size and the same type as src
   * @param flags The inversion method
   */
  invert(src: InputArrayLike, dst: OutputArrayLike, flags?: DecompTypes): number;
  /**
   * solves linear system or a least-square problem
   * @param src1 First source array
   * @param src2 Second source array
   * @param dst Destination array
   * @param flags Operation flags
   */
  solve(
    src1: InputArrayLike,
    src2: InputArrayLike,
    dst: OutputArrayLike,
    flags?: DecompTypes
  ): boolean;
  /**
   * Solve given (non-integer) linear programming problem using the Simplex Algorithm (Simplex Method)
   * @param func This row-vector corresponds to `c` in the LP problem formulation (see above)
   * @param constr `m`-by-`n+1` matrix, whose rightmost column corresponds to `b` in formulation above
   * @param z The solution will be returned here as a column-vector
   */
  solveLP(func: InputArrayLike, constr: InputArrayLike, z: OutputArrayLike): SolveLPResult;
  /**
   * sorts independently each matrix row or each matrix column
   * @param src The source single-channel array
   * @param dst The destination array of the same size and the same type as src
   * @param flags The operation flags, a combination of the SortFlag values
   */
  sort(src: InputArrayLike, dst: OutputArrayLike, flags: SortFlags): void;
  /**
   * sorts independently each matrix row or each matrix column
   * @param src The source single-channel array
   * @param dst The destination integer array of the same size as src
   * @param flags The operation flags, a combination of SortFlag values
   */
  sortIdx(src: InputArrayLike, dst: OutputArrayLike, flags: SortFlags): void;
  /**
   * finds real roots of a cubic polynomial
   * @param coeffs The equation coefficients, an array of 3 or 4 elements
   * @param roots The destination array of real roots which will have 1 or 3 elements
   */
  solveCubic(coeffs: InputArrayLike, roots: OutputArrayLike): number;
  /**
   * finds real and complex roots of a polynomial
   * @param coeffs The array of polynomial coefficients
   * @param roots The destination (complex) array of roots
   * @param maxIters The maximum number of iterations the algorithm does
   */
  solvePoly(coeffs: InputArrayLike, roots: OutputArrayLike, maxIters?: number): number;
  /**
   * Computes eigenvalues and eigenvectors of a symmetric matrix
   * @param src The input matrix; must have CV_32FC1 or CV_64FC1 type
   * @param eigenvalues The output vector of eigenvalues of the same type as src
   * @param eigenvectors The output matrix of eigenvectors; It will have the same size and the same type as src
   */
  eigen(src: InputArrayLike, eigenvalues: OutputArrayLike, eigenvectors: OutputArrayLike): boolean;
  /**
   * Calculates eigenvalues and eigenvectors of a non-symmetric matrix (real eigenvalues only)
   * @param src input matrix (CV_32FC1 or CV_64FC1 type)
   * @param eigenvalues output vector of eigenvalues (type is the same type as src)
   * @param eigenvectors output matrix of eigenvectors (type is the same type as src)
   */
  eigenNonSymmetric(
    src: InputArrayLike,
    eigenvalues: OutputArrayLike,
    eigenvectors: OutputArrayLike
  ): void;
  /**
   * computes covariation matrix of a set of samples
   * @param samples samples stored as separate matrices
   * @param covar output covariance matrix of the type ctype and square size
   * @param mean input or output (depending on the flags) array as the average value of the input vectors
   * @param flags operation flags as a combination of CovarFlags
   * @param ctype type of the matrixl; it equals 'CV_64F' by default
   */
  calcCovarMatrix(
    samples: ClrArray<Mat>,
    covar: Mat,
    mean: Mat,
    flags: CovarFlags,
    ctype?: MatTypeLike | null
  ): void;
  /**
   * computes covariation matrix of a set of samples
   * @param samples samples stored as rows/columns of a single matrix
   * @param covar output covariance matrix of the type ctype and square size
   * @param mean input or output (depending on the flags) array as the average value of the input vectors
   * @param flags operation flags as a combination of CovarFlags
   * @param ctype type of the matrixl; it equals 'CV_64F' by default
   */
  calcCovarMatrix(
    samples: InputArrayLike,
    covar: OutputArrayLike,
    mean: InputOutputArrayLike,
    flags: CovarFlags,
    ctype?: MatTypeLike | null
  ): void;
  /**
   * PCA of the supplied dataset
   * @param data input samples stored as the matrix rows or as the matrix columns
   * @param mean optional mean value; if the matrix is empty (noArray())
   * @param eigenvectors eigenvectors of the covariation matrix
   * @param maxComponents maximum number of components that PCA should retain; by default
   */
  pcaCompute(
    data: InputArrayLike,
    mean: InputOutputArrayLike,
    eigenvectors: OutputArrayLike,
    maxComponents?: number
  ): void;
  /**
   * PCA of the supplied dataset
   * @param data input samples stored as the matrix rows or as the matrix columns
   * @param mean optional mean value; if the matrix is empty (noArray())
   * @param eigenvectors eigenvectors of the covariation matrix
   * @param eigenvalues eigenvalues of the covariation matrix
   * @param maxComponents maximum number of components that PCA should retain; by default
   */
  pcaCompute(
    data: InputArrayLike,
    mean: InputOutputArrayLike,
    eigenvectors: OutputArrayLike,
    eigenvalues: OutputArrayLike,
    maxComponents?: number
  ): void;
  /**
   * PCA of the supplied dataset
   * @param data input samples stored as the matrix rows or as the matrix columns
   * @param mean optional mean value; if the matrix is empty (noArray())
   * @param eigenvectors eigenvectors of the covariation matrix
   * @param retainedVariance Percentage of variance that PCA should retain
   */
  pcaComputeVar(
    data: InputArrayLike,
    mean: InputOutputArrayLike,
    eigenvectors: OutputArrayLike,
    retainedVariance: number
  ): void;
  /**
   * PCA of the supplied dataset
   * @param data input samples stored as the matrix rows or as the matrix columns
   * @param mean optional mean value; if the matrix is empty (noArray())
   * @param eigenvectors eigenvectors of the covariation matrix
   * @param eigenvalues eigenvalues of the covariation matrix
   * @param retainedVariance Percentage of variance that PCA should retain
   */
  pcaComputeVar(
    data: InputArrayLike,
    mean: InputOutputArrayLike,
    eigenvectors: OutputArrayLike,
    eigenvalues: OutputArrayLike,
    retainedVariance: number
  ): void;
  /**
   * Projects vector(s) to the principal component subspace
   * @param data input samples stored as the matrix rows or as the matrix columns
   * @param mean optional mean value; if the matrix is empty (noArray())
   * @param eigenvectors eigenvectors of the covariation matrix
   * @param result output vectors
   */
  pcaProject(
    data: InputArrayLike,
    mean: InputArrayLike,
    eigenvectors: InputArrayLike,
    result: OutputArrayLike
  ): void;
  /**
   * Reconstructs vectors from their PC projections
   * @param data input samples stored as the matrix rows or as the matrix columns
   * @param mean optional mean value; if the matrix is empty (noArray())
   * @param eigenvectors eigenvectors of the covariation matrix
   * @param result output vectors
   */
  pcaBackProject(
    data: InputArrayLike,
    mean: InputArrayLike,
    eigenvectors: InputArrayLike,
    result: OutputArrayLike
  ): void;
  /**
   * decomposes matrix and stores the results to user-provided matrices
   * @param src decomposed matrix
   * @param w calculated singular values
   * @param u calculated left singular vectors
   * @param vt transposed matrix of right singular vectors
   * @param flags peration flags - see SVD::Flags
   */
  svDecomp(
    src: InputArrayLike,
    w: OutputArrayLike,
    u: OutputArrayLike,
    vt: OutputArrayLike,
    flags?: SVD_Flags
  ): void;
  /**
   * performs back substitution for the previously computed SVD
   * @param w calculated singular values
   * @param u calculated left singular vectors
   * @param vt transposed matrix of right singular vectors
   * @param rhs right-hand side of a linear system (u*w*v')*dst = rhs to be solved
   * @param dst output
   */
  svBackSubst(
    w: InputArrayLike,
    u: InputArrayLike,
    vt: InputArrayLike,
    rhs: InputArrayLike,
    dst: OutputArrayLike
  ): void;
  /**
   * Calculates the Mahalanobis distance between two vectors
   * @param v1 first 1D input vector
   * @param v2 second 1D input vector
   * @param icovar inverse covariance matrix
   */
  mahalanobis(v1: InputArrayLike, v2: InputArrayLike, icovar: InputArrayLike): number;
  /**
   * Performs a forward Discrete Fourier transform of 1D or 2D floating-point array
   * @param src The source array, real or complex
   * @param dst The destination array, which size and type depends on the flags
   * @param flags Transformation flags, a combination of the DftFlag2 values
   * @param nonzeroRows When the parameter != 0, the function assumes that only the first nonzeroRows rows of
   */
  dft(src: InputArrayLike, dst: OutputArrayLike, flags?: DftFlags, nonzeroRows?: number): void;
  /**
   * Performs an inverse Discrete Fourier transform of 1D or 2D floating-point array
   * @param src The source array, real or complex
   * @param dst The destination array, which size and type depends on the flags
   * @param flags Transformation flags, a combination of the DftFlag2 values
   * @param nonzeroRows When the parameter != 0, the function assumes that only the first nonzeroRows rows of
   */
  idft(src: InputArrayLike, dst: OutputArrayLike, flags?: DftFlags, nonzeroRows?: number): void;
  /**
   * Performs forward or inverse 1D or 2D Discrete Cosine Transformation
   * @param src The source floating-point array
   * @param dst The destination array; will have the same size and same type as src
   * @param flags Transformation flags, a combination of DctFlag2 values
   */
  dct(src: InputArrayLike, dst: OutputArrayLike, flags?: DctFlags): void;
  /**
   * Performs inverse 1D or 2D Discrete Cosine Transformation
   * @param src The source floating-point array
   * @param dst The destination array; will have the same size and same type as src
   * @param flags Transformation flags, a combination of DctFlag2 values
   */
  idct(src: InputArrayLike, dst: OutputArrayLike, flags?: DctFlags): void;
  /**
   * Performs the per-element multiplication of two Fourier spectrums
   * @param a first input array
   * @param b second input array of the same size and type as src1
   * @param c output array of the same size and type as src1
   * @param flags operation flags; currently, the only supported flag is cv::DFT_ROWS
   * @param conjB optional flag that conjugates the second input array before the multiplication
   */
  mulSpectrums(
    a: InputArrayLike,
    b: InputArrayLike,
    c: OutputArrayLike,
    flags: DftFlags,
    conjB?: boolean
  ): void;
  /**
   * Returns the optimal DFT size for a given vector size
   * @param vecSize vector size
   */
  getOptimalDFTSize(vecSize: number): number;
  /** Returns the thread-local Random number generator */
  getTheRNG(): RNG;
  /**
   * Sets the thread-local Random number generator
   * @param state State
   */
  setTheRNG(state: number): RNG;
  /**
   * fills array with uniformly-distributed random numbers from the range [low, high)
   * @param dst The output array of random numbers
   * @param low The inclusive lower boundary of the generated random numbers
   * @param high The exclusive upper boundary of the generated random numbers
   */
  randu(dst: InputOutputArrayLike, low: InputArrayLike, high: InputArrayLike): void;
  /**
   * fills array with uniformly-distributed random numbers from the range [low, high)
   * @param dst The output array of random numbers
   * @param low The inclusive lower boundary of the generated random numbers
   * @param high The exclusive upper boundary of the generated random numbers
   */
  randu(dst: InputOutputArrayLike, low: Scalar, high: Scalar): void;
  /**
   * fills array with normally-distributed random numbers with the specified mean and the standard deviation
   * @param dst The output array of random numbers
   * @param mean The mean value (expectation) of the generated random numbers
   * @param stddev The standard deviation of the generated random numbers
   */
  randn(dst: InputOutputArrayLike, mean: InputArrayLike, stddev: InputArrayLike): void;
  /**
   * fills array with normally-distributed random numbers with the specified mean and the standard deviation
   * @param dst The output array of random numbers
   * @param mean The mean value (expectation) of the generated random numbers
   * @param stddev The standard deviation of the generated random numbers
   */
  randn(dst: InputOutputArrayLike, mean: Scalar, stddev: Scalar): void;
  /**
   * shuffles the input array elements
   * @param dst The input/output numerical 1D array
   * @param iterFactor The scale factor that determines the number of random swap operations
   */
  randShuffle(dst: InputOutputArrayLike, iterFactor: number): void;
  /**
   * shuffles the input array elements
   * @param dst The input/output numerical 1D array
   * @param iterFactor The scale factor that determines the number of random swap operations
   * @param rng The optional random number generator used for shuffling
   */
  randShuffle(dst: InputOutputArrayLike, iterFactor: number, rng: HostRef<RNG>): void;
  /**
   * Finds centers of clusters and groups input samples around the clusters
   * @param data Data for clustering
   * @param k Number of clusters to split the set
   * @param bestLabels Input/output integer array that stores the cluster indices for every sample
   * @param criteria The algorithm termination criteria, that is
   * @param attempts Flag to specify the number of times the algorithm is executed using different initial
   * @param flags Flag that can take values of cv::KmeansFlags
   * @param centers Output matrix of the cluster centers, one row per each cluster center
   */
  kmeans(
    data: InputArrayLike,
    k: number,
    bestLabels: InputOutputArrayLike,
    criteria: TermCriteria,
    attempts: number,
    flags: KMeansFlags,
    centers?: OutputArrayLike | null
  ): number;
  /**
   * computes the angle in degrees (0..360) of the vector (x,y)
   * @param y Y coordinate
   * @param x X coordinate
   */
  fastAtan2(y: number, x: number): number;
  /**
   * computes cube root of the argument
   * @param val Value
   */
  cubeRoot(val: number): number;
  /**
   * OpenCV will try to set the number of threads for the next parallel region
   * @param nThreads Number of threads used by OpenCV
   */
  setNumThreads(nThreads: number): void;
  /** Returns the number of threads used by OpenCV for parallel regions */
  getNumThreads(): number;
  /** Returns the index of the currently executed thread within the current parallel region */
  getThreadNum(): number;
  /** Returns full configuration time cmake output */
  getBuildInformation(): string;
  /** Returns library version string */
  getVersionString(): string | null;
  /** Returns major library version */
  getVersionMajor(): number;
  /** Returns minor library version */
  getVersionMinor(): number;
  /** Returns revision field of the library version */
  getVersionRevision(): number;
  /** Returns the number of ticks */
  getTickCount(): number;
  /** Returns the number of ticks per second */
  getTickFrequency(): number;
  /** Returns the number of CPU ticks */
  getCpuTickCount(): number;
  /**
   * Returns true if the specified feature is supported by the host hardware
   * @param feature The feature of interest, one of cv::CpuFeatures
   */
  checkHardwareSupport(feature: CpuFeatures): boolean;
  /**
   * Returns feature name by ID
   * @param feature Feature
   */
  getHardwareFeatureName(feature: CpuFeatures): string;
  /** Returns list of CPU features enabled during compilation */
  getCpuFeaturesLine(): string;
  /** Returns the number of logical CPUs available for the process */
  getNumberOfCpus(): number;
  /**
   * Turns on/off available optimization
   * @param onoff Onoff
   */
  setUseOptimized(onoff: boolean): void;
  /** Returns the current optimization status */
  useOptimized(): boolean;
  /**
   * Aligns buffer size by the certain number of bytes This small inline function aligns a buffer size by
   * @param sz Size
   * @param n Count
   */
  alignSize(sz: number, n: number): number;
  /**
   * Sets/resets the break-on-error mode
   * @param flag Flag
   */
  setBreakOnError(flag: boolean): boolean;
  /**
   * @param mtx Mtx
   * @param format Format
   */
  format(mtx: InputArrayLike, format?: FormatType): string;
  /**
   * Set global logging level
   * @param logLevel logging level
   */
  setLogLevel(logLevel: LogLevel): LogLevel;
  /** Get global logging level */
  getLogLevel(): LogLevel;
  /**
   * Computes absolute value of each matrix element
   * @param src matrix
   */
  abs(src: Mat): MatExpr;
  /**
   * Computes absolute value of each matrix element
   * @param src matrix expression
   */
  abs(src: MatExpr): MatExpr;
  /**
   * Splits an element set into equivalency classes
   * @param vec Set of elements stored as a vector
   * @param labels Output vector of labels
   * @param predicate Equivalence predicate (a boolean function of two arguments)
   */
  partition<T>(
    vec: ClrEnumerable<T>,
    labels: HostOut<ClrArray<number>>,
    predicate: Cv2_PartitionPredicate<T>
  ): number;
  /**
   * Splits an element set into equivalency classes
   * @param type Target host type
   * @param vec Set of elements stored as a vector
   * @param labels Output vector of labels
   * @param predicate Equivalence predicate (a boolean function of two arguments)
   */
  partition<T>(
    type: HostType<T>,
    vec: ClrEnumerable<T>,
    labels: HostOut<ClrArray<number>>,
    predicate: Cv2_PartitionPredicate<T>
  ): number;
  /**
   * Detects corners using the FAST algorithm
   * @param image grayscale image where keypoints (corners) are detected
   * @param threshold threshold on difference between intensity of the central pixel and pixels of a circle
   * @param nonmaxSupression if true, non-maximum suppression is applied to detected corners (keypoints)
   */
  fast(image: InputArrayLike, threshold: number, nonmaxSupression?: boolean): ClrArray<KeyPoint>;
  /**
   * Detects corners using the FAST algorithm
   * @param image grayscale image where keypoints (corners) are detected
   * @param threshold threshold on difference between intensity of the central pixel and pixels of a circle
   * @param nonmaxSupression if true, non-maximum suppression is applied to detected corners (keypoints)
   * @param type one of the three neighborhoods as defined in the paper
   */
  fast(
    image: InputArrayLike,
    threshold: number,
    nonmaxSupression: boolean,
    type: FASTType
  ): ClrArray<KeyPoint>;
  /**
   * Detects corners using the AGAST algorithm
   * @param image grayscale image where keypoints (corners) are detected
   * @param threshold threshold on difference between intensity of the central pixel and pixels of a circle
   * @param nonmaxSuppression if true, non-maximum suppression is applied to detected corners (keypoints)
   * @param type one of the four neighborhoods as defined in the paper
   */
  agast(
    image: InputArrayLike,
    threshold: number,
    nonmaxSuppression: boolean,
    type: AgastFeatureDetector_DetectorType
  ): ClrArray<KeyPoint>;
  /**
   * Draw keypoints
   * @param image Source image
   * @param keypoints Keypoints from the source image
   * @param outImage Output image
   * @param color Color of keypoints
   * @param flags Flags setting drawing features
   */
  drawKeypoints(
    image: InputArrayLike,
    keypoints: ClrEnumerable<KeyPoint>,
    outImage: InputOutputArrayLike,
    color?: Scalar | null,
    flags?: DrawMatchesFlags
  ): void;
  /**
   * Draws the found matches of keypoints from two images
   * @param img1 First source image
   * @param keypoints1 Keypoints from the first source image
   * @param img2 Second source image
   * @param keypoints2 Keypoints from the second source image
   * @param matches1To2 Matches from the first image to the second one
   * @param outImg Output image
   * @param matchColor Color of matches (lines and connected keypoints)
   * @param singlePointColor Color of single keypoints (circles), which means that keypoints do not have the matches
   * @param matchesMask Mask determining which matches are drawn
   * @param flags Flags setting drawing features
   */
  drawMatches(
    img1: Mat,
    keypoints1: ClrEnumerable<KeyPoint>,
    img2: Mat,
    keypoints2: ClrEnumerable<KeyPoint>,
    matches1To2: ClrEnumerable<DMatch>,
    outImg: Mat,
    matchColor?: Scalar | null,
    singlePointColor?: Scalar | null,
    matchesMask?: ClrEnumerable<number> | null,
    flags?: DrawMatchesFlags
  ): void;
  /**
   * Draws the found matches of keypoints from two images
   * @param img1 First source image
   * @param keypoints1 Keypoints from the first source image
   * @param img2 Second source image
   * @param keypoints2 Keypoints from the second source image
   * @param matches1To2 Matches from the first image to the second one
   * @param outImg Output image
   * @param matchColor Color of matches (lines and connected keypoints)
   * @param singlePointColor Color of single keypoints (circles), which means that keypoints do not have the matches
   * @param matchesMask Mask determining which matches are drawn
   * @param flags Flags setting drawing features
   */
  drawMatchesKnn(
    img1: Mat,
    keypoints1: ClrEnumerable<KeyPoint>,
    img2: Mat,
    keypoints2: ClrEnumerable<KeyPoint>,
    matches1To2: ClrEnumerable<ClrEnumerable<DMatch>>,
    outImg: Mat,
    matchColor?: Scalar | null,
    singlePointColor?: Scalar | null,
    matchesMask?: ClrEnumerable<ClrEnumerable<number>> | null,
    flags?: DrawMatchesFlags
  ): void;
  /**
   * @param img1 First input image
   * @param img2 Second input image
   * @param h1to2 H1to2
   * @param keypoints1 Keypoints1
   * @param keypoints2 Keypoints2
   * @param repeatability Repeatability
   * @param correspCount Corresp count
   */
  evaluateFeatureDetector(
    img1: Mat,
    img2: Mat,
    h1to2: Mat,
    keypoints1: HostRef<ClrArray<KeyPoint>>,
    keypoints2: HostRef<ClrArray<KeyPoint>>,
    repeatability: HostOut<number>,
    correspCount: HostOut<number>
  ): void;
  /**
   * @param matches1to2 Matches1to2
   * @param correctMatches1to2Mask Correct matches1to2 mask
   */
  computeRecallPrecisionCurve(
    matches1to2: ClrArray<ClrArray<DMatch>>,
    correctMatches1to2Mask: ClrArray<ClrArray<number>>
  ): ClrArray<Point2f>;
  /**
   * @param recallPrecisionCurve Recall precision curve
   * @param lPrecision L precision
   */
  getRecall(recallPrecisionCurve: ClrEnumerable<Point2f>, lPrecision: number): number;
  /**
   * @param recallPrecisionCurve Recall precision curve
   * @param lPrecision L precision
   */
  getNearestPoint(recallPrecisionCurve: ClrEnumerable<Point2f>, lPrecision: number): number;
  /**
   * Creates a window
   * @param winName Name of the window in the window caption that may be used as a window identifier
   * @param flags Flags of the window
   */
  namedWindow(winName: string, flags?: WindowFlags): void;
  /**
   * Destroys the specified window
   * @param winName Window name
   */
  destroyWindow(winName: string): void;
  /** Destroys all of the HighGUI windows */
  destroyAllWindows(): void;
  startWindowThread(): number;
  /**
   * Waits for a pressed key
   * @param delay Delay in milliseconds
   */
  waitKeyEx(delay?: number): number;
  /**
   * Waits for a pressed key
   * @param delay Delay in milliseconds
   */
  waitKey(delay?: number): number;
  /**
   * Displays the image in the specified window
   * @param winName Name of the window
   * @param mat Image to be shown
   */
  imShow(winName: string, mat: Mat): void;
  /**
   * Resizes window to the specified size
   * @param winName Window name
   * @param width The new window width
   * @param height The new window height
   */
  resizeWindow(winName: string, width: number, height: number): void;
  /**
   * Resizes window to the specified size
   * @param winName Window name
   * @param size The new window size
   */
  resizeWindow(winName: string, size: Size): void;
  /**
   * Moves window to the specified position
   * @param winName Window name
   * @param x The new x-coordinate of the window
   * @param y The new y-coordinate of the window
   */
  moveWindow(winName: string, x: number, y: number): void;
  /**
   * Changes parameters of a window dynamically
   * @param winName Name of the window
   * @param propId Window property to retrieve
   * @param propValue New value of the window property
   */
  setWindowProperty(winName: string, propId: WindowPropertyFlags, propValue: number): void;
  /**
   * Updates window title
   * @param winName Name of the window
   * @param title New title
   */
  setWindowTitle(winName: string, title: string): void;
  /**
   * Provides parameters of a window
   * @param winName Name of the window
   * @param propId Window property to retrieve
   */
  getWindowProperty(winName: string, propId: WindowPropertyFlags): number;
  /**
   * Provides rectangle of image in the window
   * @param winName Name of the window
   */
  getWindowImageRect(winName: string): Rect;
  /**
   * Gets the mouse-wheel motion delta
   * @param flags The mouse callback flags parameter
   */
  getMouseWheelDelta(flags: MouseEventFlags): number;
  /**
   * Selects ROI on the given image
   * @param windowName name of the window where selection process will be shown
   * @param img image to select a ROI
   * @param showCrosshair if true crosshair of selection rectangle will be shown
   * @param fromCenter if true center of selection will match initial mouse position
   */
  selectROI(
    windowName: string,
    img: InputArrayLike,
    showCrosshair?: boolean,
    fromCenter?: boolean
  ): Rect;
  /**
   * Selects ROI on the given image
   * @param img image to select a ROI
   * @param showCrosshair if true crosshair of selection rectangle will be shown
   * @param fromCenter if true center of selection will match initial mouse position
   */
  selectROI(img: InputArrayLike, showCrosshair?: boolean, fromCenter?: boolean): Rect;
  /**
   * Selects ROIs on the given image
   * @param windowName name of the window where selection process will be shown
   * @param img image to select a ROI
   * @param showCrosshair if true crosshair of selection rectangle will be shown
   * @param fromCenter if true center of selection will match initial mouse position
   */
  selectROIs(
    windowName: string,
    img: InputArrayLike,
    showCrosshair?: boolean,
    fromCenter?: boolean
  ): ClrArray<Rect>;
  /**
   * Returns the trackbar position
   * @param trackbarName Name of the trackbar
   * @param winName Name of the window that is the parent of the trackbar
   */
  getTrackbarPos(trackbarName: string, winName: string): number;
  /**
   * Sets the trackbar position
   * @param trackbarName Name of the trackbar
   * @param winName Name of the window that is the parent of trackbar
   * @param pos New position
   */
  setTrackbarPos(trackbarName: string, winName: string, pos: number): void;
  /**
   * Sets the trackbar maximum position
   * @param trackbarName Name of the trackbar
   * @param winName Name of the window that is the parent of trackbar
   * @param maxVal New maximum position
   */
  setTrackbarMax(trackbarName: string, winName: string, maxVal: number): void;
  /**
   * Sets the trackbar minimum position
   * @param trackbarName Name of the trackbar
   * @param winName Name of the window that is the parent of trackbar
   * @param minVal New minimum position
   */
  setTrackbarMin(trackbarName: string, winName: string, minVal: number): void;
  /**
   * Loads an image from a file
   * @param fileName Name of file to be loaded
   * @param flags Specifies color type of the loaded image
   */
  imRead(fileName: string, flags?: ImreadModes): Mat;
  /**
   * Loads a multi-page image from a file
   * @param filename Name of file to be loaded
   * @param mats A vector of Mat objects holding each page, if more than one
   * @param flags Flag that can take values of `cv::ImreadModes`, default with IMREAD_ANYCOLOR
   */
  imReadMulti(filename: string, mats: HostOut<ClrArray<Mat>>, flags?: ImreadModes): boolean;
  /**
   * Saves an image to a specified file
   * @param fileName Name of the file
   * @param img Image to be saved
   * @param prms Format-specific save parameters encoded as pairs
   */
  imWrite(fileName: string, img: Mat, prms?: ClrArray<number> | null): boolean;
  /**
   * Saves an image to a specified file
   * @param fileName Name of the file
   * @param img Image to be saved
   * @param prms Format-specific save parameters encoded as pairs
   */
  imWrite(fileName: string, img: Mat, ...prms: ImageEncodingParam[]): boolean;
  /**
   * Saves an image to a specified file
   * @param fileName Name of the file
   * @param img Image to be saved
   * @param prms Format-specific save parameters encoded as pairs
   */
  imWrite(fileName: string, img: Mat, prms: ClrArray<ImageEncodingParam>): boolean;
  /**
   * Saves an image to a specified file
   * @param fileName Name of the file
   * @param img Image to be saved
   * @param prms Format-specific save parameters encoded as pairs
   */
  imWrite(fileName: string, img: ClrEnumerable<Mat>, prms?: ClrArray<number> | null): boolean;
  /**
   * Saves an image to a specified file
   * @param fileName Name of the file
   * @param img Image to be saved
   * @param prms Format-specific save parameters encoded as pairs
   */
  imWrite(fileName: string, img: ClrEnumerable<Mat>, ...prms: ImageEncodingParam[]): boolean;
  /**
   * Saves an image to a specified file
   * @param fileName Name of the file
   * @param img Image to be saved
   * @param prms Format-specific save parameters encoded as pairs
   */
  imWrite(fileName: string, img: ClrEnumerable<Mat>, prms: ClrArray<ImageEncodingParam>): boolean;
  /**
   * Reads image from the specified buffer in memory
   * @param buf The input array of vector of bytes
   * @param flags The same flags as in imread
   */
  imDecode(buf: Mat, flags: ImreadModes): Mat;
  /**
   * Reads image from the specified buffer in memory
   * @param buf The input array of vector of bytes
   * @param flags The same flags as in imread
   */
  imDecode(buf: InputArrayLike, flags: ImreadModes): Mat;
  /**
   * Reads image from the specified buffer in memory
   * @param buf The input array of vector of bytes
   * @param flags The same flags as in imread
   */
  imDecode(buf: ClrArray<number>, flags: ImreadModes): Mat;
  /**
   * Compresses the image and stores it in the memory buffer
   * @param ext The file extension that defines the output format
   * @param img The image to be written
   * @param buf Output buffer resized to fit the compressed image
   * @param prms Format-specific parameters
   */
  imEncode(
    ext: string,
    img: InputArrayLike,
    buf: HostOut<ClrArray<number>>,
    prms?: ClrArray<number> | null
  ): boolean;
  /**
   * Compresses the image and stores it in the memory buffer
   * @param ext The file extension that defines the output format
   * @param img The image to be written
   * @param buf Output buffer resized to fit the compressed image
   * @param prms Format-specific parameters
   */
  imEncode(
    ext: string,
    img: InputArrayLike,
    buf: HostOut<ClrArray<number>>,
    ...prms: ImageEncodingParam[]
  ): void;
  /**
   * Compresses the image and stores it in the memory buffer
   * @param ext The file extension that defines the output format
   * @param img The image to be written
   * @param buf Output buffer resized to fit the compressed image
   * @param prms Format-specific parameters
   */
  imEncode(
    ext: string,
    img: InputArrayLike,
    buf: HostOut<ClrArray<number>>,
    prms: ClrArray<ImageEncodingParam>
  ): void;
  /**
   * @param fileName File path
   */
  haveImageReader(fileName: string): boolean;
  /**
   * @param fileName File path
   */
  haveImageWriter(fileName: string): boolean;
  /**
   * Returns Gaussian filter coefficients
   * @param ksize Aperture size
   * @param sigma Gaussian standard deviation
   * @param ktype Type of filter coefficients
   */
  getGaussianKernel(ksize: number, sigma: number, ktype?: MatTypeLike | null): Mat | null;
  /**
   * Returns filter coefficients for computing spatial image derivatives
   * @param kx Output matrix of row filter coefficients
   * @param ky Output matrix of column filter coefficients
   * @param dx Derivative order in respect of x
   * @param dy Derivative order in respect of y
   * @param ksize Aperture size
   * @param normalize Flag indicating whether to normalize (scale down) the filter coefficients or not
   * @param ktype Type of filter coefficients
   */
  getDerivKernels(
    kx: OutputArrayLike,
    ky: OutputArrayLike,
    dx: number,
    dy: number,
    ksize: number,
    normalize?: boolean,
    ktype?: MatTypeLike | null
  ): void;
  /**
   * Returns Gabor filter coefficients
   * @param ksize Size of the filter returned
   * @param sigma Standard deviation of the gaussian envelope
   * @param theta Orientation of the normal to the parallel stripes of a Gabor function
   * @param lambd Wavelength of the sinusoidal factor
   * @param gamma Spatial aspect ratio
   * @param psi Phase offset
   * @param ktype Type of filter coefficients
   */
  getGaborKernel(
    ksize: Size,
    sigma: number,
    theta: number,
    lambd: number,
    gamma: number,
    psi: number,
    ktype: number
  ): Mat;
  /**
   * Returns a structuring element of the specified size and shape for morphological operations
   * @param shape Element shape that could be one of MorphShapes
   * @param ksize Size of the structuring element
   */
  getStructuringElement(shape: MorphShapes, ksize: Size): Mat;
  /**
   * Returns a structuring element of the specified size and shape for morphological operations
   * @param shape Element shape that could be one of MorphShapes
   * @param ksize Size of the structuring element
   * @param anchor Anchor position within the element
   */
  getStructuringElement(shape: MorphShapes, ksize: Size, anchor: Point): Mat;
  /**
   * Smoothes image using median filter
   * @param src The source 1-, 3- or 4-channel image
   * @param dst The destination array; will have the same size and the same type as src
   * @param ksize The aperture linear size
   */
  medianBlur(src: InputArrayLike, dst: OutputArrayLike, ksize: number): void;
  /**
   * Blurs an image using a Gaussian filter
   * @param src input image; the image can have any number of channels, which are processed independently
   * @param dst output image of the same size and type as src
   * @param ksize Gaussian kernel size
   * @param sigmaX Gaussian kernel standard deviation in X direction
   * @param sigmaY Gaussian kernel standard deviation in Y direction; if sigmaY is zero
   * @param borderType pixel extrapolation method
   */
  gaussianBlur(
    src: InputArrayLike,
    dst: OutputArrayLike,
    ksize: Size,
    sigmaX: number,
    sigmaY?: number,
    borderType?: BorderTypes
  ): void;
  /**
   * Applies bilateral filter to the image
   * @param src The source 8-bit or floating-point, 1-channel or 3-channel image
   * @param dst The destination image; will have the same size and the same type as src
   * @param d The diameter of each pixel neighborhood, that is used during filtering
   * @param sigmaColor Filter sigma in the color space
   * @param sigmaSpace Filter sigma in the coordinate space
   * @param borderType Pixel extrapolation method
   */
  bilateralFilter(
    src: InputArrayLike,
    dst: OutputArrayLike,
    d: number,
    sigmaColor: number,
    sigmaSpace: number,
    borderType?: BorderTypes
  ): void;
  /**
   * Smoothes image using box filter
   * @param src The source image
   * @param dst The destination image; will have the same size and the same type as src
   * @param ddepth Ddepth
   * @param ksize The smoothing kernel size
   * @param anchor The anchor point
   * @param normalize Indicates, whether the kernel is normalized by its area or not
   * @param borderType The border mode used to extrapolate pixels outside of the image
   */
  boxFilter(
    src: InputArrayLike,
    dst: OutputArrayLike,
    ddepth: MatTypeLike,
    ksize: Size,
    anchor?: Point | null,
    normalize?: boolean,
    borderType?: BorderTypes
  ): void;
  /**
   * Calculates the normalized sum of squares of the pixel values overlapping the filter
   * @param src Source array
   * @param dst Destination array
   * @param ddepth Ddepth
   * @param ksize Kernel size
   * @param anchor Anchor position
   * @param normalize Normalize
   * @param borderType Pixel extrapolation method
   */
  sqrBoxFilter(
    src: InputArrayLike,
    dst: OutputArrayLike,
    ddepth: number,
    ksize: Size,
    anchor?: Point | null,
    normalize?: boolean,
    borderType?: BorderTypes
  ): void;
  /**
   * Smoothes image using normalized box filter
   * @param src The source image
   * @param dst The destination image; will have the same size and the same type as src
   * @param ksize The smoothing kernel size
   * @param anchor The anchor point
   * @param borderType The border mode used to extrapolate pixels outside of the image
   */
  blur(
    src: InputArrayLike,
    dst: OutputArrayLike,
    ksize: Size,
    anchor?: Point | null,
    borderType?: BorderTypes
  ): void;
  /**
   * Convolves an image with the kernel
   * @param src The source image
   * @param dst The destination image
   * @param ddepth The desired depth of the destination image
   * @param kernel Convolution kernel (or rather a correlation kernel)
   * @param anchor The anchor of the kernel that indicates the relative position of a filtered point within
   * @param delta The optional value added to the filtered pixels before storing them in dst
   * @param borderType The pixel extrapolation method
   */
  filter2D(
    src: InputArrayLike,
    dst: OutputArrayLike,
    ddepth: MatTypeLike,
    kernel: InputArrayLike,
    anchor?: Point | null,
    delta?: number,
    borderType?: BorderTypes
  ): void;
  /**
   * Applies separable linear filter to an image
   * @param src The source image
   * @param dst The destination image; will have the same size and the same number of channels as src
   * @param ddepth The destination image depth
   * @param kernelX The coefficients for filtering each row
   * @param kernelY The coefficients for filtering each column
   * @param anchor The anchor position within the kernel; The default value (-1
   * @param delta The value added to the filtered results before storing them
   * @param borderType The pixel extrapolation method
   */
  sepFilter2D(
    src: InputArrayLike,
    dst: OutputArrayLike,
    ddepth: MatTypeLike,
    kernelX: InputArrayLike,
    kernelY: InputArrayLike,
    anchor?: Point | null,
    delta?: number,
    borderType?: BorderTypes
  ): void;
  /**
   * Calculates the first, second, third or mixed image derivatives using an extended Sobel operator
   * @param src The source image
   * @param dst The destination image; will have the same size and the same number of channels as src
   * @param ddepth The destination image depth
   * @param xorder Order of the derivative x
   * @param yorder Order of the derivative y
   * @param ksize Size of the extended Sobel kernel, must be 1, 3, 5 or 7
   * @param scale The optional scale factor for the computed derivative values (by default
   * @param delta The optional delta value, added to the results prior to storing them in dst
   * @param borderType The pixel extrapolation method
   */
  sobel(
    src: InputArrayLike,
    dst: OutputArrayLike,
    ddepth: MatTypeLike,
    xorder: number,
    yorder: number,
    ksize?: number,
    scale?: number,
    delta?: number,
    borderType?: BorderTypes
  ): void;
  /**
   * Calculates the first order image derivative in both x and y using a Sobel operator
   * @param src input image
   * @param dx output image with first-order derivative in x
   * @param dy output image with first-order derivative in y
   * @param ksize size of Sobel kernel
   * @param borderType pixel extrapolation method
   */
  spatialGradient(
    src: InputArrayLike,
    dx: OutputArrayLike,
    dy: OutputArrayLike,
    ksize?: number,
    borderType?: BorderTypes
  ): void;
  /**
   * Calculates the first x- or y- image derivative using Scharr operator
   * @param src The source image
   * @param dst The destination image; will have the same size and the same number of channels as src
   * @param ddepth The destination image depth
   * @param xorder Order of the derivative x
   * @param yorder Order of the derivative y
   * @param scale The optional scale factor for the computed derivative values (by default
   * @param delta The optional delta value, added to the results prior to storing them in dst
   * @param borderType The pixel extrapolation method
   */
  scharr(
    src: InputArrayLike,
    dst: OutputArrayLike,
    ddepth: MatTypeLike,
    xorder: number,
    yorder: number,
    scale?: number,
    delta?: number,
    borderType?: BorderTypes
  ): void;
  /**
   * Calculates the Laplacian of an image
   * @param src Source image
   * @param dst Destination image; will have the same size and the same number of channels as src
   * @param ddepth The desired depth of the destination image
   * @param ksize The aperture size used to compute the second-derivative filters
   * @param scale The optional scale factor for the computed Laplacian values (by default
   * @param delta The optional delta value, added to the results prior to storing them in dst
   * @param borderType The pixel extrapolation method
   */
  laplacian(
    src: InputArrayLike,
    dst: OutputArrayLike,
    ddepth: MatTypeLike,
    ksize?: number,
    scale?: number,
    delta?: number,
    borderType?: BorderTypes
  ): void;
  /**
   * Finds edges in an image using Canny algorithm
   * @param src Single-channel 8-bit input image
   * @param edges The output edge map
   * @param threshold1 The first threshold for the hysteresis procedure
   * @param threshold2 The second threshold for the hysteresis procedure
   * @param apertureSize Aperture size for the Sobel operator [By default this is ApertureSize.Size3]
   * @param l2gradient Indicates, whether the more accurate L2 norm should be used to compute the image gradient
   */
  canny(
    src: InputArrayLike,
    edges: OutputArrayLike,
    threshold1: number,
    threshold2: number,
    apertureSize?: number,
    l2gradient?: boolean
  ): void;
  /**
   * Finds edges in an image using the Canny algorithm with custom image gradient
   * @param dx 16-bit x derivative of input image (CV_16SC1 or CV_16SC3)
   * @param dy 16-bit y derivative of input image (same type as dx)
   * @param edges output edge map; single channels 8-bit image, which has the same size as image
   * @param threshold1 first threshold for the hysteresis procedure
   * @param threshold2 second threshold for the hysteresis procedure
   * @param l2gradient Indicates, whether the more accurate L2 norm should be used to compute the image gradient
   */
  canny(
    dx: InputArrayLike,
    dy: InputArrayLike,
    edges: OutputArrayLike,
    threshold1: number,
    threshold2: number,
    l2gradient?: boolean
  ): void;
  /**
   * Calculates the minimal eigenvalue of gradient matrices for corner detection
   * @param src Input single-channel 8-bit or floating-point image
   * @param dst Image to store the minimal eigenvalues
   * @param blockSize Neighborhood size (see the details on #cornerEigenValsAndVecs )
   * @param ksize Aperture parameter for the Sobel operator
   * @param borderType Pixel extrapolation method
   */
  cornerMinEigenVal(
    src: InputArrayLike,
    dst: OutputArrayLike,
    blockSize: number,
    ksize?: number,
    borderType?: BorderTypes
  ): void;
  /**
   * Harris corner detector
   * @param src Input single-channel 8-bit or floating-point image
   * @param dst Image to store the Harris detector responses
   * @param blockSize Neighborhood size (see the details on #cornerEigenValsAndVecs )
   * @param ksize Aperture parameter for the Sobel operator
   * @param k Harris detector free parameter
   * @param borderType Pixel extrapolation method
   */
  cornerHarris(
    src: InputArrayLike,
    dst: OutputArrayLike,
    blockSize: number,
    ksize: number,
    k: number,
    borderType?: BorderTypes
  ): void;
  /**
   * computes both eigenvalues and the eigenvectors of 2x2 derivative covariation matrix at each pixel
   * @param src Source array
   * @param dst Destination array
   * @param blockSize Block size
   * @param ksize Kernel size
   * @param borderType Pixel extrapolation method
   */
  cornerEigenValsAndVecs(
    src: InputArrayLike,
    dst: OutputArrayLike,
    blockSize: number,
    ksize: number,
    borderType?: BorderTypes
  ): void;
  /**
   * computes another complex cornerness criteria at each pixel
   * @param src Source array
   * @param dst Destination array
   * @param ksize Kernel size
   * @param borderType Pixel extrapolation method
   */
  preCornerDetect(
    src: InputArrayLike,
    dst: OutputArrayLike,
    ksize: number,
    borderType?: BorderTypes
  ): void;
  /**
   * adjusts the corner locations with sub-pixel accuracy to maximize the certain cornerness criteria
   * @param image Input image
   * @param inputCorners Initial coordinates of the input corners and refined coordinates provided for output
   * @param winSize Half of the side length of the search window
   * @param zeroZone Half of the size of the dead region in the middle of the search zone over which
   * @param criteria Criteria for termination of the iterative process of corner refinement
   */
  cornerSubPix(
    image: InputArrayLike,
    inputCorners: ClrEnumerable<Point2f>,
    winSize: Size,
    zeroZone: Size,
    criteria: TermCriteria
  ): ClrArray<Point2f>;
  /**
   * finds the strong enough corners where the cornerMinEigenVal() or cornerHarris() report the local maxima
   * @param src Input 8-bit or floating-point 32-bit, single-channel image
   * @param maxCorners Maximum number of corners to return
   * @param qualityLevel Parameter characterizing the minimal accepted quality of image corners
   * @param minDistance Minimum possible Euclidean distance between the returned corners
   * @param mask Optional region of interest
   * @param blockSize Size of an average block for computing a derivative covariation matrix over each pixel
   * @param useHarrisDetector Parameter indicating whether to use a Harris detector
   * @param k Free parameter of the Harris detector
   */
  goodFeaturesToTrack(
    src: InputArrayLike,
    maxCorners: number,
    qualityLevel: number,
    minDistance: number,
    mask: InputArrayLike,
    blockSize: number,
    useHarrisDetector: boolean,
    k: number
  ): ClrArray<Point2f>;
  /**
   * Finds lines in a binary image using standard Hough transform
   * @param image The 8-bit, single-channel, binary source image
   * @param rho Distance resolution of the accumulator in pixels
   * @param theta Angle resolution of the accumulator in radians
   * @param threshold The accumulator threshold parameter
   * @param srn For the multi-scale Hough transform it is the divisor for the distance resolution rho
   * @param stn For the multi-scale Hough transform it is the divisor for the distance resolution theta
   */
  houghLines(
    image: InputArrayLike,
    rho: number,
    theta: number,
    threshold: number,
    srn?: number,
    stn?: number
  ): ClrArray<LineSegmentPolar>;
  /**
   * Finds lines segments in a binary image using probabilistic Hough transform
   * @param image Input image
   * @param rho Distance resolution of the accumulator in pixels
   * @param theta Angle resolution of the accumulator in radians
   * @param threshold The accumulator threshold parameter
   * @param minLineLength The minimum line length
   * @param maxLineGap The maximum allowed gap between points on the same line to link them
   */
  houghLinesP(
    image: InputArrayLike,
    rho: number,
    theta: number,
    threshold: number,
    minLineLength?: number,
    maxLineGap?: number
  ): ClrArray<LineSegmentPoint>;
  /**
   * Finds lines in a set of points using the standard Hough transform
   * @param point Input vector of points
   * @param lines Output vector of found lines
   * @param linesMax Max count of hough lines
   * @param threshold Accumulator threshold parameter
   * @param minRho Minimum Distance value of the accumulator in pixels
   * @param maxRho Maximum Distance value of the accumulator in pixels
   * @param rhoStep Distance resolution of the accumulator in pixels
   * @param minTheta Minimum angle value of the accumulator in radians
   * @param maxTheta Maximum angle value of the accumulator in radians
   * @param thetaStep Angle resolution of the accumulator in radians
   */
  houghLinesPointSet(
    point: InputArrayLike,
    lines: OutputArrayLike,
    linesMax: number,
    threshold: number,
    minRho: number,
    maxRho: number,
    rhoStep: number,
    minTheta: number,
    maxTheta: number,
    thetaStep: number
  ): void;
  /**
   * Finds circles in a grayscale image using a Hough transform
   * @param image The 8-bit, single-channel, grayscale input image
   * @param method The available methods are HoughMethods.Gradient and HoughMethods.GradientAlt
   * @param dp The inverse ratio of the accumulator resolution to the image resolution
   * @param minDist Minimum distance between the centers of the detected circles
   * @param param1 The first method-specific parameter
   * @param param2 The second method-specific parameter
   * @param minRadius Minimum circle radius
   * @param maxRadius Maximum circle radius
   */
  houghCircles(
    image: InputArrayLike,
    method: HoughModes,
    dp: number,
    minDist: number,
    param1?: number,
    param2?: number,
    minRadius?: number,
    maxRadius?: number
  ): ClrArray<CircleSegment>;
  /** Default borderValue for Dilate/Erode */
  morphologyDefaultBorderValue(): Scalar;
  /**
   * Dilates an image by using a specific structuring element
   * @param src The source image
   * @param dst The destination image
   * @param element The structuring element used for dilation
   * @param anchor Position of the anchor within the element
   * @param iterations The number of times dilation is applied
   * @param borderType The pixel extrapolation method
   * @param borderValue The border value in case of a constant border
   */
  dilate(
    src: InputArrayLike,
    dst: OutputArrayLike,
    element: InputArrayLike | null,
    anchor?: Point | null,
    iterations?: number,
    borderType?: BorderTypes,
    borderValue?: Scalar | null
  ): void;
  /**
   * Erodes an image by using a specific structuring element
   * @param src The source image
   * @param dst The destination image
   * @param element The structuring element used for dilation
   * @param anchor Position of the anchor within the element
   * @param iterations The number of times erosion is applied
   * @param borderType The pixel extrapolation method
   * @param borderValue The border value in case of a constant border
   */
  erode(
    src: InputArrayLike,
    dst: OutputArrayLike,
    element: InputArrayLike | null,
    anchor?: Point | null,
    iterations?: number,
    borderType?: BorderTypes,
    borderValue?: Scalar | null
  ): void;
  /**
   * Performs advanced morphological transformations
   * @param src Source image
   * @param dst Destination image
   * @param op Type of morphological operation
   * @param element Structuring element
   * @param anchor Position of the anchor within the element
   * @param iterations Number of times erosion and dilation are applied
   * @param borderType The pixel extrapolation method
   * @param borderValue The border value in case of a constant border
   */
  morphologyEx(
    src: InputArrayLike,
    dst: OutputArrayLike,
    op: MorphTypes,
    element: InputArrayLike | null,
    anchor?: Point | null,
    iterations?: number,
    borderType?: BorderTypes,
    borderValue?: Scalar | null
  ): void;
  /**
   * Resizes an image
   * @param src input image
   * @param dst output image; it has the size dsize
   * @param dsize output image size; if it equals zero, it is computed as: dsize = Size(round(fx*src.cols)
   * @param fx scale factor along the horizontal axis; when it equals 0, it is computed as
   * @param fy scale factor along the vertical axis; when it equals 0, it is computed as
   * @param interpolation interpolation method
   */
  resize(
    src: InputArrayLike,
    dst: OutputArrayLike,
    dsize: Size,
    fx?: number,
    fy?: number,
    interpolation?: InterpolationFlags
  ): void;
  /**
   * Applies an affine transformation to an image
   * @param src input image
   * @param dst output image that has the size dsize and the same type as src
   * @param m 2x3 transformation matrix
   * @param dsize size of the output image
   * @param flags combination of interpolation methods and the optional flag WARP_INVERSE_MAP that means
   * @param borderMode pixel extrapolation method; when borderMode=BORDER_TRANSPARENT
   * @param borderValue value used in case of a constant border; by default, it is 0
   */
  warpAffine(
    src: InputArrayLike,
    dst: OutputArrayLike,
    m: InputArrayLike,
    dsize: Size,
    flags?: InterpolationFlags,
    borderMode?: BorderTypes,
    borderValue?: Scalar | null
  ): void;
  /**
   * Applies a perspective transformation to an image
   * @param src input image
   * @param dst output image that has the size dsize and the same type as src
   * @param m 3x3 transformation matrix
   * @param dsize size of the output image
   * @param flags combination of interpolation methods
   * @param borderMode pixel extrapolation method (BORDER_CONSTANT or BORDER_REPLICATE)
   * @param borderValue value used in case of a constant border; by default, it equals 0
   */
  warpPerspective(
    src: InputArrayLike,
    dst: OutputArrayLike,
    m: InputArrayLike,
    dsize: Size,
    flags?: InterpolationFlags,
    borderMode?: BorderTypes,
    borderValue?: Scalar | null
  ): void;
  /**
   * Applies a perspective transformation to an image
   * @param src input image
   * @param dst output image that has the size dsize and the same type as src
   * @param m 3x3 transformation matrix
   * @param dsize size of the output image
   * @param flags combination of interpolation methods
   * @param borderMode pixel extrapolation method (BORDER_CONSTANT or BORDER_REPLICATE)
   * @param borderValue value used in case of a constant border; by default, it equals 0
   */
  warpPerspective(
    src: InputArrayLike,
    dst: OutputArrayLike,
    m: ClrArray2D<number>,
    dsize: Size,
    flags?: InterpolationFlags,
    borderMode?: BorderTypes,
    borderValue?: Scalar | null
  ): void;
  /**
   * Applies a generic geometrical transformation to an image
   * @param src Source image
   * @param dst Destination image
   * @param map1 The first map of either (x,y) points or just x values having the type CV_16SC2, CV_32FC1
   * @param map2 The second map of y values having the type CV_16UC1, CV_32FC1, or none
   * @param interpolation Interpolation method
   * @param borderMode Pixel extrapolation method
   * @param borderValue Value used in case of a constant border
   */
  remap(
    src: InputArrayLike,
    dst: OutputArrayLike,
    map1: InputArrayLike,
    map2: InputArrayLike,
    interpolation?: InterpolationFlags,
    borderMode?: BorderTypes,
    borderValue?: Scalar | null
  ): void;
  /**
   * Converts image transformation maps from one representation to another
   * @param map1 The first input map of type CV_16SC2, CV_32FC1, or CV_32FC2
   * @param map2 The second input map of type CV_16UC1, CV_32FC1, or none (empty matrix), respectively
   * @param dstmap1 The first output map that has the type dstmap1type and the same size as src
   * @param dstmap2 The second output map
   * @param dstmap1Type Type of the first output map that should be CV_16SC2, CV_32FC1, or CV_32FC2
   * @param nnInterpolation Flag indicating whether the fixed-point maps are used for the nearest-neighbor or for
   */
  convertMaps(
    map1: InputArrayLike,
    map2: InputArrayLike,
    dstmap1: OutputArrayLike,
    dstmap2: OutputArrayLike,
    dstmap1Type: MatTypeLike,
    nnInterpolation?: boolean
  ): void;
  /**
   * Calculates an affine matrix of 2D rotation
   * @param center Center of the rotation in the source image
   * @param angle Rotation angle in degrees
   * @param scale Isotropic scale factor
   */
  getRotationMatrix2D(center: Point2f, angle: number, scale: number): Mat;
  /**
   * Inverts an affine transformation
   * @param m Original affine transformation
   * @param im Output reverse affine transformation
   */
  invertAffineTransform(m: InputArrayLike, im: OutputArrayLike): void;
  /**
   * Calculates a perspective transform from four pairs of the corresponding points
   * @param src Coordinates of quadrangle vertices in the source image
   * @param dst Coordinates of the corresponding quadrangle vertices in the destination image
   */
  getPerspectiveTransform(src: ClrEnumerable<Point2f>, dst: ClrEnumerable<Point2f>): Mat;
  /**
   * Calculates a perspective transform from four pairs of the corresponding points
   * @param src Coordinates of quadrangle vertices in the source image
   * @param dst Coordinates of the corresponding quadrangle vertices in the destination image
   */
  getPerspectiveTransform(src: InputArrayLike, dst: InputArrayLike): Mat;
  /**
   * Calculates an affine transform from three pairs of the corresponding points
   * @param src Coordinates of triangle vertices in the source image
   * @param dst Coordinates of the corresponding triangle vertices in the destination image
   */
  getAffineTransform(src: ClrEnumerable<Point2f>, dst: ClrEnumerable<Point2f>): Mat;
  /**
   * Calculates an affine transform from three pairs of the corresponding points
   * @param src Coordinates of triangle vertices in the source image
   * @param dst Coordinates of the corresponding triangle vertices in the destination image
   */
  getAffineTransform(src: InputArrayLike, dst: InputArrayLike): Mat;
  /**
   * Retrieves a pixel rectangle from an image with sub-pixel accuracy
   * @param image Source image
   * @param patchSize Size of the extracted patch
   * @param center Floating point coordinates of the center of the extracted rectangle within the source
   * @param patch Extracted patch that has the size patchSize and the same number of channels as src
   * @param patchType Depth of the extracted pixels
   */
  getRectSubPix(
    image: InputArrayLike,
    patchSize: Size,
    center: Point2f,
    patch: OutputArrayLike,
    patchType?: number
  ): void;
  /**
   * Remaps an image to log-polar space
   * @param src Source image
   * @param dst Destination image
   * @param center The transformation center; where the output precision is maximal
   * @param m Magnitude scale parameter
   * @param flags A combination of interpolation methods, see cv::InterpolationFlags
   */
  logPolar(
    src: InputArrayLike,
    dst: OutputArrayLike,
    center: Point2f,
    m: number,
    flags: InterpolationFlags
  ): void;
  /**
   * Remaps an image to polar space
   * @param src Source image
   * @param dst Destination image
   * @param center The transformation center
   * @param maxRadius Inverse magnitude scale parameter
   * @param flags A combination of interpolation methods, see cv::InterpolationFlags
   */
  linearPolar(
    src: InputArrayLike,
    dst: OutputArrayLike,
    center: Point2f,
    maxRadius: number,
    flags: InterpolationFlags
  ): void;
  /**
   * Remaps an image to polar or semilog-polar coordinates space
   * @param src Source image
   * @param dst Destination image
   * @param dsize The destination image size (see description for valid options)
   * @param center The transformation center
   * @param maxRadius The radius of the bounding circle to transform
   * @param interpolationFlags interpolation methods
   * @param warpPolarMode interpolation methods
   */
  warpPolar(
    src: InputArrayLike,
    dst: OutputArrayLike,
    dsize: Size,
    center: Point2f,
    maxRadius: number,
    interpolationFlags: InterpolationFlags,
    warpPolarMode: WarpPolarMode
  ): void;
  /**
   * Calculates the integral of an image
   * @param src input image as W×H, 8-bit or floating-point (32f or 64f)
   * @param sum integral image as (W+1)×(H+1), 32-bit integer or floating-point (32f or 64f)
   * @param sdepth desired depth of the integral and the tilted integral images, CV_32S, CV_32F, or CV_64F
   */
  integral(src: InputArrayLike, sum: OutputArrayLike, sdepth?: MatTypeLike | null): void;
  /**
   * Calculates the integral of an image
   * @param src input image as W×H, 8-bit or floating-point (32f or 64f)
   * @param sum integral image as (W+1)×(H+1), 32-bit integer or floating-point (32f or 64f)
   * @param sqsum integral image for squared pixel values; it is (W+1)×(H+1)
   * @param sdepth desired depth of the integral and the tilted integral images, CV_32S, CV_32F, or CV_64F
   */
  integral(
    src: InputArrayLike,
    sum: OutputArrayLike,
    sqsum: OutputArrayLike,
    sdepth?: MatTypeLike | null
  ): void;
  /**
   * Calculates the integral of an image
   * @param src input image as W×H, 8-bit or floating-point (32f or 64f)
   * @param sum integral image as (W+1)×(H+1), 32-bit integer or floating-point (32f or 64f)
   * @param sqsum integral image for squared pixel values; it is (W+1)×(H+1)
   * @param tilted integral for the image rotated by 45 degrees; it is
   * @param sdepth desired depth of the integral and the tilted integral images, CV_32S, CV_32F, or CV_64F
   * @param sqdepth desired depth of the integral image of squared pixel values, CV_32F or CV_64F
   */
  integral(
    src: InputArrayLike,
    sum: OutputArrayLike,
    sqsum: OutputArrayLike,
    tilted: OutputArrayLike,
    sdepth?: MatTypeLike | null,
    sqdepth?: MatTypeLike | null
  ): void;
  /**
   * Adds an image to the accumulator
   * @param src Input image as 1- or 3-channel, 8-bit or 32-bit floating point
   * @param dst Accumulator image with the same number of channels as input image
   * @param mask Optional operation mask
   */
  accumulate(src: InputArrayLike, dst: InputOutputArrayLike, mask: InputArrayLike): void;
  /**
   * Adds the square of a source image to the accumulator
   * @param src Input image as 1- or 3-channel, 8-bit or 32-bit floating point
   * @param dst Accumulator image with the same number of channels as input image
   * @param mask Optional operation mask
   */
  accumulateSquare(src: InputArrayLike, dst: InputOutputArrayLike, mask: InputArrayLike): void;
  /**
   * Adds the per-element product of two input images to the accumulator
   * @param src1 First input image, 1- or 3-channel, 8-bit or 32-bit floating point
   * @param src2 Second input image of the same type and the same size as src1
   * @param dst Accumulator with the same number of channels as input images
   * @param mask Optional operation mask
   */
  accumulateProduct(
    src1: InputArrayLike,
    src2: InputArrayLike,
    dst: InputOutputArrayLike,
    mask: InputArrayLike
  ): void;
  /**
   * Updates a running average
   * @param src Input image as 1- or 3-channel, 8-bit or 32-bit floating point
   * @param dst Accumulator image with the same number of channels as input image
   * @param alpha Weight of the input image
   * @param mask Optional operation mask
   */
  accumulateWeighted(
    src: InputArrayLike,
    dst: InputOutputArrayLike,
    alpha: number,
    mask: InputArrayLike
  ): void;
  /**
   * The function is used to detect translational shifts that occur between two images
   * @param src1 Source floating point array (CV_32FC1 or CV_64FC1)
   * @param src2 Source floating point array (CV_32FC1 or CV_64FC1)
   * @param window Floating point array with windowing coefficients to reduce edge effects (optional)
   * @param response Signal power within the 5x5 centroid around the peak, between 0 and 1 (optional)
   */
  phaseCorrelate(
    src1: InputArrayLike,
    src2: InputArrayLike,
    window: InputArrayLike,
    response: HostOut<number>
  ): Point2d;
  /**
   * Computes a Hanning window coefficients in two dimensions
   * @param dst Destination array to place Hann coefficients in
   * @param winSize The window size specifications
   * @param type Created array type
   */
  createHanningWindow(dst: InputOutputArrayLike, winSize: Size, type: MatTypeLike): void;
  /**
   * Applies a fixed-level threshold to each array element
   * @param src input array (single-channel, 8-bit or 32-bit floating point)
   * @param dst output array of the same size and type as src
   * @param thresh threshold value
   * @param maxval maximum value to use with the THRESH_BINARY and THRESH_BINARY_INV thresholding types
   * @param type thresholding type (see the details below)
   */
  threshold(
    src: InputArrayLike,
    dst: OutputArrayLike,
    thresh: number,
    maxval: number,
    type: ThresholdTypes
  ): number;
  /**
   * Applies an adaptive threshold to an array
   * @param src Source 8-bit single-channel image
   * @param dst Destination image of the same size and the same type as src
   * @param maxValue Non-zero value assigned to the pixels for which the condition is satisfied
   * @param adaptiveMethod Adaptive thresholding algorithm to use
   * @param thresholdType Thresholding type that must be either THRESH_BINARY or THRESH_BINARY_INV
   * @param blockSize Size of a pixel neighborhood that is used to calculate a threshold value for the pixel: 3
   * @param c Constant subtracted from the mean or weighted mean (see the details below)
   */
  adaptiveThreshold(
    src: InputArrayLike,
    dst: OutputArrayLike,
    maxValue: number,
    adaptiveMethod: AdaptiveThresholdTypes,
    thresholdType: ThresholdTypes,
    blockSize: number,
    c: number
  ): void;
  /**
   * Blurs an image and downsamples it
   * @param src input image
   * @param dst output image; it has the specified size and the same type as src
   * @param dstSize size of the output image; by default, it is computed as Size((src.cols+1)/2
   * @param borderType Pixel extrapolation method
   */
  pyrDown(
    src: InputArrayLike,
    dst: OutputArrayLike,
    dstSize?: Size | null,
    borderType?: BorderTypes
  ): void;
  /**
   * Upsamples an image and then blurs it
   * @param src input image
   * @param dst output image
   * @param dstSize size of the output image; by default, it is computed as Size(src.cols*2, (src.rows*2)
   * @param borderType Pixel extrapolation method
   */
  pyrUp(
    src: InputArrayLike,
    dst: OutputArrayLike,
    dstSize?: Size | null,
    borderType?: BorderTypes
  ): void;
  /**
   * computes the joint dense histogram for a set of images
   * @param images Images
   * @param channels Channels
   * @param mask Optional operation mask
   * @param hist Hist
   * @param dims Dims
   * @param histSize Hist size
   * @param ranges Dimension ranges
   * @param uniform Uniform
   * @param accumulate Accumulate
   */
  calcHist(
    images: ClrArray<Mat>,
    channels: ClrArray<number>,
    mask: InputArrayLike | null,
    hist: OutputArrayLike,
    dims: number,
    histSize: ClrArray<number>,
    ranges: ClrArray<Rangef>,
    uniform?: boolean,
    accumulate?: boolean
  ): void;
  /**
   * computes the joint dense histogram for a set of images
   * @param images Images
   * @param channels Channels
   * @param mask Optional operation mask
   * @param hist Hist
   * @param dims Dims
   * @param histSize Hist size
   * @param ranges Dimension ranges
   * @param uniform Uniform
   * @param accumulate Accumulate
   */
  calcHist(
    images: ClrArray<Mat>,
    channels: ClrArray<number>,
    mask: InputArrayLike | null,
    hist: OutputArrayLike,
    dims: number,
    histSize: ClrArray<number>,
    ranges: ClrArray<ClrArray<number>>,
    uniform?: boolean,
    accumulate?: boolean
  ): void;
  /**
   * computes the joint dense histogram for a set of images
   * @param images Images
   * @param channels Channels
   * @param hist Hist
   * @param backProject Back project
   * @param ranges Dimension ranges
   * @param uniform Uniform
   */
  calcBackProject(
    images: ClrArray<Mat>,
    channels: ClrArray<number>,
    hist: InputArrayLike,
    backProject: OutputArrayLike,
    ranges: ClrArray<Rangef>,
    uniform?: boolean
  ): void;
  /**
   * compares two histograms stored in dense arrays
   * @param h1 The first compared histogram
   * @param h2 The second compared histogram of the same size as h1
   * @param method The comparison method
   */
  compareHist(h1: InputArrayLike, h2: InputArrayLike, method: HistCompMethods): number;
  /**
   * normalizes the grayscale image brightness and contrast by normalizing its histogram
   * @param src The source 8-bit single channel image
   * @param dst The destination image; will have the same size and the same type as src
   */
  equalizeHist(src: InputArrayLike, dst: OutputArrayLike): void;
  /**
   * Creates a predefined CLAHE object
   * @param clipLimit Clip limit
   * @param tileGridSize Tile grid size
   */
  createCLAHE(clipLimit?: number, tileGridSize?: Size | null): CLAHE;
  /**
   * Computes the "minimal work" distance between two weighted point configurations
   * @param signature1 First signature, a floating-point matrix
   * @param signature2 Second signature of the same format as signature1
   * @param distType Used metric
   */
  emd(signature1: InputArrayLike, signature2: InputArrayLike, distType: DistanceTypes): number;
  /**
   * Computes the "minimal work" distance between two weighted point configurations
   * @param signature1 First signature, a floating-point matrix
   * @param signature2 Second signature of the same format as signature1
   * @param distType Used metric
   * @param cost User-defined size1 x size2 cost matrix
   */
  emd(
    signature1: InputArrayLike,
    signature2: InputArrayLike,
    distType: DistanceTypes,
    cost: InputArrayLike | null
  ): number;
  /**
   * Computes the "minimal work" distance between two weighted point configurations
   * @param signature1 First signature, a floating-point matrix
   * @param signature2 Second signature of the same format as signature1
   * @param distType Used metric
   * @param cost User-defined size1 x size2 cost matrix
   * @param lowerBound Optional input/output parameter: lower boundary of a distance between the two signatures
   * @param flow Resultant size1 x size2 flow matrix: flow[i,j] is a flow from i-th point of signature1
   */
  emd(
    signature1: InputArrayLike,
    signature2: InputArrayLike,
    distType: DistanceTypes,
    cost: InputArrayLike | null,
    lowerBound: HostOut<number>,
    flow?: OutputArrayLike | null
  ): number;
  /**
   * Performs a marker-based image segmentation using the watershed algorithm
   * @param image Input 8-bit 3-channel image
   * @param markers Input/output 32-bit single-channel image (map) of markers
   */
  watershed(image: InputArrayLike, markers: InputOutputArrayLike): void;
  /**
   * Performs initial step of meanshift segmentation of an image
   * @param src The source 8-bit, 3-channel image
   * @param dst The destination image of the same format and the same size as the source
   * @param sp The spatial window radius
   * @param sr The color window radius
   * @param maxLevel Maximum level of the pyramid for the segmentation
   * @param termcrit Termination criteria: when to stop meanshift iterations
   */
  pyrMeanShiftFiltering(
    src: InputArrayLike,
    dst: OutputArrayLike,
    sp: number,
    sr: number,
    maxLevel?: number,
    termcrit?: TermCriteria | null
  ): void;
  /**
   * Segments the image using GrabCut algorithm
   * @param img Input 8-bit 3-channel image
   * @param mask Input/output 8-bit single-channel mask
   * @param rect ROI containing a segmented object
   * @param bgdModel Temporary array for the background model
   * @param fgdModel Temporary arrays for the foreground model
   * @param iterCount Number of iterations the algorithm should make before returning the result
   * @param mode Operation mode that could be one of GrabCutFlag value
   */
  grabCut(
    img: InputArrayLike,
    mask: InputOutputArrayLike,
    rect: Rect,
    bgdModel: InputOutputArrayLike,
    fgdModel: InputOutputArrayLike,
    iterCount: number,
    mode: GrabCutModes
  ): void;
  /**
   * Calculates the distance to the closest zero pixel for each pixel of the source image
   * @param src 8-bit, single-channel (binary) source image
   * @param dst Output image with calculated distances
   * @param labels Output 2D array of labels (the discrete Voronoi diagram)
   * @param distanceType Type of distance
   * @param maskSize Size of the distance transform mask, see #DistanceTransformMasks
   * @param labelType Type of the label array to build
   */
  distanceTransformWithLabels(
    src: InputArrayLike,
    dst: OutputArrayLike,
    labels: OutputArrayLike,
    distanceType: DistanceTypes,
    maskSize: DistanceTransformMasks,
    labelType?: DistanceTransformLabelTypes
  ): void;
  /**
   * computes the distance transform map
   * @param src 8-bit, single-channel (binary) source image
   * @param dst Output image with calculated distances
   * @param distanceType Type of distance
   * @param maskSize Size of the distance transform mask, see #DistanceTransformMasks
   * @param dstType Type of output image
   */
  distanceTransform(
    src: InputArrayLike,
    dst: OutputArrayLike,
    distanceType: DistanceTypes,
    maskSize: DistanceTransformMasks,
    dstType?: number
  ): void;
  /**
   * Fills a connected component with the given color
   * @param image Input/output 1- or 3-channel, 8-bit, or floating-point image
   * @param seedPoint Starting point
   * @param newVal New value of the repainted domain pixels
   */
  floodFill(image: InputOutputArrayLike, seedPoint: Point, newVal: Scalar): number;
  /**
   * Fills a connected component with the given color
   * @param image Input/output 1- or 3-channel, 8-bit, or floating-point image
   * @param seedPoint Starting point
   * @param newVal New value of the repainted domain pixels
   * @param rect Optional output parameter set by the function to the minimum bounding rectangle of
   * @param loDiff Maximal lower brightness/color difference between the currently observed pixel and one
   * @param upDiff Maximal upper brightness/color difference between the currently observed pixel and one
   * @param flags Operation flags
   */
  floodFill(
    image: InputOutputArrayLike,
    seedPoint: Point,
    newVal: Scalar,
    rect: HostOut<Rect>,
    loDiff?: Scalar | null,
    upDiff?: Scalar | null,
    flags?: FloodFillFlags
  ): number;
  /**
   * Fills a connected component with the given color
   * @param image Input/output 1- or 3-channel, 8-bit, or floating-point image
   * @param mask (For the second function only) Operation mask that should be a single-channel 8-bit image
   * @param seedPoint Starting point
   * @param newVal New value of the repainted domain pixels
   */
  floodFill(
    image: InputOutputArrayLike,
    mask: InputOutputArrayLike,
    seedPoint: Point,
    newVal: Scalar
  ): number;
  /**
   * Fills a connected component with the given color
   * @param image Input/output 1- or 3-channel, 8-bit, or floating-point image
   * @param mask (For the second function only) Operation mask that should be a single-channel 8-bit image
   * @param seedPoint Starting point
   * @param newVal New value of the repainted domain pixels
   * @param rect Optional output parameter set by the function to the minimum bounding rectangle of
   * @param loDiff Maximal lower brightness/color difference between the currently observed pixel and one
   * @param upDiff Maximal upper brightness/color difference between the currently observed pixel and one
   * @param flags Operation flags
   */
  floodFill(
    image: InputOutputArrayLike,
    mask: InputOutputArrayLike,
    seedPoint: Point,
    newVal: Scalar,
    rect: HostOut<Rect>,
    loDiff?: Scalar | null,
    upDiff?: Scalar | null,
    flags?: FloodFillFlags
  ): number;
  /**
   * Performs linear blending of two images: dst(i,j) = weights1(i,j)*src1(i,j) + weights2(i,j)*src2(i,j)
   * @param src1 It has a type of CV_8UC(n) or CV_32FC(n), where n is a positive integer
   * @param src2 It has the same type and size as src1
   * @param weights1 It has a type of CV_32FC1 and the same size with src1
   * @param weights2 It has a type of CV_32FC1 and the same size with src1
   * @param dst It is created if it does not have the same size and type with src1
   */
  blendLinear(
    src1: InputArrayLike,
    src2: InputArrayLike,
    weights1: InputArrayLike,
    weights2: InputArrayLike,
    dst: OutputArrayLike
  ): void;
  /**
   * Converts image from one color space to another
   * @param src The source image, 8-bit unsigned, 16-bit unsigned or single-precision floating-point
   * @param dst The destination image; will have the same size and the same depth as src
   * @param code The color space conversion code
   * @param dstCn The number of channels in the destination image; if the parameter is 0
   */
  cvtColor(
    src: InputArrayLike,
    dst: OutputArrayLike,
    code: ColorConversionCodes,
    dstCn?: number
  ): void;
  /**
   * Converts an image from one color space to another where the source image is stored in two planes
   * @param src1 8-bit image (#CV_8U) of the Y plane
   * @param src2 image containing interleaved U/V plane
   * @param dst output image
   * @param code Specifies the type of conversion
   */
  cvtColorTwoPlane(
    src1: InputArrayLike,
    src2: InputArrayLike,
    dst: OutputArrayLike,
    code: ColorConversionCodes
  ): void;
  /**
   * main function for all demosaicing processes
   * @param src input image: 8-bit unsigned or 16-bit unsigned
   * @param dst output image of the same size and depth as src
   * @param code Color space conversion code (see the description below)
   * @param dstCn number of channels in the destination image; if the parameter is 0
   */
  demosaicing(
    src: InputArrayLike,
    dst: OutputArrayLike,
    code: ColorConversionCodes,
    dstCn?: number
  ): void;
  /**
   * Calculates all of the moments up to the third order of a polygon or rasterized shape
   * @param array A raster image (single-channel, 8-bit or floating-point 2D array) or an array
   * @param binaryImage If it is true, then all the non-zero image pixels are treated as 1’s
   */
  moments(array: InputArrayLike, binaryImage?: boolean): Moments;
  /**
   * Calculates all of the moments up to the third order of a polygon or rasterized shape
   * @param array A raster image (8-bit) 2D array
   * @param binaryImage If it is true, then all the non-zero image pixels are treated as 1’s
   */
  moments(array: ClrArray2D<number>, binaryImage?: boolean): Moments;
  /**
   * Calculates all of the moments up to the third order of a polygon or rasterized shape
   * @param array Array of 2D points
   * @param binaryImage If it is true, then all the non-zero image pixels are treated as 1’s
   */
  moments(array: ClrEnumerable<Point>, binaryImage?: boolean): Moments;
  /**
   * Calculates all of the moments up to the third order of a polygon or rasterized shape
   * @param array Array of 2D points
   * @param binaryImage If it is true, then all the non-zero image pixels are treated as 1’s
   */
  moments(array: ClrEnumerable<Point2f>, binaryImage?: boolean): Moments;
  /**
   * Computes the proximity map for the raster template and the image where the template is searched
   * @param image Image where the search is running; should be 8-bit or 32-bit floating-point
   * @param templ Searched template; must be not greater than the source image and have the same data type
   * @param result A map of comparison results; will be single-channel 32-bit floating-point
   * @param method Specifies the comparison method
   * @param mask Mask of searched template
   */
  matchTemplate(
    image: InputArrayLike,
    templ: InputArrayLike,
    result: OutputArrayLike,
    method: TemplateMatchModes,
    mask?: InputArrayLike | null
  ): void;
  /**
   * Computes the connected components labeled image of boolean image
   * @param image the 8-bit single-channel image to be labeled
   * @param labels destination labeled image
   * @param connectivity 8 or 4 for 8-way or 4-way connectivity respectively
   * @param ltype output image label type
   * @param ccltype connected components algorithm type
   */
  connectedComponentsWithAlgorithm(
    image: InputArrayLike,
    labels: OutputArrayLike,
    connectivity: PixelConnectivity,
    ltype: MatTypeLike,
    ccltype: ConnectedComponentsAlgorithmsTypes
  ): number;
  /**
   * computes the connected components labeled image of boolean image
   * @param image the image to be labeled
   * @param labels destination labeled image
   * @param connectivity 8 or 4 for 8-way or 4-way connectivity respectively
   */
  connectedComponents(
    image: InputArrayLike,
    labels: OutputArrayLike,
    connectivity?: PixelConnectivity
  ): number;
  /**
   * computes the connected components labeled image of boolean image
   * @param image the image to be labeled
   * @param labels destination labeled image
   * @param connectivity 8 or 4 for 8-way or 4-way connectivity respectively
   * @param ltype output image label type
   */
  connectedComponents(
    image: InputArrayLike,
    labels: OutputArrayLike,
    connectivity: PixelConnectivity,
    ltype: MatTypeLike
  ): number;
  /**
   * computes the connected components labeled image of boolean image
   * @param image the image to be labeled
   * @param labels destination labeled rectangular array
   * @param connectivity 8 or 4 for 8-way or 4-way connectivity respectively
   */
  connectedComponents(
    image: InputArrayLike,
    labels: HostOut<ClrArray2D<number>>,
    connectivity: PixelConnectivity
  ): number;
  /**
   * computes the connected components labeled image of boolean image and also produces a statistics output
   * @param image the 8-bit single-channel image to be labeled
   * @param labels destination labeled image
   * @param stats statistics output for each label, including the background label
   * @param centroids centroid output for each label, including the background label
   * @param connectivity 8 or 4 for 8-way or 4-way connectivity respectively
   * @param ltype output image label type
   * @param ccltype connected components algorithm type
   */
  connectedComponentsWithStatsWithAlgorithm(
    image: InputArrayLike,
    labels: OutputArrayLike,
    stats: OutputArrayLike,
    centroids: OutputArrayLike,
    connectivity: PixelConnectivity,
    ltype: MatTypeLike,
    ccltype: ConnectedComponentsAlgorithmsTypes
  ): number;
  /**
   * computes the connected components labeled image of boolean image
   * @param image the image to be labeled
   * @param labels destination labeled image
   * @param stats statistics output for each label, including the background label
   * @param centroids floating point centroid (x,y) output for each label, including the background label
   * @param connectivity 8 or 4 for 8-way or 4-way connectivity respectively
   */
  connectedComponentsWithStats(
    image: InputArrayLike,
    labels: OutputArrayLike,
    stats: OutputArrayLike,
    centroids: OutputArrayLike,
    connectivity?: PixelConnectivity
  ): number;
  /**
   * computes the connected components labeled image of boolean image
   * @param image the image to be labeled
   * @param labels destination labeled image
   * @param stats statistics output for each label, including the background label
   * @param centroids floating point centroid (x,y) output for each label, including the background label
   * @param connectivity 8 or 4 for 8-way or 4-way connectivity respectively
   * @param ltype output image label type
   */
  connectedComponentsWithStats(
    image: InputArrayLike,
    labels: OutputArrayLike,
    stats: OutputArrayLike,
    centroids: OutputArrayLike,
    connectivity: PixelConnectivity,
    ltype: MatTypeLike
  ): number;
  /**
   * computes the connected components labeled image of boolean image
   * @param image the image to be labeled
   * @param connectivity 8 or 4 for 8-way or 4-way connectivity respectively
   * @param ccltype Ccltype
   */
  connectedComponentsEx(
    image: InputArrayLike,
    connectivity?: PixelConnectivity,
    ccltype?: ConnectedComponentsAlgorithmsTypes
  ): ConnectedComponents;
  /**
   * Finds contours in a binary image
   * @param image Source, an 8-bit single-channel image
   * @param contours Detected contours
   * @param hierarchy Optional output vector, containing information about the image topology
   * @param mode Contour retrieval mode
   * @param method Contour approximation method
   * @param offset Optional offset by which every contour point is shifted
   */
  findContours(
    image: InputArrayLike,
    contours: HostOut<ClrArray<ClrArray<Point>>>,
    hierarchy: HostOut<ClrArray<HierarchyIndex>>,
    mode: RetrievalModes,
    method: ContourApproximationModes,
    offset?: Point | null
  ): void;
  /**
   * Finds contours in a binary image
   * @param image Source, an 8-bit single-channel image
   * @param contours Detected contours
   * @param hierarchy Optional output vector, containing information about the image topology
   * @param mode Contour retrieval mode
   * @param method Contour approximation method
   * @param offset Optional offset by which every contour point is shifted
   */
  findContours(
    image: InputArrayLike,
    contours: HostOut<ClrArray<Mat>>,
    hierarchy: OutputArrayLike,
    mode: RetrievalModes,
    method: ContourApproximationModes,
    offset?: Point | null
  ): void;
  /**
   * Finds contours in a binary image
   * @param image Source, an 8-bit single-channel image
   * @param mode Contour retrieval mode
   * @param method Contour approximation method
   * @param offset Optional offset by which every contour point is shifted
   */
  findContoursAsArray(
    image: InputArrayLike,
    mode: RetrievalModes,
    method: ContourApproximationModes,
    offset?: Point | null
  ): ClrArray<ClrArray<Point>>;
  /**
   * Finds contours in a binary image
   * @param image Source, an 8-bit single-channel image
   * @param mode Contour retrieval mode
   * @param method Contour approximation method
   * @param offset Optional offset by which every contour point is shifted
   */
  findContoursAsMat(
    image: InputArrayLike,
    mode: RetrievalModes,
    method: ContourApproximationModes,
    offset?: Point | null
  ): ClrArray<MatOf<Point>>;
  /**
   * Approximates contour or a curve using Douglas-Peucker algorithm
   * @param curve The polygon or curve to approximate
   * @param approxCurve The result of the approximation; The type should match the type of the input curve
   * @param epsilon Specifies the approximation accuracy
   * @param closed The result of the approximation; The type should match the type of the input curve
   */
  approxPolyDP(
    curve: InputArrayLike,
    approxCurve: OutputArrayLike,
    epsilon: number,
    closed: boolean
  ): void;
  /**
   * Approximates contour or a curve using Douglas-Peucker algorithm
   * @param curve The polygon or curve to approximate
   * @param epsilon Specifies the approximation accuracy
   * @param closed The result of the approximation; The type should match the type of the input curve
   */
  approxPolyDP(curve: ClrEnumerable<Point>, epsilon: number, closed: boolean): ClrArray<Point>;
  /**
   * Approximates contour or a curve using Douglas-Peucker algorithm
   * @param curve The polygon or curve to approximate
   * @param epsilon Specifies the approximation accuracy
   * @param closed If true, the approximated curve is closed
   */
  approxPolyDP(curve: ClrEnumerable<Point2f>, epsilon: number, closed: boolean): ClrArray<Point2f>;
  /**
   * Calculates a contour perimeter or a curve length
   * @param curve The input vector of 2D points, represented by CV_32SC2 or CV_32FC2 matrix
   * @param closed Indicates, whether the curve is closed or not
   */
  arcLength(curve: InputArrayLike, closed: boolean): number;
  /**
   * Calculates a contour perimeter or a curve length
   * @param curve The input vector of 2D points
   * @param closed Indicates, whether the curve is closed or not
   */
  arcLength(curve: ClrEnumerable<Point>, closed: boolean): number;
  /**
   * Calculates a contour perimeter or a curve length
   * @param curve The input vector of 2D points
   * @param closed Indicates, whether the curve is closed or not
   */
  arcLength(curve: ClrEnumerable<Point2f>, closed: boolean): number;
  /**
   * Calculates the up-right bounding rectangle of a point set
   * @param curve The input 2D point set, represented by CV_32SC2 or CV_32FC2 matrix
   */
  boundingRect(curve: InputArrayLike): Rect;
  /**
   * Calculates the up-right bounding rectangle of a point set
   * @param curve The input 2D point set, represented by CV_32SC2 or CV_32FC2 matrix
   */
  boundingRect(curve: ClrEnumerable<Point>): Rect;
  /**
   * Calculates the up-right bounding rectangle of a point set
   * @param curve The input 2D point set, represented by CV_32SC2 or CV_32FC2 matrix
   */
  boundingRect(curve: ClrEnumerable<Point2f>): Rect;
  /**
   * Calculates the contour area
   * @param contour The contour vertices, represented by CV_32SC2 or CV_32FC2 matrix
   * @param oriented Oriented
   */
  contourArea(contour: InputArrayLike, oriented?: boolean): number;
  /**
   * Calculates the contour area
   * @param contour The contour vertices, represented by CV_32SC2 or CV_32FC2 matrix
   * @param oriented Oriented
   */
  contourArea(contour: ClrEnumerable<Point>, oriented?: boolean): number;
  /**
   * Calculates the contour area
   * @param contour The contour vertices, represented by CV_32SC2 or CV_32FC2 matrix
   * @param oriented Oriented
   */
  contourArea(contour: ClrEnumerable<Point2f>, oriented?: boolean): number;
  /**
   * Finds the minimum area rotated rectangle enclosing a 2D point set
   * @param points The input 2D point set, represented by CV_32SC2 or CV_32FC2 matrix
   */
  minAreaRect(points: InputArrayLike): RotatedRect;
  /**
   * Finds the minimum area rotated rectangle enclosing a 2D point set
   * @param points The input 2D point set, represented by CV_32SC2 or CV_32FC2 matrix
   */
  minAreaRect(points: ClrEnumerable<Point>): RotatedRect;
  /**
   * Finds the minimum area rotated rectangle enclosing a 2D point set
   * @param points The input 2D point set, represented by CV_32SC2 or CV_32FC2 matrix
   */
  minAreaRect(points: ClrEnumerable<Point2f>): RotatedRect;
  /**
   * Finds the four vertices of a rotated rect
   * @param box The input rotated rectangle
   * @param points The output array of four vertices of rectangles
   */
  boxPoints(box: RotatedRect, points: OutputArrayLike): void;
  /**
   * Finds the four vertices of a rotated rect
   * @param box The input rotated rectangle
   */
  boxPoints(box: RotatedRect): ClrArray<Point2f>;
  /**
   * Finds the minimum area circle enclosing a 2D point set
   * @param points The input 2D point set, represented by CV_32SC2 or CV_32FC2 matrix
   * @param center The output center of the circle
   * @param radius The output radius of the circle
   */
  minEnclosingCircle(
    points: InputArrayLike,
    center: HostOut<Point2f>,
    radius: HostOut<number>
  ): void;
  /**
   * Finds the minimum area circle enclosing a 2D point set
   * @param points The input 2D point set, represented by CV_32SC2 or CV_32FC2 matrix
   * @param center The output center of the circle
   * @param radius The output radius of the circle
   */
  minEnclosingCircle(
    points: ClrEnumerable<Point>,
    center: HostOut<Point2f>,
    radius: HostOut<number>
  ): void;
  /**
   * Finds the minimum area circle enclosing a 2D point set
   * @param points The input 2D point set, represented by CV_32SC2 or CV_32FC2 matrix
   * @param center The output center of the circle
   * @param radius The output radius of the circle
   */
  minEnclosingCircle(
    points: ClrEnumerable<Point2f>,
    center: HostOut<Point2f>,
    radius: HostOut<number>
  ): void;
  /**
   * Finds a triangle of minimum area enclosing a 2D point set and returns its area
   * @param points Input vector of 2D points with depth CV_32S or CV_32F, stored in std::vector or Mat
   * @param triangle Output vector of three 2D points defining the vertices of the triangle
   */
  minEnclosingTriangle(points: InputArrayLike, triangle: OutputArrayLike): number;
  /**
   * Finds a triangle of minimum area enclosing a 2D point set and returns its area
   * @param points Input vector of 2D points with depth CV_32S or CV_32F, stored in std::vector or Mat
   * @param triangle Output vector of three 2D points defining the vertices of the triangle
   */
  minEnclosingTriangle(points: ClrEnumerable<Point>, triangle: HostOut<ClrArray<Point2f>>): number;
  /**
   * Finds a triangle of minimum area enclosing a 2D point set and returns its area
   * @param points Input vector of 2D points with depth CV_32S or CV_32F, stored in std::vector or Mat
   * @param triangle Output vector of three 2D points defining the vertices of the triangle
   */
  minEnclosingTriangle(
    points: ClrEnumerable<Point2f>,
    triangle: HostOut<ClrArray<Point2f>>
  ): number;
  /**
   * Compares two shapes
   * @param contour1 First contour or grayscale image
   * @param contour2 Second contour or grayscale image
   * @param method Comparison method
   * @param parameter Method-specific parameter (not supported now)
   */
  matchShapes(
    contour1: InputArrayLike,
    contour2: InputArrayLike,
    method: ShapeMatchModes,
    parameter?: number
  ): number;
  /**
   * Compares two shapes
   * @param contour1 First contour or grayscale image
   * @param contour2 Second contour or grayscale image
   * @param method Comparison method
   * @param parameter Method-specific parameter (not supported now)
   */
  matchShapes(
    contour1: ClrEnumerable<Point>,
    contour2: ClrEnumerable<Point>,
    method: ShapeMatchModes,
    parameter?: number
  ): number;
  /**
   * Computes convex hull for a set of 2D points
   * @param points The input 2D point set, represented by CV_32SC2 or CV_32FC2 matrix
   * @param hull The output convex hull
   * @param clockwise If true, the output convex hull will be oriented clockwise
   * @param returnPoints Return points
   */
  convexHull(
    points: InputArrayLike,
    hull: OutputArrayLike,
    clockwise?: boolean,
    returnPoints?: boolean
  ): void;
  /**
   * Computes convex hull for a set of 2D points
   * @param points The input 2D point set, represented by CV_32SC2 or CV_32FC2 matrix
   * @param clockwise If true, the output convex hull will be oriented clockwise
   */
  convexHull(points: ClrEnumerable<Point>, clockwise?: boolean): ClrArray<Point>;
  /**
   * Computes convex hull for a set of 2D points
   * @param points The input 2D point set, represented by CV_32SC2 or CV_32FC2 matrix
   * @param clockwise If true, the output convex hull will be oriented clockwise
   */
  convexHull(points: ClrEnumerable<Point2f>, clockwise?: boolean): ClrArray<Point2f>;
  /**
   * Computes convex hull for a set of 2D points
   * @param points The input 2D point set, represented by CV_32SC2 or CV_32FC2 matrix
   * @param clockwise If true, the output convex hull will be oriented clockwise
   */
  convexHullIndices(points: ClrEnumerable<Point>, clockwise?: boolean): ClrArray<number>;
  /**
   * Computes convex hull for a set of 2D points
   * @param points The input 2D point set, represented by CV_32SC2 or CV_32FC2 matrix
   * @param clockwise If true, the output convex hull will be oriented clockwise
   */
  convexHullIndices(points: ClrEnumerable<Point2f>, clockwise?: boolean): ClrArray<number>;
  /**
   * Computes the contour convexity defects
   * @param contour Input contour
   * @param convexHull Convex hull obtained using convexHull() that should contain indices of the contour points
   * @param convexityDefects The output vector of convexity defects
   */
  convexityDefects(
    contour: InputArrayLike,
    convexHull: InputArrayLike,
    convexityDefects: OutputArrayLike
  ): void;
  /**
   * Computes the contour convexity defects
   * @param contour Input contour
   * @param convexHull Convex hull obtained using convexHull() that should contain indices of the contour points
   */
  convexityDefects(
    contour: ClrEnumerable<Point>,
    convexHull: ClrEnumerable<number>
  ): ClrArray<Vec4i>;
  /**
   * Computes the contour convexity defects
   * @param contour Input contour
   * @param convexHull Convex hull obtained using convexHull() that should contain indices of the contour points
   */
  convexityDefects(
    contour: ClrEnumerable<Point2f>,
    convexHull: ClrEnumerable<number>
  ): ClrArray<Vec4i>;
  /**
   * returns true if the contour is convex
   * @param contour Input vector of 2D points
   */
  isContourConvex(contour: InputArrayLike): boolean;
  /**
   * returns true if the contour is convex
   * @param contour Input vector of 2D points
   */
  isContourConvex(contour: ClrEnumerable<Point>): boolean;
  /**
   * returns true if the contour is convex
   * @param contour Input vector of 2D points
   */
  isContourConvex(contour: ClrEnumerable<Point2f>): boolean;
  /**
   * finds intersection of two convex polygons
   * @param p1 First point
   * @param p2 Second point
   * @param p12 P12
   * @param handleNested Handle nested
   */
  intersectConvexConvex(
    p1: InputArrayLike,
    p2: InputArrayLike,
    p12: OutputArrayLike,
    handleNested?: boolean
  ): number;
  /**
   * finds intersection of two convex polygons
   * @param p1 First point
   * @param p2 Second point
   * @param p12 P12
   * @param handleNested Handle nested
   */
  intersectConvexConvex(
    p1: ClrEnumerable<Point>,
    p2: ClrEnumerable<Point>,
    p12: HostOut<ClrArray<Point>>,
    handleNested?: boolean
  ): number;
  /**
   * finds intersection of two convex polygons
   * @param p1 First point
   * @param p2 Second point
   * @param p12 P12
   * @param handleNested Handle nested
   */
  intersectConvexConvex(
    p1: ClrEnumerable<Point2f>,
    p2: ClrEnumerable<Point2f>,
    p12: HostOut<ClrArray<Point2f>>,
    handleNested?: boolean
  ): number;
  /**
   * Fits ellipse to the set of 2D points
   * @param points Input 2D point set
   */
  fitEllipse(points: InputArrayLike): RotatedRect;
  /**
   * Fits ellipse to the set of 2D points
   * @param points Input 2D point set
   */
  fitEllipse(points: ClrEnumerable<Point>): RotatedRect;
  /**
   * Fits ellipse to the set of 2D points
   * @param points Input 2D point set
   */
  fitEllipse(points: ClrEnumerable<Point2f>): RotatedRect;
  /**
   * Fits an ellipse around a set of 2D points
   * @param points Input 2D point set
   */
  fitEllipseAMS(points: InputArrayLike): RotatedRect;
  /**
   * Fits an ellipse around a set of 2D points
   * @param points Input 2D point set
   */
  fitEllipseAMS(points: ClrEnumerable<Point>): RotatedRect;
  /**
   * Fits an ellipse around a set of 2D points
   * @param points Input 2D point set
   */
  fitEllipseAMS(points: ClrEnumerable<Point2f>): RotatedRect;
  /**
   * Fits an ellipse around a set of 2D points
   * @param points Input 2D point set
   */
  fitEllipseDirect(points: InputArrayLike): RotatedRect;
  /**
   * Fits an ellipse around a set of 2D points
   * @param points Input 2D point set
   */
  fitEllipseDirect(points: ClrEnumerable<Point>): RotatedRect;
  /**
   * Fits an ellipse around a set of 2D points
   * @param points Input 2D point set
   */
  fitEllipseDirect(points: ClrEnumerable<Point2f>): RotatedRect;
  /**
   * Fits line to the set of 2D points using M-estimator algorithm
   * @param points Input vector of 2D or 3D points
   * @param line Output line parameters
   * @param distType Distance used by the M-estimator
   * @param param Numerical parameter ( C ) for some types of distances
   * @param reps Sufficient accuracy for the radius (distance between the coordinate origin and the line)
   * @param aeps Sufficient accuracy for the angle
   */
  fitLine(
    points: InputArrayLike,
    line: OutputArrayLike,
    distType: DistanceTypes,
    param: number,
    reps: number,
    aeps: number
  ): void;
  /**
   * Fits line to the set of 2D points using M-estimator algorithm
   * @param points Input vector of 2D or 3D points
   * @param distType Distance used by the M-estimator
   * @param param Numerical parameter ( C ) for some types of distances
   * @param reps Sufficient accuracy for the radius (distance between the coordinate origin and the line)
   * @param aeps Sufficient accuracy for the angle
   */
  fitLine(
    points: ClrEnumerable<Point>,
    distType: DistanceTypes,
    param: number,
    reps: number,
    aeps: number
  ): Line2D;
  /**
   * Fits line to the set of 2D points using M-estimator algorithm
   * @param points Input vector of 2D or 3D points
   * @param distType Distance used by the M-estimator
   * @param param Numerical parameter ( C ) for some types of distances
   * @param reps Sufficient accuracy for the radius (distance between the coordinate origin and the line)
   * @param aeps Sufficient accuracy for the angle
   */
  fitLine(
    points: ClrEnumerable<Point2f>,
    distType: DistanceTypes,
    param: number,
    reps: number,
    aeps: number
  ): Line2D;
  /**
   * Fits line to the set of 3D points using M-estimator algorithm
   * @param points Input vector of 2D or 3D points
   * @param distType Distance used by the M-estimator
   * @param param Numerical parameter ( C ) for some types of distances
   * @param reps Sufficient accuracy for the radius (distance between the coordinate origin and the line)
   * @param aeps Sufficient accuracy for the angle
   */
  fitLine(
    points: ClrEnumerable<Point3i>,
    distType: DistanceTypes,
    param: number,
    reps: number,
    aeps: number
  ): Line3D;
  /**
   * Fits line to the set of 3D points using M-estimator algorithm
   * @param points Input vector of 2D or 3D points
   * @param distType Distance used by the M-estimator
   * @param param Numerical parameter ( C ) for some types of distances
   * @param reps Sufficient accuracy for the radius (distance between the coordinate origin and the line)
   * @param aeps Sufficient accuracy for the angle
   */
  fitLine(
    points: ClrEnumerable<Point3f>,
    distType: DistanceTypes,
    param: number,
    reps: number,
    aeps: number
  ): Line3D;
  /**
   * Checks if the point is inside the contour
   * @param contour Input contour
   * @param pt Point tested against the contour
   * @param measureDist If true, the function estimates the signed distance from the point to the nearest contour
   */
  pointPolygonTest(contour: InputArrayLike, pt: Point2f, measureDist: boolean): number;
  /**
   * Checks if the point is inside the contour
   * @param contour Input contour
   * @param pt Point tested against the contour
   * @param measureDist If true, the function estimates the signed distance from the point to the nearest contour
   */
  pointPolygonTest(contour: ClrEnumerable<Point>, pt: Point2f, measureDist: boolean): number;
  /**
   * Checks if the point is inside the contour
   * @param contour Input contour
   * @param pt Point tested against the contour
   * @param measureDist If true, the function estimates the signed distance from the point to the nearest contour
   */
  pointPolygonTest(contour: ClrEnumerable<Point2f>, pt: Point2f, measureDist: boolean): number;
  /**
   * Finds out if there is any intersection between two rotated rectangles
   * @param rect1 First rectangle
   * @param rect2 Second rectangle
   * @param intersectingRegion The output array of the verticies of the intersecting region
   */
  rotatedRectangleIntersection(
    rect1: RotatedRect,
    rect2: RotatedRect,
    intersectingRegion: OutputArrayLike
  ): RectanglesIntersectTypes;
  /**
   * Finds out if there is any intersection between two rotated rectangles
   * @param rect1 First rectangle
   * @param rect2 Second rectangle
   * @param intersectingRegion The output array of the verticies of the intersecting region
   */
  rotatedRectangleIntersection(
    rect1: RotatedRect,
    rect2: RotatedRect,
    intersectingRegion: HostOut<ClrArray<Point2f>>
  ): RectanglesIntersectTypes;
  /**
   * Applies a GNU Octave/MATLAB equivalent colormap on a given image
   * @param src The source image, grayscale or colored of type CV_8UC1 or CV_8UC3
   * @param dst The result is the colormapped source image
   * @param colormap colormap The colormap to apply
   */
  applyColorMap(src: InputArrayLike, dst: OutputArrayLike, colormap: ColormapTypes): void;
  /**
   * Applies a user colormap on a given image
   * @param src The source image, grayscale or colored of type CV_8UC1 or CV_8UC3
   * @param dst The result is the colormapped source image
   * @param userColor The colormap to apply of type CV_8UC1 or CV_8UC3 and size 256
   */
  applyColorMap(src: InputArrayLike, dst: OutputArrayLike, userColor: InputArrayLike): void;
  /**
   * Draws a line segment connecting two points
   * @param img The image
   * @param pt1X First point's x-coordinate of the line segment
   * @param pt1Y First point's y-coordinate of the line segment
   * @param pt2X Second point's x-coordinate of the line segment
   * @param pt2Y Second point's y-coordinate of the line segment
   * @param color Line color
   * @param thickness Line thickness
   * @param lineType Type of the line
   * @param shift Number of fractional bits in the point coordinates
   */
  line(
    img: InputOutputArrayLike,
    pt1X: number,
    pt1Y: number,
    pt2X: number,
    pt2Y: number,
    color: Scalar,
    thickness?: number,
    lineType?: LineTypes,
    shift?: number
  ): void;
  /**
   * Draws a line segment connecting two points
   * @param img The image
   * @param pt1 First point of the line segment
   * @param pt2 Second point of the line segment
   * @param color Line color
   * @param thickness Line thickness
   * @param lineType Type of the line
   * @param shift Number of fractional bits in the point coordinates
   */
  line(
    img: InputOutputArrayLike,
    pt1: Point,
    pt2: Point,
    color: Scalar,
    thickness?: number,
    lineType?: LineTypes,
    shift?: number
  ): void;
  /**
   * Draws a arrow segment pointing from the first point to the second one
   * @param img Image
   * @param pt1 The point the arrow starts from
   * @param pt2 The point the arrow points to
   * @param color Line color
   * @param thickness Line thickness
   * @param lineType Type of the line, see cv::LineTypes
   * @param shift Number of fractional bits in the point coordinates
   * @param tipLength The length of the arrow tip in relation to the arrow length
   */
  arrowedLine(
    img: InputOutputArrayLike,
    pt1: Point,
    pt2: Point,
    color: Scalar,
    thickness?: number,
    lineType?: LineTypes,
    shift?: number,
    tipLength?: number
  ): void;
  /**
   * Draws simple, thick or filled rectangle
   * @param img Image
   * @param pt1 One of the rectangle vertices
   * @param pt2 Opposite rectangle vertex
   * @param color Line color (RGB) or brightness (grayscale image)
   * @param thickness Thickness of lines that make up the rectangle
   * @param lineType Type of the line, see cvLine description
   * @param shift Number of fractional bits in the point coordinates
   */
  rectangle(
    img: InputOutputArrayLike,
    pt1: Point,
    pt2: Point,
    color: Scalar,
    thickness?: number,
    lineType?: LineTypes,
    shift?: number
  ): void;
  /**
   * Draws simple, thick or filled rectangle
   * @param img Image
   * @param rect Rectangle
   * @param color Line color (RGB) or brightness (grayscale image)
   * @param thickness Thickness of lines that make up the rectangle
   * @param lineType Type of the line, see cvLine description
   * @param shift Number of fractional bits in the point coordinates
   */
  rectangle(
    img: InputOutputArrayLike,
    rect: Rect,
    color: Scalar,
    thickness?: number,
    lineType?: LineTypes,
    shift?: number
  ): void;
  /**
   * Draws simple, thick or filled rectangle
   * @param img Image
   * @param rect Rectangle
   * @param color Line color (RGB) or brightness (grayscale image)
   * @param thickness Thickness of lines that make up the rectangle
   * @param lineType Type of the line, see cvLine description
   * @param shift Number of fractional bits in the point coordinates
   */
  rectangle(
    img: Mat,
    rect: Rect,
    color: Scalar,
    thickness?: number,
    lineType?: LineTypes,
    shift?: number
  ): void;
  /**
   * Draws simple, thick or filled rectangle
   * @param img Image
   * @param pt1 One of the rectangle vertices
   * @param pt2 Opposite rectangle vertex
   * @param color Line color (RGB) or brightness (grayscale image)
   * @param thickness Thickness of lines that make up the rectangle
   * @param lineType Type of the line, see cvLine description
   * @param shift Number of fractional bits in the point coordinates
   */
  rectangle(
    img: Mat,
    pt1: Point,
    pt2: Point,
    color: Scalar,
    thickness?: number,
    lineType?: LineTypes,
    shift?: number
  ): void;
  /**
   * Draws a circle
   * @param img Image where the circle is drawn
   * @param centerX X-coordinate of the center of the circle
   * @param centerY Y-coordinate of the center of the circle
   * @param radius Radius of the circle
   * @param color Circle color
   * @param thickness Thickness of the circle outline if positive
   * @param lineType Type of the circle boundary
   * @param shift Number of fractional bits in the center coordinates and radius value
   */
  circle(
    img: InputOutputArrayLike,
    centerX: number,
    centerY: number,
    radius: number,
    color: Scalar,
    thickness?: number,
    lineType?: LineTypes,
    shift?: number
  ): void;
  /**
   * Draws a circle
   * @param img Image where the circle is drawn
   * @param center Center of the circle
   * @param radius Radius of the circle
   * @param color Circle color
   * @param thickness Thickness of the circle outline if positive
   * @param lineType Type of the circle boundary
   * @param shift Number of fractional bits in the center coordinates and radius value
   */
  circle(
    img: InputOutputArrayLike,
    center: Point,
    radius: number,
    color: Scalar,
    thickness?: number,
    lineType?: LineTypes,
    shift?: number
  ): void;
  /**
   * Draws simple or thick elliptic arc or fills ellipse sector
   * @param img Image
   * @param center Center of the ellipse
   * @param axes Length of the ellipse axes
   * @param angle Rotation angle
   * @param startAngle Starting angle of the elliptic arc
   * @param endAngle Ending angle of the elliptic arc
   * @param color Ellipse color
   * @param thickness Thickness of the ellipse arc
   * @param lineType Type of the ellipse boundary
   * @param shift Number of fractional bits in the center coordinates and axes' values
   */
  ellipse(
    img: InputOutputArrayLike,
    center: Point,
    axes: Size,
    angle: number,
    startAngle: number,
    endAngle: number,
    color: Scalar,
    thickness?: number,
    lineType?: LineTypes,
    shift?: number
  ): void;
  /**
   * Draws simple or thick elliptic arc or fills ellipse sector
   * @param img Image
   * @param box The enclosing box of the ellipse drawn
   * @param color Ellipse color
   * @param thickness Thickness of the ellipse boundary
   * @param lineType Type of the ellipse boundary
   */
  ellipse(
    img: InputOutputArrayLike,
    box: RotatedRect,
    color: Scalar,
    thickness?: number,
    lineType?: LineTypes
  ): void;
  /**
   * Draws a marker on a predefined position in an image
   * @param img Image
   * @param position The point where the crosshair is positioned
   * @param color Line color
   * @param markerType The specific type of marker you want to use
   * @param markerSize The length of the marker axis [default = 20 pixels]
   * @param thickness Line thickness
   * @param lineType Type of the line
   */
  drawMarker(
    img: InputOutputArrayLike,
    position: Point,
    color: Scalar,
    markerType?: MarkerTypes,
    markerSize?: number,
    thickness?: number,
    lineType?: LineTypes
  ): void;
  /**
   * Fills a convex polygon
   * @param img Image
   * @param pts The polygon vertices
   * @param color Polygon color
   * @param lineType Type of the polygon boundaries
   * @param shift The number of fractional bits in the vertex coordinates
   */
  fillConvexPoly(
    img: Mat,
    pts: ClrEnumerable<Point>,
    color: Scalar,
    lineType?: LineTypes,
    shift?: number
  ): void;
  /**
   * Fills a convex polygon
   * @param img Image
   * @param pts The polygon vertices
   * @param color Polygon color
   * @param lineType Type of the polygon boundaries
   * @param shift The number of fractional bits in the vertex coordinates
   */
  fillConvexPoly(
    img: InputOutputArrayLike,
    pts: InputArrayLike,
    color: Scalar,
    lineType?: LineTypes,
    shift?: number
  ): void;
  /**
   * Fills the area bounded by one or more polygons
   * @param img Image
   * @param pts Array of polygons, each represented as an array of points
   * @param color Polygon color
   * @param lineType Type of the polygon boundaries
   * @param shift The number of fractional bits in the vertex coordinates
   * @param offset Offset
   */
  fillPoly(
    img: Mat,
    pts: ClrEnumerable<ClrEnumerable<Point>>,
    color: Scalar,
    lineType?: LineTypes,
    shift?: number,
    offset?: Point | null
  ): void;
  /**
   * Fills the area bounded by one or more polygons
   * @param img Image
   * @param pts Array of polygons, each represented as an array of points
   * @param color Polygon color
   * @param lineType Type of the polygon boundaries
   * @param shift The number of fractional bits in the vertex coordinates
   * @param offset Offset
   */
  fillPoly(
    img: InputOutputArrayLike,
    pts: InputArrayLike,
    color: Scalar,
    lineType?: LineTypes,
    shift?: number,
    offset?: Point | null
  ): void;
  /**
   * draws one or more polygonal curves
   * @param img Input image
   * @param pts Pts
   * @param isClosed Is closed
   * @param color Color value
   * @param thickness Line thickness
   * @param lineType Line type
   * @param shift Number of fractional bits
   */
  polylines(
    img: Mat,
    pts: ClrEnumerable<ClrEnumerable<Point>>,
    isClosed: boolean,
    color: Scalar,
    thickness?: number,
    lineType?: LineTypes,
    shift?: number
  ): void;
  /**
   * draws one or more polygonal curves
   * @param img Input image
   * @param pts Pts
   * @param isClosed Is closed
   * @param color Color value
   * @param thickness Line thickness
   * @param lineType Line type
   * @param shift Number of fractional bits
   */
  polylines(
    img: InputOutputArrayLike,
    pts: InputArrayLike,
    isClosed: boolean,
    color: Scalar,
    thickness?: number,
    lineType?: LineTypes,
    shift?: number
  ): void;
  /**
   * draws contours in the image
   * @param image Destination image
   * @param contours All the input contours
   * @param contourIdx Parameter indicating a contour to draw
   * @param color Color of the contours
   * @param thickness Thickness of lines the contours are drawn with
   * @param lineType Line connectivity
   * @param hierarchy Optional information about hierarchy
   * @param maxLevel Maximal level for drawn contours
   * @param offset Optional contour shift parameter
   */
  drawContours(
    image: InputOutputArrayLike,
    contours: ClrEnumerable<ClrEnumerable<Point>>,
    contourIdx: number,
    color: Scalar,
    thickness?: number,
    lineType?: LineTypes,
    hierarchy?: ClrEnumerable<HierarchyIndex> | null,
    maxLevel?: number,
    offset?: Point | null
  ): void;
  /**
   * draws contours in the image
   * @param image Destination image
   * @param contours All the input contours
   * @param contourIdx Parameter indicating a contour to draw
   * @param color Color of the contours
   * @param thickness Thickness of lines the contours are drawn with
   * @param lineType Line connectivity
   * @param hierarchy Optional information about hierarchy
   * @param maxLevel Maximal level for drawn contours
   * @param offset Optional contour shift parameter
   */
  drawContours(
    image: InputOutputArrayLike,
    contours: ClrEnumerable<Mat>,
    contourIdx: number,
    color: Scalar,
    thickness?: number,
    lineType?: LineTypes,
    hierarchy?: Mat | null,
    maxLevel?: number,
    offset?: Point | null
  ): void;
  /**
   * Clips the line against the image rectangle
   * @param imgSize The image size
   * @param pt1 The first line point
   * @param pt2 The second line point
   */
  clipLine(imgSize: Size, pt1: HostRef<Point>, pt2: HostRef<Point>): boolean;
  /**
   * Clips the line against the image rectangle
   * @param imgRect sThe image rectangle
   * @param pt1 The first line point
   * @param pt2 The second line point
   */
  clipLine(imgRect: Rect, pt1: HostRef<Point>, pt2: HostRef<Point>): boolean;
  /**
   * Approximates an elliptic arc with a polyline
   * @param center Center of the arc
   * @param axes Half of the size of the ellipse main axes
   * @param angle Rotation angle of the ellipse in degrees
   * @param arcStart Starting angle of the elliptic arc in degrees
   * @param arcEnd Ending angle of the elliptic arc in degrees
   * @param delta Angle between the subsequent polyline vertices
   */
  ellipse2Poly(
    center: Point,
    axes: Size,
    angle: number,
    arcStart: number,
    arcEnd: number,
    delta: number
  ): ClrArray<Point>;
  /**
   * Approximates an elliptic arc with a polyline
   * @param center Center of the arc
   * @param axes Half of the size of the ellipse main axes
   * @param angle Rotation angle of the ellipse in degrees
   * @param arcStart Starting angle of the elliptic arc in degrees
   * @param arcEnd Ending angle of the elliptic arc in degrees
   * @param delta Angle between the subsequent polyline vertices
   */
  ellipse2Poly(
    center: Point2d,
    axes: Size2d,
    angle: number,
    arcStart: number,
    arcEnd: number,
    delta: number
  ): ClrArray<Point2d>;
  /**
   * renders text string in the image
   * @param img Image
   * @param text Text string to be drawn
   * @param org Bottom-left corner of the text string in the image
   * @param fontFace Font type, see #HersheyFonts
   * @param fontScale Font scale factor that is multiplied by the font-specific base size
   * @param color Text color
   * @param thickness Thickness of the lines used to draw a text
   * @param lineType Line type
   * @param bottomLeftOrigin When true, the image data origin is at the bottom-left corner
   */
  putText(
    img: InputOutputArrayLike,
    text: string,
    org: Point,
    fontFace: HersheyFonts,
    fontScale: number,
    color: Scalar,
    thickness?: number,
    lineType?: LineTypes,
    bottomLeftOrigin?: boolean
  ): void;
  /**
   * returns bounding box of the text string
   * @param text Input text string
   * @param fontFace Font to use, see #HersheyFonts
   * @param fontScale Font scale factor that is multiplied by the font-specific base size
   * @param thickness Thickness of lines used to render the text
   * @param baseLine baseLine y-coordinate of the baseline relative to the bottom-most text
   */
  getTextSize(
    text: string,
    fontFace: HersheyFonts,
    fontScale: number,
    thickness: number,
    baseLine: HostOut<number>
  ): Size;
  /**
   * Calculates the font-specific size to use to achieve a given height in pixels
   * @param fontFace Font to use, see cv::HersheyFonts
   * @param pixelHeight Pixel height to compute the fontScale
   * @param thickness Thickness of lines used to render the text.See putText for details
   */
  getFontScaleFromHeight(fontFace: HersheyFonts, pixelHeight: number, thickness?: number): number;
  /**
   * Groups the object candidate rectangles
   * @param rectList Input/output vector of rectangles
   * @param groupThreshold Minimum possible number of rectangles minus 1
   * @param eps Relative difference between sides of the rectangles to merge them into a group
   */
  groupRectangles(rectList: ClrList<Rect>, groupThreshold: number, eps?: number): void;
  /**
   * Groups the object candidate rectangles
   * @param rectList Input/output vector of rectangles
   * @param weights Weights
   * @param groupThreshold Minimum possible number of rectangles minus 1
   * @param eps Relative difference between sides of the rectangles to merge them into a group
   */
  groupRectangles(
    rectList: ClrList<Rect>,
    weights: HostOut<ClrArray<number>>,
    groupThreshold: number,
    eps?: number
  ): void;
  /**
   * Groups the object candidate rectangles
   * @param rectList Input/output vector of rectangles
   * @param groupThreshold Minimum possible number of rectangles minus 1
   * @param eps Relative difference between sides of the rectangles to merge them into a group
   * @param weights Weights
   * @param levelWeights Level weights
   */
  groupRectangles(
    rectList: ClrList<Rect>,
    groupThreshold: number,
    eps: number,
    weights: HostOut<ClrArray<number>>,
    levelWeights: HostOut<ClrArray<number>>
  ): void;
  /**
   * Groups the object candidate rectangles
   * @param rectList Input/output vector of rectangles
   * @param rejectLevels Reject levels
   * @param levelWeights Level weights
   * @param groupThreshold Minimum possible number of rectangles minus 1
   * @param eps Relative difference between sides of the rectangles to merge them into a group
   */
  groupRectangles(
    rectList: ClrList<Rect>,
    rejectLevels: HostOut<ClrArray<number>>,
    levelWeights: HostOut<ClrArray<number>>,
    groupThreshold: number,
    eps?: number
  ): void;
  /**
   * @param rectList Rect list
   * @param foundWeights Found weights
   * @param foundScales Found scales
   * @param detectThreshold Detect threshold
   * @param winDetSize Win det size
   */
  groupRectanglesMeanshift(
    rectList: ClrList<Rect>,
    foundWeights: HostOut<ClrArray<number>>,
    foundScales: HostOut<ClrArray<number>>,
    detectThreshold?: number,
    winDetSize?: Size | null
  ): void;
  /**
   * Restores the selected region in an image using the region neighborhood
   * @param src Input 8-bit, 16-bit unsigned or 32-bit float 1-channel or 8-bit 3-channel image
   * @param inpaintMask Inpainting mask, 8-bit 1-channel image
   * @param dst Output image with the same size and type as src
   * @param inpaintRadius Radius of a circular neighborhood of each point inpainted that is considered by
   * @param flags Inpainting method that could be cv::INPAINT_NS or cv::INPAINT_TELEA
   */
  inpaint(
    src: InputArrayLike,
    inpaintMask: InputArrayLike,
    dst: OutputArrayLike,
    inpaintRadius: number,
    flags: InpaintMethod
  ): void;
  /**
   * Perform image denoising using Non-local Means Denoising algorithm with several computational optimizations
   * @param src Input 8-bit 1-channel, 2-channel or 3-channel image
   * @param dst Output image with the same size and type as src
   * @param h Parameter regulating filter strength
   * @param templateWindowSize Size in pixels of the template patch that is used to compute weights
   * @param searchWindowSize Size in pixels of the window that is used to compute weighted average for given pixel
   */
  fastNlMeansDenoising(
    src: InputArrayLike,
    dst: OutputArrayLike,
    h?: number,
    templateWindowSize?: number,
    searchWindowSize?: number
  ): void;
  /**
   * Modification of fastNlMeansDenoising function for colored images
   * @param src Input 8-bit 3-channel image
   * @param dst Output image with the same size and type as src
   * @param h Parameter regulating filter strength for luminance component
   * @param hColor The same as h but for color components
   * @param templateWindowSize Size in pixels of the template patch that is used to compute weights
   * @param searchWindowSize Size in pixels of the window that is used to compute weighted average for given pixel
   */
  fastNlMeansDenoisingColored(
    src: InputArrayLike,
    dst: OutputArrayLike,
    h?: number,
    hColor?: number,
    templateWindowSize?: number,
    searchWindowSize?: number
  ): void;
  /**
   * Modification of fastNlMeansDenoising function for images sequence where consequtive images have been captured
   * @param srcImgs Input 8-bit 1-channel, 2-channel or 3-channel images sequence
   * @param dst Output image with the same size and type as srcImgs images
   * @param imgToDenoiseIndex Target image to denoise index in srcImgs sequence
   * @param temporalWindowSize Number of surrounding images to use for target image denoising
   * @param h Parameter regulating filter strength for luminance component
   * @param templateWindowSize Size in pixels of the template patch that is used to compute weights
   * @param searchWindowSize Size in pixels of the window that is used to compute weighted average for given pixel
   */
  fastNlMeansDenoisingMulti(
    srcImgs: ClrEnumerable<Mat>,
    dst: OutputArrayLike,
    imgToDenoiseIndex: number,
    temporalWindowSize: number,
    h?: number,
    templateWindowSize?: number,
    searchWindowSize?: number
  ): void;
  /**
   * Modification of fastNlMeansDenoisingMulti function for colored images sequences
   * @param srcImgs Input 8-bit 3-channel images sequence
   * @param dst Output image with the same size and type as srcImgs images
   * @param imgToDenoiseIndex Target image to denoise index in srcImgs sequence
   * @param temporalWindowSize Number of surrounding images to use for target image denoising
   * @param h Parameter regulating filter strength for luminance component
   * @param hColor The same as h but for color components
   * @param templateWindowSize Size in pixels of the template patch that is used to compute weights
   * @param searchWindowSize Size in pixels of the window that is used to compute weighted average for given pixel
   */
  fastNlMeansDenoisingColoredMulti(
    srcImgs: ClrEnumerable<Mat>,
    dst: OutputArrayLike,
    imgToDenoiseIndex: number,
    temporalWindowSize: number,
    h?: number,
    hColor?: number,
    templateWindowSize?: number,
    searchWindowSize?: number
  ): void;
  /**
   * Primal-dual algorithm is an algorithm for solving special types of variational problems (that is
   * @param observations This array should contain one or more noised versions of the image that is to be restored
   * @param result Here the denoised image will be stored
   * @param lambda Corresponds to in the formulas above
   * @param niters Number of iterations that the algorithm will run
   */
  denoiseTVL1(
    observations: ClrEnumerable<Mat>,
    result: Mat,
    lambda?: number,
    niters?: number
  ): void;
  /**
   * Transforms a color image to a grayscale image
   * @param src Input 8-bit 3-channel image
   * @param grayscale Output 8-bit 1-channel image
   * @param colorBoost Output 8-bit 3-channel image
   */
  decolor(src: InputArrayLike, grayscale: OutputArrayLike, colorBoost: OutputArrayLike): void;
  /**
   * Image editing tasks concern either global changes (color/intensity corrections, filters
   * @param src Input 8-bit 3-channel image
   * @param dst Input 8-bit 3-channel image
   * @param mask Input 8-bit 1 or 3-channel image
   * @param p Point in dst image where object is placed
   * @param blend Output image with the same size and type as dst
   * @param flags Cloning method
   */
  seamlessClone(
    src: InputArrayLike,
    dst: InputArrayLike,
    mask: InputArrayLike | null,
    p: Point,
    blend: OutputArrayLike,
    flags: SeamlessCloneMethods
  ): void;
  /**
   * Given an original color image, two differently colored versions of this image can be mixed seamlessly
   * @param src Input 8-bit 3-channel image
   * @param mask Input 8-bit 1 or 3-channel image
   * @param dst Output image with the same size and type as src
   * @param redMul R-channel multiply factor
   * @param greenMul G-channel multiply factor
   * @param blueMul B-channel multiply factor
   */
  colorChange(
    src: InputArrayLike,
    mask: InputArrayLike | null,
    dst: OutputArrayLike,
    redMul?: number,
    greenMul?: number,
    blueMul?: number
  ): void;
  /**
   * Applying an appropriate non-linear transformation to the gradient field inside the selection and then
   * @param src Input 8-bit 3-channel image
   * @param mask Input 8-bit 1 or 3-channel image
   * @param dst Output image with the same size and type as src
   * @param alpha Value ranges between 0-2
   * @param beta Value ranges between 0-2
   */
  illuminationChange(
    src: InputArrayLike,
    mask: InputArrayLike | null,
    dst: OutputArrayLike,
    alpha?: number,
    beta?: number
  ): void;
  /**
   * By retaining only the gradients at edge locations, before integrating with the Poisson solver
   * @param src Input 8-bit 3-channel image
   * @param mask Input 8-bit 1 or 3-channel image
   * @param dst Output image with the same size and type as src
   * @param lowThreshold Range from 0 to 100
   * @param highThreshold Value > 100
   * @param kernelSize The size of the Sobel kernel to be used
   */
  textureFlattening(
    src: InputArrayLike,
    mask: InputArrayLike | null,
    dst: OutputArrayLike,
    lowThreshold?: number,
    highThreshold?: number,
    kernelSize?: number
  ): void;
  /**
   * Filtering is the fundamental operation in image and video processing
   * @param src Input 8-bit 3-channel image
   * @param dst Output 8-bit 3-channel image
   * @param flags Edge preserving filters
   * @param sigmaS Range between 0 to 200
   * @param sigmaR Range between 0 to 1
   */
  edgePreservingFilter(
    src: InputArrayLike,
    dst: OutputArrayLike,
    flags?: EdgePreservingMethods,
    sigmaS?: number,
    sigmaR?: number
  ): void;
  /**
   * This filter enhances the details of a particular image
   * @param src Input 8-bit 3-channel image
   * @param dst Output image with the same size and type as src
   * @param sigmaS Range between 0 to 200
   * @param sigmaR Range between 0 to 1
   */
  detailEnhance(src: InputArrayLike, dst: OutputArrayLike, sigmaS?: number, sigmaR?: number): void;
  /**
   * Pencil-like non-photorealistic line drawing
   * @param src Input 8-bit 3-channel image
   * @param dst1 Output 8-bit 1-channel image
   * @param dst2 Output image with the same size and type as src
   * @param sigmaS Range between 0 to 200
   * @param sigmaR Range between 0 to 1
   * @param shadeFactor Range between 0 to 0.1
   */
  pencilSketch(
    src: InputArrayLike,
    dst1: OutputArrayLike,
    dst2: OutputArrayLike,
    sigmaS?: number,
    sigmaR?: number,
    shadeFactor?: number
  ): void;
  /**
   * Stylization aims to produce digital imagery with a wide variety of effects not focused on photorealism
   * @param src Input 8-bit 3-channel image
   * @param dst Output image with the same size and type as src
   * @param sigmaS Range between 0 to 200
   * @param sigmaR Range between 0 to 1
   */
  stylization(src: InputArrayLike, dst: OutputArrayLike, sigmaS?: number, sigmaR?: number): void;
  createFrameSource_Empty(): FrameSource;
  /**
   * @param fileName File path
   */
  createFrameSource_Video(fileName: string): FrameSource;
  /**
   * @param fileName File path
   */
  createFrameSource_Video_CUDA(fileName: string): FrameSource;
  /**
   * @param deviceId Device id
   */
  createFrameSource_Camera(deviceId: number): FrameSource;
  /** Create Bilateral TV-L1 Super Resolution */
  createSuperResolution_BTVL1(): SuperResolution;
  /** Create Bilateral TV-L1 Super Resolution */
  createSuperResolution_BTVL1_CUDA(): SuperResolution;
  createOptFlow_Farneback(): DenseOpticalFlowExt;
  createOptFlow_Farneback_GPU(): DenseOpticalFlowExt;
  createOptFlow_DualTVL1_GPU(): DenseOpticalFlowExt;
  createOptFlow_Brox_GPU(): DenseOpticalFlowExt;
  createOptFlow_PyrLK_GPU(): DenseOpticalFlowExt;
  /**
   * Finds an object center, size, and orientation
   * @param probImage Back projection of the object histogram
   * @param window Initial search window
   * @param criteria Stop criteria for the underlying MeanShift()
   */
  camShift(probImage: InputArrayLike, window: HostRef<Rect>, criteria: TermCriteria): RotatedRect;
  /**
   * Finds an object on a back projection image
   * @param probImage Back projection of the object histogram
   * @param window Initial search window
   * @param criteria Stop criteria for the iterative search algorithm
   */
  meanShift(probImage: InputArrayLike, window: HostRef<Rect>, criteria: TermCriteria): number;
  /**
   * Constructs a pyramid which can be used as input for calcOpticalFlowPyrLK
   * @param img 8-bit input image
   * @param pyramid output pyramid
   * @param winSize window size of optical flow algorithm
   * @param maxLevel 0-based maximal pyramid level number
   * @param withDerivatives set to precompute gradients for the every pyramid level
   * @param pyrBorder the border mode for pyramid layers
   * @param derivBorder the border mode for gradients
   * @param tryReuseInputImage put ROI of input image into the pyramid if possible
   */
  buildOpticalFlowPyramid(
    img: InputArrayLike,
    pyramid: OutputArrayLike,
    winSize: Size,
    maxLevel: number,
    withDerivatives?: boolean,
    pyrBorder?: BorderTypes,
    derivBorder?: BorderTypes,
    tryReuseInputImage?: boolean
  ): number;
  /**
   * Constructs a pyramid which can be used as input for calcOpticalFlowPyrLK
   * @param img 8-bit input image
   * @param pyramid output pyramid
   * @param winSize window size of optical flow algorithm
   * @param maxLevel 0-based maximal pyramid level number
   * @param withDerivatives set to precompute gradients for the every pyramid level
   * @param pyrBorder the border mode for pyramid layers
   * @param derivBorder the border mode for gradients
   * @param tryReuseInputImage put ROI of input image into the pyramid if possible
   */
  buildOpticalFlowPyramid(
    img: InputArrayLike,
    pyramid: HostOut<ClrArray<Mat>>,
    winSize: Size,
    maxLevel: number,
    withDerivatives?: boolean,
    pyrBorder?: BorderTypes,
    derivBorder?: BorderTypes,
    tryReuseInputImage?: boolean
  ): number;
  /**
   * computes sparse optical flow using multi-scale Lucas-Kanade algorithm
   * @param prevImg Prev img
   * @param nextImg Next img
   * @param prevPts Prev pts
   * @param nextPts Next pts
   * @param status Status
   * @param err Err
   * @param winSize Win size
   * @param maxLevel Max level
   * @param criteria Criteria
   * @param flags Operation flags
   * @param minEigThreshold Min eig threshold
   */
  calcOpticalFlowPyrLK(
    prevImg: InputArrayLike,
    nextImg: InputArrayLike,
    prevPts: InputArrayLike,
    nextPts: InputOutputArrayLike,
    status: OutputArrayLike,
    err: OutputArrayLike,
    winSize?: Size | null,
    maxLevel?: number,
    criteria?: TermCriteria | null,
    flags?: OpticalFlowFlags,
    minEigThreshold?: number
  ): void;
  /**
   * computes sparse optical flow using multi-scale Lucas-Kanade algorithm
   * @param prevImg Prev img
   * @param nextImg Next img
   * @param prevPts Prev pts
   * @param nextPts Next pts
   * @param status Status
   * @param err Err
   * @param winSize Win size
   * @param maxLevel Max level
   * @param criteria Criteria
   * @param flags Operation flags
   * @param minEigThreshold Min eig threshold
   */
  calcOpticalFlowPyrLK(
    prevImg: InputArrayLike,
    nextImg: InputArrayLike,
    prevPts: ClrArray<Point2f>,
    nextPts: HostRef<ClrArray<Point2f>>,
    status: HostOut<ClrArray<number>>,
    err: HostOut<ClrArray<number>>,
    winSize?: Size | null,
    maxLevel?: number,
    criteria?: TermCriteria | null,
    flags?: OpticalFlowFlags,
    minEigThreshold?: number
  ): void;
  /**
   * Computes a dense optical flow using the Gunnar Farneback's algorithm
   * @param prev first 8-bit single-channel input image
   * @param next second input image of the same size and the same type as prev
   * @param flow computed flow image that has the same size as prev and type CV_32FC2
   * @param pyrScale parameter, specifying the image scale (<1) to build pyramids for each image
   * @param levels number of pyramid layers including the initial image
   * @param winsize averaging window size; larger values increase the algorithm robustness to image noise
   * @param iterations number of iterations the algorithm does at each pyramid level
   * @param polyN size of the pixel neighborhood used to find polynomial expansion in each pixel
   * @param polySigma standard deviation of the Gaussian that is used to smooth derivatives used as a basis
   * @param flags operation flags that can be a combination of OPTFLOW_USE_INITIAL_FLOW and/or
   */
  calcOpticalFlowFarneback(
    prev: InputArrayLike,
    next: InputArrayLike,
    flow: InputOutputArrayLike,
    pyrScale: number,
    levels: number,
    winsize: number,
    iterations: number,
    polyN: number,
    polySigma: number,
    flags: OpticalFlowFlags
  ): void;
  /**
   * Computes the Enhanced Correlation Coefficient value between two images
   * @param templateImage single-channel template image; CV_8U or CV_32F array
   * @param inputImage single-channel input image to be warped to provide an image similar to templateImage
   * @param inputMask An optional mask to indicate valid values of inputImage
   */
  computeECC(
    templateImage: InputArrayLike,
    inputImage: InputArrayLike,
    inputMask?: InputArrayLike | null
  ): number;
  /**
   * Finds the geometric transform (warp) between two images in terms of the ECC criterion
   * @param templateImage single-channel template image; CV_8U or CV_32F array
   * @param inputImage single-channel input image which should be warped with the final warpMatrix in order
   * @param warpMatrix floating-point or mapping matrix (warp)
   * @param motionType parameter, specifying the type of motion
   * @param criteria parameter, specifying the termination criteria of the ECC algorithm
   * @param inputMask An optional mask to indicate valid values of inputImage
   * @param gaussFiltSize An optional value indicating size of gaussian blur filter; (DEFAULT: 5)
   */
  findTransformECC(
    templateImage: InputArrayLike,
    inputImage: InputArrayLike,
    warpMatrix: InputOutputArrayLike,
    motionType: MotionTypes,
    criteria: TermCriteria,
    inputMask?: InputArrayLike | null,
    gaussFiltSize?: number
  ): number;
  /**
   * Finds the geometric transform (warp) between two images in terms of the ECC criterion
   * @param templateImage single-channel template image; CV_8U or CV_32F array
   * @param inputImage single-channel input image which should be warped with the final warpMatrix in order
   * @param warpMatrix floating-point or mapping matrix (warp)
   * @param motionType parameter, specifying the type of motion
   * @param criteria parameter, specifying the termination criteria of the ECC algorithm
   * @param inputMask An optional mask to indicate valid values of inputImage
   */
  findTransformECC(
    templateImage: InputArrayLike,
    inputImage: InputArrayLike,
    warpMatrix: InputOutputArrayLike,
    motionType?: MotionTypes,
    criteria?: TermCriteria | null,
    inputMask?: InputArrayLike | null
  ): number;
  readonly FishEye: Cv2_FishEyeHost;
  readonly PartitionPredicate: Cv2_PartitionPredicateHost<any>;
}

/** Alias for `Cv2Host` static OpenCV function surface */
export type Cv2 = Cv2Host;
