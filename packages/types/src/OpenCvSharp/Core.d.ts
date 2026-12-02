// OpenCvSharp 4.11.0.20250507 generated declarations
import type {
  ClrArray,
  ClrChar,
  ClrDelegate,
  ClrDisposable,
  ClrEnumerable,
  ClrException,
  ClrHostType,
  ClrObject,
  ClrReadOnlyIndexer,
  ClrReadOnlyList,
  HostOut,
  HostRef,
  HostType
} from "../Microsoft/ClearScript";
import type { WaveCorrectKind } from "./Detail";
import type {
  AKAZEDescriptorType,
  AgastFeatureDetector_DetectorType,
  AgastFeatureDetector_DetectorTypeHost,
  BorderTypes,
  CameraChannels,
  CapturePosAviRatio,
  CaptureType,
  DistanceTypes,
  DistributionType,
  ErrorCode,
  FileNode_Types,
  FileNode_TypesHost,
  FileStorage_Modes,
  FileStorage_ModesHost,
  FileStorage_States,
  FileStorage_StatesHost,
  HaarDetectionTypes,
  HistogramNormType,
  ImwriteFlags,
  KAZEDiffusivityType,
  KMeansFlags,
  LineSegmentDetectorModes,
  LocalOptimMethod,
  NeighborSearchMethod,
  NextEdgeType,
  NormTypes,
  ORBScoreType,
  PCA_Flags,
  PCA_FlagsHost,
  PixelConnectivity,
  SVD_Flags,
  SVD_FlagsHost,
  SamplingMethod,
  ScoreMethod,
  StereoSGBMMode,
  Stitcher_Mode,
  Stitcher_ModeHost,
  Stitcher_Status,
  Stitcher_StatusHost,
  VideoAccelerationType,
  VideoCaptureAPIs,
  VideoCaptureProperties,
  VideoWriterProperties,
  WindowFlags,
  WindowPropertyFlags
} from "./Enums";
import type { IndexParams, SearchParams } from "./Flann";
import type {
  DMatch,
  KeyPoint,
  Point,
  Point2d,
  Point2f,
  Point3d,
  Point3f,
  Point3i,
  Range,
  Rect,
  Rect2d,
  Rect2f,
  Scalar,
  Size,
  Size2d,
  Size2f,
  TermCriteria
} from "./Geometry";
import type { InputArrayLike, InputOutputArrayLike, OutputArrayLike } from "./InputOutputArray";
import type { ReadOnlyArray2D } from "./Internal";
import type { Mat, MatTypeLike, SparseMat, UMat } from "./Mat";
import type {
  Vec2b,
  Vec2d,
  Vec2f,
  Vec2i,
  Vec2s,
  Vec2w,
  Vec3b,
  Vec3d,
  Vec3f,
  Vec3i,
  Vec3s,
  Vec3w,
  Vec4b,
  Vec4d,
  Vec4f,
  Vec4i,
  Vec4s,
  Vec4w,
  Vec6b,
  Vec6d,
  Vec6f,
  Vec6i,
  Vec6s,
  Vec6w
} from "./Vec";

/** Accepts `FourCC` or any type with a C# implicit conversion to `FourCC` */
export type FourCCLike = FourCC | number;

/** Base class for high-level OpenCV algorithms */
export interface Algorithm extends DisposableCvObject {
  /** Returns true if the Algorithm is empty (e.g. in the very beginning or after unsuccessful read */
  readonly empty: boolean;
  /**
   * Stores algorithm parameters in a file storage
   * @param fs File storage
   */
  write(fs: FileStorage): void;
  /**
   * Reads algorithm parameters from a file storage
   * @param fn File node
   */
  read(fn: FileNode): void;
  /**
   * Saves the algorithm to a file
   * @param fileName File path
   */
  save(fileName: string): void;
  /** Returns the algorithm string identifier */
  getDefaultName(): string;
}
export interface AlgorithmHost extends ClrHostType<Algorithm> {}

/** A class which has a pointer of OpenCV structure */
export interface CvObject extends ClrObject {}
export interface CvObjectHost extends ClrHostType<CvObject> {}

/** DisposableObject + ICvPtrHolder */
export interface DisposableCvObject extends DisposableObject {}
export interface DisposableCvObjectHost extends ClrHostType<DisposableCvObject> {}

/** Represents a class which manages its own memory */
export interface DisposableObject extends ClrObject {
  /** Gets a value indicating whether this instance has been disposed */
  readonly isDisposed: boolean;
  /** Gets or sets a value indicating whether you permit disposing this instance */
  isEnabledDispose: boolean;
  /** Releases the resources */
  dispose(): void;
  /** If this object is disposed, then ObjectDisposedException is thrown */
  throwIfDisposed(): void;
}
export interface DisposableObjectHost extends ClrHostType<DisposableObject> {}

/** The default exception to be thrown by OpenCV */
export interface OpenCVException extends ClrException {
  /** The numeric code for error status */
  status: ErrorCode;
  /** The source file name where error is encountered */
  funcName: string;
  /** A description of the error */
  errMsg: string;
  /** The source file name where error is encountered */
  fileName: string;
  /** The line number in the source where error is encountered */
  line: number;
}
export interface OpenCVExceptionHost extends ClrHostType<OpenCVException> {
  /**
   * Constructor
   * @param status The numeric code for error status
   * @param funcName The source file name where error is encountered
   * @param errMsg A description of the error
   * @param fileName The source file name where error is encountered
   * @param line The line number in the source where error is encountered
   */
  new (
    status: ErrorCode,
    funcName: string,
    errMsg: string,
    fileName: string,
    line: number
  ): OpenCVException;
  new (): OpenCVException;
  /**
   * @param message Message
   */
  new (message: string): OpenCVException;
  /**
   * @param message Message
   * @param innerException Inner exception
   */
  new (message: string, innerException: ClrException): OpenCVException;
}

/** The exception that is thrown by OpenCvSharp */
export interface OpenCvSharpException extends ClrException {}
export interface OpenCvSharpExceptionHost extends ClrHostType<OpenCvSharpException> {
  new (): OpenCvSharpException;
  /**
   * @param message Message
   */
  new (message: string): OpenCvSharpException;
  /**
   * @param message Message
   * @param innerException Inner exception
   */
  new (message: string, innerException: ClrException): OpenCvSharpException;
}

/** Template class for smart reference-counting pointers */
export interface Ptr extends DisposableCvObject {}
export interface PtrHost extends ClrHostType<Ptr> {}

/** Class implementing the AKAZE keypoint detector and descriptor extractor, described in */
export interface AKAZE extends Feature2D {
  akazeDescriptorType: AKAZEDescriptorType;
  akazeDescriptorSize: number;
  akazeDescriptorChannels: number;
  threshold: number;
  nOctaves: number;
  nOctaveLayers: number;
  diffusivityType: KAZEDiffusivityType;
}
export interface AKAZEHost extends ClrHostType<AKAZE> {
  /**
   * The AKAZE constructor
   * @param descriptorType Type of the extracted descriptor: DESCRIPTOR_KAZE, DESCRIPTOR_KAZE_UPRIGHT
   * @param descriptorSize Size of the descriptor in bits
   * @param descriptorChannels Number of channels in the descriptor (1, 2, 3)
   * @param threshold Detector response threshold to accept point
   * @param nOctaves Maximum octave evolution of the image
   * @param nOctaveLayers Default number of sublevels per scale level
   * @param diffusivity Diffusivity type
   */
  create(
    descriptorType?: AKAZEDescriptorType,
    descriptorSize?: number,
    descriptorChannels?: number,
    threshold?: number,
    nOctaves?: number,
    nOctaveLayers?: number,
    diffusivity?: KAZEDiffusivityType
  ): AKAZE;
}

/** Detects corners using the AGAST algorithm */
export interface AgastFeatureDetector extends Feature2D {
  /** threshold on difference between intensity of the central pixel and pixels of a circle around this pixel */
  threshold: number;
  /** if true, non-maximum suppression is applied to detected corners (keypoints) */
  nonmaxSuppression: number;
  /** type one of the four neighborhoods as defined in the paper */
  type: AgastFeatureDetector_DetectorType;
}
export interface AgastFeatureDetectorHost extends ClrHostType<AgastFeatureDetector> {
  /**
   * The AgastFeatureDetector constructor
   * @param threshold threshold on difference between intensity of the central pixel and pixels of a circle
   * @param nonmaxSuppression if true, non-maximum suppression is applied to detected corners (keypoints)
   * @param type Type
   */
  create(
    threshold?: number,
    nonmaxSuppression?: boolean,
    type?: AgastFeatureDetector_DetectorType
  ): AgastFeatureDetector;
  readonly DetectorType: AgastFeatureDetector_DetectorTypeHost;
}

/** Brute-force descriptor matcher */
export interface BFMatcher extends Omit<DescriptorMatcher, "isMaskSupported"> {
  /** Return true if the matcher supports mask in match methods */
  isMaskSupported(): boolean;
}
export interface BFMatcherHost extends ClrHostType<BFMatcher> {
  /**
   * @param normType Norm type
   * @param crossCheck Cross check
   */
  new (normType?: NormTypes, crossCheck?: boolean): BFMatcher;
}

/** Brute-force descriptor matcher */
export interface BOWImgDescriptorExtractor extends DisposableCvObject {
  /**
   * Sets a visual vocabulary
   * @param vocabulary Vocabulary (can be trained using the inheritor of BOWTrainer )
   */
  setVocabulary(vocabulary: Mat): void;
  /** Returns the set vocabulary */
  getVocabulary(): Mat;
  /**
   * Computes an image descriptor using the set visual vocabulary
   * @param image Image, for which the descriptor is computed
   * @param keypoints Keypoints detected in the input image
   * @param imgDescriptor Computed output image descriptor
   * @param pointIdxsOfClusters pointIdxsOfClusters Indices of keypoints that belong to the cluster
   * @param descriptors Descriptors of the image keypoints that are returned if they are non-zero
   */
  compute(
    image: InputArrayLike,
    keypoints: HostRef<ClrArray<KeyPoint>>,
    imgDescriptor: OutputArrayLike,
    pointIdxsOfClusters: HostOut<ClrArray<ClrArray<number>>>,
    descriptors?: Mat | null
  ): void;
  /**
   * Computes an image descriptor using the set visual vocabulary
   * @param keypointDescriptors Computed descriptors to match with vocabulary
   * @param imgDescriptor Computed output image descriptor
   * @param pointIdxsOfClusters Indices of keypoints that belong to the cluster
   */
  compute(
    keypointDescriptors: InputArrayLike,
    imgDescriptor: OutputArrayLike,
    pointIdxsOfClusters: HostOut<ClrArray<ClrArray<number>>>
  ): void;
  /**
   * Computes an image descriptor using the set visual vocabulary
   * @param image Image, for which the descriptor is computed
   * @param keypoints Keypoints detected in the input image
   * @param imgDescriptor Computed output image descriptor
   */
  compute2(image: Mat, keypoints: HostRef<ClrArray<KeyPoint>>, imgDescriptor: Mat): void;
  /** Returns an image descriptor size if the vocabulary is set */
  descriptorSize(): number;
  /** Returns an image descriptor type */
  descriptorType(): number;
}
export interface BOWImgDescriptorExtractorHost extends ClrHostType<BOWImgDescriptorExtractor> {
  /**
   * The constructor
   * @param dextractor Descriptor extractor that is used to compute descriptors for an input image and its
   * @param dmatcher Descriptor matcher that is used to find the nearest word of the trained vocabulary
   */
  new (dextractor: Feature2D, dmatcher: DescriptorMatcher): BOWImgDescriptorExtractor;
  /**
   * The constructor
   * @param dmatcher Descriptor matcher that is used to find the nearest word of the trained vocabulary
   */
  new (dmatcher: DescriptorMatcher): BOWImgDescriptorExtractor;
}

/** Brute-force descriptor matcher */
export interface BOWKMeansTrainer extends Omit<BOWTrainer, "cluster"> {
  /** Clusters train descriptors */
  cluster(): Mat;
  /**
   * Clusters train descriptors
   * @param descriptors Descriptors to cluster
   */
  cluster(descriptors: Mat): Mat;
}
export interface BOWKMeansTrainerHost extends ClrHostType<BOWKMeansTrainer> {
  /**
   * The constructor
   * @param clusterCount Cluster count
   * @param termcrit Termcrit
   * @param attempts Attempts
   * @param flags Operation flags
   */
  new (
    clusterCount: number,
    termcrit?: TermCriteria | null,
    attempts?: number,
    flags?: KMeansFlags
  ): BOWKMeansTrainer;
}

/** Brute-force descriptor matcher */
export interface BOWTrainer extends DisposableCvObject {
  /**
   * Adds descriptors to a training set
   * @param descriptors descriptors Descriptors to add to a training set
   */
  add(descriptors: Mat): void;
  /** Returns a training set of descriptors */
  getDescriptors(): ClrArray<Mat>;
  /** Returns the count of all descriptors stored in the training set */
  descriptorsCount(): number;
  clear(): void;
  /** Clusters train descriptors */
  cluster(): Mat;
  /**
   * Clusters train descriptors
   * @param descriptors Descriptors to cluster
   */
  cluster(descriptors: Mat): Mat;
}
export interface BOWTrainerHost extends ClrHostType<BOWTrainer> {}

/** BRISK implementation */
export interface BRISK extends Feature2D {}
export interface BRISKHost extends ClrHostType<BRISK> {
  /**
   * The BRISK constructor
   * @param thresh AGAST detection threshold score
   * @param octaves detection octaves
   * @param patternScale apply this scale to the pattern used for sampling the neighbourhood of a keypoint
   */
  create(thresh?: number, octaves?: number, patternScale?: number): BRISK;
  /**
   * The BRISK constructor for a custom pattern
   * @param radiusList defines the radii (in pixels) where the samples around a keypoint are taken
   * @param numberList defines the number of sampling points on the sampling circle
   * @param dMax threshold for the short pairings used for descriptor formation
   * @param dMin threshold for the long pairings used for orientation determination
   * @param indexChange index remapping of the bits
   */
  create(
    radiusList: ClrEnumerable<number>,
    numberList: ClrEnumerable<number>,
    dMax?: number,
    dMin?: number,
    indexChange?: ClrEnumerable<number> | null
  ): BRISK;
  /**
   * The BRISK constructor for a custom pattern, detection threshold and octaves
   * @param thresh AGAST detection threshold score
   * @param octaves detection octaves
   * @param radiusList defines the radii (in pixels) where the samples around a keypoint are taken
   * @param numberList defines the number of sampling points on the sampling circle
   * @param dMax threshold for the short pairings used for descriptor formation
   * @param dMin threshold for the long pairings used for orientation determination
   * @param indexChange index remapping of the bits
   */
  create(
    thresh: number,
    octaves: number,
    radiusList: ClrEnumerable<number>,
    numberList: ClrEnumerable<number>,
    dMax?: number,
    dMin?: number,
    indexChange?: ClrEnumerable<number> | null
  ): BRISK;
}

/** The Base Class for Background/Foreground Segmentation */
export interface BackgroundSubtractor extends Algorithm {
  /**
   * the update operator that takes the next video frame and returns the current foreground mask as 8-bit binary
   * @param image Input image
   * @param fgmask Fgmask
   * @param learningRate Learning rate
   */
  apply(image: InputArrayLike, fgmask: OutputArrayLike, learningRate?: number): void;
  /**
   * computes a background image
   * @param backgroundImage Background image
   */
  getBackgroundImage(backgroundImage: OutputArrayLike): void;
}
export interface BackgroundSubtractorHost extends ClrHostType<BackgroundSubtractor> {}

/** Background Subtractor module */
export interface BackgroundSubtractorGMG extends BackgroundSubtractor {
  maxFeatures: number;
  defaultLearningRate: number;
  numFrames: number;
  quantizationLevels: number;
  backgroundPrior: number;
  smoothingRadius: number;
  decisionThreshold: number;
  updateBackgroundModel: boolean;
  minVal: number;
  maxVal: number;
}
export interface BackgroundSubtractorGMGHost extends ClrHostType<BackgroundSubtractorGMG> {
  /**
   * Creates a GMG Background Subtractor
   * @param initializationFrames number of frames used to initialize the background models
   * @param decisionThreshold Threshold value, above which it is marked foreground, else background
   */
  create(initializationFrames?: number, decisionThreshold?: number): BackgroundSubtractorGMG;
}

/** K nearest neigbours algorithm */
export interface BackgroundSubtractorKNN extends BackgroundSubtractor {
  /** Gets or sets the number of last frames that affect the background model */
  history: number;
  /** Gets or sets the number of data samples in the background model */
  nSamples: number;
  /** Gets or sets the threshold on the squared distance between the pixel and the sample */
  dist2Threshold: number;
  /** Returns the number of neighbours, the k in the kNN */
  knnSamples: number;
  /** Returns the shadow detection flag */
  detectShadows: boolean;
  /** Gets or sets the shadow value */
  shadowValue: number;
  /** Gets or sets the shadow threshold */
  shadowThreshold: number;
}
export interface BackgroundSubtractorKNNHost extends ClrHostType<BackgroundSubtractorKNN> {
  /**
   * Creates KNN Background Subtractor
   * @param history Length of the history
   * @param dist2Threshold Threshold on the squared distance between the pixel and the sample to decide whether
   * @param detectShadows If true, the algorithm will detect shadows and mark them
   */
  create(
    history?: number,
    dist2Threshold?: number,
    detectShadows?: boolean
  ): BackgroundSubtractorKNN;
}

/** Gaussian Mixture-based Backbround/Foreground Segmentation Algorithm */
export interface BackgroundSubtractorMOG extends BackgroundSubtractor {
  history: number;
  nMixtures: number;
  backgroundRatio: number;
  noiseSigma: number;
}
export interface BackgroundSubtractorMOGHost extends ClrHostType<BackgroundSubtractorMOG> {
  /**
   * Creates mixture-of-gaussian background subtractor
   * @param history Length of the history
   * @param nMixtures Number of Gaussian mixtures
   * @param backgroundRatio Background ratio
   * @param noiseSigma Noise strength (standard deviation of the brightness or each color channel)
   */
  create(
    history?: number,
    nMixtures?: number,
    backgroundRatio?: number,
    noiseSigma?: number
  ): BackgroundSubtractorMOG;
}

