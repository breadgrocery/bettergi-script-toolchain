// OpenCvSharp 4.11.0.20250507 generated declarations
import type {
  ClrArray,
  ClrEnumerable,
  ClrHostType,
  ClrReadOnlyList,
  HostOut
} from "../../Microsoft/ClearScript";
import type { Algorithm, DisposableCvObject, FileNode, FileStorage } from "../Core";
import type { Point2f, Rect } from "../Geometry";
import type { InputArrayLike } from "../InputOutputArray";
import type { Mat } from "../Mat";

/** base for two FaceRecognizer classes */
export interface BasicFaceRecognizer extends Omit<FaceRecognizer, "getThreshold" | "setThreshold"> {
  getNumComponents(): number;
  /**
   * @param val Value
   */
  setNumComponents(val: number): void;
  getThreshold(): number;
  /**
   * @param val Value
   */
  setThreshold(val: number): void;
  getProjections(): ClrArray<Mat>;
  getLabels(): Mat;
  getEigenValues(): Mat;
  getEigenVectors(): Mat;
  getMean(): Mat;
}
export interface BasicFaceRecognizerHost extends ClrHostType<BasicFaceRecognizer> {}

/** Training and prediction must be done on grayscale images, use cvtColor to convert between the color spaces */
export interface EigenFaceRecognizer extends BasicFaceRecognizer {}
export interface EigenFaceRecognizerHost extends ClrHostType<EigenFaceRecognizer> {
  /**
   * Training and prediction must be done on grayscale images, use cvtColor to convert between the color spaces
   * @param numComponents The number of components (read: Eigenfaces) kept for this Principal Component Analysis
   * @param threshold The threshold applied in the prediction
   */
  create(numComponents?: number, threshold?: number): EigenFaceRecognizer;
}

/** Abstract base class for all face recognition models */
export interface FaceRecognizer extends Omit<Algorithm, "read" | "write"> {
  /**
   * Trains a FaceRecognizer with given data and associated labels
   * @param src Source array
   * @param labels Labels
   */
  train(src: ClrEnumerable<Mat>, labels: ClrEnumerable<number>): void;
  /**
   * Updates a FaceRecognizer with given data and associated labels
   * @param src Source array
   * @param labels Labels
   */
  update(src: ClrEnumerable<Mat>, labels: ClrEnumerable<number>): void;
  /**
   * Gets a prediction from a FaceRecognizer
   * @param src Source array
   */
  predict(src: InputArrayLike): number;
  /**
   * Predicts the label and confidence for a given sample
   * @param src Source array
   * @param label Label
   * @param confidence Confidence
   */
  predict(src: InputArrayLike, label: HostOut<number>, confidence: HostOut<number>): void;
  /**
   * Serializes this object to a given filename
   * @param fileName File path
   */
  write(fileName: string): void;
  /**
   * Serializes this object to a given cv::FileStorage
   * @param fs File storage
   */
  write(fs: FileStorage): void;
  /**
   * Deserializes this object from a given filename
   * @param fileName File path
   */
  read(fileName: string): void;
  /**
   * Deserializes this object from a given cv::FileNode
   * @param fn File node
   */
  read(fn: FileNode): void;
  /**
   * Sets string info for the specified model's label
   * @param label Label
   * @param strInfo Str info
   */
  setLabelInfo(label: number, strInfo: string): void;
  /**
   * Gets string information by label
   * @param label Label
   */
  getLabelInfo(label: number): string;
  /**
   * Gets vector of labels by string
   * @param str Str
   */
  getLabelsByString(str: string): ClrArray<number>;
  /** threshold parameter accessor - required for default BestMinDist collector */
  getThreshold(): number;
  /**
   * Sets threshold of model
   * @param val Value
   */
  setThreshold(val: number): void;
}
export interface FaceRecognizerHost extends ClrHostType<FaceRecognizer> {}

/** Abstract base class for all facemark models */
export interface Facemark extends Algorithm {
  /**
   * A function to load the trained model before the fitting process
   * @param model A string represent the filename of a trained model
   */
  loadModel(model: string): void;
  /**
   * Trains a Facemark algorithm using the given dataset
   * @param image Input image
   * @param faces Output of the function which represent region of interest of the detected faces
   * @param landmarks The detected landmark points for each faces
   */
  fit(
    image: InputArrayLike,
    faces: InputArrayLike,
    landmarks: HostOut<ClrArray<ClrArray<Point2f>>>
  ): boolean;
}
export interface FacemarkHost extends ClrHostType<Facemark> {}

