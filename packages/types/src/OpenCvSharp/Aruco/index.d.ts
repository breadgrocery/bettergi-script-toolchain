// OpenCvSharp 4.11.0.20250507 generated declarations
import type {
  ClrArray,
  ClrEnum,
  ClrEnumerable,
  ClrHostType,
  ClrObject,
  HostOut
} from "../../Microsoft/ClearScript";
import type { DisposableCvObject } from "../Core";
import type { Point2f, Scalar } from "../Geometry";
import type { InputArrayLike, OutputArrayLike } from "../InputOutputArray";
import type { Mat } from "../Mat";
import type { Vec4i } from "../Vec";

/** corner refinement method */
export type CornerRefineMethod = ClrEnum<"OpenCvSharp.Aruco.CornerRefineMethod">;
export interface CornerRefineMethodHost extends ClrHostType<CornerRefineMethod> {
  /** Tag and corners detection based on the ArUco approach */
  readonly none: CornerRefineMethod;
  /** ArUco approach and refine the corners locations using corner subpixel accuracy */
  readonly subpix: CornerRefineMethod;
  /** ArUco approach and refine the corners locations using the contour-points line fitting */
  readonly contour: CornerRefineMethod;
  /** Tag and corners detection based on the AprilTag 2 approach */
  readonly aprilTag: CornerRefineMethod;
}

/** PredefinedDictionaryName */
export type PredefinedDictionaryName = ClrEnum<"OpenCvSharp.Aruco.PredefinedDictionaryName">;
export interface PredefinedDictionaryNameHost extends ClrHostType<PredefinedDictionaryName> {
  readonly Dict4X4_50: PredefinedDictionaryName;
  readonly Dict4X4_100: PredefinedDictionaryName;
  readonly Dict4X4_250: PredefinedDictionaryName;
  readonly Dict4X4_1000: PredefinedDictionaryName;
  readonly Dict5X5_50: PredefinedDictionaryName;
  readonly Dict5X5_100: PredefinedDictionaryName;
  readonly Dict5X5_250: PredefinedDictionaryName;
  readonly Dict5X5_1000: PredefinedDictionaryName;
  readonly Dict6X6_50: PredefinedDictionaryName;
  readonly Dict6X6_100: PredefinedDictionaryName;
  readonly Dict6X6_250: PredefinedDictionaryName;
  readonly Dict6X6_1000: PredefinedDictionaryName;
  readonly Dict7X7_50: PredefinedDictionaryName;
  readonly Dict7X7_100: PredefinedDictionaryName;
  readonly Dict7X7_250: PredefinedDictionaryName;
  readonly Dict7X7_1000: PredefinedDictionaryName;
  readonly dictArucoOriginal: PredefinedDictionaryName;
  readonly DictAprilTag_16h5: PredefinedDictionaryName;
  readonly DictAprilTag_25h9: PredefinedDictionaryName;
  readonly DictAprilTag_36h10: PredefinedDictionaryName;
  readonly DictAprilTag_36h11: PredefinedDictionaryName;
}

