// OpenCvSharp 4.11.0.20250507 generated declarations
import type { HostType } from "../Microsoft/ClearScript";
import type {
  CornerRefineMethodHost,
  CvArucoHost,
  DetectorParametersHost,
  DictionaryHost,
  PredefinedDictionaryNameHost
} from "./Aruco";
import type {
  AKAZEHost,
  AgastFeatureDetectorHost,
  AlgorithmHost,
  BFMatcherHost,
  BOWImgDescriptorExtractorHost,
  BOWKMeansTrainerHost,
  BOWTrainerHost,
  BRISKHost,
  BackgroundSubtractorGMGHost,
  BackgroundSubtractorHost,
  BackgroundSubtractorKNNHost,
  BackgroundSubtractorMOG2Host,
  BackgroundSubtractorMOGHost,
  BroxOpticalFlowHost,
  CLAHEHost,
  CalibrateCRFHost,
  CalibrateDebevecHost,
  CalibrateRobertsonHost,
  CascadeClassifierHost,
  ConnectedComponentsHost,
  CvObjectHost,
  CvTrackbarHost,
  DenseOpticalFlowExtHost,
  DescriptorMatcherHost,
  DetectionROIHost,
  DisposableCvObjectHost,
  DisposableObjectHost,
  DualTVL1OpticalFlowHost,
  EMHost,
  FarnebackOpticalFlowHost,
  FastFeatureDetectorHost,
  Feature2DHost,
  FileNodeHost,
  FileNodeIteratorHost,
  FileStorageHost,
  FlannBasedMatcherHost,
  FourCCHost,
  FrameSourceHost,
  GFTTDetectorHost,
  GeneralizedHoughBallardHost,
  GeneralizedHoughGuilHost,
  GeneralizedHoughHost,
  HOGDescriptorHost,
  HausdorffDistanceExtractorHost,
  ImageEncodingParamHost,
  KAZEHost,
  KalmanFilterHost,
  LDAHost,
  LineIteratorHost,
  LineSegmentDetectorHost,
  MSERHost,
  MergeDebevecHost,
  MergeExposuresHost,
  MergeMertensHost,
  ORBHost,
  OpenCVExceptionHost,
  OpenCvSharpExceptionHost,
  PCAHost,
  PtrHost,
  PyrLKOpticalFlowHost,
  QRCodeDetectorHost,
  RNGHost,
  RNG_MT19937Host,
  ResourcesTrackerHost,
  RidgeDetectionFilterHost,
  SVDHost,
  ShapeContextDistanceExtractorHost,
  ShapeDistanceExtractorHost,
  SimilarRectsHost,
  SimpleBlobDetectorHost,
  StereoBMHost,
  StereoMatcherHost,
  StereoSGBMHost,
  StitcherHost,
  Subdiv2DHost,
  SuperResolutionHost,
  TextDetectorCNNHost,
  TextDetectorHost,
  TonemapDragoHost,
  TonemapHost,
  TonemapMantiukHost,
  TonemapReinhardHost,
  TrackbarCallbackHost,
  TrackerGOTURNHost,
  TrackerHost,
  TrackerMILHost,
  UsacParamsHost,
  VideoCaptureHost,
  VideoCaptureParaHost,
  VideoWriterHost,
  VideoWriterParaHost,
  WUsacParamsHost,
  WeChatQRCodeHost,
  WindowHost
} from "./Core";
import type { Cv2Host } from "./Cv2";
import type {
  AffineBestOf2NearestMatcherHost,
  BestOf2NearestMatcherHost,
  BlenderHost,
  BundleAdjusterBaseHost,
  CameraParamsHost,
  CvDetailHost,
  ExposureCompensatorHost,
  FeaturesFinderHost,
  FeaturesMatcherHost,
  ImageFeaturesHost,
  MatchesInfoHost,
  SeamFinderHost,
  WImageFeaturesHost,
  WarperCreatorHost,
  WaveCorrectKindHost
} from "./Detail";
import type { BackendHost, CvDnnHost, NetHost, TargetHost } from "./Dnn";
import type { DnnSuperResImplHost } from "./DnnSuperres";
import type {
  AKAZEDescriptorTypeHost,
  AccessFlagHost,
  AdaptiveThresholdTypesHost,
  AlgorithmParamTypeHost,
  BorderTypesHost,
  ButtonTypeHost,
  CalibrationFlagsHost,
  CameraChannelsHost,
  CapturePosAviRatioHost,
  CaptureTypeHost,
  ChessboardFlagsHost,
  CmpTypeHost,
  ColorConversionCodesHost,
  ColormapTypesHost,
  ConnectedComponentsAlgorithmsTypesHost,
  ConnectedComponentsTypesHost,
  ContourApproximationModesHost,
  ConvertImageModesHost,
  CovarFlagsHost,
  CpuFeaturesHost,
  CriteriaTypesHost,
  DctFlagsHost,
  DecompTypesHost,
  DftFlagsHost,
  DistanceTransformLabelTypesHost,
  DistanceTransformMasksHost,
  DistanceTypesHost,
  DistributionTypeHost,
  DrawMatchesFlagsHost,
  EMStartStepHost,
  EMTypesHost,
  EdgePreservingMethodsHost,
  ErrorCodeHost,
  EssentialMatMethodHost,
  FASTTypeHost,
  FindCirclesGridFlagsHost,
  FishEyeCalibrationFlagsHost,
  FlipModeHost,
  FloodFillFlagsHost,
  FormatTypeHost,
  FundamentalMatMethodsHost,
  GemmFlagsHost,
  GrabCutClassesHost,
  GrabCutModesHost,
  HaarDetectionTypesHost,
  HandEyeCalibrationMethodHost,
  HersheyFontsHost,
  HistCompMethodsHost,
  HistogramNormTypeHost,
  HomographyMethodsHost,
  HoughModesHost,
  ImreadModesHost,
  ImwriteEXRTypeFlagsHost,
  ImwriteFlagsHost,
  ImwritePAMFlagsHost,
  ImwritePNGFlagsHost,
  InOutArrayKindHost,
  InpaintMethodHost,
  InterpolationFlagsHost,
  KAZEDiffusivityTypeHost,
  KMeansFlagsHost,
  LineSegmentDetectorModesHost,
  LineTypesHost,
  LocalOptimMethodHost,
  LogLevelHost,
  MarkerTypesHost,
  MatDiagTypeHost,
  MorphShapesHost,
  MorphTypesHost,
  MotionTypesHost,
  MouseEventFlagsHost,
  MouseEventTypesHost,
  NeighborSearchMethodHost,
  NextEdgeTypeHost,
  NormTypesHost,
  ORBScoreTypeHost,
  OpticalFlowFlagsHost,
  PixelConnectivityHost,
  ProjectionTypeHost,
  RectanglesIntersectTypesHost,
  ReduceDimensionHost,
  ReduceTypesHost,
  RetrievalModesHost,
  RobotWorldHandEyeCalibrationMethodHost,
  RobustEstimationAlgorithmsHost,
  RotateFlagsHost,
  SamplingMethodHost,
  ScoreMethodHost,
  SeamlessCloneMethodsHost,
  ShapeMatchModesHost,
  SolveLPResultHost,
  SolvePnPFlagsHost,
  SortFlagsHost,
  StereoRectificationFlagsHost,
  StereoSGBMModeHost,
  TemplateMatchModesHost,
  ThresholdTypesHost,
  UMatUsageFlagsHost,
  VideoAccelerationTypeHost,
  VideoCaptureAPIsHost,
  VideoCapturePropertiesHost,
  VideoWriterPropertiesHost,
  WarpPolarModeHost,
  WindowFlagsHost,
  WindowPropertyFlagsHost
} from "./Enums";
import type {
  BasicFaceRecognizerHost,
  EigenFaceRecognizerHost,
  FaceRecognizerHost,
  FacemarkAAMHost,
  FacemarkHost,
  FacemarkLBFHost,
  FisherFaceRecognizerHost,
  LBPHFaceRecognizerHost
} from "./Face";
import type { SIFTHost } from "./Features2D";
import type {
  AutotunedIndexParamsHost,
  CompositeIndexParamsHost,
  FlannCentersInitHost,
  FlannDistanceHost,
  IndexHost,
  IndexParamsHost,
  KDTreeIndexParamsHost,
  KMeansIndexParamsHost,
  LinearIndexParamsHost,
  LshIndexParamsHost,
  SavedIndexParamsHost,
  SearchParamsHost
} from "./Flann";
import type {
  CircleSegmentHost,
  DMatchHost,
  HierarchyIndexHost,
  KeyPointHost,
  KeyPointsFilterHost,
  Line2DHost,
  Line3DHost,
  LineSegmentPointHost,
  LineSegmentPolarHost,
  MomentsHost,
  Point2dHost,
  Point2fHost,
  Point3dHost,
  Point3fHost,
  Point3iHost,
  PointHost,
  RangeHost,
  RangefHost,
  Rect2dHost,
  Rect2fHost,
  RectHost,
  RotatedRectHost,
  ScalarHost,
  Size2dHost,
  Size2fHost,
  SizeHost,
  TermCriteriaHost
} from "./Geometry";
import type {
  AverageHashHost,
  BlockMeanHashHost,
  BlockMeanHashModeHost,
  ColorMomentHashHost,
  ImgHashBaseHost,
  MarrHildrethHashHost,
  PHashHost,
  RadialVarianceHashHost
} from "./ImgHash";
import type {
  InputArrayHost,
  InputOutputArrayHost,
  OutputArrayHost,
  OutputArrayOfMatListHost,
  OutputArrayOfStructListHost
} from "./InputOutputArray";
import type { KeyLineHost, LSDParamHost } from "./LineDescriptor";
import type {
  ANN_MLPHost,
  BoostHost,
  DTreesHost,
  KNearestHost,
  LogisticRegressionHost,
  NormalBayesClassifierHost,
  ParamGridHost,
  RTreesHost,
  SVMHost,
  SampleTypesHost,
  StatModelHost,
  TrainDataHost
} from "./ML";
import type {
  MatExprHost,
  MatExprRowColIndexerHost,
  MatHost,
  MatIndexerHost,
  MatOfHost,
  MatTypeHost,
  SparseMatHost,
  SparseMatIndexerHost,
  UMatHost
} from "./Mat";
import type { CvOptFlowHost } from "./OptFlow";
import type {
  QualityBRISQUEHost,
  QualityBaseHost,
  QualityGMSDHost,
  QualityMSEHost,
  QualityPSNRHost,
  QualitySSIMHost
} from "./Quality";
import type { IntelligentScissorsMBHost } from "./Segmentation";
import type { BaseOCRHost, ComponentLevelsHost, CvTextHost, OCRTesseractHost } from "./Text";
import type { TrackerCSRTHost, TrackerKCFHost, TrackerTypesHost } from "./Tracking";
import type {
  IVec2Host,
  IVecHost,
  Vec2bHost,
  Vec2dHost,
  Vec2fHost,
  Vec2iHost,
  Vec2sHost,
  Vec2wHost,
  Vec3bHost,
  Vec3dHost,
  Vec3fHost,
  Vec3iHost,
  Vec3sHost,
  Vec3wHost,
  Vec4bHost,
  Vec4dHost,
  Vec4fHost,
  Vec4iHost,
  Vec4sHost,
  Vec4wHost,
  Vec6bHost,
  Vec6dHost,
  Vec6fHost,
  Vec6iHost,
  Vec6sHost,
  Vec6wHost
} from "./Vec";
import type {
  BriefDescriptorExtractorHost,
  FREAKHost,
  LATCHHost,
  LUCIDHost,
  SURFHost,
  StarDetectorHost
} from "./XFeatures2D";
import type {
  AdaptiveManifoldFilterHost,
  AngleRangeOptionHost,
  CvXImgProcHost,
  DTFilterHost,
  EdgeAwareFiltersListHost,
  EdgeBoxesHost,
  FastBilateralSolverFilterHost,
  FastGlobalSmootherFilterHost,
  FastLineDetectorHost,
  GuidedFilterHost,
  HoughDeskewOptionHost,
  HoughOPHost,
  LocalBinarizationMethodsHost,
  RFFeatureGetterHost,
  RulesOptionHost,
  SLICTypeHost,
  StructuredEdgeDetectionHost,
  SuperpixelLSCHost,
  SuperpixelSEEDSHost,
  SuperpixelSLICHost,
  ThinningTypesHost,
  WMFWeightTypeHost
} from "./XImgProc";
import type {
  GraphSegmentationHost,
  SelectiveSearchSegmentationHost,
  SelectiveSearchSegmentationStrategyColorHost,
  SelectiveSearchSegmentationStrategyFillHost,
  SelectiveSearchSegmentationStrategyHost,
  SelectiveSearchSegmentationStrategyMultipleHost,
  SelectiveSearchSegmentationStrategySizeHost,
  SelectiveSearchSegmentationStrategyTextureHost
} from "./XImgProc/Segmentation";
import type {
  Bm3dStepsHost,
  CvXPhotoHost,
  GrayworldWBHost,
  InpaintTypesHost,
  LearningBasedWBHost,
  SimpleWBHost,
  TonemapDurandHost,
  TransformTypesHost,
  WhiteBalancerHost
} from "./XPhoto";