/** The Base Class for Background/Foreground Segmentation */
export interface BackgroundSubtractorMOG2 extends BackgroundSubtractor {
  /** Gets or sets the number of last frames that affect the background model */
  history: number;
  /** Gets or sets the number of gaussian components in the background model */
  nMixtures: number;
  /** Gets or sets the "background ratio" parameter of the algorithm */
  backgroundRatio: number;
  /** Gets or sets the variance threshold for the pixel-model match */
  varThreshold: number;
  /** Gets or sets the variance threshold for the pixel-model match used for new mixture component generation */
  varThresholdGen: number;
  /** Gets or sets the initial variance of each gaussian component */
  varInit: number;
  varMin: number;
  varMax: number;
  /** Gets or sets the complexity reduction threshold */
  complexityReductionThreshold: number;
  /** Gets or sets the shadow detection flag */
  detectShadows: boolean;
  /** Gets or sets the shadow value */
  shadowValue: number;
  /** Gets or sets the shadow threshold */
  shadowThreshold: number;
}
export interface BackgroundSubtractorMOG2Host extends ClrHostType<BackgroundSubtractorMOG2> {
  /**
   * Creates MOG2 Background Subtractor
   * @param history Length of the history
   * @param varThreshold Threshold on the squared Mahalanobis distance between the pixel and the model to decide
   * @param detectShadows If true, the algorithm will detect shadows and mark them
   */
  create(
    history?: number,
    varThreshold?: number,
    detectShadows?: boolean
  ): BackgroundSubtractorMOG2;
}

export interface BroxOpticalFlow extends DenseOpticalFlowExt {
  alpha: number;
  gamma: number;
  scaleFactor: number;
  innerIterations: number;
  outerIterations: number;
  solverIterations: number;
}
export interface BroxOpticalFlowHost extends ClrHostType<BroxOpticalFlow> {}

/** Contrast Limited Adaptive Histogram Equalization */
export interface CLAHE extends Algorithm {
  /** Gets or sets threshold for contrast limiting */
  clipLimit: number;
  /** Gets or sets size of grid for histogram equalization */
  tilesGridSize: Size;
  /**
   * Equalizes the histogram of a grayscale image using Contrast Limited Adaptive Histogram Equalization
   * @param src Source image of type CV_8UC1 or CV_16UC1
   * @param dst Destination image
   */
  apply(src: InputArrayLike, dst: OutputArrayLike): void;
  collectGarbage(): void;
}
export interface CLAHEHost extends ClrHostType<CLAHE> {
  /**
   * Creates a predefined CLAHE object
   * @param clipLimit Clip limit
   * @param tileGridSize Tile grid size
   */
  create(clipLimit?: number, tileGridSize?: Size | null): CLAHE;
}

/** The base class for camera response calibration algorithms */
export interface CalibrateCRF extends Algorithm {
  /**
   * Recovers inverse camera response
   * @param src vector of input images
   * @param dst 256x1 matrix with inverse camera response function
   * @param times vector of exposure time values for each image
   */
  process(src: ClrEnumerable<Mat>, dst: OutputArrayLike, times: ClrEnumerable<number>): void;
}
export interface CalibrateCRFHost extends ClrHostType<CalibrateCRF> {}

/** CalibrateDebevec object */
export interface CalibrateDebevec extends CalibrateCRF {
  lambda: number;
  samples: number;
  random: boolean;
}
export interface CalibrateDebevecHost extends ClrHostType<CalibrateDebevec> {
  /**
   * Creates the empty model
   * @param samples number of pixel locations to use
   * @param lambda smoothness term weight
   * @param random if true sample pixel locations are chosen at random, otherwise the form a rectangular grid
   */
  create(samples?: number, lambda?: number, random?: boolean): CalibrateDebevec;
}

/** CalibrateRobertson object */
export interface CalibrateRobertson extends CalibrateCRF {
  maxIter: number;
  threshold: number;
  readonly radiance: Mat;
}
export interface CalibrateRobertsonHost extends ClrHostType<CalibrateRobertson> {
  /**
   * Creates CalibrateRobertson object
   * @param maxIter maximal number of Gauss-Seidel solver iterations
   * @param threshold target difference between results of two successive steps of the minimization
   */
  create(maxIter?: number, threshold?: number): CalibrateRobertson;
}

/** Cascade classifier class for object detection */
export interface CascadeClassifier extends DisposableCvObject {
  /** Checks whether the classifier has been loaded */
  empty(): boolean;
  /**
   * Loads a classifier from a file
   * @param fileName Name of the file from which the classifier is loaded
   */
  load(fileName: string): boolean;
  /**
   * Reads a classifier parameters from a file storage
   * @param fn File node
   */
  read(fn: FileNode): boolean;
  /**
   * Detects objects of different sizes in the input image
   * @param image Matrix of the type CV_8U containing an image where objects are detected
   * @param scaleFactor Parameter specifying how much the image size is reduced at each image scale
   * @param minNeighbors Parameter specifying how many neighbors each candidate rectangle should have to retain it
   * @param flags Parameter with the same meaning for an old cascade as in the function cvHaarDetectObjects
   * @param minSize Minimum possible object size
   * @param maxSize Maximum possible object size
   */
  detectMultiScale(
    image: Mat,
    scaleFactor?: number,
    minNeighbors?: number,
    flags?: HaarDetectionTypes,
    minSize?: Size | null,
    maxSize?: Size | null
  ): ClrArray<Rect>;
  /**
   * Detects objects of different sizes in the input image
   * @param image Matrix of the type CV_8U containing an image where objects are detected
   * @param rejectLevels Reject levels
   * @param levelWeights Level weights
   * @param scaleFactor Parameter specifying how much the image size is reduced at each image scale
   * @param minNeighbors Parameter specifying how many neighbors each candidate rectangle should have to retain it
   * @param flags Parameter with the same meaning for an old cascade as in the function cvHaarDetectObjects
   * @param minSize Minimum possible object size
   * @param maxSize Maximum possible object size
   * @param outputRejectLevels Output reject levels
   */
  detectMultiScale(
    image: Mat,
    rejectLevels: HostOut<ClrArray<number>>,
    levelWeights: HostOut<ClrArray<number>>,
    scaleFactor?: number,
    minNeighbors?: number,
    flags?: HaarDetectionTypes,
    minSize?: Size | null,
    maxSize?: Size | null,
    outputRejectLevels?: boolean
  ): ClrArray<Rect>;
  isOldFormatCascade(): boolean;
  getOriginalWindowSize(): Size;
  getFeatureType(): number;
}
export interface CascadeClassifierHost extends ClrHostType<CascadeClassifier> {
  /** Default constructor */
  new (): CascadeClassifier;
  /**
   * Loads a classifier from a file
   * @param fileName Name of the file from which the classifier is loaded
   */
  new (fileName: string): CascadeClassifier;
}

/** connected components that is returned from Cv2.ConnectedComponentsEx */
export interface ConnectedComponents extends ClrObject {
  /** All blobs */
  readonly blobs: ClrReadOnlyList<ConnectedComponents_Blob>;
  /** destination labeled value */
  readonly labels: ReadOnlyArray2D<number>;
  /** The number of labels -1 */
  readonly labelCount: number;
  /**
   * Filter a image with the specified label value
   * @param src Source image
   * @param dst Destination image
   * @param labelValue Label value
   */
  filterByLabel(src: Mat, dst: Mat, labelValue: number): void;
  /**
   * Filter a image with the specified label values
   * @param src Source image
   * @param dst Destination image
   * @param labelValues Label values
   */
  filterByLabels(src: Mat, dst: Mat, labelValues: ClrEnumerable<number>): void;
  /**
   * Filter a image with the specified blob object
   * @param src Source image
   * @param dst Destination image
   * @param blob Blob value
   */
  filterByBlob(src: Mat, dst: Mat, blob: ConnectedComponents_Blob): void;
  /**
   * Filter a image with the specified blob objects
   * @param src Source image
   * @param dst Destination image
   * @param blobs Blob values
   */
  filterByBlobs(src: Mat, dst: Mat, blobs: ClrEnumerable<ConnectedComponents_Blob>): void;
  /**
   * Draws all blobs to the specified image
   * @param img The target image to be drawn
   */
  renderBlobs(img: Mat): void;
  /** Find the largest blob */
  getLargestBlob(): ConnectedComponents_Blob;
}
export interface ConnectedComponentsHost extends ClrHostType<ConnectedComponents> {
  readonly Blob: ConnectedComponents_BlobHost;
}

/** One blob */
export interface ConnectedComponents_Blob extends ClrObject {
  /** Label value */
  readonly label: number;
  /** Floating point centroid (x,y) */
  readonly centroid: Point2d;
  /** The leftmost (x) coordinate which is the inclusive start of the bounding box in the horizontal direction */
  readonly left: number;
  /** The topmost (y) coordinate which is the inclusive start of the bounding box in the vertical direction */
  readonly top: number;
  /** The horizontal size of the bounding box */
  readonly width: number;
  /** The vertical size of the bounding box */
  readonly height: number;
  /** The bounding box */
  readonly rect: Rect;
  /** The total area (in pixels) of the connected component */
  readonly area: number;
}
export interface ConnectedComponents_BlobHost extends ClrHostType<ConnectedComponents_Blob> {
  new (): ConnectedComponents_Blob;
}

/** Trackbar that is shown on OpenCV Window */
export interface CvTrackbar extends DisposableObject {
  /** Name of this trackbar */
  readonly trackbarName: string;
  /** Name of parent window */
  readonly windowName: string;
  readonly callback: TrackbarCallback;
  /** Gets or sets a numeric value that represents the current position of the scroll box on the track bar */
  pos: number;
  /** Result value of cv::createTrackbar */
  readonly result: number;
  /**
   * Sets the trackbar maximum position
   * @param maxVal New maximum position
   */
  setMax(maxVal: number): void;
  /**
   * Sets the trackbar minimum position
   * @param minVal New minimum position
   */
  setMin(minVal: number): void;
}
export interface CvTrackbarHost extends ClrHostType<CvTrackbar> {}

export interface DenseOpticalFlowExt extends Algorithm {
  /** Clear all inner buffers */
  collectGarbage(): void;
  /**
   * @param frame0 Frame0
   * @param frame1 Frame1
   * @param flow1 Flow1
   * @param flow2 Flow2
   */
  calc(
    frame0: InputArrayLike,
    frame1: InputArrayLike,
    flow1: OutputArrayLike,
    flow2?: OutputArrayLike | null
  ): void;
}
export interface DenseOpticalFlowExtHost extends ClrHostType<DenseOpticalFlowExt> {
  createFarneback(): DenseOpticalFlowExt;
  createFarneback_CUDA(): DenseOpticalFlowExt;
  createDualTVL1(): DenseOpticalFlowExt;
  createDualTVL1_CUDA(): DenseOpticalFlowExt;
  createBrox_CUDA(): DenseOpticalFlowExt;
  createPyrLK_CUDA(): DenseOpticalFlowExt;
}

export interface DescriptorMatcher extends Omit<Algorithm, "empty"> {
  /**
   * Add descriptors to train descriptor collection
   * @param descriptors Descriptors to add
   */
  add(descriptors: ClrEnumerable<Mat>): void;
  /** Get train descriptors collection */
  getTrainDescriptors(): ClrArray<Mat>;
  /** Clear train descriptors collection */
  clear(): void;
  /** Return true if there are not train descriptors in collection */
  empty(): boolean;
  /** Return true if the matcher supports mask in match methods */
  isMaskSupported(): boolean;
  /** Train matcher (e.g. train flann index) */
  train(): void;
  /**
   * Find one best match for each query descriptor (if mask is empty)
   * @param queryDescriptors Query descriptors
   * @param trainDescriptors Train descriptors
   * @param mask Optional operation mask
   */
  match(queryDescriptors: Mat, trainDescriptors: Mat, mask?: Mat | null): ClrArray<DMatch>;
  /**
   * Find one best match for each query descriptor (if mask is empty)
   * @param queryDescriptors Query descriptors
   * @param masks Masks
   */
  match(queryDescriptors: Mat, masks?: ClrArray<Mat> | null): ClrArray<DMatch>;
  /**
   * Find k best matches for each query descriptor (in increasing order of distances)
   * @param queryDescriptors Query descriptors
   * @param trainDescriptors Train descriptors
   * @param k Parameter `k`
   * @param mask Optional operation mask
   * @param compactResult Compact result
   */
  knnMatch(
    queryDescriptors: Mat,
    trainDescriptors: Mat,
    k: number,
    mask?: Mat | null,
    compactResult?: boolean
  ): ClrArray<ClrArray<DMatch>>;
  /**
   * Find k best matches for each query descriptor (in increasing order of distances)
   * @param queryDescriptors Query descriptors
   * @param k Parameter `k`
   * @param masks Masks
   * @param compactResult Compact result
   */
  knnMatch(
    queryDescriptors: Mat,
    k: number,
    masks?: ClrArray<Mat> | null,
    compactResult?: boolean
  ): ClrArray<ClrArray<DMatch>>;
  /**
   * Find best matches for each query descriptor which have distance less than maxDistance
   * @param queryDescriptors Query descriptors
   * @param trainDescriptors Train descriptors
   * @param maxDistance Max distance
   * @param mask Optional operation mask
   * @param compactResult Compact result
   */
  radiusMatch(
    queryDescriptors: Mat,
    trainDescriptors: Mat,
    maxDistance: number,
    mask?: Mat | null,
    compactResult?: boolean
  ): ClrArray<ClrArray<DMatch>>;
  /**
   * Find best matches for each query descriptor which have distance less than maxDistance
   * @param queryDescriptors Query descriptors
   * @param maxDistance Max distance
   * @param masks Masks
   * @param compactResult Compact result
   */
  radiusMatch(
    queryDescriptors: Mat,
    maxDistance: number,
    masks?: ClrArray<Mat> | null,
    compactResult?: boolean
  ): ClrArray<ClrArray<DMatch>>;
}
export interface DescriptorMatcherHost extends ClrHostType<DescriptorMatcher> {
  /**
   * Create descriptor matcher by type name
   * @param descriptorMatcherType Descriptor matcher type
   */
  create(descriptorMatcherType: string): DescriptorMatcher;
}

/** struct for detection region of interest (ROI) */
export interface DetectionROI extends ClrObject {
  /** scale(size) of the bounding box */
  readonly scale: number;
  /** set of requested locations to be evaluated */
  readonly locations: ClrReadOnlyList<Point>;
  /** vector that will contain confidence values for each location */
  readonly confidences: ClrReadOnlyList<number>;
}
export interface DetectionROIHost extends ClrHostType<DetectionROI> {
  /**
   * Constructor
   * @param scale Scale factor
   * @param locations Locations
   * @param confidences Confidences
   */
  new (scale: number, locations: ClrArray<Point>, confidences: ClrArray<number>): DetectionROI;
}

export interface DualTVL1OpticalFlow extends DenseOpticalFlowExt {
  tau: number;
  lambda: number;
  theta: number;
  scalesNumber: number;
  warpingsNumber: number;
  epsilon: number;
  iterations: number;
  useInitialFlow: boolean;
}
export interface DualTVL1OpticalFlowHost extends ClrHostType<DualTVL1OpticalFlow> {}

/** The class implements the Expectation Maximization algorithm */
export interface EM extends Algorithm {
  /** The number of mixture components in the Gaussian mixture model */
  clustersNumber: number;
  /** Constraint on covariance matrices which defines type of matrices */
  covarianceMatrixType: number;
  /** The termination criteria of the %EM algorithm */
  termCriteria: TermCriteria;
  /** Returns weights of the mixtures */
  getWeights(): Mat;
  /** Returns the cluster centers (means of the Gaussian mixture) */
  getMeans(): Mat;
  /** Returns covariation matrices */
  getCovs(): ClrArray<Mat>;
  /**
   * Estimate the Gaussian mixture parameters from a samples set
   * @param samples Samples from which the Gaussian mixture model will be estimated
   * @param logLikelihoods The optional output matrix that contains a likelihood logarithm value for each sample
   * @param labels The optional output "class label" for each sample
   * @param probs The optional output matrix that contains posterior probabilities of each Gaussian mixture
   */
  trainEM(
    samples: InputArrayLike,
    logLikelihoods?: OutputArrayLike | null,
    labels?: OutputArrayLike | null,
    probs?: OutputArrayLike | null
  ): boolean;
  /**
   * Estimate the Gaussian mixture parameters from a samples set
   * @param samples Samples from which the Gaussian mixture model will be estimated
   * @param means0 Initial means `a_k` of mixture components
   * @param covs0 The vector of initial covariance matrices `S_k` of mixture components
   * @param weights0 Initial weights of mixture components
   * @param logLikelihoods The optional output matrix that contains a likelihood logarithm value for each sample
   * @param labels The optional output "class label" for each sample
   * @param probs The optional output matrix that contains posterior probabilities of each Gaussian mixture
   */
  trainE(
    samples: InputArrayLike,
    means0: InputArrayLike,
    covs0?: InputArrayLike | null,
    weights0?: InputArrayLike | null,
    logLikelihoods?: OutputArrayLike | null,
    labels?: OutputArrayLike | null,
    probs?: OutputArrayLike | null
  ): boolean;
  /**
   * Estimate the Gaussian mixture parameters from a samples set
   * @param samples Samples from which the Gaussian mixture model will be estimated
   * @param probs0 the probabilities
   * @param logLikelihoods The optional output matrix that contains a likelihood logarithm value for each sample
   * @param labels The optional output "class label" for each sample
   * @param probs The optional output matrix that contains posterior probabilities of each Gaussian mixture
   */
  trainM(
    samples: InputArrayLike,
    probs0: InputArrayLike,
    logLikelihoods?: OutputArrayLike | null,
    labels?: OutputArrayLike | null,
    probs?: OutputArrayLike | null
  ): boolean;
  /**
   * Predicts the response for sample
   * @param sample A sample for classification
   * @param probs Optional output matrix that contains posterior probabilities of each component given
   */
  predict2(sample: InputArrayLike, probs?: OutputArrayLike | null): Vec2d;
}
export interface EMHost extends ClrHostType<EM> {
  readonly DEFAULT_NCLUSTERS: number;
  readonly DEFAULT_MAX_ITERS: number;
  /** Creates empty EM model */
  create(): EM;
  /**
   * Loads and creates a serialized model from a file
   * @param filePath File path
   */
  load(filePath: string): EM;
  /**
   * Loads algorithm from a String
   * @param strModel he string variable containing the model you want to load
   */
  loadFromString(strModel: string): EM;
}