/** aruco module */
export interface CvArucoHost extends ClrHostType<unknown> {
  /**
   * Basic marker detection
   * @param image input image
   * @param dictionary indicates the type of markers that will be searched
   * @param corners vector of detected marker corners
   * @param ids vector of identifiers of the detected markers
   * @param parameters marker detection parameters
   * @param rejectedImgPoints contains the imgPoints of those squares whose inner code has not a correct
   */
  detectMarkers(
    image: InputArrayLike,
    dictionary: Dictionary,
    corners: HostOut<ClrArray<ClrArray<Point2f>>>,
    ids: HostOut<ClrArray<number>>,
    parameters: DetectorParameters,
    rejectedImgPoints: HostOut<ClrArray<ClrArray<Point2f>>>
  ): void;
  /**
   * Pose estimation for single markers
   * @param corners corners vector of already detected markers corners
   * @param markerLength the length of the markers' side
   * @param cameraMatrix input 3x3 floating-point camera matrix
   * @param distortionCoefficients vector of distortion coefficients of 4, 5, 8 or 12 elements
   * @param rvec array of output rotation vectors (@sa Rodrigues) (e.g. std::vector<cv::Vec3d>)
   * @param tvec array of output translation vectors (e.g. std::vector<cv::Vec3d>)
   * @param objPoints array of object points of all the marker corners
   */
  estimatePoseSingleMarkers(
    corners: ClrArray<ClrArray<Point2f>>,
    markerLength: number,
    cameraMatrix: InputArrayLike,
    distortionCoefficients: InputArrayLike,
    rvec: OutputArrayLike,
    tvec: OutputArrayLike,
    objPoints?: OutputArrayLike | null
  ): void;
  /**
   * Draw detected markers in image
   * @param image input/output image
   * @param corners positions of marker corners on input image
   * @param ids vector of identifiers for markers in markersCorners
   */
  drawDetectedMarkers(
    image: InputArrayLike,
    corners: ClrArray<ClrArray<Point2f>>,
    ids: ClrEnumerable<number>
  ): void;
  /**
   * Draw detected markers in image
   * @param image input/output image
   * @param corners positions of marker corners on input image
   * @param ids vector of identifiers for markers in markersCorners
   * @param borderColor color of marker borders
   */
  drawDetectedMarkers(
    image: InputArrayLike,
    corners: ClrArray<ClrArray<Point2f>>,
    ids: ClrEnumerable<number> | null,
    borderColor: Scalar
  ): void;
  /**
   * Returns one of the predefined dictionaries defined in PREDEFINED_DICTIONARY_NAME
   * @param name Name
   */
  getPredefinedDictionary(name: PredefinedDictionaryName): Dictionary;
  /**
   * Reads a new dictionary from FileNode
   * @param dictionaryFile The path of the dictionary file
   */
  readDictionary(dictionaryFile: string): Dictionary;
  /**
   * Detect ChArUco Diamond markers
   * @param image input image necessary for corner subpixel
   * @param markerCorners list of detected marker corners from detectMarkers function
   * @param markerIds list of marker ids in markerCorners
   * @param squareMarkerLengthRate rate between square and marker length: squareMarkerLengthRate = squareLength/markerLength
   * @param diamondCorners output list of detected diamond corners (4 corners per diamond)
   * @param diamondIds ids of the diamonds in diamondCorners
   * @param cameraMatrix Optional camera calibration matrix
   * @param distCoeffs Optional camera distortion coefficients
   */
  detectCharucoDiamond(
    image: InputArrayLike,
    markerCorners: ClrArray<ClrArray<Point2f>>,
    markerIds: ClrEnumerable<number>,
    squareMarkerLengthRate: number,
    diamondCorners: HostOut<ClrArray<ClrArray<Point2f>>>,
    diamondIds: HostOut<ClrArray<Vec4i>>,
    cameraMatrix?: InputArrayLike | null,
    distCoeffs?: InputArrayLike | null
  ): void;
  /**
   * Draw a set of detected ChArUco Diamond markers
   * @param image input/output image
   * @param diamondCorners positions of diamond corners in the same format returned by detectCharucoDiamond()
   * @param diamondIds vector of identifiers for diamonds in diamondCorners
   */
  drawDetectedDiamonds(
    image: InputArrayLike,
    diamondCorners: ClrArray<ClrArray<Point2f>>,
    diamondIds?: ClrEnumerable<Vec4i> | null
  ): void;
  /**
   * Draw a set of detected ChArUco Diamond markers
   * @param image input/output image
   * @param diamondCorners positions of diamond corners in the same format returned by detectCharucoDiamond()
   * @param diamondIds vector of identifiers for diamonds in diamondCorners
   * @param borderColor color of marker borders
   */
  drawDetectedDiamonds(
    image: InputArrayLike,
    diamondCorners: ClrArray<ClrArray<Point2f>>,
    diamondIds: ClrEnumerable<Vec4i> | null,
    borderColor: Scalar
  ): void;
}