export * from "./Enums";
export * from "./Geometry";
export * from "./Vec";
export * from "./Mat";
export * from "./InputOutputArray";
export * from "./Core";
export * from "./Cv2";

/** ClearScript `HostTypeCollection("OpenCvSharp")` root object (`globalThis.OpenCvSharp`) */
export interface OpenCvSharpCollection {
  readonly OpenCvSharp: OpenCvSharpNamespaceHost;
}

/** Backwards-compatible alias for `OpenCvSharpCollection` */
export type OpenCvSharpHostCollection = OpenCvSharpCollection;

export interface OpenCvSharpNamespaceHost {
  readonly Aruco: OpenCvSharp_ArucoNamespaceHost;
  readonly Detail: OpenCvSharp_DetailNamespaceHost;
  readonly Dnn: OpenCvSharp_DnnNamespaceHost;
  readonly DnnSuperres: OpenCvSharp_DnnSuperresNamespaceHost;
  readonly Face: OpenCvSharp_FaceNamespaceHost;
  readonly Features2D: OpenCvSharp_Features2DNamespaceHost;
  readonly Flann: OpenCvSharp_FlannNamespaceHost;
  readonly ImgHash: OpenCvSharp_ImgHashNamespaceHost;
  readonly LineDescriptor: OpenCvSharp_LineDescriptorNamespaceHost;
  readonly ML: OpenCvSharp_MLNamespaceHost;
  readonly OptFlow: OpenCvSharp_OptFlowNamespaceHost;
  readonly Quality: OpenCvSharp_QualityNamespaceHost;
  readonly Segmentation: OpenCvSharp_SegmentationNamespaceHost;
  readonly Text: OpenCvSharp_TextNamespaceHost;
  readonly Tracking: OpenCvSharp_TrackingNamespaceHost;
  readonly XFeatures2D: OpenCvSharp_XFeatures2DNamespaceHost;
  readonly XImgProc: OpenCvSharp_XImgProcNamespaceHost;
  readonly XPhoto: OpenCvSharp_XPhotoNamespaceHost;
  readonly AKAZE: AKAZEHost;
  readonly AKAZEDescriptorType: AKAZEDescriptorTypeHost;
  readonly AccessFlag: AccessFlagHost;
  readonly AdaptiveThresholdTypes: AdaptiveThresholdTypesHost;
  readonly AgastFeatureDetector: AgastFeatureDetectorHost;
  readonly Algorithm: AlgorithmHost;
  readonly AlgorithmParamType: AlgorithmParamTypeHost;
  readonly BFMatcher: BFMatcherHost;
  readonly BOWImgDescriptorExtractor: BOWImgDescriptorExtractorHost;
  readonly BOWKMeansTrainer: BOWKMeansTrainerHost;
  readonly BOWTrainer: BOWTrainerHost;
  readonly BRISK: BRISKHost;
  readonly BackgroundSubtractor: BackgroundSubtractorHost;
  readonly BackgroundSubtractorGMG: BackgroundSubtractorGMGHost;
  readonly BackgroundSubtractorKNN: BackgroundSubtractorKNNHost;
  readonly BackgroundSubtractorMOG: BackgroundSubtractorMOGHost;
  readonly BackgroundSubtractorMOG2: BackgroundSubtractorMOG2Host;
  readonly BorderTypes: BorderTypesHost;
  readonly BroxOpticalFlow: BroxOpticalFlowHost;
  readonly ButtonType: ButtonTypeHost;
  readonly CLAHE: CLAHEHost;
  readonly CalibrateCRF: CalibrateCRFHost;
  readonly CalibrateDebevec: CalibrateDebevecHost;
  readonly CalibrateRobertson: CalibrateRobertsonHost;
  readonly CalibrationFlags: CalibrationFlagsHost;
  readonly CameraChannels: CameraChannelsHost;
  readonly CapturePosAviRatio: CapturePosAviRatioHost;
  readonly CaptureType: CaptureTypeHost;
  readonly CascadeClassifier: CascadeClassifierHost;
  readonly ChessboardFlags: ChessboardFlagsHost;
  readonly CircleSegment: CircleSegmentHost;
  readonly CmpType: CmpTypeHost;
  readonly ColorConversionCodes: ColorConversionCodesHost;
  readonly ColormapTypes: ColormapTypesHost;
  readonly ConnectedComponents: ConnectedComponentsHost;
  readonly ConnectedComponentsAlgorithmsTypes: ConnectedComponentsAlgorithmsTypesHost;
  readonly ConnectedComponentsTypes: ConnectedComponentsTypesHost;
  readonly ContourApproximationModes: ContourApproximationModesHost;
  readonly ConvertImageModes: ConvertImageModesHost;
  readonly CovarFlags: CovarFlagsHost;
  readonly CpuFeatures: CpuFeaturesHost;
  readonly CriteriaTypes: CriteriaTypesHost;
  readonly Cv2: Cv2Host;
  readonly CvObject: CvObjectHost;
  readonly CvTrackbar: CvTrackbarHost;
  readonly DMatch: DMatchHost;
  readonly DctFlags: DctFlagsHost;
  readonly DecompTypes: DecompTypesHost;
  readonly DenseOpticalFlowExt: DenseOpticalFlowExtHost;
  readonly DescriptorMatcher: DescriptorMatcherHost;
  readonly DetectionROI: DetectionROIHost;
  readonly DftFlags: DftFlagsHost;
  readonly DisposableCvObject: DisposableCvObjectHost;
  readonly DisposableObject: DisposableObjectHost;
  readonly DistanceTransformLabelTypes: DistanceTransformLabelTypesHost;
  readonly DistanceTransformMasks: DistanceTransformMasksHost;
  readonly DistanceTypes: DistanceTypesHost;
  readonly DistributionType: DistributionTypeHost;
  readonly DrawMatchesFlags: DrawMatchesFlagsHost;
  readonly DualTVL1OpticalFlow: DualTVL1OpticalFlowHost;
  readonly EM: EMHost;
  readonly EMStartStep: EMStartStepHost;
  readonly EMTypes: EMTypesHost;
  readonly EdgePreservingMethods: EdgePreservingMethodsHost;
  readonly ErrorCode: ErrorCodeHost;
  readonly EssentialMatMethod: EssentialMatMethodHost;
  readonly FASTType: FASTTypeHost;
  readonly FarnebackOpticalFlow: FarnebackOpticalFlowHost;
  readonly FastFeatureDetector: FastFeatureDetectorHost;
  readonly Feature2D: Feature2DHost;
  readonly FileNode: FileNodeHost;
  readonly FileNodeIterator: FileNodeIteratorHost;
  readonly FileStorage: FileStorageHost;
  readonly FindCirclesGridFlags: FindCirclesGridFlagsHost;
  readonly FishEyeCalibrationFlags: FishEyeCalibrationFlagsHost;
  readonly FlannBasedMatcher: FlannBasedMatcherHost;
  readonly FlipMode: FlipModeHost;
  readonly FloodFillFlags: FloodFillFlagsHost;
  readonly FormatType: FormatTypeHost;
  readonly FourCC: FourCCHost;
  readonly FrameSource: FrameSourceHost;
  readonly FundamentalMatMethods: FundamentalMatMethodsHost;
  readonly GFTTDetector: GFTTDetectorHost;
  readonly GemmFlags: GemmFlagsHost;
  readonly GeneralizedHough: GeneralizedHoughHost;
  readonly GeneralizedHoughBallard: GeneralizedHoughBallardHost;
  readonly GeneralizedHoughGuil: GeneralizedHoughGuilHost;
  readonly GrabCutClasses: GrabCutClassesHost;
  readonly GrabCutModes: GrabCutModesHost;
  readonly HOGDescriptor: HOGDescriptorHost;
  readonly HaarDetectionTypes: HaarDetectionTypesHost;
  readonly HandEyeCalibrationMethod: HandEyeCalibrationMethodHost;
  readonly HausdorffDistanceExtractor: HausdorffDistanceExtractorHost;
  readonly HersheyFonts: HersheyFontsHost;
  readonly HierarchyIndex: HierarchyIndexHost;
  readonly HistCompMethods: HistCompMethodsHost;
  readonly HistogramNormType: HistogramNormTypeHost;
  readonly HomographyMethods: HomographyMethodsHost;
  readonly HoughModes: HoughModesHost;
  readonly IVec: IVecHost & IVec2Host<any, any>;
  readonly ImageEncodingParam: ImageEncodingParamHost;
  readonly ImreadModes: ImreadModesHost;
  readonly ImwriteEXRTypeFlags: ImwriteEXRTypeFlagsHost;
  readonly ImwriteFlags: ImwriteFlagsHost;
  readonly ImwritePAMFlags: ImwritePAMFlagsHost;
  readonly ImwritePNGFlags: ImwritePNGFlagsHost;
  readonly InOutArrayKind: InOutArrayKindHost;
  readonly InpaintMethod: InpaintMethodHost;
  readonly InputArray: InputArrayHost;
  readonly InputOutputArray: InputOutputArrayHost;
  readonly InterpolationFlags: InterpolationFlagsHost;
  readonly KAZE: KAZEHost;
  readonly KAZEDiffusivityType: KAZEDiffusivityTypeHost;
  readonly KMeansFlags: KMeansFlagsHost;
  readonly KalmanFilter: KalmanFilterHost;
  readonly KeyPoint: KeyPointHost;
  readonly KeyPointsFilter: KeyPointsFilterHost;
  readonly LDA: LDAHost;
  readonly Line2D: Line2DHost;
  readonly Line3D: Line3DHost;
  readonly LineIterator: LineIteratorHost;
  readonly LineSegmentDetector: LineSegmentDetectorHost;
  readonly LineSegmentDetectorModes: LineSegmentDetectorModesHost;
  readonly LineSegmentPoint: LineSegmentPointHost;
  readonly LineSegmentPolar: LineSegmentPolarHost;
  readonly LineTypes: LineTypesHost;
  readonly LocalOptimMethod: LocalOptimMethodHost;
  readonly LogLevel: LogLevelHost;
  readonly MSER: MSERHost;
  readonly MarkerTypes: MarkerTypesHost;
  readonly Mat: MatHost & {
    /**
     * @param type Element host type
     */
    <T>(type: HostType<T>): MatOfHost<T>;
  };
  readonly MatDiagType: MatDiagTypeHost;
  readonly MatExpr: MatExprHost;
  readonly MatExprRowColIndexer: MatExprRowColIndexerHost;
  readonly MatIndexer: MatIndexerHost<any>;
  readonly MatType: MatTypeHost;
  readonly MergeDebevec: MergeDebevecHost;
  readonly MergeExposures: MergeExposuresHost;
  readonly MergeMertens: MergeMertensHost;
  readonly Moments: MomentsHost;
  readonly MorphShapes: MorphShapesHost;
  readonly MorphTypes: MorphTypesHost;
  readonly MotionTypes: MotionTypesHost;
  readonly MouseEventFlags: MouseEventFlagsHost;
  readonly MouseEventTypes: MouseEventTypesHost;
  readonly NeighborSearchMethod: NeighborSearchMethodHost;
  readonly NextEdgeType: NextEdgeTypeHost;
  readonly NormTypes: NormTypesHost;
  readonly ORB: ORBHost;
  readonly ORBScoreType: ORBScoreTypeHost;
  readonly OpenCVException: OpenCVExceptionHost;
  readonly OpenCvSharpException: OpenCvSharpExceptionHost;
  readonly OpticalFlowFlags: OpticalFlowFlagsHost;
  readonly OutputArray: OutputArrayHost;
  readonly OutputArrayOfMatList: OutputArrayOfMatListHost;
  readonly OutputArrayOfStructList: OutputArrayOfStructListHost<any>;
  readonly PCA: PCAHost;
  readonly PixelConnectivity: PixelConnectivityHost;
  readonly Point: PointHost;
  readonly Point2d: Point2dHost;
  readonly Point2f: Point2fHost;
  readonly Point3d: Point3dHost;
  readonly Point3f: Point3fHost;
  readonly Point3i: Point3iHost;
  readonly ProjectionType: ProjectionTypeHost;
  readonly Ptr: PtrHost;
  readonly PyrLKOpticalFlow: PyrLKOpticalFlowHost;
  readonly QRCodeDetector: QRCodeDetectorHost;
  readonly RNG: RNGHost;
  readonly RNG_MT19937: RNG_MT19937Host;
  readonly Range: RangeHost;
  readonly Rangef: RangefHost;
  readonly Rect: RectHost;
  readonly Rect2d: Rect2dHost;
  readonly Rect2f: Rect2fHost;
  readonly RectanglesIntersectTypes: RectanglesIntersectTypesHost;
  readonly ReduceDimension: ReduceDimensionHost;
  readonly ReduceTypes: ReduceTypesHost;
  readonly ResourcesTracker: ResourcesTrackerHost;
  readonly RetrievalModes: RetrievalModesHost;
  readonly RidgeDetectionFilter: RidgeDetectionFilterHost;
  readonly RobotWorldHandEyeCalibrationMethod: RobotWorldHandEyeCalibrationMethodHost;
  readonly RobustEstimationAlgorithms: RobustEstimationAlgorithmsHost;
  readonly RotateFlags: RotateFlagsHost;
  readonly RotatedRect: RotatedRectHost;
  readonly SVD: SVDHost;
  readonly SamplingMethod: SamplingMethodHost;
  readonly Scalar: ScalarHost;
  readonly ScoreMethod: ScoreMethodHost;
  readonly SeamlessCloneMethods: SeamlessCloneMethodsHost;
  readonly ShapeContextDistanceExtractor: ShapeContextDistanceExtractorHost;
  readonly ShapeDistanceExtractor: ShapeDistanceExtractorHost;
  readonly ShapeMatchModes: ShapeMatchModesHost;
  readonly SimilarRects: SimilarRectsHost;
  readonly SimpleBlobDetector: SimpleBlobDetectorHost;
  readonly Size: SizeHost;
  readonly Size2d: Size2dHost;
  readonly Size2f: Size2fHost;
  readonly SolveLPResult: SolveLPResultHost;
  readonly SolvePnPFlags: SolvePnPFlagsHost;
  readonly SortFlags: SortFlagsHost;
  readonly SparseMat: SparseMatHost;
  readonly SparseMatIndexer: SparseMatIndexerHost<any>;
  readonly StereoBM: StereoBMHost;
  readonly StereoMatcher: StereoMatcherHost;
  readonly StereoRectificationFlags: StereoRectificationFlagsHost;
  readonly StereoSGBM: StereoSGBMHost;
  readonly StereoSGBMMode: StereoSGBMModeHost;
  readonly Stitcher: StitcherHost;
  readonly Subdiv2D: Subdiv2DHost;
  readonly SuperResolution: SuperResolutionHost;
  readonly TemplateMatchModes: TemplateMatchModesHost;
  readonly TermCriteria: TermCriteriaHost;
  readonly TextDetector: TextDetectorHost;
  readonly TextDetectorCNN: TextDetectorCNNHost;
  readonly ThresholdTypes: ThresholdTypesHost;
  readonly Tonemap: TonemapHost;
  readonly TonemapDrago: TonemapDragoHost;
  readonly TonemapMantiuk: TonemapMantiukHost;
  readonly TonemapReinhard: TonemapReinhardHost;
  readonly TrackbarCallback: TrackbarCallbackHost;
  readonly Tracker: TrackerHost;
  readonly TrackerGOTURN: TrackerGOTURNHost;
  readonly TrackerMIL: TrackerMILHost;
  readonly UMat: UMatHost;
  readonly UMatUsageFlags: UMatUsageFlagsHost;
  readonly UsacParams: UsacParamsHost;
  readonly Vec2b: Vec2bHost;
  readonly Vec2d: Vec2dHost;
  readonly Vec2f: Vec2fHost;
  readonly Vec2i: Vec2iHost;
  readonly Vec2s: Vec2sHost;
  readonly Vec2w: Vec2wHost;
  readonly Vec3b: Vec3bHost;
  readonly Vec3d: Vec3dHost;
  readonly Vec3f: Vec3fHost;
  readonly Vec3i: Vec3iHost;
  readonly Vec3s: Vec3sHost;
  readonly Vec3w: Vec3wHost;
  readonly Vec4b: Vec4bHost;
  readonly Vec4d: Vec4dHost;
  readonly Vec4f: Vec4fHost;
  readonly Vec4i: Vec4iHost;
  readonly Vec4s: Vec4sHost;
  readonly Vec4w: Vec4wHost;
  readonly Vec6b: Vec6bHost;
  readonly Vec6d: Vec6dHost;
  readonly Vec6f: Vec6fHost;
  readonly Vec6i: Vec6iHost;
  readonly Vec6s: Vec6sHost;
  readonly Vec6w: Vec6wHost;
  readonly VideoAccelerationType: VideoAccelerationTypeHost;
  readonly VideoCapture: VideoCaptureHost;
  readonly VideoCaptureAPIs: VideoCaptureAPIsHost;
  readonly VideoCapturePara: VideoCaptureParaHost;
  readonly VideoCaptureProperties: VideoCapturePropertiesHost;
  readonly VideoWriter: VideoWriterHost;
  readonly VideoWriterPara: VideoWriterParaHost;
  readonly VideoWriterProperties: VideoWriterPropertiesHost;
  readonly WUsacParams: WUsacParamsHost;
  readonly WarpPolarMode: WarpPolarModeHost;
  readonly WeChatQRCode: WeChatQRCodeHost;
  readonly Window: WindowHost;
  readonly WindowFlags: WindowFlagsHost;
  readonly WindowPropertyFlags: WindowPropertyFlagsHost;
}