export interface FarnebackOpticalFlow extends DenseOpticalFlowExt {
  pyrScale: number;
  levelsNumber: number;
  windowSize: number;
  iterations: number;
  polyN: number;
  polySigma: number;
  flags: number;
}
export interface FarnebackOpticalFlowHost extends ClrHostType<FarnebackOpticalFlow> {}

/** Detects corners using FAST algorithm by E. Rosten */
export interface FastFeatureDetector extends Feature2D {
  threshold: number;
  nonmaxSuppression: boolean;
  type: number;
}
export interface FastFeatureDetectorHost extends ClrHostType<FastFeatureDetector> {
  /**
   * Constructs FastFeatureDetector
   * @param threshold threshold on difference between intensity of the central pixel and pixels of a circle
   * @param nonmaxSuppression if true, non-maximum suppression is applied to detected corners (keypoints)
   */
  create(threshold?: number, nonmaxSuppression?: boolean): FastFeatureDetector;
}

/** Abstract base class for 2D image feature detectors and descriptor extractors */
export interface Feature2D extends Omit<Algorithm, "empty" | "getDefaultName" | "read" | "write"> {
  readonly descriptorSize: number;
  readonly descriptorType: number;
  readonly defaultNorm: number;
  /** Return true if detector object is empty */
  empty(): boolean;
  /**
   * Detect keypoints in an image
   * @param image The image
   * @param mask Mask specifying where to look for keypoints (optional)
   */
  detect(image: Mat, mask?: Mat | null): ClrArray<KeyPoint>;
  /**
   * Detect keypoints in an image
   * @param image The image
   * @param mask Mask specifying where to look for keypoints (optional)
   */
  detect(image: InputArrayLike, mask?: Mat | null): ClrArray<KeyPoint>;
  /**
   * Detect keypoints in an image set
   * @param images Image collection
   * @param masks Masks for image set
   */
  detect(
    images: ClrEnumerable<Mat>,
    masks?: ClrEnumerable<Mat> | null
  ): ClrArray<ClrArray<KeyPoint>>;
  /**
   * Compute the descriptors for a set of keypoints in an image
   * @param image The image
   * @param keypoints The input keypoints
   * @param descriptors Computed descriptors
   */
  compute(
    image: InputArrayLike,
    keypoints: HostRef<ClrArray<KeyPoint>>,
    descriptors: OutputArrayLike
  ): void;
  /**
   * Compute the descriptors for a keypoints collection detected in image collection
   * @param images Image collection
   * @param keypoints Input keypoints collection
   * @param descriptors Descriptor collection
   */
  compute(
    images: ClrEnumerable<Mat>,
    keypoints: HostRef<ClrArray<ClrArray<KeyPoint>>>,
    descriptors: ClrEnumerable<Mat>
  ): void;
  /**
   * Detects keypoints and computes the descriptors
   * @param image Input image
   * @param mask Optional operation mask
   * @param keypoints Keypoints
   * @param descriptors Descriptors
   * @param useProvidedKeypoints Use provided keypoints
   */
  detectAndCompute(
    image: InputArrayLike,
    mask: InputArrayLike | null,
    keypoints: HostOut<ClrArray<KeyPoint>>,
    descriptors: OutputArrayLike,
    useProvidedKeypoints?: boolean
  ): void;
  /**
   * @param fileName File path
   */
  write(fileName: string): void;
  /**
   * Stores algorithm parameters in a file storage
   * @param fs File storage
   */
  write(fs: FileStorage): void;
  /**
   * @param fileName File path
   */
  read(fileName: string): void;
  /**
   * Reads algorithm parameters from a file storage
   * @param fn File node
   */
  read(fn: FileNode): void;
  getDefaultName(): string;
}
export interface Feature2DHost extends ClrHostType<Feature2D> {}

/** File Storage Node class */
export interface FileNode extends Omit<DisposableCvObject, "toString">, Iterable<FileNode> {
  /** Returns true if the node is empty */
  readonly empty: boolean;
  /** Returns true if the node is a "none" object */
  readonly isNone: boolean;
  /** Returns true if the node is a sequence */
  readonly isSeq: boolean;
  /** Returns true if the node is a mapping */
  readonly isMap: boolean;
  /** Returns true if the node is an integer */
  readonly isInt: boolean;
  /** Returns true if the node is a floating-point number */
  readonly isReal: boolean;
  /** Returns true if the node is a text string */
  readonly isString: boolean;
  /** Returns true if the node has a name */
  readonly isNamed: boolean;
  /** Returns the node name or an empty string if the node is nameless */
  readonly name: string;
  /** Returns the number of elements in the node, if it is a sequence or mapping, or 1 otherwise */
  readonly size: number;
  /** Returns type of the node */
  readonly type: FileNode_Types;
  readonly item: {
    /**
     * @param nodeName Node name
     */
    (nodeName: string): FileNode | null;
    /**
     * @param i Index
     */
    (i: number): FileNode | null;
    /**
     * @param nodeName Node name
     */
    get(nodeName: string): FileNode | null;
    /**
     * @param i Index
     */
    get(i: number): FileNode | null;
  };
  /** Returns the node content as an integer */
  toInt32(): number;
  /** Returns the node content as System.Single */
  toSingle(): number;
  /** Returns the node content as double */
  toDouble(): number;
  /** Returns the node content as text string */
  toString(): string;
  /** Returns the node content as OpenCV Mat */
  toMat(): Mat;
  /** returns iterator pointing to the first node element */
  begin(): FileNodeIterator;
  /** returns iterator pointing to the element following the last node element */
  end(): FileNodeIterator;
  /**
   * Reads the node element as Int32 (int)
   * @param defaultValue Default value
   */
  readInt(defaultValue?: number): number;
  /**
   * Reads the node element as Single (float)
   * @param defaultValue Default value
   */
  readFloat(defaultValue?: number): number;
  /**
   * Reads the node element as Double
   * @param defaultValue Default value
   */
  readDouble(defaultValue?: number): number;
  /**
   * Reads the node element as String
   * @param defaultValue Default value
   */
  readString(defaultValue?: string | null): string;
  /**
   * Reads the node element as Mat
   * @param defaultMat Default mat
   */
  readMat(defaultMat?: Mat | null): Mat;
  /**
   * Reads the node element as SparseMat
   * @param defaultMat Default mat
   */
  readSparseMat(defaultMat?: SparseMat | null): SparseMat;
  /** Reads the node element as KeyPoint[] */
  readKeyPoints(): ClrArray<KeyPoint>;
  /** Reads the node element as DMatch[] */
  readDMatches(): ClrArray<DMatch>;
  /** Reads the node element as Range */
  readRange(): Range;
  /** Reads the node element as KeyPoint */
  readKeyPoint(): KeyPoint;
  /** Reads the node element as DMatch */
  readDMatch(): DMatch;
  /** Reads the node element as Point */
  readPoint(): Point;
  /** Reads the node element as Point2f */
  readPoint2f(): Point2f;
  /** Reads the node element as Point2d */
  readPoint2d(): Point2d;
  /** Reads the node element as Point3i */
  readPoint3i(): Point3i;
  /** Reads the node element as Point3f */
  readPoint3f(): Point3f;
  /** Reads the node element as Point3d */
  readPoint3d(): Point3d;
  /** Reads the node element as Size */
  readSize(): Size;
  /** Reads the node element as Size2f */
  readSize2f(): Size2f;
  /** Reads the node element as Size2d */
  readSize2d(): Size2d;
  /** Reads the node element as Rect */
  readRect(): Rect;
  /** Reads the node element as Rect2f */
  readRect2f(): Rect2f;
  /** Reads the node element as Rect2d */
  readRect2d(): Rect2d;
  /** Reads the node element as Scalar */
  readScalar(): Scalar;
  /** Reads the node element as Vector */
  readVec2i(): Vec2i;
  /** Reads the node element as Vector */
  readVec3i(): Vec3i;
  /** Reads the node element as Vector */
  readVec4i(): Vec4i;
  /** Reads the node element as Vector */
  readVec6i(): Vec6i;
  /** Reads the node element as Vector */
  readVec2d(): Vec2d;
  /** Reads the node element as Vector */
  readVec3d(): Vec3d;
  /** Reads the node element as Vector */
  readVec4d(): Vec4d;
  /** Reads the node element as Vector */
  readVec6d(): Vec6d;
  /** Reads the node element as Vector */
  readVec2f(): Vec2f;
  /** Reads the node element as Vector */
  readVec3f(): Vec3f;
  /** Reads the node element as Vector */
  readVec4f(): Vec4f;
  /** Reads the node element as Vector */
  readVec6f(): Vec6f;
  /** Reads the node element as Vector */
  readVec2b(): Vec2b;
  readVec3b(): Vec3b;
  /** Reads the node element as Vector */
  readVec4b(): Vec4b;
  /** Reads the node element as Vector */
  readVec6b(): Vec6b;
  /** Reads the node element as Vector */
  readVec2s(): Vec2s;
  /** Reads the node element as Vector */
  readVec3s(): Vec3s;
  /** Reads the node element as Vector */
  readVec4s(): Vec4s;
  /** Reads the node element as Vector */
  readVec6s(): Vec6s;
  /** Reads the node element as Vector */
  readVec2w(): Vec2w;
  /** Reads the node element as Vector */
  readVec3w(): Vec3w;
  /** Reads the node element as Vector */
  readVec4w(): Vec4w;
  /** Reads the node element as Vector */
  readVec6w(): Vec6w;
}
export interface FileNodeHost extends ClrHostType<FileNode> {
  /** The default constructor */
  new (): FileNode;
  readonly Types: FileNode_TypesHost;
}

/** File Storage Node class */
export interface FileNodeIterator extends Omit<DisposableCvObject, "equals" | "getHashCode"> {
  /** *iterator */
  readonly current: FileNode;
  /** IEnumerable<T>.Reset */
  reset(): void;
  /** iterator++ */
  moveNext(): boolean;
  /**
   * iterator += ofs
   * @param ofs Ofs
   */
  moveNext(ofs: number): boolean;
  /**
   * Reads node elements to the buffer with the specified format
   * @param fmt Specification of each array element.See `format_spec` "format specification"
   * @param vec Pointer to the destination array
   * @param maxCount Number of elements to read
   */
  readRaw(fmt: string, vec: ClrArray<number>, maxCount?: number): FileNodeIterator;
  /**
   * @param obj Object to compare
   */
  equals(obj: unknown): boolean;
  /**
   * @param other Other instance
   */
  equals(other: FileNodeIterator | null): boolean;
  getHashCode(): number;
  /**
   * @param it It
   */
  minus(it: FileNodeIterator): number;
  /**
   * @param it It
   */
  lessThan(it: FileNodeIterator): boolean;
}
export interface FileNodeIteratorHost extends ClrHostType<FileNodeIterator> {
  /** The default constructor */
  new (): FileNodeIterator;
}

/** XML/YAML File Storage Class */
export interface FileStorage extends DisposableCvObject {
  /** the currently written element */
  readonly elName: string;
  /** the writer state */
  readonly state: FileStorage_States;
  readonly item: ClrReadOnlyIndexer<string, FileNode | null>;
  /**
   * operator that performs PCA
   * @param fileName Name of the file to open or the text string to read the data from
   * @param flags Mode of operation
   * @param encoding Encoding of the file
   */
  open(fileName: string, flags: FileStorage_Modes, encoding?: string | null): boolean;
  /** Returns true if the object is associated with currently opened file */
  isOpened(): boolean;
  /** Closes the file and releases all the memory buffers */
  release(): void;
  /** Closes the file, releases all the memory buffers and returns the text string */
  releaseAndGetString(): string;
  /** Returns the first element of the top-level mapping */
  getFirstTopLevelNode(): FileNode | null;
  /**
   * Returns the top-level mapping
   * @param streamIdx Zero-based index of the stream
   */
  root(streamIdx?: number): FileNode | null;
  /**
   * Writes a comment
   * @param comment The written comment, single-line or multi-line
   * @param append If true, the function tries to put the comment at the end of current line
   */
  writeComment(comment: string, append?: boolean): void;
  /**
   * @param name Name
   * @param flags Operation flags
   * @param typeName Type name
   */
  startWriteStruct(name: string, flags: number, typeName: string): void;
  endWriteStruct(): void;
  /**
   * @param name Name
   * @param value Value
   */
  write(name: string, value: number): void;
  /**
   * @param name Name
   * @param value Value
   */
  write(name: string, value: string): void;
  /**
   * @param name Name
   * @param value Value
   */
  write(name: string, value: Mat): void;
  /**
   * @param name Name
   * @param value Value
   */
  write(name: string, value: SparseMat): void;
  /**
   * @param name Name
   * @param value Value
   */
  write(name: string, value: ClrEnumerable<KeyPoint>): void;
  /**
   * @param name Name
   * @param value Value
   */
  write(name: string, value: ClrEnumerable<DMatch>): void;
  /**
   * @param value Value
   */
  writeScalar(value: number): void;
  /**
   * @param value Value
   */
  writeScalar(value: string): void;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: string): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: number): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Mat): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: SparseMat): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Range): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: KeyPoint): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: DMatch): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: ClrEnumerable<KeyPoint>): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: ClrEnumerable<DMatch>): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Point): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Point2f): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Point2d): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Point3i): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Point3f): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Point3d): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Size): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Size2f): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Size2d): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Rect): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Rect2f): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Rect2d): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Scalar): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Vec2i): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Vec3i): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Vec4i): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Vec6i): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Vec2d): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Vec3d): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Vec4d): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Vec6d): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Vec2f): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Vec3f): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Vec4f): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Vec6f): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Vec2b): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Vec3b): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Vec4b): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Vec6b): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Vec2s): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Vec3s): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Vec4s): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Vec6s): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Vec2w): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Vec3w): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Vec4w): FileStorage;
  /**
   * Writes data to a file storage
   * @param val Value
   */
  add(val: Vec6w): FileStorage;
}
export interface FileStorageHost extends ClrHostType<FileStorage> {
  /** Default constructor */
  new (): FileStorage;
  /**
   * The full constructor
   * @param source Name of the file to open or the text string to read the data from
   * @param flags Operation flags
   * @param encoding Encoding of the file
   */
  new (source: string, flags: FileStorage_Modes, encoding?: string | null): FileStorage;
  /**
   * Returns the normalized object name for the specified file name
   * @param fileName File path
   */
  getDefaultObjectName(fileName: string): string;
  readonly Modes: FileStorage_ModesHost;
  readonly States: FileStorage_StatesHost;
}

/** Brute-force descriptor matcher */
export interface FlannBasedMatcher extends Omit<
  DescriptorMatcher,
  "add" | "clear" | "isMaskSupported" | "train"
> {
  /** Return true if the matcher supports mask in match methods */
  isMaskSupported(): boolean;
  /**
   * Add descriptors to train descriptor collection
   * @param descriptors Descriptors to add
   */
  add(descriptors: ClrEnumerable<Mat>): void;
  /** Clear train descriptors collection */
  clear(): void;
  /** Train matcher (e.g. train flann index) */
  train(): void;
}
export interface FlannBasedMatcherHost extends ClrHostType<FlannBasedMatcher> {
  /**
   * @param indexParams Index params
   * @param searchParams Search params
   */
  new (indexParams?: IndexParams | null, searchParams?: SearchParams | null): FlannBasedMatcher;
}

/** 4-character code of codec used to compress the frames */
export interface FourCC extends Omit<ClrObject, "equals" | "getHashCode"> {
  /** int value */
  readonly value: number;
  /** cast to int */
  toInt32(): number;
  /**
   * @param obj Object to compare
   */
  equals(obj: unknown): boolean;
  /**
   * @param other Other instance
   */
  equals(other: FourCCLike): boolean;
  getHashCode(): number;
}
export interface FourCCHost extends ClrHostType<FourCC> {
  /**
   * Constructor
   * @param value Value
   */
  new (value: number): FourCC;
  new (): FourCC;
  readonly default: number;
  readonly prompt: number;
  readonly AVC: number;
  readonly CVID: number;
  readonly DIB: number;
  readonly DIV3: number;
  readonly DIVX: number;
  readonly DV25: number;
  readonly DV50: number;
  readonly DVC: number;
  readonly DVH1: number;
  readonly DVHD: number;
  readonly DVSD: number;
  readonly DVSL: number;
  readonly h261: number;
  readonly h263: number;
  readonly h264: number;
  readonly h265: number;
  readonly HEVC: number;
  readonly i420: number;
  readonly IV32: number;
  readonly IV41: number;
  readonly IV50: number;
  readonly IYUB: number;
  readonly IYUV: number;
  readonly MJPG: number;
  readonly M4S2: number;
  readonly MP42: number;
  readonly MP43: number;
  readonly MP4S: number;
  readonly MP4V: number;
  readonly MPG1: number;
  readonly MPG2: number;
  readonly MPG4: number;
  readonly MSS1: number;
  readonly MSS2: number;
  readonly MSVC: number;
  readonly JPEG: number;
  readonly PIM1: number;
  readonly WMV1: number;
  readonly WMV2: number;
  readonly WMV3: number;
  readonly WVC1: number;
  readonly XVID: number;
  readonly x264: number;
  /**
   * Create from four characters
   * @param c1 C1
   * @param c2 C2
   * @param c3 C3
   * @param c4 C4
   */
  fromFourChars(c1: ClrChar, c2: ClrChar, c3: ClrChar, c4: ClrChar): FourCC;
  /**
   * Create from string (length == 4)
   * @param code Code
   */
  fromString(code: string): FourCC;
  /**
   * cast from int
   * @param code Code
   */
  fromInt32(code: number): FourCC;
}

export interface FrameSource extends DisposableCvObject {
  /**
   * @param frame Frame
   */
  nextFrame(frame: OutputArrayLike): void;
  reset(): void;
}
export interface FrameSourceHost extends ClrHostType<FrameSource> {
  new (): FrameSource;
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
}