/** Parameters for the detectMarker process */
export interface DetectorParameters extends ClrObject {
  /** minimum window size for adaptive thresholding before finding contours (default 3) */
  adaptiveThreshWinSizeMin: number;
  /** adaptiveThreshWinSizeMax: maximum window size for adaptive thresholding before finding contours(default 23) */
  adaptiveThreshWinSizeMax: number;
  /** increments from adaptiveThreshWinSizeMin to adaptiveThreshWinSizeMax during the thresholding(default 10) */
  adaptiveThreshWinSizeStep: number;
  /** constant for adaptive thresholding before finding contours (default 7) */
  adaptiveThreshConstant: number;
  /** determine minimum perimeter for marker contour to be detected */
  minMarkerPerimeterRate: number;
  /** determine maximum perimeter for marker contour to be detected */
  maxMarkerPerimeterRate: number;
  /** minimum accuracy during the polygonal approximation process to determine which contours are squares */
  polygonalApproxAccuracyRate: number;
  /** minimum distance between corners for detected markers relative to its perimeter(default 0.05) */
  minCornerDistanceRate: number;
  /** minimum distance of any corner to the image border for detected markers (in pixels) (default 3) */
  minDistanceToBorder: number;
  /** minimum mean distance between two marker corners to be considered similar */
  minMarkerDistanceRate: number;
  /** corner refinement method */
  cornerRefinementMethod: CornerRefineMethod;
  /** window size for the corner refinement process (in pixels) (default 5) */
  cornerRefinementWinSize: number;
  /** maximum number of iterations for stop criteria of the corner refinement process(default 30) */
  cornerRefinementMaxIterations: number;
  /** minimum error for the stop criteria of the corner refinement process(default: 0.1) */
  cornerRefinementMinAccuracy: number;
  /** number of bits of the marker border, i.e. marker border width (default 1) */
  markerBorderBits: number;
  /** number of bits (per dimension) for each cell of the marker when removing the perspective(default 8) */
  perspectiveRemovePixelPerCell: number;
  /** width of the margin of pixels on each cell not considered for the determination of the cell bit.Represents */
  perspectiveRemoveIgnoredMarginPerCell: number;
  /** maximum number of accepted erroneous bits in the border (i.e. number of allowed white bits in the border) */
  maxErroneousBitsInBorderRate: number;
  /** minimun standard deviation in pixels values during the decodification step to apply Otsu */
  minOtsuStdDev: number;
  /** errorCorrectionRate error correction rate respect to the maximun error correction capability for each */
  errorCorrectionRate: number;
  /** Detection of quads can be done on a lower-resolution image */
  aprilTagQuadDecimate: number;
  /** What Gaussian blur should be applied to the segmented image */
  aprilTagQuadSigma: number;
  /** reject quads containing too few pixels */
  aprilTagMinClusterPixels: number;
  /** how many corner candidates to consider when segmenting a group of pixels into a quad */
  aprilTagMaxNmaxima: number;
  /** Reject quads where pairs of edges have angles that are close to straight or close to 180 degrees */
  aprilTagCriticalRad: number;
  /** When fitting lines to the contours */
  aprilTagMaxLineFitMse: number;
  /** When we build our model of black & white pixels, we add an extra check that the white model must be */
  aprilTagMinWhiteBlackDiff: number;
  /** should the thresholded image be deglitched? Only useful for very noisy images */
  aprilTagDeglitch: number;
  /** to check if there is a white marker */
  detectInvertedMarker: boolean;
  /** enable the new and faster Aruco detection strategy */
  useAruco3Detection: boolean;
  /** minimum side length of a marker in the canonical image */
  minSideLengthCanonicalImg: number;
  /** range [0,1], eq (2) from paper */
  minMarkerLengthRatioOriginalImg: number;
}
export interface DetectorParametersHost extends ClrHostType<DetectorParameters> {
  /** Constructor */
  new (): DetectorParameters;
}

/** Dictionary/Set of markers */
export interface Dictionary extends DisposableCvObject {
  /** Marker code information */
  readonly bytesList: Mat;
  /** Number of bits per dimension */
  markerSize: number;
  /** Maximum number of bits that can be corrected */
  maxCorrectionBits: number;
  /**
   * Given a matrix of bits
   * @param onlyBits Only bits
   * @param idx Index
   * @param rotation Rotation
   * @param maxCorrectionRate Max correction rate
   */
  identify(
    onlyBits: Mat,
    idx: HostOut<number>,
    rotation: HostOut<number>,
    maxCorrectionRate: number
  ): boolean;
  /**
   * Returns the distance of the input bits to the specific id
   * @param bits Bits
   * @param id Id
   * @param allRotations All rotations
   */
  getDistanceToId(bits: InputArrayLike, id: number, allRotations?: boolean): number;
  /**
   * Generate a canonical marker image
   * @param id Id
   * @param sidePixels Side pixels
   * @param img Input image
   * @param borderBits Border bits
   */
  generateImageMarker(
    id: number,
    sidePixels: number,
    img: OutputArrayLike,
    borderBits?: number
  ): void;
}
export interface DictionaryHost extends ClrHostType<Dictionary> {
  /**
   * Transform matrix of bits to list of bytes in the 4 rotations
   * @param bits Bits
   */
  getByteListFromBits(bits: Mat): Mat;
  /**
   * Transform list of bytes to matrix of bits
   * @param byteList Byte list
   * @param markerSize Marker size
   */
  getBitsFromByteList(byteList: Mat, markerSize: number): Mat;
}