export interface OpenCvSharp_ArucoNamespaceHost {
  readonly CornerRefineMethod: CornerRefineMethodHost;
  readonly CvAruco: CvArucoHost;
  readonly DetectorParameters: DetectorParametersHost;
  readonly Dictionary: DictionaryHost;
  readonly PredefinedDictionaryName: PredefinedDictionaryNameHost;
}

export interface OpenCvSharp_DetailNamespaceHost {
  readonly AffineBestOf2NearestMatcher: AffineBestOf2NearestMatcherHost;
  readonly BestOf2NearestMatcher: BestOf2NearestMatcherHost;
  readonly Blender: BlenderHost;
  readonly BundleAdjusterBase: BundleAdjusterBaseHost;
  readonly CameraParams: CameraParamsHost;
  readonly CvDetail: CvDetailHost;
  readonly ExposureCompensator: ExposureCompensatorHost;
  readonly FeaturesFinder: FeaturesFinderHost;
  readonly FeaturesMatcher: FeaturesMatcherHost;
  readonly ImageFeatures: ImageFeaturesHost;
  readonly MatchesInfo: MatchesInfoHost;
  readonly SeamFinder: SeamFinderHost;
  readonly WImageFeatures: WImageFeaturesHost;
  readonly WarperCreator: WarperCreatorHost;
  readonly WaveCorrectKind: WaveCorrectKindHost;
}