/** Good Features To Track Detector */
export interface GFTTDetector extends Feature2D {
  maxFeatures: number;
  qualityLevel: number;
  minDistance: number;
  blockSize: number;
  harrisDetector: boolean;
  k: number;
}
export interface GFTTDetectorHost extends ClrHostType<GFTTDetector> {
  /**
   * Construct GFTT processor
   * @param maxCorners Max corners
   * @param qualityLevel Quality level
   * @param minDistance Min distance
   * @param blockSize Block size
   * @param useHarrisDetector Use harris detector
   * @param k Parameter `k`
   */
  create(
    maxCorners?: number,
    qualityLevel?: number,
    minDistance?: number,
    blockSize?: number,
    useHarrisDetector?: boolean,
    k?: number
  ): GFTTDetector;
}

/** finds arbitrary template in the grayscale image using Generalized Hough Transform */
export interface GeneralizedHough extends Algorithm {
  /** Canny low threshold */
  cannyLowThresh: number;
  /** Canny high threshold */
  cannyHighThresh: number;
  /** Minimum distance between the centers of the detected objects */
  minDist: number;
  /** Inverse ratio of the accumulator resolution to the image resolution */
  dp: number;
  /** Maximal size of inner buffers */
  maxBufferSize: number;
  /**
   * set template to search
   * @param templ Templ
   * @param templCenter Templ center
   */
  setTemplate(templ: InputArrayLike, templCenter?: Point | null): void;
  /**
   * set template to search
   * @param edges Edges
   * @param dx X derivative order
   * @param dy Y derivative order
   * @param templCenter Templ center
   */
  setTemplate(
    edges: InputArrayLike,
    dx: InputArrayLike,
    dy: InputArrayLike,
    templCenter?: Point | null
  ): void;
  /**
   * find template on image
   * @param image Input image
   * @param positions Positions
   * @param votes Votes
   */
  detect(image: InputArrayLike, positions: OutputArrayLike, votes?: OutputArrayLike | null): void;
  /**
   * find template on image
   * @param edges Edges
   * @param dx X derivative order
   * @param dy Y derivative order
   * @param positions Positions
   * @param votes Votes
   */
  detect(
    edges: InputArrayLike,
    dx: InputArrayLike,
    dy: InputArrayLike,
    positions: OutputArrayLike,
    votes?: OutputArrayLike | null
  ): void;
}
export interface GeneralizedHoughHost extends ClrHostType<GeneralizedHough> {}

/** Ballard, D.H */
export interface GeneralizedHoughBallard extends GeneralizedHough {
  /** R-Table levels */
  levels: number;
  /** The accumulator threshold for the template centers at the detection stage */
  votesThreshold: number;
}
export interface GeneralizedHoughBallardHost extends ClrHostType<GeneralizedHoughBallard> {
  /** Creates a predefined GeneralizedHoughBallard object */
  create(): GeneralizedHoughBallard;
}

/** Guil, N., González-Linares, J.M */
export interface GeneralizedHoughGuil extends GeneralizedHough {
  /** Angle difference in degrees between two points in feature */
  xi: number;
  /** Feature table levels */
  levels: number;
  /** Maximal difference between angles that treated as equal */
  angleEpsilon: number;
  /** Minimal rotation angle to detect in degrees */
  minAngle: number;
  /** Maximal rotation angle to detect in degrees */
  maxAngle: number;
  /** Angle step in degrees */
  angleStep: number;
  /** Angle votes threshold */
  angleThresh: number;
  /** Minimal scale to detect */
  minScale: number;
  /** Maximal scale to detect */
  maxScale: number;
  /** Scale step */
  scaleStep: number;
  /** Scale votes threshold */
  scaleThresh: number;
  /** Position votes threshold */
  posThresh: number;
}
export interface GeneralizedHoughGuilHost extends ClrHostType<GeneralizedHoughGuil> {
  /** Creates a predefined GeneralizedHoughBallard object */
  create(): GeneralizedHoughGuil;
}

/** HOG (Histogram-of-Oriented-Gradients) Descriptor and Object Detector */
export interface HOGDescriptor extends DisposableCvObject {
  /** Detection window size */
  winSize: Size;
  /** Block size in pixels */
  blockSize: Size;
  /** Block stride */
  blockStride: Size;
  /** Cell size */
  cellSize: Size;
  /** Number of bins used in the calculation of histogram of gradients */
  nbins: number;
  derivAperture: number;
  /** Gaussian smoothing window parameter */
  winSigma: number;
  /** HistogramNormType */
  histogramNormType: HistogramNormType;
  /** L2-Hys normalization method shrinkage */
  l2HysThreshold: number;
  /** Flag to specify whether the gamma correction preprocessing is required or not */
  gammaCorrection: boolean;
  /** Maximum number of detection window increases */
  nLevels: number;
  /** Indicates signed gradient will be used or not */
  signedGradient: boolean;
  /**
   * Sets coefficients for the linear SVM classifier
   * @param svmDetector coefficients for the linear SVM classifier
   */
  setSVMDetector(svmDetector: ClrArray<number>): void;
  /**
   * loads HOGDescriptor parameters and coefficients for the linear SVM classifier from a file
   * @param fileName Path of the file to read
   * @param objName The optional name of the node to read (if empty, the first top-level node will be used)
   */
  load(fileName: string, objName?: string | null): boolean;
  /**
   * saves HOGDescriptor parameters and coefficients for the linear SVM classifier to a file
   * @param fileName File name
   * @param objName Object name
   */
  save(fileName: string, objName?: string | null): void;
  getDescriptorSize(): number;
  checkDetectorSize(): boolean;
  getWinSigma(): number;
  /**
   * Computes HOG descriptors of given image
   * @param img Matrix of the type CV_8U containing an image where HOG features will be calculated
   * @param winStride Window stride
   * @param padding Padding
   * @param locations Vector of Point
   */
  compute(
    img: Mat,
    winStride?: Size | null,
    padding?: Size | null,
    locations?: ClrArray<Point> | null
  ): ClrArray<number>;
  /**
   * Performs object detection without a multi-scale window
   * @param img Source image
   * @param hitThreshold Threshold for the distance between features and SVM classifying plane
   * @param winStride Window stride
   * @param padding Mock parameter to keep the CPU interface compatibility
   * @param searchLocations Search locations
   */
  detect(
    img: Mat,
    hitThreshold?: number,
    winStride?: Size | null,
    padding?: Size | null,
    searchLocations?: ClrArray<Point> | null
  ): ClrArray<Point>;
  /**
   * Performs object detection without a multi-scale window
   * @param img Source image
   * @param weights Weights
   * @param hitThreshold Threshold for the distance between features and SVM classifying plane
   * @param winStride Window stride
   * @param padding Mock parameter to keep the CPU interface compatibility
   * @param searchLocations Search locations
   */
  detect(
    img: Mat,
    weights: HostOut<ClrArray<number>>,
    hitThreshold?: number,
    winStride?: Size | null,
    padding?: Size | null,
    searchLocations?: ClrArray<Point> | null
  ): ClrArray<Point>;
  /**
   * Performs object detection with a multi-scale window
   * @param img Source image
   * @param hitThreshold Threshold for the distance between features and SVM classifying plane
   * @param winStride Window stride
   * @param padding Mock parameter to keep the CPU interface compatibility
   * @param scale Coefficient of the detection window increase
   * @param groupThreshold Coefficient to regulate the similarity threshold
   */
  detectMultiScale(
    img: Mat,
    hitThreshold?: number,
    winStride?: Size | null,
    padding?: Size | null,
    scale?: number,
    groupThreshold?: number
  ): ClrArray<Rect>;
  /**
   * Performs object detection with a multi-scale window
   * @param img Source image
   * @param foundWeights Found weights
   * @param hitThreshold Threshold for the distance between features and SVM classifying plane
   * @param winStride Window stride
   * @param padding Mock parameter to keep the CPU interface compatibility
   * @param scale Coefficient of the detection window increase
   * @param groupThreshold Coefficient to regulate the similarity threshold
   */
  detectMultiScale(
    img: Mat,
    foundWeights: HostOut<ClrArray<number>>,
    hitThreshold?: number,
    winStride?: Size | null,
    padding?: Size | null,
    scale?: number,
    groupThreshold?: number
  ): ClrArray<Rect>;
  /**
   * Computes gradients and quantized gradient orientations
   * @param img Matrix contains the image to be computed
   * @param grad Matrix of type CV_32FC2 contains computed gradients
   * @param angleOfs Matrix of type CV_8UC2 contains quantized gradient orientations
   * @param paddingTL Padding from top-left
   * @param paddingBR Padding from bottom-right
   */
  computeGradient(
    img: Mat,
    grad: Mat,
    angleOfs: Mat,
    paddingTL?: Size | null,
    paddingBR?: Size | null
  ): void;
  /**
   * evaluate specified ROI and return confidence value for each location
   * @param img Matrix of the type CV_8U or CV_8UC3 containing an image where objects are detected
   * @param locations Vector of Point
   * @param foundLocations Vector of Point where each Point is detected object's top-left point
   * @param confidences confidences
   * @param hitThreshold Threshold for the distance between features and SVM classifying plane
   * @param winStride winStride
   * @param padding padding
   */
  detectROI(
    img: Mat,
    locations: ClrArray<Point>,
    foundLocations: HostOut<ClrArray<Point>>,
    confidences: HostOut<ClrArray<number>>,
    hitThreshold?: number,
    winStride?: Size | null,
    padding?: Size | null
  ): void;
  /**
   * evaluate specified ROI and return confidence value for each location in multiple scales
   * @param img Matrix of the type CV_8U or CV_8UC3 containing an image where objects are detected
   * @param foundLocations Vector of rectangles where each rectangle contains the detected object
   * @param locations Vector of DetectionROI
   * @param hitThreshold Threshold for the distance between features and SVM classifying plane
   * @param groupThreshold Minimum possible number of rectangles minus 1
   */
  detectMultiScaleROI(
    img: Mat,
    foundLocations: HostOut<ClrArray<Rect>>,
    locations: HostOut<ClrArray<DetectionROI>>,
    hitThreshold?: number,
    groupThreshold?: number
  ): void;
  /**
   * Groups the object candidate rectangles
   * @param rectList Input/output vector of rectangles
   * @param weights Input/output vector of weights of rectangles
   * @param groupThreshold Minimum possible number of rectangles minus 1
   * @param eps Relative difference between sides of the rectangles to merge them into a group
   */
  groupRectangles(
    rectList: HostOut<ClrArray<Rect>>,
    weights: HostOut<ClrArray<number>>,
    groupThreshold: number,
    eps: number
  ): void;
}
export interface HOGDescriptorHost extends ClrHostType<HOGDescriptor> {
  /** Default constructor */
  new (): HOGDescriptor;
  /**
   * Creates the HOG descriptor and detector
   * @param winSize Detection window size
   * @param blockSize Block size in pixels
   * @param blockStride Block stride
   * @param cellSize Cell size
   * @param nbins Number of bins
   * @param derivAperture Deriv aperture
   * @param winSigma Gaussian smoothing window parameter
   * @param histogramNormType Histogram norm type
   * @param l2HysThreshold L2-Hys normalization method shrinkage
   * @param gammaCorrection Flag to specify whether the gamma correction preprocessing is required or not
   * @param nlevels Maximum number of detection window increases
   */
  new (
    winSize?: Size | null,
    blockSize?: Size | null,
    blockStride?: Size | null,
    cellSize?: Size | null,
    nbins?: number,
    derivAperture?: number,
    winSigma?: number,
    histogramNormType?: HistogramNormType,
    l2HysThreshold?: number,
    gammaCorrection?: boolean,
    nlevels?: number
  ): HOGDescriptor;
  /**
   * Construct from a file containing HOGDescriptor properties and coefficients for the linear SVM classifier
   * @param fileName The file name containing HOGDescriptor properties and coefficients for the linear SVM
   */
  new (fileName: string): HOGDescriptor;
  readonly l2Hys: number;
  readonly defaultNlevels: number;
  /** Returns coefficients of the classifier trained for people detection (for default window size) */
  readonly defaultPeopleDetector: ClrArray<number>;
  /** This field returns 1981 SVM coeffs obtained from daimler's base */
  readonly daimlerPeopleDetector: ClrArray<number>;
  /** Returns coefficients of the classifier trained for people detection (for default window size) */
  getDefaultPeopleDetector(): ClrArray<number>;
  /** This method returns 1981 SVM coeffs obtained from daimler's base */
  getDaimlerPeopleDetector(): ClrArray<number>;
}

/** A simple Hausdorff distance measure between shapes defined by contours */
export interface HausdorffDistanceExtractor extends ShapeDistanceExtractor {
  /** Flag indicating which norm is used to compute the Hausdorff distance (NORM_L1, NORM_L2) */
  distanceFlag: DistanceTypes;
  /** fractional value (between 0 and 1) */
  rankProportion: number;
}
export interface HausdorffDistanceExtractorHost extends ClrHostType<HausdorffDistanceExtractor> {
  /**
   * Complete constructor
   * @param distanceFlag Flag indicating which norm is used to compute the Hausdorff distance (NORM_L1, NORM_L2)
   * @param rankProp fractional value (between 0 and 1)
   */
  create(distanceFlag?: DistanceTypes, rankProp?: number): HausdorffDistanceExtractor;
}

/** The format-specific save parameters for cv::imwrite and cv::imencode */
export interface ImageEncodingParam extends ClrObject {
  /** format type ID */
  readonly encodingId: ImwriteFlags;
  /** value of parameter */
  readonly value: number;
}
export interface ImageEncodingParamHost extends ClrHostType<ImageEncodingParam> {
  /**
   * Constructor
   * @param id format type ID
   * @param value value of parameter
   */
  new (id: ImwriteFlags, value: number): ImageEncodingParam;
}

/** Class implementing the KAZE keypoint detector and descriptor extractor */
export interface KAZE extends Feature2D {
  diffusivity: KAZEDiffusivityType;
  extended: boolean;
  nOctaveLayers: number;
  nOctaves: number;
  threshold: number;
  upright: boolean;
}
export interface KAZEHost extends ClrHostType<KAZE> {
  /**
   * The KAZE constructor
   * @param extended Set to enable extraction of extended (128-byte) descriptor
   * @param upright Set to enable use of upright descriptors (non rotation-invariant)
   * @param threshold Detector response threshold to accept point
   * @param nOctaves Maximum octave evolution of the image
   * @param nOctaveLayers Default number of sublevels per scale level
   * @param diffusivity Diffusivity type
   */
  create(
    extended?: boolean,
    upright?: boolean,
    threshold?: number,
    nOctaves?: number,
    nOctaveLayers?: number,
    diffusivity?: KAZEDiffusivityType
  ): KAZE;
}

/** Kalman filter */
export interface KalmanFilter extends DisposableCvObject {
  /** predicted state (x'(k)): x(k)=A*x(k-1)+B*u(k) */
  statePre: Mat;
  /** corrected state (x(k)): x(k)=x'(k)+K(k)*(z(k)-H*x'(k)) */
  statePost: Mat;
  /** state transition matrix (A) */
  transitionMatrix: Mat;
  /** control matrix (B) (not used if there is no control) */
  controlMatrix: Mat;
  /** measurement matrix (H) */
  measurementMatrix: Mat;
  /** process noise covariance matrix (Q) */
  processNoiseCov: Mat;
  /** measurement noise covariance matrix (R) */
  measurementNoiseCov: Mat;
  /** priori error estimate covariance matrix (P'(k)): P'(k)=A*P(k-1)*At + Q)*\ */
  errorCovPre: Mat;
  /** Kalman gain matrix (K(k)): K(k)=P'(k)*Ht*inv(H*P'(k)*Ht+R) */
  gain: Mat;
  /** posteriori error estimate covariance matrix (P(k)): P(k)=(I-K(k)*H)*P'(k) */
  errorCovPost: Mat;
  /**
   * re-initializes Kalman filter
   * @param dynamParams Dynam params
   * @param measureParams Measure params
   * @param controlParams Control params
   * @param type Type
   */
  init(dynamParams: number, measureParams: number, controlParams?: number, type?: number): void;
  /**
   * computes predicted state
   * @param control Control
   */
  predict(control?: Mat | null): Mat;
  /**
   * updates the predicted state from the measurement
   * @param measurement Measurement
   */
  correct(measurement: Mat): Mat;
}
export interface KalmanFilterHost extends ClrHostType<KalmanFilter> {
  /** the default constructor */
  new (): KalmanFilter;
  /**
   * the full constructor taking the dimensionality of the state, of the measurement and of the control vector
   * @param dynamParams Dynam params
   * @param measureParams Measure params
   * @param controlParams Control params
   * @param type Type
   */
  new (
    dynamParams: number,
    measureParams: number,
    controlParams?: number,
    type?: number
  ): KalmanFilter;
}

/** Linear Discriminant Analysis */
export interface LDA extends DisposableCvObject {
  /** Returns the eigenvectors of this LDA */
  eigenvectors(): Mat;
  /** Returns the eigenvalues of this LDA */
  eigenvalues(): Mat;
  /**
   * Serializes this object to a given filename
   * @param fileName File path
   */
  save(fileName: string): void;
  /**
   * Serializes this object to a given cv::FileStorage
   * @param fs File storage
   */
  save(fs: FileStorage): void;
  /**
   * Deserializes this object from a given filename
   * @param fileName File path
   */
  load(fileName: string): void;
  /**
   * Deserializes this object from a given cv::FileStorage
   * @param node Node
   */
  load(node: FileStorage): void;
  /**
   * Compute the discriminants for data in src (row aligned) and labels
   * @param src Source array
   * @param labels Labels
   */
  compute(src: InputArrayLike, labels: InputArrayLike): void;
  /**
   * Projects samples into the LDA subspace
   * @param src Source array
   */
  project(src: InputArrayLike): Mat;
  /**
   * Reconstructs projections from the LDA subspace
   * @param src Source array
   */
  reconstruct(src: InputArrayLike): Mat;
}
export interface LDAHost extends ClrHostType<LDA> {
  /**
   * constructor
   * @param numComponents Num components
   */
  new (numComponents?: number): LDA;
  /**
   * Initializes and performs a Discriminant Analysis with Fisher's Optimization Criterion on given data in src
   * @param src Source array
   * @param labels Labels
   * @param numComponents Num components
   */
  new (src: InputArrayLike, labels: InputArrayLike, numComponents?: number): LDA;
  /**
   * @param w Width
   * @param mean Mean
   * @param src Source array
   */
  subspaceProject(w: InputArrayLike, mean: InputArrayLike, src: InputArrayLike): Mat;
  /**
   * @param w Width
   * @param mean Mean
   * @param src Source array
   */
  subspaceReconstruct(w: InputArrayLike, mean: InputArrayLike, src: InputArrayLike): Mat;
}