export interface FacemarkAAM extends Facemark {}
export interface FacemarkAAMHost extends ClrHostType<FacemarkAAM> {
  /**
   * @param parameters Parameters
   */
  create(parameters?: FacemarkAAM_Params | null): FacemarkAAM;
  readonly Params: FacemarkAAM_ParamsHost;
}

export interface FacemarkAAM_Params extends DisposableCvObject {
  /** filename of the model */
  modelFilename: string;
  m: number;
  n: number;
  nIter: number;
  /** show the training print-out */
  verbose: boolean;
  /** flag to save the trained model or not */
  saveModel: boolean;
  scales: ClrReadOnlyList<number>;
  /**
   * @param fn File node
   */
  read(fn: FileNode): void;
  /**
   * @param fs File storage
   */
  write(fs: FileStorage): void;
}
export interface FacemarkAAM_ParamsHost extends ClrHostType<FacemarkAAM_Params> {
  /** Constructor */
  new (): FacemarkAAM_Params;
}

export interface FacemarkLBF extends Facemark {}
export interface FacemarkLBFHost extends ClrHostType<FacemarkLBF> {
  /**
   * @param parameters Parameters
   */
  create(parameters?: FacemarkLBF_Params | null): FacemarkLBF;
  readonly Params: FacemarkLBF_ParamsHost;
}

export interface FacemarkLBF_Params extends DisposableCvObject {
  /** offset for the loaded face landmark points */
  shapeOffset: number;
  /** filename of the face detector model */
  cascadeFace: string;
  /** show the training print-out */
  verbose: boolean;
  /** number of landmark points */
  nLandmarks: number;
  /** multiplier for augment the training data */
  initShapeN: number;
  /** number of refinement stages */
  stagesN: number;
  /** number of tree in the model for each landmark point refinement */
  treeN: number;
  /** the depth of decision tree, defines the size of feature */
  treeDepth: number;
  /** overlap ratio for training the LBF feature */
  baggingOverlap: number;
  /** filename where the trained model will be saved */
  modelFilename: string;
  /** flag to save the trained model or not */
  saveModel: boolean;
  /** seed for shuffling the training data */
  seed: number;
  featsM: ClrReadOnlyList<number>;
  radiusM: ClrReadOnlyList<number>;
  /** index of facemark points on pupils of left and right eye */
  pupils0: ClrReadOnlyList<number>;
  /** index of facemark points on pupils of left and right eye */
  pupils1: ClrReadOnlyList<number>;
  detectROI: Rect;
  /**
   * @param fn File node
   */
  read(fn: FileNode): void;
  /**
   * @param fs File storage
   */
  write(fs: FileStorage): void;
}
export interface FacemarkLBF_ParamsHost extends ClrHostType<FacemarkLBF_Params> {
  /** Constructor */
  new (): FacemarkLBF_Params;
}

/** Training and prediction must be done on grayscale images, use cvtColor to convert between the color spaces */
export interface FisherFaceRecognizer extends BasicFaceRecognizer {}
export interface FisherFaceRecognizerHost extends ClrHostType<FisherFaceRecognizer> {
  /**
   * Training and prediction must be done on grayscale images, use cvtColor to convert between the color spaces
   * @param numComponents The number of components
   * @param threshold The threshold applied in the prediction
   */
  create(numComponents?: number, threshold?: number): FisherFaceRecognizer;
}

/** The Circular Local Binary Patterns */
export interface LBPHFaceRecognizer extends Omit<FaceRecognizer, "getThreshold" | "setThreshold"> {
  getGridX(): number;
  /**
   * @param val Value
   */
  setGridX(val: number): void;
  getGridY(): number;
  /**
   * @param val Value
   */
  setGridY(val: number): void;
  getRadius(): number;
  /**
   * @param val Value
   */
  setRadius(val: number): void;
  getNeighbors(): number;
  /**
   * @param val Value
   */
  setNeighbors(val: number): void;
  getThreshold(): number;
  /**
   * @param val Value
   */
  setThreshold(val: number): void;
  getHistograms(): ClrArray<Mat>;
  getLabels(): Mat;
}
export interface LBPHFaceRecognizerHost extends ClrHostType<LBPHFaceRecognizer> {
  /**
   * The Circular Local Binary Patterns
   * @param radius The radius used for building the Circular Local Binary Pattern
   * @param neighbors The number of sample points to build a Circular Local Binary Pattern from
   * @param gridX The number of cells in the horizontal direction, 8 is a common value used in publications
   * @param gridY The number of cells in the vertical direction, 8 is a common value used in publications
   * @param threshold The threshold applied in the prediction
   */
  create(
    radius?: number,
    neighbors?: number,
    gridX?: number,
    gridY?: number,
    threshold?: number
  ): LBPHFaceRecognizer;
}