export interface OpenCvSharp_DnnNamespaceHost {
  readonly Backend: BackendHost;
  readonly CvDnn: CvDnnHost;
  readonly Net: NetHost;
  readonly Target: TargetHost;
}

export interface OpenCvSharp_DnnSuperresNamespaceHost {
  readonly DnnSuperResImpl: DnnSuperResImplHost;
}

export interface OpenCvSharp_FaceNamespaceHost {
  readonly BasicFaceRecognizer: BasicFaceRecognizerHost;
  readonly EigenFaceRecognizer: EigenFaceRecognizerHost;
  readonly FaceRecognizer: FaceRecognizerHost;
  readonly Facemark: FacemarkHost;
  readonly FacemarkAAM: FacemarkAAMHost;
  readonly FacemarkLBF: FacemarkLBFHost;
  readonly FisherFaceRecognizer: FisherFaceRecognizerHost;
  readonly LBPHFaceRecognizer: LBPHFaceRecognizerHost;
}

export interface OpenCvSharp_Features2DNamespaceHost {
  readonly SIFT: SIFTHost;
}

export interface OpenCvSharp_FlannNamespaceHost {
  readonly AutotunedIndexParams: AutotunedIndexParamsHost;
  readonly CompositeIndexParams: CompositeIndexParamsHost;
  readonly FlannCentersInit: FlannCentersInitHost;
  readonly FlannDistance: FlannDistanceHost;
  readonly Index: IndexHost;
  readonly IndexParams: IndexParamsHost;
  readonly KDTreeIndexParams: KDTreeIndexParamsHost;
  readonly KMeansIndexParams: KMeansIndexParamsHost;
  readonly LinearIndexParams: LinearIndexParamsHost;
  readonly LshIndexParams: LshIndexParamsHost;
  readonly SavedIndexParams: SavedIndexParamsHost;
  readonly SearchParams: SearchParamsHost;
}