/** Contrast Limited Adaptive Histogram Equalization */
export interface LineIterator extends DisposableCvObject, Iterable<LineIterator_Pixel> {
  readonly step: number;
  readonly elemSize: number;
  readonly err: number;
  readonly count: number;
  readonly minusDelta: number;
  readonly plusDelta: number;
  readonly minusStep: number;
  readonly plusStep: number;
}
export interface LineIteratorHost extends ClrHostType<LineIterator> {
  /**
   * Constructor
   * @param img Input image
   * @param pt1 First point
   * @param pt2 Second point
   * @param connectivity Connectivity
   * @param leftToRight Left to right
   */
  new (
    img: Mat,
    pt1: Point,
    pt2: Point,
    connectivity?: PixelConnectivity,
    leftToRight?: boolean
  ): LineIterator;
  readonly Pixel: LineIterator_PixelHost;
}

/** LineIterator pixel data */
export interface LineIterator_Pixel extends ClrObject {
  readonly pos: Point;
  /**
   * @param type Target host type
   */
  getValue<T>(type: HostType<T>): T;
  /**
   * @param value Value
   */
  setValue<T>(value: T): void;
  /**
   * @param type Target host type
   * @param value Value
   */
  setValue<T>(type: HostType<T>, value: T): void;
}
export interface LineIterator_PixelHost extends ClrHostType<LineIterator_Pixel> {}

/** Line segment detector class */
export interface LineSegmentDetector extends Algorithm {
  /**
   * Finds lines in the input image
   * @param image A grayscale (CV_8UC1) input image
   * @param lines A vector of Vec4i or Vec4f elements specifying the beginning and ending point of a line
   * @param width Vector of widths of the regions, where the lines are found
   * @param prec Vector of precisions with which the lines are found
   * @param nfa Vector containing number of false alarms in the line region, with precision of 10%
   */
  detect(
    image: InputArrayLike,
    lines: OutputArrayLike,
    width?: OutputArrayLike | null,
    prec?: OutputArrayLike | null,
    nfa?: OutputArrayLike | null
  ): void;
  /**
   * Finds lines in the input image
   * @param image A grayscale (CV_8UC1) input image
   * @param lines A vector of Vec4i or Vec4f elements specifying the beginning and ending point of a line
   * @param width Vector of widths of the regions, where the lines are found
   * @param prec Vector of precisions with which the lines are found
   * @param nfa Vector containing number of false alarms in the line region, with precision of 10%
   */
  detect(
    image: InputArrayLike,
    lines: HostOut<ClrArray<Vec4f>>,
    width: HostOut<ClrArray<number>>,
    prec: HostOut<ClrArray<number>>,
    nfa: HostOut<ClrArray<number>>
  ): void;
  /**
   * Draws the line segments on a given image
   * @param image The image, where the liens will be drawn
   * @param lines A vector of the lines that needed to be drawn
   */
  drawSegments(image: InputOutputArrayLike, lines: InputArrayLike): void;
  /**
   * Draws two groups of lines in blue and red, counting the non overlapping (mismatching) pixels
   * @param size The size of the image, where lines1 and lines2 were found
   * @param lines1 The first group of lines that needs to be drawn
   * @param lines2 The second group of lines
   * @param image Optional image, where the lines will be drawn
   */
  compareSegments(
    size: Size,
    lines1: InputArrayLike,
    lines2: InputArrayLike,
    image?: InputOutputArrayLike | null
  ): number;
}
export interface LineSegmentDetectorHost extends ClrHostType<LineSegmentDetector> {
  /**
   * Creates a smart pointer to a LineSegmentDetector object and initializes it
   * @param refine The way found lines will be refined, see cv::LineSegmentDetectorModes
   * @param scale The scale of the image that will be used to find the lines
   * @param sigmaScale Sigma for Gaussian filter
   * @param quant Bound to the quantization error on the gradient norm
   * @param angTh Gradient angle tolerance in degrees
   * @param logEps Detection threshold: -log10(NFA) \> log_eps
   * @param densityTh Minimal density of aligned region points in the enclosing rectangle
   * @param nBins Number of bins in pseudo-ordering of gradient modulus
   */
  create(
    refine?: LineSegmentDetectorModes,
    scale?: number,
    sigmaScale?: number,
    quant?: number,
    angTh?: number,
    logEps?: number,
    densityTh?: number,
    nBins?: number
  ): LineSegmentDetector;
}

/** Maximal Stable Extremal Regions class */
export interface MSER extends Feature2D {
  delta: number;
  minArea: number;
  maxArea: number;
  pass2Only: boolean;
  /**
   * Detect MSER regions
   * @param image input image (8UC1, 8UC3 or 8UC4, must be greater or equal than 3x3)
   * @param msers resulting list of point sets
   * @param bboxes resulting bounding boxes
   */
  detectRegions(
    image: InputArrayLike,
    msers: HostOut<ClrArray<ClrArray<Point>>>,
    bboxes: HostOut<ClrArray<Rect>>
  ): void;
}
export interface MSERHost extends ClrHostType<MSER> {
  /**
   * Creates MSER parameters
   * @param delta delta, in the code, it compares (size_{i}-size_{i-delta})/size_{i-delta}
   * @param minArea prune the area which smaller than min_area
   * @param maxArea prune the area which bigger than max_area
   * @param maxVariation prune the area have simliar size to its children
   * @param minDiversity trace back to cut off mser with diversity < min_diversity
   * @param maxEvolution for color image, the evolution steps
   * @param areaThreshold the area threshold to cause re-initialize
   * @param minMargin ignore too small margin
   * @param edgeBlurSize the aperture size for edge blur
   */
  create(
    delta?: number,
    minArea?: number,
    maxArea?: number,
    maxVariation?: number,
    minDiversity?: number,
    maxEvolution?: number,
    areaThreshold?: number,
    minMargin?: number,
    edgeBlurSize?: number
  ): MSER;
}

/** The resulting HDR image is calculated as weighted average of the exposures considering exposure values */
export interface MergeDebevec extends MergeExposures {}
export interface MergeDebevecHost extends ClrHostType<MergeDebevec> {
  /** Creates the empty model */
  create(): MergeDebevec;
}

/** The base class algorithms that can merge exposure sequence to a single image */
export interface MergeExposures extends Algorithm {
  /**
   * Merges images
   * @param src vector of input images
   * @param dst result image
   * @param times vector of exposure time values for each image
   * @param response 256x1 matrix with inverse camera response function for each pixel value
   */
  process(
    src: ClrEnumerable<Mat>,
    dst: OutputArrayLike,
    times: ClrEnumerable<number>,
    response: InputArrayLike
  ): void;
}
export interface MergeExposuresHost extends ClrHostType<MergeExposures> {}

/** Pixels are weighted using contrast, saturation and well-exposedness measures */
export interface MergeMertens extends Omit<MergeExposures, "process"> {
  /**
   * Short version of process, that doesn't take extra arguments
   * @param src vector of input images
   * @param dst result image
   */
  process(src: ClrEnumerable<Mat>, dst: OutputArrayLike): void;
  /**
   * Merges images
   * @param src vector of input images
   * @param dst result image
   * @param times vector of exposure time values for each image
   * @param response 256x1 matrix with inverse camera response function for each pixel value
   */
  process(
    src: ClrEnumerable<Mat>,
    dst: OutputArrayLike,
    times: ClrEnumerable<number>,
    response: InputArrayLike
  ): void;
}
export interface MergeMertensHost extends ClrHostType<MergeMertens> {
  /** Creates the empty model */
  create(): MergeMertens;
}

/** Class implementing the ORB (*oriented BRIEF*) keypoint detector and descriptor extractor */
export interface ORB extends Feature2D {
  maxFeatures: number;
  scaleFactor: number;
  nLevels: number;
  edgeThreshold: number;
  firstLevel: number;
  WTA_K: number;
  scoreType: ORBScoreType;
  patchSize: number;
  fastThreshold: number;
}
export interface ORBHost extends ClrHostType<ORB> {
  /**
   * The ORB constructor
   * @param nFeatures The maximum number of features to retain
   * @param scaleFactor Pyramid decimation ratio, greater than 1
   * @param nLevels The number of pyramid levels
   * @param edgeThreshold This is size of the border where the features are not detected
   * @param firstLevel The level of pyramid to put source image to
   * @param wtaK The number of points that produce each element of the oriented BRIEF descriptor
   * @param scoreType The default HARRIS_SCORE means that Harris algorithm is used to rank features
   * @param patchSize size of the patch used by the oriented BRIEF descriptor
   * @param fastThreshold the fast threshold
   */
  create(
    nFeatures?: number,
    scaleFactor?: number,
    nLevels?: number,
    edgeThreshold?: number,
    firstLevel?: number,
    wtaK?: number,
    scoreType?: ORBScoreType,
    patchSize?: number,
    fastThreshold?: number
  ): ORB;
}

/** Principal Component Analysis */
export interface PCA extends DisposableCvObject {
  /** eigenvalues of the covariation matrix */
  readonly eigenvectors: Mat;
  /** eigenvalues of the covariation matrix */
  readonly eigenvalues: Mat;
  /** mean value subtracted before the projection and added after the back projection */
  readonly mean: Mat;
  /**
   * Performs PCA
   * @param data input samples stored as the matrix rows or as the matrix columns
   * @param mean optional mean value; if the matrix is empty (noArray())
   * @param flags operation flags; currently the parameter is only used to specify the data layout
   * @param maxComponents maximum number of components that PCA should retain; by default
   */
  compute(
    data: InputArrayLike,
    mean: InputArrayLike,
    flags: PCA_Flags,
    maxComponents?: number
  ): PCA;
  /**
   * Performs PCA
   * @param data input samples stored as the matrix rows or as the matrix columns
   * @param mean optional mean value; if the matrix is empty (noArray())
   * @param flags operation flags; currently the parameter is only used to specify the data layout
   * @param retainedVariance Percentage of variance that %PCA should retain
   */
  computeVar(
    data: InputArrayLike,
    mean: InputArrayLike,
    flags: PCA_Flags,
    retainedVariance: number
  ): PCA;
  /**
   * Projects vector(s) to the principal component subspace
   * @param vec input vector(s); must have the same dimensionality and the same layout as the input data
   */
  project(vec: InputArrayLike): Mat;
  /**
   * Projects vector(s) to the principal component subspace
   * @param vec input vector(s); must have the same dimensionality and the same layout as the input data
   * @param result output vectors; in case of PCA::DATA_AS_COL
   */
  project(vec: InputArrayLike, result: OutputArrayLike): void;
  /**
   * Reconstructs vectors from their PC projections
   * @param vec coordinates of the vectors in the principal component subspace
   */
  backProject(vec: InputArrayLike): Mat;
  /**
   * Reconstructs vectors from their PC projections
   * @param vec coordinates of the vectors in the principal component subspace
   * @param result reconstructed vectors; the layout and size are the same as of PCA::project input vectors
   */
  backProject(vec: InputArrayLike, result: OutputArrayLike): void;
  /**
   * Write PCA objects
   * @param fs File storage
   */
  write(fs: FileStorage): void;
  /**
   * Load PCA objects
   * @param fn File node
   */
  read(fn: FileNode): void;
}
export interface PCAHost extends ClrHostType<PCA> {
  /** default constructor */
  new (): PCA;
  /**
   * Constructor
   * @param data input samples stored as matrix rows or matrix columns
   * @param mean optional mean value; if the matrix is empty (`noArray`())
   * @param flags operation flags; currently the parameter is only used to specify the data layout
   * @param maxComponents maximum number of components that PCA should retain; by default
   */
  new (data: InputArrayLike, mean: InputArrayLike, flags: PCA_Flags, maxComponents?: number): PCA;
  /**
   * Constructor
   * @param data input samples stored as matrix rows or matrix columns
   * @param mean optional mean value; if the matrix is empty (noArray())
   * @param flags operation flags; currently the parameter is only used to specify the data layout
   * @param retainedVariance Percentage of variance that PCA should retain
   */
  new (data: InputArrayLike, mean: InputArrayLike, flags: PCA_Flags, retainedVariance: number): PCA;
  readonly Flags: PCA_FlagsHost;
}

export interface PyrLKOpticalFlow extends DenseOpticalFlowExt {
  windowSize: number;
  maxLevel: number;
  iterations: number;
}
export interface PyrLKOpticalFlowHost extends ClrHostType<PyrLKOpticalFlow> {}

export interface QRCodeDetector extends DisposableCvObject {
  /**
   * sets the epsilon used during the horizontal scan of QR code stop marker detection
   * @param epsX Epsilon neighborhood, which allows you to determine the horizontal pattern of the scheme
   */
  setEpsX(epsX: number): void;
  /**
   * sets the epsilon used during the vertical scan of QR code stop marker detection
   * @param epsY Epsilon neighborhood, which allows you to determine the vertical pattern of the scheme
   */
  setEpsY(epsY: number): void;
  /**
   * Detects QR code in image and returns the quadrangle containing the code
   * @param img grayscale or color (BGR) image containing (or not) QR code
   * @param points Output vector of vertices of the minimum-area quadrangle containing the code
   */
  detect(img: InputArrayLike, points: HostOut<ClrArray<Point2f>>): boolean;
  /**
   * Decodes QR code in image once it's found by the detect() method
   * @param img grayscale or color (BGR) image containing QR code
   * @param points Quadrangle vertices found by detect() method (or some other algorithm)
   * @param straightQrCode The optional output image containing rectified and binarized QR code
   */
  decode(
    img: InputArrayLike,
    points: ClrEnumerable<Point2f>,
    straightQrCode?: OutputArrayLike | null
  ): string;
  /**
   * Both detects and decodes QR code
   * @param img grayscale or color (BGR) image containing QR code
   * @param points optional output array of vertices of the found QR code quadrangle
   * @param straightQrCode The optional output image containing rectified and binarized QR code
   */
  detectAndDecode(
    img: InputArrayLike,
    points: HostOut<ClrArray<Point2f>>,
    straightQrCode?: OutputArrayLike | null
  ): string;
  /**
   * Detects QR codes in image and returns the quadrangles containing the codes
   * @param img grayscale or color (BGR) image containing (or not) QR code
   * @param points Output vector of vertices of the minimum-area quadrangle containing the codes
   */
  detectMulti(img: InputArrayLike, points: HostOut<ClrArray<Point2f>>): boolean;
  /**
   * Decodes QR codes in image once it's found by the detect() method
   * @param img grayscale or color (BGR) image containing QR code
   * @param points Quadrangle vertices found by detect() method (or some other algorithm)
   * @param decodedInfo UTF8-encoded output vector of string or empty vector of string if the codes cannot
   */
  decodeMulti(
    img: InputArrayLike,
    points: ClrEnumerable<Point2f>,
    decodedInfo: HostOut<ClrArray<string | null>>
  ): boolean;
  /**
   * Decodes QR codes in image once it's found by the detect() method
   * @param img grayscale or color (BGR) image containing QR code
   * @param points Quadrangle vertices found by detect() method (or some other algorithm)
   * @param decodedInfo UTF8-encoded output vector of string or empty vector of string if the codes cannot
   * @param straightQrCode The optional output image containing rectified and binarized QR code
   */
  decodeMulti(
    img: InputArrayLike,
    points: ClrEnumerable<Point2f>,
    decodedInfo: HostOut<ClrArray<string | null>>,
    straightQrCode: HostOut<ClrArray<Mat>>
  ): boolean;
}
export interface QRCodeDetectorHost extends ClrHostType<QRCodeDetector> {
  new (): QRCodeDetector;
}

/** Random Number Generator */
export interface RNG extends Omit<ClrObject, "equals" | "getHashCode"> {
  state: number;
  /** (byte)RNG.next() */
  toByte(): number;
  /** (sbyte)RNG.next() */
  toSByte(): number;
  /** (ushort)RNG.next() */
  toUInt16(): number;
  /** (short)RNG.next() */
  toInt16(): number;
  /** (uint)RNG.next() */
  toUInt32(): number;
  /** (int)RNG.next() */
  toInt32(): number;
  /** returns a next random value as float (System.Single) */
  toSingle(): number;
  /** returns a next random value as double (System.Double) */
  toDouble(): number;
  /** updates the state and returns the next 32-bit unsigned integer random number */
  next(): number;
  /**
   * returns a random integer sampled uniformly from [0, N)
   * @param n Count
   */
  run(n: number): number;
  run(): number;
  /**
   * returns uniformly distributed integer random number from [a,b) range
   * @param a Parameter `a`
   * @param b Blue channel value
   */
  uniform(a: number, b: number): number;
  /**
   * Fills arrays with random numbers
   * @param mat 2D or N-dimensional matrix
   * @param distType distribution type, RNG::UNIFORM or RNG::NORMAL
   * @param a first distribution parameter; in case of the uniform distribution
   * @param b second distribution parameter; in case of the uniform distribution
   * @param saturateRange pre-saturation flag; for uniform distribution only; if true
   */
  fill(
    mat: InputOutputArrayLike,
    distType: DistributionType,
    a: InputArrayLike,
    b: InputArrayLike,
    saturateRange?: boolean
  ): void;
  /**
   * Returns the next random number sampled from the Gaussian distribution
   * @param sigma standard deviation of the distribution
   */
  gaussian(sigma: number): number;
  /**
   * @param obj Object to compare
   */
  equals(obj: unknown): boolean;
  /**
   * @param other Other instance
   */
  equals(other: RNG): boolean;
  getHashCode(): number;
}
export interface RNGHost extends ClrHostType<RNG> {
  /**
   * Constructor
   * @param state 64-bit value used to initialize the RNG
   */
  new (state?: number): RNG;
}

/** Mersenne Twister random number generator */
export interface RNG_MT19937 extends ClrObject {
  toUInt32(): number;
  toInt32(): number;
  toSingle(): number;
  toDouble(): number;
  /**
   * @param s Scalar value
   */
  seed(s: number): void;
  /** updates the state and returns the next 32-bit unsigned integer random number */
  next(): number;
  /**
   * returns a random integer sampled uniformly from [0, N)
   * @param b Blue channel value
   */
  run(b: number): number;
  run(): number;
  /**
   * returns uniformly distributed integer random number from [a,b) range
   * @param a Parameter `a`
   * @param b Blue channel value
   */
  uniform(a: number, b: number): number;
}
export interface RNG_MT19937Host extends ClrHostType<RNG_MT19937> {
  /**
   * Constructor
   * @param s Scalar value
   */
  new (s?: number): RNG_MT19937;
}

/** Used for managing the resources of OpenCVSharp, like Mat, MatExpr, etc */
export interface ResourcesTracker extends ClrObject {
  /**
   * Trace the object obj, and return it
   * @param obj Object to compare
   */
  t<TCvObject>(obj: TCvObject): TCvObject;
  /**
   * Trace the object obj, and return it
   * @param type Target host type
   * @param obj Object to compare
   */
  t<TCvObject>(type: HostType<TCvObject>, obj: TCvObject): TCvObject;
  /**
   * Trace an array of objects, and return them
   * @param objects Objects
   */
  t<TCvObject>(objects: ClrArray<TCvObject>): ClrArray<TCvObject>;
  /**
   * Trace an array of objects, and return them
   * @param type Target host type
   * @param objects Objects
   */
  t<TCvObject>(type: HostType<TCvObject>, objects: ClrArray<TCvObject>): ClrArray<TCvObject>;
  /** Create a new Mat instance, and trace it */
  newMat(): Mat;
  /**
   * Create a new Mat instance, and trace it
   * @param size size
   * @param matType matType
   * @param scalar scalar
   */
  newMat(size: Size, matType: MatTypeLike, scalar: Scalar): Mat;
  /** Create a new UMat instance, and trace it */
  newUMat(): UMat;
  /**
   * Create a new UMat instance, and trace it
   * @param size size
   * @param matType matType
   * @param scalar scalar
   */
  newUMat(size: Size, matType: MatTypeLike, scalar: Scalar): UMat;
  /** Dispose all traced objects */
  dispose(): void;
}
export interface ResourcesTrackerHost extends ClrHostType<ResourcesTracker> {
  new (): ResourcesTracker;
}

/** Applies Ridge Detection Filter to an input image */
export interface RidgeDetectionFilter extends Algorithm {
  /**
   * Apply Ridge detection filter on input image
   * @param src InputArray as supported by Sobel
   * @param dst OutputAray of structure as RidgeDetectionFilter::ddepth
   */
  getRidgeFilteredImage(src: InputArrayLike, dst: OutputArrayLike): void;
}
export interface RidgeDetectionFilterHost extends ClrHostType<RidgeDetectionFilter> {
  /**
   * Create pointer to the Ridge detection filter
   * @param ddepth Specifies output image depth
   * @param dx Order of derivative x, default is 1
   * @param dy Order of derivative y, default is 1
   * @param ksize Sobel kernel size, default is 3
   * @param outDtype Converted format for output, default is CV_8UC1
   * @param scale Optional scale value for derivative values, default is 1
   * @param delta Optional bias added to output, default is 0
   * @param borderType Pixel extrapolation method, default is BORDER_DEFAULT
   */
  create(
    ddepth?: MatTypeLike | null,
    dx?: number,
    dy?: number,
    ksize?: number,
    outDtype?: MatTypeLike | null,
    scale?: number,
    delta?: number,
    borderType?: BorderTypes
  ): RidgeDetectionFilter;
}

/** Singular Value Decomposition class */
export interface SVD extends DisposableCvObject {
  /** eigenvalues of the covariation matrix */
  u(): Mat;
  /** eigenvalues of the covariation matrix */
  w(): Mat;
  /** mean value subtracted before the projection and added after the back projection */
  vt(): Mat;
  /**
   * the operator that performs SVD
   * @param src Source array
   * @param flags Operation flags
   */
  run(src: InputArrayLike, flags?: SVD_Flags): SVD;
  /**
   * performs back substitution, so that dst is the solution or pseudo-solution of m*dst = rhs
   * @param rhs Rhs
   * @param dst Destination array
   */
  backSubst(rhs: InputArrayLike, dst: OutputArrayLike): void;
}
export interface SVDHost extends ClrHostType<SVD> {
  /** the default constructor */
  new (): SVD;
  /**
   * the constructor that performs SVD
   * @param src Source array
   * @param flags Operation flags
   */
  new (src: InputArrayLike, flags?: SVD_Flags): SVD;
  /**
   * decomposes matrix and stores the results to user-provided matrices
   * @param src Source array
   * @param w Width
   * @param u Parameter `u`
   * @param vt Vt
   * @param flags Operation flags
   */
  compute(
    src: InputArrayLike,
    w: OutputArrayLike,
    u: OutputArrayLike,
    vt: OutputArrayLike,
    flags?: SVD_Flags
  ): void;
  /**
   * computes singular values of a matrix
   * @param src Source array
   * @param w Width
   * @param flags Operation flags
   */
  compute(src: InputArrayLike, w: OutputArrayLike, flags?: SVD_Flags): void;
  /**
   * performs back substitution
   * @param w Width
   * @param u Parameter `u`
   * @param vt Vt
   * @param rhs Rhs
   * @param dst Destination array
   */
  backSubst(
    w: InputArrayLike,
    u: InputArrayLike,
    vt: InputArrayLike,
    rhs: InputArrayLike,
    dst: OutputArrayLike
  ): void;
  /**
   * finds dst = arg min_{|dst|=1} |m*dst|
   * @param src Source array
   * @param dst Destination array
   */
  solveZ(src: InputArrayLike, dst: OutputArrayLike): void;
  readonly Flags: SVD_FlagsHost;
}

/** Implementation of the Shape Context descriptor and matching algorithm */
export interface ShapeContextDistanceExtractor extends ShapeDistanceExtractor {
  /** The number of angular bins in the shape context descriptor */
  angularBins: number;
  /** The number of radial bins in the shape context descriptor */
  radialBins: number;
  /** The value of the inner radius */
  innerRadius: number;
  /** The value of the outer radius */
  outerRadius: number;
  rotationInvariant: boolean;
  /** The weight of the shape context distance in the final distance value */
  shapeContextWeight: number;
  /** The weight of the appearance cost in the final distance value */
  imageAppearanceWeight: number;
  /** The weight of the Bending Energy in the final distance value */
  bendingEnergyWeight: number;
  iterations: number;
  /** The value of the standard deviation for the Gaussian window for the image appearance cost */
  stdDev: number;
  /**
   * Set the images that correspond to each shape
   * @param image1 Image corresponding to the shape defined by contours1
   * @param image2 Image corresponding to the shape defined by contours2
   */
  setImages(image1: InputArrayLike, image2: InputArrayLike): void;
  /**
   * Get the images that correspond to each shape
   * @param image1 Image corresponding to the shape defined by contours1
   * @param image2 Image corresponding to the shape defined by contours2
   */
  getImages(image1: OutputArrayLike, image2: OutputArrayLike): void;
}
export interface ShapeContextDistanceExtractorHost extends ClrHostType<ShapeContextDistanceExtractor> {
  /**
   * Complete constructor
   * @param nAngularBins The number of angular bins in the shape context descriptor
   * @param nRadialBins The number of radial bins in the shape context descriptor
   * @param innerRadius The value of the inner radius
   * @param outerRadius The value of the outer radius
   * @param iterations Iterations
   */
  create(
    nAngularBins?: number,
    nRadialBins?: number,
    innerRadius?: number,
    outerRadius?: number,
    iterations?: number
  ): ShapeContextDistanceExtractor;
}

/** Abstract base class for shape distance algorithms */
export interface ShapeDistanceExtractor extends Algorithm {
  /**
   * Compute the shape distance between two shapes defined by its contours
   * @param contour1 Contour defining first shape
   * @param contour2 Contour defining second shape
   */
  computeDistance(contour1: InputArrayLike, contour2: InputArrayLike): number;
}
export interface ShapeDistanceExtractorHost extends ClrHostType<ShapeDistanceExtractor> {}

/** Class for grouping object candidates, detected by Cascade Classifier */
export interface SimilarRectsHost extends ClrHostType<unknown> {
  /**
   * @param eps Accuracy threshold
   * @param r1 R1
   * @param r2 R2
   */
  compare(eps: number, r1: Rect, r2: Rect): boolean;
}

/** Class for extracting blobs from an image */
export interface SimpleBlobDetector extends Feature2D {}
export interface SimpleBlobDetectorHost extends ClrHostType<SimpleBlobDetector> {
  /**
   * Construct a SimpleBlobDetector instance
   * @param parameters Parameters
   */
  create(parameters?: SimpleBlobDetector_Params | null): SimpleBlobDetector;
  readonly Params: SimpleBlobDetector_ParamsHost;
  readonly WParams: SimpleBlobDetector_WParamsHost;
}

/** SimpleBlobDetector parameters */
export interface SimpleBlobDetector_Params extends ClrObject {
  thresholdStep: number;
  minThreshold: number;
  maxThreshold: number;
  minRepeatability: number;
  minDistBetweenBlobs: number;
  filterByColor: boolean;
  blobColor: number;
  filterByArea: boolean;
  minArea: number;
  maxArea: number;
  filterByCircularity: boolean;
  minCircularity: number;
  maxCircularity: number;
  filterByInertia: boolean;
  minInertiaRatio: number;
  maxInertiaRatio: number;
  filterByConvexity: boolean;
  minConvexity: number;
  maxConvexity: number;
}
export interface SimpleBlobDetector_ParamsHost extends ClrHostType<SimpleBlobDetector_Params> {
  new (): SimpleBlobDetector_Params;
}

export interface SimpleBlobDetector_WParams extends ClrObject {
  thresholdStep: number;
  minThreshold: number;
  maxThreshold: number;
  minRepeatability: number;
  minDistBetweenBlobs: number;
  filterByColor: number;
  blobColor: number;
  filterByArea: number;
  minArea: number;
  maxArea: number;
  filterByCircularity: number;
  minCircularity: number;
  maxCircularity: number;
  filterByInertia: number;
  minInertiaRatio: number;
  maxInertiaRatio: number;
  filterByConvexity: number;
  minConvexity: number;
  maxConvexity: number;
}
export interface SimpleBlobDetector_WParamsHost extends ClrHostType<SimpleBlobDetector_WParams> {
  new (): SimpleBlobDetector_WParams;
}

/** Semi-Global Stereo Matching */
export interface StereoBM extends StereoMatcher {
  preFilterType: number;
  preFilterSize: number;
  preFilterCap: number;
  textureThreshold: number;
  uniquenessRatio: number;
  smallerBlockSize: number;
  roi1: Rect;
  roi2: Rect;
}
export interface StereoBMHost extends ClrHostType<StereoBM> {
  /**
   * @param numDisparities Num disparities
   * @param blockSize Block size
   */
  create(numDisparities?: number, blockSize?: number): StereoBM;
}

/** The base class for stereo correspondence algorithms */
export interface StereoMatcher extends Algorithm {
  minDisparity: number;
  numDisparities: number;
  blockSize: number;
  speckleWindowSize: number;
  speckleRange: number;
  disp12MaxDiff: number;
  /**
   * Computes disparity map for the specified stereo pair
   * @param left Left 8-bit single-channel image
   * @param right Right image of the same size and the same type as the left one
   * @param disparity Output disparity map
   */
  compute(left: InputArrayLike, right: InputArrayLike, disparity: OutputArrayLike): void;
}
export interface StereoMatcherHost extends ClrHostType<StereoMatcher> {}

/** Semi-Global Stereo Matching */
export interface StereoSGBM extends StereoMatcher {
  /** Truncation value for the prefiltered image pixels */
  preFilterCap: number;
  /** Margin in percentage by which the best */
  uniquenessRatio: number;
  /** The first parameter controlling the disparity smoothness */
  p1: number;
  /** The second parameter controlling the disparity smoothness */
  p2: number;
  /** Set it to StereoSGBM::MODE_HH to run the full-scale two-pass dynamic programming algorithm */
  mode: StereoSGBMMode;
}
export interface StereoSGBMHost extends ClrHostType<StereoSGBM> {
  /**
   * @param minDisparity Min disparity
   * @param numDisparities Num disparities
   * @param blockSize Block size
   * @param p1 First point
   * @param p2 Second point
   * @param disp12MaxDiff Disp12 max diff
   * @param preFilterCap Pre filter cap
   * @param uniquenessRatio Uniqueness ratio
   * @param speckleWindowSize Speckle window size
   * @param speckleRange Speckle range
   * @param mode Mode
   */
  create(
    minDisparity: number,
    numDisparities: number,
    blockSize: number,
    p1?: number,
    p2?: number,
    disp12MaxDiff?: number,
    preFilterCap?: number,
    uniquenessRatio?: number,
    speckleWindowSize?: number,
    speckleRange?: number,
    mode?: StereoSGBMMode
  ): StereoSGBM;
}

/** High level image stitcher */
export interface Stitcher extends DisposableCvObject {
  registrationResol: number;
  seamEstimationResol: number;
  compositingResol: number;
  panoConfidenceThresh: number;
  waveCorrection: boolean;
  waveCorrectKind: WaveCorrectKind;
  readonly component: ClrReadOnlyList<number>;
  readonly workScale: number;
  /**
   * @param images Images
   */
  estimateTransform(images: InputArrayLike): Stitcher_Status;
  /**
   * @param images Images
   * @param rois Rois
   */
  estimateTransform(images: InputArrayLike, rois: ClrArray<ClrArray<Rect>>): Stitcher_Status;
  /**
   * @param images Images
   */
  estimateTransform(images: ClrEnumerable<Mat>): Stitcher_Status;
  /**
   * @param images Images
   * @param rois Rois
   */
  estimateTransform(images: ClrEnumerable<Mat>, rois: ClrArray<ClrArray<Rect>>): Stitcher_Status;
  /**
   * @param pano Pano
   */
  composePanorama(pano: OutputArrayLike): Stitcher_Status;
  /**
   * @param images Images
   * @param pano Pano
   */
  composePanorama(images: InputArrayLike, pano: OutputArrayLike): Stitcher_Status;
  /**
   * @param images Images
   * @param pano Pano
   */
  composePanorama(images: ClrEnumerable<Mat>, pano: OutputArrayLike): Stitcher_Status;
  /**
   * Try to stitch the given images
   * @param images Input images
   * @param pano Final pano
   */
  stitch(images: InputArrayLike, pano: OutputArrayLike): Stitcher_Status;
  /**
   * Try to stitch the given images
   * @param images Input images
   * @param pano Final pano
   */
  stitch(images: ClrEnumerable<Mat>, pano: OutputArrayLike): Stitcher_Status;
  /**
   * Try to stitch the given images
   * @param images Input images
   * @param rois Region of interest rectangles
   * @param pano Final pano
   */
  stitch(
    images: InputArrayLike,
    rois: ClrArray<ClrArray<Rect>>,
    pano: OutputArrayLike
  ): Stitcher_Status;
  /**
   * Try to stitch the given images
   * @param images Input images
   * @param rois Region of interest rectangles
   * @param pano Final pano
   */
  stitch(
    images: ClrEnumerable<Mat>,
    rois: ClrArray<ClrArray<Rect>>,
    pano: OutputArrayLike
  ): Stitcher_Status;
}
export interface StitcherHost extends ClrHostType<Stitcher> {
  readonly ORIG_RESOL: number;
  /**
   * Creates a Stitcher configured in one of the stitching modes
   * @param mode Scenario for stitcher operation
   */
  create(mode?: Stitcher_Mode): Stitcher;
  readonly Mode: Stitcher_ModeHost;
  readonly Status: Stitcher_StatusHost;
}

/** Planar Subdivision */
export interface Subdiv2D extends DisposableCvObject {
  /** Clean up any resources being used */
  release(): void;
  /**
   * Creates a new empty Delaunay subdivision
   * @param rect Rectangle that includes all of the 2D points that are to be added to the subdivision
   */
  initDelaunay(rect: Rect): void;
  /**
   * Insert a single point into a Delaunay triangulation
   * @param pt Point to insert
   */
  insert(pt: Point2f): number;
  /**
   * Insert multiple points into a Delaunay triangulation
   * @param ptVec Points to insert
   */
  insert(ptVec: ClrEnumerable<Point2f>): void;
  /**
   * Returns the location of a point within a Delaunay triangulation
   * @param pt Point to locate
   * @param edge Output edge that the point belongs to or is located to the right of it
   * @param vertex Optional output vertex the input point coincides
   */
  locate(pt: Point2f, edge: HostOut<number>, vertex: HostOut<number>): number;
  /**
   * Finds the subdivision vertex closest to the given point
   * @param pt Input point
   * @param nearestPt Output subdivision vertex point
   */
  findNearest(pt: Point2f, nearestPt: HostOut<Point2f>): number;
  /** Returns a list of all edges */
  getEdgeList(): ClrArray<Vec4f>;
  /** Returns a list of the leading edge ID connected to each triangle */
  getLeadingEdgeList(): ClrArray<number>;
  /** Returns a list of all triangles */
  getTriangleList(): ClrArray<Vec6f>;
  /**
   * Returns a list of all Voronoi facets
   * @param idx Vector of vertices IDs to consider
   * @param facetList Output vector of the Voronoi facets
   * @param facetCenters Output vector of the Voronoi facets center points
   */
  getVoronoiFacetList(
    idx: ClrEnumerable<number> | null,
    facetList: HostOut<ClrArray<ClrArray<Point2f>>>,
    facetCenters: HostOut<ClrArray<Point2f>>
  ): void;
  /**
   * Returns vertex location from vertex ID
   * @param vertex vertex ID
   * @param firstEdge The first edge ID which is connected to the vertex
   */
  getVertex(vertex: number, firstEdge: HostOut<number>): Point2f;
  /**
   * Returns one of the edges related to the given edge
   * @param edge Subdivision edge ID
   * @param nextEdgeType Parameter specifying which of the related edges to return
   */
  getEdge(edge: number, nextEdgeType: NextEdgeType): number;
  /**
   * Subdivision edge ID
   * @param edge Subdivision edge ID
   */
  nextEdge(edge: number): number;
  /**
   * Returns another edge of the same quad-edge
   * @param edge Subdivision edge ID
   * @param rotate Parameter specifying which of the edges of the same quad-edge as the input one to return
   */
  rotateEdge(edge: number, rotate: number): number;
  /**
   * @param edge Edge
   */
  symEdge(edge: number): number;
  /**
   * Returns the edge origin
   * @param edge Subdivision edge ID
   * @param orgPt Output vertex location
   */
  edgeOrg(edge: number, orgPt: HostOut<Point2f>): number;
  /**
   * Returns the edge destination
   * @param edge Subdivision edge ID
   * @param dstPt Output vertex location
   */
  edgeDst(edge: number, dstPt: HostOut<Point2f>): number;
}
export interface Subdiv2DHost extends ClrHostType<Subdiv2D> {
  /** Creates an empty Subdiv2D object */
  new (): Subdiv2D;
  /**
   * Creates an empty Subdiv2D object
   * @param rect Rectangle that includes all of the 2D points that are to be added to the subdivision
   */
  new (rect: Rect): Subdiv2D;
  readonly PTLOC_ERROR: number;
  readonly PTLOC_OUTSIDE_RECT: number;
  readonly PTLOC_INSIDE: number;
  readonly PTLOC_VERTEX: number;
  readonly PTLOC_ON_EDGE: number;
  readonly NEXT_AROUND_ORG: number;
  readonly NEXT_AROUND_DST: number;
  readonly PREV_AROUND_ORG: number;
  readonly PREV_AROUND_DST: number;
  readonly NEXT_AROUND_LEFT: number;
  readonly NEXT_AROUND_RIGHT: number;
  readonly PREV_AROUND_LEFT: number;
  readonly PREV_AROUND_RIGHT: number;
}