export interface OpenCvSharp_ImgHashNamespaceHost {
  readonly AverageHash: AverageHashHost;
  readonly BlockMeanHash: BlockMeanHashHost;
  readonly BlockMeanHashMode: BlockMeanHashModeHost;
  readonly ColorMomentHash: ColorMomentHashHost;
  readonly ImgHashBase: ImgHashBaseHost;
  readonly MarrHildrethHash: MarrHildrethHashHost;
  readonly PHash: PHashHost;
  readonly RadialVarianceHash: RadialVarianceHashHost;
}

export interface OpenCvSharp_LineDescriptorNamespaceHost {
  readonly KeyLine: KeyLineHost;
  readonly LSDParam: LSDParamHost;
}

export interface OpenCvSharp_MLNamespaceHost {
  readonly ANN_MLP: ANN_MLPHost;
  readonly Boost: BoostHost;
  readonly DTrees: DTreesHost;
  readonly KNearest: KNearestHost;
  readonly LogisticRegression: LogisticRegressionHost;
  readonly NormalBayesClassifier: NormalBayesClassifierHost;
  readonly ParamGrid: ParamGridHost;
  readonly RTrees: RTreesHost;
  readonly SVM: SVMHost;
  readonly SampleTypes: SampleTypesHost;
  readonly StatModel: StatModelHost;
  readonly TrainData: TrainDataHost;
}