/** Base class for Super Resolution algorithms */
export interface SuperResolution extends Algorithm {
  /** Scale factor */
  scale: number;
  /** Iterations count */
  iterations: number;
  /** Asymptotic value of steepest descent method */
  tau: number;
  /** Weight parameter to balance data term and smoothness term */
  lambda: number;
  /** Parameter of spacial distribution in Bilateral-TV */
  alpha: number;
  /** Kernel size of Bilateral-TV filter */
  kernelSize: number;
  /** Gaussian blur kernel size */
  blurKernelSize: number;
  /** Gaussian blur sigma */
  blurSigma: number;
  /** Radius of the temporal search area */
  temporalAreaRadius: number;
  /**
   * Set input frame source for Super Resolution algorithm
   * @param fs Input frame source
   */
  setInput(fs: FrameSource): void;
  /**
   * Process next frame from input and return output result
   * @param frame Output result
   */
  nextFrame(frame: OutputArrayLike): void;
  reset(): void;
  /** Clear all inner buffers */
  collectGarbage(): void;
}
export interface SuperResolutionHost extends ClrHostType<SuperResolution> {
  /** Create Bilateral TV-L1 Super Resolution */
  createBTVL1(): SuperResolution;
  /** Create Bilateral TV-L1 Super Resolution */
  createBTVL1_CUDA(): SuperResolution;
}

/** An abstract class providing interface for text detection algorithms */
export interface TextDetector extends DisposableCvObject {
  /**
   * Method that provides a quick and simple interface to detect text inside an image
   * @param inputImage an image to process
   * @param bbox a vector of Rect that will store the detected word bounding box
   * @param confidence a vector of float that will be updated with the confidence the classifier has for
   */
  detect(
    inputImage: InputArrayLike,
    bbox: HostOut<ClrArray<Rect>>,
    confidence: HostOut<ClrArray<number>>
  ): void;
}
export interface TextDetectorHost extends ClrHostType<TextDetector> {}

/** TextDetectorCNN class provides the functionality of text bounding box detection */
export interface TextDetectorCNN extends Omit<TextDetector, "detect"> {
  /**
   * Method that provides a quick and simple interface to detect text inside an image
   * @param inputImage an image to process
   * @param bbox a vector of Rect that will store the detected word bounding box
   * @param confidence a vector of float that will be updated with the confidence the classifier has for
   */
  detect(
    inputImage: InputArrayLike,
    bbox: HostOut<ClrArray<Rect>>,
    confidence: HostOut<ClrArray<number>>
  ): void;
}
export interface TextDetectorCNNHost extends ClrHostType<TextDetectorCNN> {
  /**
   * Creates an instance of the TextDetectorCNN class using the provided parameters
   * @param modelArchFilename the relative or absolute path to the prototxt file describing the classifiers architecture
   * @param modelWeightsFilename the relative or absolute path to the file containing the pretrained weights of the model
   * @param detectionSizes a list of sizes for multiscale detection
   */
  create(
    modelArchFilename: string,
    modelWeightsFilename: string,
    detectionSizes: ClrEnumerable<Size>
  ): TextDetectorCNN;
  /**
   * Creates an instance of the TextDetectorCNN class using the provided parameters
   * @param modelArchFilename the relative or absolute path to the prototxt file describing the classifiers architecture
   * @param modelWeightsFilename the relative or absolute path to the file containing the pretrained weights of the model
   */
  create(modelArchFilename: string, modelWeightsFilename: string): TextDetectorCNN;
}

/** Base class for tonemapping algorithms - tools that are used to map HDR image to 8-bit range */
export interface Tonemap extends Algorithm {
  /** Gets or sets positive value for gamma correction */
  gamma: number;
  /**
   * Tonemaps image
   * @param src source image - CV_32FC3 Mat (float 32 bits 3 channels)
   * @param dst destination image - CV_32FC3 Mat with values in [0, 1] range
   */
  process(src: InputArrayLike, dst: OutputArrayLike): void;
}
export interface TonemapHost extends ClrHostType<Tonemap> {
  /**
   * Creates simple linear mapper with gamma correction
   * @param gamma positive value for gamma correction
   */
  create(gamma?: number): Tonemap;
}

/** Adaptive logarithmic mapping is a fast global tonemapping algorithm that scales the image in logarithmic */
export interface TonemapDrago extends Tonemap {
  /** Gets or sets positive saturation enhancement value */
  saturation: number;
  /** Gets or sets value for bias function in [0, 1] range */
  bias: number;
}
export interface TonemapDragoHost extends ClrHostType<TonemapDrago> {
  /**
   * Creates TonemapDrago object
   * @param gamma positive value for gamma correction
   * @param saturation positive saturation enhancement value
   * @param bias value for bias function in [0, 1] range
   */
  create(gamma?: number, saturation?: number, bias?: number): TonemapDrago;
}

/** This algorithm transforms image to contrast using gradients on all levels of gaussian pyramid */
export interface TonemapMantiuk extends Tonemap {
  /** Gets or sets contrast scale factor */
  scale: number;
  /** Gets or sets positive saturation enhancement value */
  saturation: number;
}
export interface TonemapMantiukHost extends ClrHostType<TonemapMantiuk> {
  /**
   * Creates TonemapMantiuk object
   * @param gamma positive value for gamma correction
   * @param scale contrast scale factor
   * @param saturation Saturation
   */
  create(gamma?: number, scale?: number, saturation?: number): TonemapMantiuk;
}

/** This is a global tonemapping operator that models human visual system */
export interface TonemapReinhard extends Tonemap {
  /** Gets or sets result intensity in [-8, 8] range */
  intensity: number;
  /** Gets or sets light adaptation in [0, 1] range */
  lightAdaptation: number;
  /** Gets or sets chromatic adaptation in [0, 1] range */
  colorAdaptation: number;
}
export interface TonemapReinhardHost extends ClrHostType<TonemapReinhard> {
  /**
   * Creates TonemapReinhard object
   * @param gamma positive value for gamma correction
   * @param intensity result intensity in [-8, 8] range
   * @param lightAdapt light adaptation in [0, 1] range
   * @param colorAdapt chromatic adaptation in [0, 1] range
   */
  create(
    gamma?: number,
    intensity?: number,
    lightAdapt?: number,
    colorAdapt?: number
  ): TonemapReinhard;
}

/** Delegate to be called every time the slider changes the position */
export type TrackbarCallback = ClrDelegate<[pos: number], void>;
export interface TrackbarCallbackHost extends ClrHostType<TrackbarCallback> {}

/** Base abstract class for the long-term tracker */
export interface Tracker extends Algorithm {
  /**
   * Initialize the tracker with a know bounding box that surrounding the target
   * @param image The initial frame
   * @param boundingBox The initial bounding box
   */
  init(image: Mat, boundingBox: Rect): void;
  /**
   * Update the tracker, find the new most likely bounding box for the target
   * @param image The current frame
   * @param boundingBox The bounding box that represent the new target location, if true was returned
   */
  update(image: Mat, boundingBox: HostRef<Rect>): boolean;
}
export interface TrackerHost extends ClrHostType<Tracker> {}

/** GOTURN ( is kind of trackers based on Convolutional Neural Networks (CNN) */
export interface TrackerGOTURN extends Tracker {}
export interface TrackerGOTURNHost extends ClrHostType<TrackerGOTURN> {
  /** Constructor */
  create(): TrackerGOTURN;
  /**
   * Constructor
   * @param parameters GOTURN parameters
   */
  create(parameters: TrackerGOTURN_Params): TrackerGOTURN;
  readonly Params: TrackerGOTURN_ParamsHost;
}

export interface TrackerGOTURN_Params extends ClrObject {}
export interface TrackerGOTURN_ParamsHost extends ClrHostType<TrackerGOTURN_Params> {
  new (): TrackerGOTURN_Params;
}

/** The MIL algorithm trains a classifier in an online manner to separate the object from the background */
export interface TrackerMIL extends Tracker {}
export interface TrackerMILHost extends ClrHostType<TrackerMIL> {
  /** Constructor */
  create(): TrackerMIL;
  /**
   * Constructor
   * @param parameters MIL parameters
   */
  create(parameters: TrackerMIL_Params): TrackerMIL;
  readonly Params: TrackerMIL_ParamsHost;
}

export interface TrackerMIL_Params extends ClrObject {
  /** radius for gathering positive instances during init */
  samplerInitInRadius: number;
  /** # negative samples to use during init */
  samplerInitMaxNegNum: number;
  /** size of search window */
  samplerSearchWinSize: number;
  /** radius for gathering positive instances during tracking */
  samplerTrackInRadius: number;
  /** # positive samples to use during tracking */
  samplerTrackMaxPosNum: number;
  /** # negative samples to use during tracking */
  samplerTrackMaxNegNum: number;
  /** # features */
  featureSetNumFeatures: number;
}
export interface TrackerMIL_ParamsHost extends ClrHostType<TrackerMIL_Params> {
  new (): TrackerMIL_Params;
}

export interface UsacParams extends ClrObject {
  confidence: number;
  isParallel: boolean;
  loIterations: number;
  loMethod: LocalOptimMethod;
  loSampleSize: number;
  maxIterations: number;
  neighborsSearch: NeighborSearchMethod;
  randomGeneratorState: number;
  sampler: SamplingMethod;
  score: ScoreMethod;
  threshold: number;
  toNativeStruct(): WUsacParams;
}
export interface UsacParamsHost extends ClrHostType<UsacParams> {
  new (): UsacParams;
}

/** Video capturing class */
export interface VideoCapture extends DisposableCvObject {
  /** Gets the capture type (File or Camera) */
  readonly captureType: CaptureType;
  /** Gets or sets film current position in milliseconds or video capture timestamp */
  posMsec: number;
  /** Gets or sets 0-based index of the frame to be decoded/captured next */
  posFrames: number;
  /** Gets or sets relative position of video file */
  posAviRatio: CapturePosAviRatio;
  /** Gets or sets width of frames in the video stream */
  frameWidth: number;
  /** Gets or sets height of frames in the video stream */
  frameHeight: number;
  /** Gets or sets frame rate */
  fps: number;
  /** Gets or sets 4-character code of codec */
  fourCC: string;
  /** Gets number of frames in video file */
  readonly frameCount: number;
  /** Gets or sets brightness of image (only for cameras) */
  brightness: number;
  /** Gets or sets contrast of image (only for cameras) */
  contrast: number;
  /** Gets or sets saturation of image (only for cameras) */
  saturation: number;
  /** Gets or sets hue of image (only for cameras) */
  hue: number;
  /** The format of the Mat objects returned by retrieve() */
  format: number;
  /** A backend-specific value indicating the current capture mode */
  mode: number;
  /** Gain of the image (only for cameras) */
  gain: number;
  /** Exposure (only for cameras) */
  exposure: number;
  /** Boolean flags indicating whether images should be converted to RGB */
  convertRgb: boolean;
  whiteBalanceBlueU: number;
  /** TOWRITE (note: only supported by DC1394 v 2.x backend currently) */
  rectification: number;
  monocrome: number;
  sharpness: number;
  /** exposure control done by camera, user can adjust refernce level using this feature [CV_CAP_PROP_AUTO_EXPOSURE] */
  autoExposure: number;
  gamma: number;
  /** [CV_CAP_PROP_TEMPERATURE] */
  temperature: number;
  trigger: number;
  triggerDelay: number;
  whiteBalanceRedV: number;
  zoom: number;
  focus: number;
  guid: number;
  isoSpeed: number;
  backLight: number;
  pan: number;
  tilt: number;
  roll: number;
  iris: number;
  settings: number;
  bufferSize: number;
  autoFocus: boolean;
  /** [CV_CAP_PROP_OPENNI_OUTPUT_MODE] */
  OpenNI_OutputMode: number;
  /** in mm [CV_CAP_PROP_OPENNI_FRAME_MAX_DEPTH] */
  OpenNI_FrameMaxDepth: number;
  /** in mm [CV_CAP_PROP_OPENNI_BASELINE] */
  OpenNI_Baseline: number;
  /** in pixels [CV_CAP_PROP_OPENNI_FOCAL_LENGTH] */
  OpenNI_FocalLength: number;
  /** flag that synchronizes the remapping depth map to image map by changing depth generator's view point */
  OpenNI_Registration: number;
  /** [CV_CAP_OPENNI_IMAGE_GENERATOR_OUTPUT_MODE] */
  OpenNI_ImageGeneratorOutputMode: number;
  /** [CV_CAP_OPENNI_DEPTH_GENERATOR_BASELINE] */
  OpenNI_DepthGeneratorBaseline: number;
  /** [CV_CAP_OPENNI_DEPTH_GENERATOR_FOCAL_LENGTH] */
  OpenNI_DepthGeneratorFocalLength: number;
  /** [CV_CAP_OPENNI_DEPTH_GENERATOR_REGISTRATION_ON] */
  OpenNI_DepthGeneratorRegistrationON: number;
  /** default is 1 [CV_CAP_GSTREAMER_QUEUE_LENGTH] */
  gstreamerQueueLength: number;
  /** ip for anable multicast master mode */
  pvAPIMulticastIP: number;
  /** Change image resolution by binning or skipping */
  XI_Downsampling: number;
  /** Output data format */
  readonly XI_DataFormat: number;
  /** Horizontal offset from the origin to the area of interest (in pixels) */
  XI_OffsetX: number;
  /** Vertical offset from the origin to the area of interest (in pixels) */
  XI_OffsetY: number;
  /** Defines source of trigger */
  XI_TrgSource: number;
  /** Generates an internal trigger */
  XI_TrgSoftware: number;
  /** Selects general purpose input [CV_CAP_PROP_XI_GPI_SELECTOR] */
  XI_GpiSelector: number;
  /** Set general purpose input mode [CV_CAP_PROP_XI_GPI_MODE] */
  XI_GpiMode: number;
  /** Get general purpose level [CV_CAP_PROP_XI_GPI_LEVEL] */
  XI_GpiLevel: number;
  /** Selects general purpose output [CV_CAP_PROP_XI_GPO_SELECTOR] */
  XI_GpoSelector: number;
  /** Set general purpose output mode [CV_CAP_PROP_XI_GPO_MODE] */
  XI_GpoMode: number;
  /** Selects camera signalling LED [CV_CAP_PROP_XI_LED_SELECTOR] */
  XI_LedSelector: number;
  /** Define camera signalling LED functionality [CV_CAP_PROP_XI_LED_MODE] */
  XI_LedMode: number;
  /** Calculates White Balance(must be called during acquisition) [CV_CAP_PROP_XI_MANUAL_WB] */
  XI_ManualWB: number;
  /** Automatic white balance [CV_CAP_PROP_XI_AUTO_WB] */
  XI_AutoWB: number;
  /** Automatic exposure/gain [CV_CAP_PROP_XI_AEAG] */
  XI_AEAG: number;
  /** Exposure priority (0.5 - exposure 50%, gain 50%) */
  XI_ExpPriority: number;
  /** Maximum limit of exposure in AEAG procedure [CV_CAP_PROP_XI_AE_MAX_LIMIT] */
  XI_AEMaxLimit: number;
  /** Maximum limit of gain in AEAG procedure [CV_CAP_PROP_XI_AG_MAX_LIMIT] */
  XI_AGMaxLimit: number;
  /** default is 1 [CV_CAP_PROP_XI_AEAG_LEVEL] */
  XI_AEAGLevel: number;
  /** default is 1 [CV_CAP_PROP_XI_TIMEOUT] */
  XI_Timeout: number;
  /**
   * Opens a video file or a capturing device or an IP video stream for video capturing
   * @param fileName it can be: - name of video file (eg
   * @param apiPreference apiPreference preferred Capture API backends to use
   */
  open(fileName: string, apiPreference?: VideoCaptureAPIs): boolean;
  /**
   * Opens a camera for video capturing
   * @param index id of the video capturing device to open
   * @param apiPreference preferred Capture API backends to use
   */
  open(index: number, apiPreference?: VideoCaptureAPIs): boolean;
  /** Returns true if video capturing has been initialized already */
  isOpened(): boolean;
  /** Closes video file or capturing device */
  release(): void;
  /** Grabs the next frame from video file or capturing device */
  grab(): boolean;
  /**
   * Decodes and returns the grabbed video frame
   * @param image the video frame is returned here
   * @param flag it could be a frame index or a driver specific flag
   */
  retrieve(image: OutputArrayLike, flag?: number): boolean;
  /**
   * Decodes and returns the grabbed video frame
   * @param image the video frame is returned here
   * @param streamIdx non-zero streamIdx is only valid for multi-head camera live streams
   */
  retrieve(image: OutputArrayLike, streamIdx: CameraChannels): boolean;
  /**
   * Decodes and returns the grabbed video frame
   * @param image the video frame is returned here
   * @param flag it could be a frame index or a driver specific flag
   */
  retrieve(image: Mat, flag?: number): boolean;
  /**
   * Decodes and returns the grabbed video frame
   * @param image the video frame is returned here
   * @param streamIdx non-zero streamIdx is only valid for multi-head camera live streams
   */
  retrieve(image: Mat, streamIdx: CameraChannels): boolean;
  /** Decodes and returns the grabbed video frame */
  retrieveMat(): Mat;
  /**
   * Grabs, decodes and returns the next video frame
   * @param image Input image
   */
  read(image: OutputArrayLike): boolean;
  /**
   * Grabs, decodes and returns the next video frame
   * @param image Input image
   */
  read(image: Mat): boolean;
  /**
   * Sets a property in the VideoCapture
   * @param propertyId Property identifier from cv::VideoCaptureProperties (eg
   * @param value Value of the property
   */
  set(propertyId: VideoCaptureProperties, value: number): boolean;
  /**
   * Sets a property in the VideoCapture
   * @param propertyId Property identifier from cv::VideoCaptureProperties (eg
   * @param value Value of the property
   */
  set(propertyId: number, value: number): boolean;
  /**
   * Returns the specified VideoCapture property
   * @param propertyId Property identifier from cv::VideoCaptureProperties (eg
   */
  get(propertyId: VideoCaptureProperties): number;
  /**
   * Returns the specified VideoCapture property
   * @param propertyId Property identifier from cv::VideoCaptureProperties (eg
   */
  get(propertyId: number): number;
  /** Returns used backend API name */
  getBackendName(): string;
  /**
   * Switches exceptions mode
   * @param enable Enable
   */
  setExceptionMode(enable: boolean): void;
  /** query if exception mode is active */
  getExceptionMode(): boolean;
}
export interface VideoCaptureHost extends ClrHostType<VideoCapture> {
  /** Initializes empty capture */
  new (): VideoCapture;
  /**
   * Opens a camera for video capturing
   * @param index id of the video capturing device to open
   * @param apiPreference preferred Capture API backends to use
   */
  new (index: number, apiPreference?: VideoCaptureAPIs): VideoCapture;
  /**
   * Opens a camera for video capturing with API Preference and parameters
   * @param index id of the video capturing device to open
   * @param apiPreference preferred Capture API backends to use
   * @param prms The `params` parameter allows to specify extra parameters encoded as pairs (paramId_1
   */
  new (index: number, apiPreference: VideoCaptureAPIs, prms: ClrArray<number>): VideoCapture;
  /**
   * Opens a camera for video capturing with API Preference and parameters
   * @param index id of the video capturing device to open
   * @param apiPreference preferred Capture API backends to use
   * @param prms Parameters of VideoCapture for hardware acceleration
   */
  new (index: number, apiPreference: VideoCaptureAPIs, prms: VideoCapturePara): VideoCapture;
  /**
   * Opens a video file or a capturing device or an IP video stream for video capturing with API Preference
   * @param fileName it can be: - name of video file (e.g. `video.avi`) - or image sequence
   * @param apiPreference apiPreference preferred Capture API backends to use
   */
  new (fileName: string, apiPreference?: VideoCaptureAPIs): VideoCapture;
  /**
   * Opens a video file or a capturing device or an IP video stream for video capturing with API Preference
   * @param fileName it can be: - name of video file (eg
   * @param apiPreference apiPreference preferred Capture API backends to use
   * @param prms The `params` parameter allows to specify extra parameters encoded as pairs (paramId_1
   */
  new (fileName: string, apiPreference: VideoCaptureAPIs, prms: ClrArray<number>): VideoCapture;
  /**
   * Opens a video file or a capturing device or an IP video stream for video capturing with API Preference
   * @param fileName it can be: - name of video file (e.g. `video.avi`) - or image sequence
   * @param apiPreference apiPreference preferred Capture API backends to use
   * @param prms Parameters of VideoCature for hardware acceleration
   */
  new (fileName: string, apiPreference: VideoCaptureAPIs, prms: VideoCapturePara): VideoCapture;
  /**
   * Opens a camera for video capturing
   * @param index id of the video capturing device to open
   * @param apiPreference preferred Capture API backends to use
   */
  fromCamera(index: number, apiPreference?: VideoCaptureAPIs): VideoCapture;
  /**
   * Opens a video file or a capturing device or an IP video stream for video capturing with API Preference
   * @param fileName it can be: - name of video file (e.g. `video.avi`) - or image sequence
   * @param apiPreference apiPreference preferred Capture API backends to use
   */
  fromFile(fileName: string, apiPreference?: VideoCaptureAPIs): VideoCapture;
  /**
   * Wait for ready frames from VideoCapture
   * @param streams input video streams
   * @param readyIndex stream indexes with grabbed frames (ready to use.retrieve() to fetch actual frame)
   * @param timeoutNs number of nanoseconds (0 - infinite)
   */
  waitAny(
    streams: ClrEnumerable<VideoCapture>,
    readyIndex: HostOut<ClrArray<number>>,
    timeoutNs?: number
  ): boolean;
}