export interface OpenCvSharp_OptFlowNamespaceHost {
  readonly CvOptFlow: CvOptFlowHost;
}

export interface OpenCvSharp_QualityNamespaceHost {
  readonly QualityBRISQUE: QualityBRISQUEHost;
  readonly QualityBase: QualityBaseHost;
  readonly QualityGMSD: QualityGMSDHost;
  readonly QualityMSE: QualityMSEHost;
  readonly QualityPSNR: QualityPSNRHost;
  readonly QualitySSIM: QualitySSIMHost;
}

export interface OpenCvSharp_SegmentationNamespaceHost {
  readonly IntelligentScissorsMB: IntelligentScissorsMBHost;
}

export interface OpenCvSharp_TextNamespaceHost {
  readonly BaseOCR: BaseOCRHost;
  readonly ComponentLevels: ComponentLevelsHost;
  readonly CvText: CvTextHost;
  readonly OCRTesseract: OCRTesseractHost;
}

export interface OpenCvSharp_TrackingNamespaceHost {
  readonly TrackerCSRT: TrackerCSRTHost;
  readonly TrackerKCF: TrackerKCFHost;
  readonly TrackerTypes: TrackerTypesHost;
}

export interface OpenCvSharp_XFeatures2DNamespaceHost {
  readonly BriefDescriptorExtractor: BriefDescriptorExtractorHost;
  readonly FREAK: FREAKHost;
  readonly LATCH: LATCHHost;
  readonly LUCID: LUCIDHost;
  readonly SURF: SURFHost;
  readonly StarDetector: StarDetectorHost;
}

export interface OpenCvSharp_XImgProcNamespaceHost {
  readonly Segmentation: OpenCvSharp_XImgProc_SegmentationNamespaceHost;
  readonly AdaptiveManifoldFilter: AdaptiveManifoldFilterHost;
  readonly AngleRangeOption: AngleRangeOptionHost;
  readonly CvXImgProc: CvXImgProcHost;
  readonly DTFilter: DTFilterHost;
  readonly EdgeAwareFiltersList: EdgeAwareFiltersListHost;
  readonly EdgeBoxes: EdgeBoxesHost;
  readonly FastBilateralSolverFilter: FastBilateralSolverFilterHost;
  readonly FastGlobalSmootherFilter: FastGlobalSmootherFilterHost;
  readonly FastLineDetector: FastLineDetectorHost;
  readonly GuidedFilter: GuidedFilterHost;
  readonly HoughDeskewOption: HoughDeskewOptionHost;
  readonly HoughOP: HoughOPHost;
  readonly LocalBinarizationMethods: LocalBinarizationMethodsHost;
  readonly RFFeatureGetter: RFFeatureGetterHost;
  readonly RulesOption: RulesOptionHost;
  readonly SLICType: SLICTypeHost;
  readonly StructuredEdgeDetection: StructuredEdgeDetectionHost;
  readonly SuperpixelLSC: SuperpixelLSCHost;
  readonly SuperpixelSEEDS: SuperpixelSEEDSHost;
  readonly SuperpixelSLIC: SuperpixelSLICHost;
  readonly ThinningTypes: ThinningTypesHost;
  readonly WMFWeightType: WMFWeightTypeHost;
}