/** Parameters of VideoCapture for hardware acceleration Please check the link below for current HW acceleration */
export interface VideoCapturePara extends ClrObject {
  /** Used as value in #CAP_PROP_HW_ACCELERATION and #VIDEOWRITER_PROP_HW_ACCELERATION note In case of FFmpeg */
  readonly accelerationType: VideoAccelerationType;
  /** Hardware device index (select GPU if multiple available) */
  readonly hwDeviceIndex: number;
  /** Get parameters of VideoCapture for hardware acceleration */
  getParameters(): ClrArray<number>;
}
export interface VideoCaptureParaHost extends ClrHostType<VideoCapturePara> {
  /** Constructor, parameter of VideoCapture for hardware acceleration */
  new (): VideoCapturePara;
  /**
   * Constructor, parameter of VideoCapture for hardware acceleration
   * @param videoAcceleration Video Acceleration type
   * @param deviceIndex Hardware device index
   */
  new (videoAcceleration: VideoAccelerationType, deviceIndex: number): VideoCapturePara;
}

/** AVI Video File Writer */
export interface VideoWriter extends DisposableCvObject {
  /** Get output video file name */
  readonly fileName: string | null;
  /** Frames per second of the output video */
  readonly fps: number;
  /** Get size of frame image */
  readonly frameSize: Size;
  /** Get whether output frames is color or not */
  readonly isColor: boolean;
  /**
   * Creates video writer structure
   * @param fileName Name of the output video file
   * @param fourcc 4-character code of codec used to compress the frames
   * @param fps Frame rate of the created video stream
   * @param frameSize Size of video frames
   * @param isColor If it is true, the encoder will expect and encode color frames
   */
  open(
    fileName: string,
    fourcc: FourCCLike,
    fps: number,
    frameSize: Size,
    isColor?: boolean
  ): boolean;
  /**
   * Creates video writer structure
   * @param fileName Name of the output video file
   * @param apiPreference allows to specify API backends to use
   * @param fourcc 4-character code of codec used to compress the frames
   * @param fps Frame rate of the created video stream
   * @param frameSize Size of video frames
   * @param isColor If it is true, the encoder will expect and encode color frames
   */
  open(
    fileName: string,
    apiPreference: VideoCaptureAPIs,
    fourcc: FourCCLike,
    fps: number,
    frameSize: Size,
    isColor?: boolean
  ): boolean;
  /** Returns true if video writer has been successfully initialized */
  isOpened(): boolean;
  release(): void;
  /**
   * Writes/appends one frame to video file
   * @param image the written frame
   */
  write(image: InputArrayLike): void;
  /**
   * Sets a property in the VideoWriter
   * @param propId Property identifier from cv::VideoWriterProperties (eg
   * @param value Value of the property
   */
  set(propId: VideoWriterProperties, value: number): boolean;
  /**
   * Returns the specified VideoWriter property
   * @param propId Property identifier from cv::VideoWriterProperties (eg
   */
  get(propId: VideoWriterProperties): number;
  /** Returns used backend API name */
  getBackendName(): string;
}
export interface VideoWriterHost extends ClrHostType<VideoWriter> {
  new (): VideoWriter;
  /**
   * Creates video writer structure
   * @param fileName Name of the output video file
   * @param fourcc 4-character code of codec used to compress the frames
   * @param fps Frame rate of the created video stream
   * @param frameSize Size of video frames
   * @param isColor If it is true, the encoder will expect and encode color frames
   */
  new (
    fileName: string,
    fourcc: FourCCLike,
    fps: number,
    frameSize: Size,
    isColor?: boolean
  ): VideoWriter;
  /**
   * Creates video writer structure
   * @param fileName Name of the output video file
   * @param apiPreference allows to specify API backends to use
   * @param fourcc 4-character code of codec used to compress the frames
   * @param fps Frame rate of the created video stream
   * @param frameSize Size of video frames
   * @param isColor If it is true, the encoder will expect and encode color frames
   */
  new (
    fileName: string,
    apiPreference: VideoCaptureAPIs,
    fourcc: FourCCLike,
    fps: number,
    frameSize: Size,
    isColor?: boolean
  ): VideoWriter;
  /**
   * Creates video writer structure
   * @param fileName Name of the output video file
   * @param fourcc 4-character code of codec used to compress the frames
   * @param fps Frame rate of the created video stream
   * @param frameSize Size of video frames
   * @param prms The `params` parameter allows to specify extra encoder parameters encoded as pairs
   */
  new (
    fileName: string,
    fourcc: FourCCLike,
    fps: number,
    frameSize: Size,
    prms: ClrArray<number>
  ): VideoWriter;
  /**
   * Creates video writer structure
   * @param fileName Name of the output video file
   * @param fourcc 4-character code of codec used to compress the frames
   * @param fps Frame rate of the created video stream
   * @param frameSize Size of video frames
   * @param prms Parameters of VideoWriter for hardware acceleration
   */
  new (
    fileName: string,
    fourcc: FourCCLike,
    fps: number,
    frameSize: Size,
    prms: VideoWriterPara
  ): VideoWriter;
  /**
   * Creates video writer structure
   * @param fileName Name of the output video file
   * @param apiPreference allows to specify API backends to use
   * @param fourcc 4-character code of codec used to compress the frames
   * @param fps Frame rate of the created video stream
   * @param frameSize Size of video frames
   * @param prms The `params` parameter allows to specify extra encoder parameters encoded as pairs
   */
  new (
    fileName: string,
    apiPreference: VideoCaptureAPIs,
    fourcc: FourCCLike,
    fps: number,
    frameSize: Size,
    prms: ClrArray<number>
  ): VideoWriter;
  /**
   * Creates video writer structure
   * @param fileName Name of the output video file
   * @param apiPreference allows to specify API backends to use
   * @param fourcc 4-character code of codec used to compress the frames
   * @param fps Frame rate of the created video stream
   * @param frameSize Size of video frames
   * @param prms Parameters of VideoWriter for hardware acceleration
   */
  new (
    fileName: string,
    apiPreference: VideoCaptureAPIs,
    fourcc: FourCCLike,
    fps: number,
    frameSize: Size,
    prms: VideoWriterPara
  ): VideoWriter;
  /**
   * Concatenates 4 chars to a fourcc code
   * @param c1 C1
   * @param c2 C2
   * @param c3 C3
   * @param c4 C4
   */
  fourCC(c1: ClrChar, c2: ClrChar, c3: ClrChar, c4: ClrChar): number;
  /**
   * Concatenates 4 chars to a fourcc code
   * @param code Code
   */
  fourCC(code: string): number;
}

/** Parameters of VideoWriter for hardware acceleration Please check the link below for current HW acceleration */
export interface VideoWriterPara extends ClrObject {
  /** Used as value in #CAP_PROP_HW_ACCELERATION and #VIDEOWRITER_PROP_HW_ACCELERATION note In case of FFmpeg */
  readonly accelerationType: VideoAccelerationType;
  /** Hardware device index (select GPU if multiple available) */
  readonly hwDeviceIndex: number;
  /** Get parameters of VideoWriter for hardware acceleration */
  getParameters(): ClrArray<number>;
}
export interface VideoWriterParaHost extends ClrHostType<VideoWriterPara> {
  /** Constructor, parameter of VideoWriter for hardware acceleration */
  new (): VideoWriterPara;
  /**
   * Constructor, parameter of VideoWriter for hardware acceleration
   * @param videoAcceleration Video Acceleration type
   * @param deviceIndex Hardware device index
   */
  new (videoAcceleration: VideoAccelerationType, deviceIndex: number): VideoWriterPara;
}

export interface WUsacParams extends ClrObject {
  confidence: number;
  isParallel: number;
  loIterations: number;
  loMethod: LocalOptimMethod;
  loSampleSize: number;
  maxIterations: number;
  neighborsSearch: NeighborSearchMethod;
  randomGeneratorState: number;
  sampler: SamplingMethod;
  score: ScoreMethod;
  threshold: number;
}
export interface WUsacParamsHost extends ClrHostType<WUsacParams> {
  new (): WUsacParams;
}

/** WeChat QRCode includes two CNN-based models: A object detection model and a super resolution model */
export interface WeChatQRCode extends DisposableCvObject {
  /**
   * Both detects and decodes QR code
   * @param inputImage supports grayscale or color(BGR) image
   * @param bbox optional output array of vertices of the found QR code quadrangle.Will be empty if not
   * @param results list of decoded string
   */
  detectAndDecode(
    inputImage: InputArrayLike,
    bbox: HostOut<ClrArray<Mat>>,
    results: HostOut<ClrArray<string>>
  ): void;
}
export interface WeChatQRCodeHost extends ClrHostType<WeChatQRCode> {
  /**
   * Initialize the WeChatQRCode
   * @param detectorPrototxtPath prototxt file path for the detector
   * @param detectorCaffeModelPath caffe model file path for the detector
   * @param superResolutionPrototxtPath prototxt file path for the super resolution model
   * @param superResolutionCaffeModelPath caffe file path for the super resolution model
   */
  create(
    detectorPrototxtPath: string,
    detectorCaffeModelPath: string,
    superResolutionPrototxtPath: string,
    superResolutionCaffeModelPath: string
  ): WeChatQRCode;
}

/** Wrapper of HighGUI window */
export interface Window extends DisposableObject {
  /** Gets or sets an image to be shown */
  image: Mat | null;
  /** Gets window name */
  readonly name: string;
  /** Destroys this window */
  close(): void;
  /**
   * Creates the trackbar and attaches it to this window
   * @param trackbarName Name of created trackbar
   * @param callback the function to be called every time the slider changes the position
   */
  createTrackbar(trackbarName: string, callback: TrackbarCallback): CvTrackbar;
  /**
   * Creates the trackbar and attaches it to this window
   * @param trackbarName Name of created trackbar
   * @param initialPos The position of the slider
   * @param max Maximal position of the slider
   * @param callback the function to be called every time the slider changes the position
   */
  createTrackbar(
    trackbarName: string,
    initialPos: number,
    max: number,
    callback: TrackbarCallback
  ): CvTrackbar;
  /**
   * Display text on the window's image as an overlay for delay milliseconds
   * @param text Overlay text to write on the window’s image
   * @param delayMs Delay to display the overlay text
   */
  displayOverlay(text: string, delayMs: number): void;
  /**
   * @param text Text to write on the window’s statusbar
   * @param delayms Delay to display the text
   */
  displayStatusBar(text: string, delayms: number): void;
  /**
   * Get Property of the window
   * @param propId Property identifier
   */
  getProperty(propId: WindowPropertyFlags): number;
  /**
   * Sets window position
   * @param x New x coordinate of top-left corner
   * @param y New y coordinate of top-left corner
   */
  move(x: number, y: number): void;
  /**
   * Sets window size
   * @param width New width
   * @param height New height
   */
  resize(width: number, height: number): void;
  /**
   * Set Property of the window
   * @param propId Property identifier
   * @param propValue New value of the specified property
   */
  setProperty(propId: WindowPropertyFlags, propValue: number): void;
  /**
   * Shows the image in this window
   * @param img Image to be shown
   */
  showImage(img: Mat | null): void;
  /**
   * Shows the image in this window
   * @param img Image to be shown
   */
  showImage(img: UMat | null): void;
}
export interface WindowHost extends ClrHostType<Window> {
  /** Creates a window with a random name */
  new (): Window;
  /**
   * Creates a window
   * @param name Name of the window which is used as window identifier and appears in the window caption
   */
  new (name: string): Window;
  /**
   * Creates a window
   * @param name Name of the window which is used as window identifier and appears in the window caption
   * @param flags Flags of the window
   */
  new (name: string, flags?: WindowFlags): Window;
  /**
   * Creates a window
   * @param name Name of the window which is used as window identifier and appears in the window caption
   * @param image Image to be shown
   */
  new (name: string, image: Mat): Window;
  /**
   * Creates a window
   * @param name Name of the window which is used as window identifier and appears in the window caption
   * @param image Image to be shown
   * @param flags Flags of the window
   */
  new (name: string, image?: Mat | null, flags?: WindowFlags): Window;
  /** Destroys all the opened HighGUI windows */
  destroyAllWindows(): void;
  /**
   * Waits for a pressed key
   * @param delay Delay in milliseconds
   */
  waitKey(delay?: number): number;
  /**
   * Waits for a pressed key
   * @param delay Delay in milliseconds
   */
  waitKeyEx(delay?: number): number;
  /**
   * @param images Images
   */
  showImages(...images: Mat[]): void;
  /**
   * @param images Images
   */
  showImages(images: ClrArray<Mat>): void;
  /**
   * @param images Images
   * @param names Names
   */
  showImages(images: ClrEnumerable<Mat>, names: ClrEnumerable<string>): void;
  /**
   * Retrieves a created window by name
   * @param name Name
   */
  getWindowByName(name: string): Window | null;
}