export interface OpenCvSharp_XImgProc_SegmentationNamespaceHost {
  readonly GraphSegmentation: GraphSegmentationHost;
  readonly SelectiveSearchSegmentation: SelectiveSearchSegmentationHost;
  readonly SelectiveSearchSegmentationStrategy: SelectiveSearchSegmentationStrategyHost;
  readonly SelectiveSearchSegmentationStrategyColor: SelectiveSearchSegmentationStrategyColorHost;
  readonly SelectiveSearchSegmentationStrategyFill: SelectiveSearchSegmentationStrategyFillHost;
  readonly SelectiveSearchSegmentationStrategyMultiple: SelectiveSearchSegmentationStrategyMultipleHost;
  readonly SelectiveSearchSegmentationStrategySize: SelectiveSearchSegmentationStrategySizeHost;
  readonly SelectiveSearchSegmentationStrategyTexture: SelectiveSearchSegmentationStrategyTextureHost;
}

export interface OpenCvSharp_XPhotoNamespaceHost {
  readonly Bm3dSteps: Bm3dStepsHost;
  readonly CvXPhoto: CvXPhotoHost;
  readonly GrayworldWB: GrayworldWBHost;
  readonly InpaintTypes: InpaintTypesHost;
  readonly LearningBasedWB: LearningBasedWBHost;
  readonly SimpleWB: SimpleWBHost;
  readonly TonemapDurand: TonemapDurandHost;
  readonly TransformTypes: TransformTypesHost;
  readonly WhiteBalancer: WhiteBalancerHost;
}
