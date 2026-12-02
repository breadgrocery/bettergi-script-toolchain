// OpenCvSharp 4.11.0.20250507 generated declarations
import type { ClrArray, ClrEnum, ClrHostType, ClrObject } from "../../Microsoft/ClearScript";
import type { Algorithm } from "../Core";
import type { TermCriteria } from "../Geometry";
import type { InputArrayLike, OutputArrayLike } from "../InputOutputArray";
import type { Mat } from "../Mat";

/** possible activation functions */
export type ANN_MLP_ActivationFunctions = ClrEnum<"OpenCvSharp.ML.ANN_MLP.ActivationFunctions">;
export interface ANN_MLP_ActivationFunctionsHost extends ClrHostType<ANN_MLP_ActivationFunctions> {
  /** Identity function: $f(x)=x */
  readonly identity: ANN_MLP_ActivationFunctions;
  /** Symmetrical sigmoid: f(x)=\beta*(1-e^{-\alpha x})/(1+e^{-\alpha x} */
  readonly sigmoidSym: ANN_MLP_ActivationFunctions;
  /** Gaussian function: f(x)=\beta e^{-\alpha x*x} */
  readonly gaussian: ANN_MLP_ActivationFunctions;
}

/** Train options ([Flags] combine via host.flags(...)) */
export type ANN_MLP_TrainFlags = ClrEnum<"OpenCvSharp.ML.ANN_MLP.TrainFlags">;
export interface ANN_MLP_TrainFlagsHost extends ClrHostType<ANN_MLP_TrainFlags> {
  /** Update the network weights, rather than compute them from scratch */
  readonly updateWeights: ANN_MLP_TrainFlags;
  /** Do not normalize the input vectors */
  readonly noInputScale: ANN_MLP_TrainFlags;
  /** Do not normalize the output vectors */
  readonly noOutputScale: ANN_MLP_TrainFlags;
}

/** Available training methods */
export type ANN_MLP_TrainingMethods = ClrEnum<"OpenCvSharp.ML.ANN_MLP.TrainingMethods">;
export interface ANN_MLP_TrainingMethodsHost extends ClrHostType<ANN_MLP_TrainingMethods> {
  /** The back-propagation algorithm */
  readonly backProp: ANN_MLP_TrainingMethods;
  /** The RPROP algorithm */
  readonly rprop: ANN_MLP_TrainingMethods;
}

/** Boosting type */
export type Boost_Types = ClrEnum<"OpenCvSharp.ML.Boost.Types">;
export interface Boost_TypesHost extends ClrHostType<Boost_Types> {
  /** Discrete AdaBoost */
  readonly discrete: Boost_Types;
  /** Real AdaBoost */
  readonly real: Boost_Types;
  /** LogitBoost */
  readonly logit: Boost_Types;
  /** Gentle AdaBoost */
  readonly gentle: Boost_Types;
}

/** Implementations of KNearest algorithm */
export type KNearest_Types = ClrEnum<"OpenCvSharp.ML.KNearest.Types">;
export interface KNearest_TypesHost extends ClrHostType<KNearest_Types> {
  readonly bruteForce: KNearest_Types;
  readonly kdTree: KNearest_Types;
}

/** Training methods */
export type LogisticRegression_Methods = ClrEnum<"OpenCvSharp.ML.LogisticRegression.Methods">;
export interface LogisticRegression_MethodsHost extends ClrHostType<LogisticRegression_Methods> {
  readonly batch: LogisticRegression_Methods;
  /** Set MiniBatchSize to a positive integer when using this method */
  readonly miniBatch: LogisticRegression_Methods;
}

/** Regularization kinds */
export type LogisticRegression_RegKinds = ClrEnum<"OpenCvSharp.ML.LogisticRegression.RegKinds">;
export interface LogisticRegression_RegKindsHost extends ClrHostType<LogisticRegression_RegKinds> {
  /** Regularization disabled */
  readonly regDisable: LogisticRegression_RegKinds;
  /** L1 norm */
  readonly regL1: LogisticRegression_RegKinds;
  /** L2 norm */
  readonly regL2: LogisticRegression_RegKinds;
}

/** SVM kernel type */
export type SVM_KernelTypes = ClrEnum<"OpenCvSharp.ML.SVM.KernelTypes">;
export interface SVM_KernelTypesHost extends ClrHostType<SVM_KernelTypes> {
  /** Returned by SVM::getKernelType in case when custom kernel has been set */
  readonly custom: SVM_KernelTypes;
  /** Linear kernel */
  readonly linear: SVM_KernelTypes;
  /** Polynomial kernel */
  readonly poly: SVM_KernelTypes;
  /** Radial basis function (RBF), a good choice in most cases */
  readonly rbf: SVM_KernelTypes;
  /** Sigmoid kernel */
  readonly sigmoid: SVM_KernelTypes;
  /** Exponential Chi2 kernel, similar to the RBF kernel */
  readonly chi2: SVM_KernelTypes;
  /** Histogram intersection kernel */
  readonly inter: SVM_KernelTypes;
}

/** SVM params type */
export type SVM_ParamTypes = ClrEnum<"OpenCvSharp.ML.SVM.ParamTypes">;
export interface SVM_ParamTypesHost extends ClrHostType<SVM_ParamTypes> {
  readonly c: SVM_ParamTypes;
  readonly gamma: SVM_ParamTypes;
  readonly p: SVM_ParamTypes;
  readonly nu: SVM_ParamTypes;
  readonly coef: SVM_ParamTypes;
  readonly degree: SVM_ParamTypes;
}

/** SVM type */
export type SVM_Types = ClrEnum<"OpenCvSharp.ML.SVM.Types">;
export interface SVM_TypesHost extends ClrHostType<SVM_Types> {
  /** C-Support Vector Classification */
  readonly csvc: SVM_Types;
  /** nu-Support Vector Classification */
  readonly nuSvc: SVM_Types;
  /** Distribution Estimation (One-class %SVM) */
  readonly oneClass: SVM_Types;
  /** epsilon-Support Vector Regression */
  readonly epsSvr: SVM_Types;
  /** nu-Support Vector Regression */
  readonly nuSvr: SVM_Types;
}

/** Sample types */
export type SampleTypes = ClrEnum<"OpenCvSharp.ML.SampleTypes">;
export interface SampleTypesHost extends ClrHostType<SampleTypes> {
  /** each training sample is a row of samples */
  readonly rowSample: SampleTypes;
  /** each training sample occupies a column of samples */
  readonly colSample: SampleTypes;
}

/** Predict options ([Flags] combine via host.flags(...)) */
export type StatModel_Flags = ClrEnum<"OpenCvSharp.ML.StatModel.Flags">;
export interface StatModel_FlagsHost extends ClrHostType<StatModel_Flags> {
  readonly updateModel: StatModel_Flags;
  /** makes the method return the raw results (the sum), not the class label */
  readonly rawOutput: StatModel_Flags;
  readonly compressedInput: StatModel_Flags;
  readonly preprocessedInput: StatModel_Flags;
}

/** Artificial Neural Networks - Multi-Layer Perceptrons */
export interface ANN_MLP extends StatModel {
  /** Termination criteria of the training algorithm */
  termCriteria: TermCriteria;
  /** Strength of the weight gradient term */
  backpropWeightScale: number;
  /** Strength of the momentum term (the difference between weights on the 2 previous iterations) */
  backpropMomentumScale: number;
  /** Initial value Delta_0 of update-values Delta_{ij} */
  rpropDW0: number;
  /** Increase factor eta^+ */
  rpropDWPlus: number;
  /** Decrease factor eta^ */
  rpropDWMinus: number;
  /** Update-values lower limit Delta_{min} */
  rpropDWMin: number;
  /** Update-values upper limit Delta_{max} */
  rpropDWMax: number;
  /**
   * Sets training method and common parameters
   * @param method Default value is ANN_MLP::RPROP
   * @param param1 passed to setRpropDW0 for ANN_MLP::RPROP and to setBackpropWeightScale
   * @param param2 passed to setRpropDWMin for ANN_MLP::RPROP and to setBackpropMomentumScale
   */
  setTrainMethod(method: ANN_MLP_TrainingMethods, param1?: number, param2?: number): void;
  /** Returns current training method */
  getTrainMethod(): ANN_MLP_TrainingMethods;
  /**
   * Initialize the activation function for each neuron
   * @param type The type of activation function
   * @param param1 The first parameter of the activation function
   * @param param2 The second parameter of the activation function
   */
  setActivationFunction(type: ANN_MLP_ActivationFunctions, param1?: number, param2?: number): void;
  /**
   * Integer vector specifying the number of neurons in each layer including the input and output layers
   * @param layerSizes Layer sizes
   */
  setLayerSizes(layerSizes: InputArrayLike): void;
  /** Integer vector specifying the number of neurons in each layer including the input and output layers */
  getLayerSizes(): Mat;
}
export interface ANN_MLPHost extends ClrHostType<ANN_MLP> {
  /** Creates the empty model */
  create(): ANN_MLP;
  /**
   * Loads and creates a serialized ANN from a file
   * @param filePath path to serialized ANN
   */
  load(filePath: string): ANN_MLP;
  /**
   * Loads algorithm from a String
   * @param strModel he string variable containing the model you want to load
   */
  loadFromString(strModel: string): ANN_MLP;
  readonly ActivationFunctions: ANN_MLP_ActivationFunctionsHost;
  readonly TrainFlags: ANN_MLP_TrainFlagsHost;
  readonly TrainingMethods: ANN_MLP_TrainingMethodsHost;
}

/** Boosted tree classifier derived from DTrees */
export interface Boost extends DTrees {
  /** Type of the boosting algorithm */
  boostType: Boost_Types;
  /** The number of weak classifiers */
  weakCount: number;
  /** A threshold between 0 and 1 used to save computational time */
  weightTrimRate: number;
}
export interface BoostHost extends ClrHostType<Boost> {
  /** Creates the empty model */
  create(): Boost;
  /**
   * Loads and creates a serialized model from a file
   * @param filePath File path
   */
  load(filePath: string): Boost;
  /**
   * Loads algorithm from a String
   * @param strModel he string variable containing the model you want to load
   */
  loadFromString(strModel: string): Boost;
  readonly Types: Boost_TypesHost;
}

/** Decision tree */
export interface DTrees extends StatModel {
  /** Cluster possible values of a categorical variable into K < =maxCategories clusters to find a suboptimal split */
  maxCategories: number;
  /** The maximum possible depth of the tree */
  maxDepth: number;
  /** If the number of samples in a node is less than this parameter then the node will not be split */
  minSampleCount: number;
  /** If CVFolds \> 1 then algorithms prunes the built decision tree using K-fold cross-validation procedure where K */
  cvFolds: number;
  /** If true then surrogate splits will be built */
  useSurrogates: boolean;
  /** If true then a pruning will be harsher */
  use1SERule: boolean;
  /** If true then pruned branches are physically removed from the tree */
  truncatePrunedTree: boolean;
  /** Termination criteria for regression trees */
  regressionAccuracy: number;
  /** The array of a priori class probabilities, sorted by the class label value */
  priors: Mat;
  /** Returns indices of root nodes */
  getRoots(): ClrArray<number>;
  /** Returns all the nodes */
  getNodes(): ClrArray<DTrees_Node>;
  /** Returns all the splits */
  getSplits(): ClrArray<DTrees_Split>;
  /** Returns all the bitsets for categorical splits */
  getSubsets(): ClrArray<number>;
}
export interface DTreesHost extends ClrHostType<DTrees> {
  /** Creates the empty model */
  create(): DTrees;
  /**
   * Loads and creates a serialized model from a file
   * @param filePath File path
   */
  load(filePath: string): DTrees;
  /**
   * Loads algorithm from a String
   * @param strModel he string variable containing the model you want to load
   */
  loadFromString(strModel: string): DTrees;
  readonly Node: DTrees_NodeHost;
  readonly Split: DTrees_SplitHost;
}

/** The class represents a decision tree node */
export interface DTrees_Node extends ClrObject {
  /** Value at the node: a class label in case of classification or estimated function value in case of regression */
  value: number;
  /** Class index normalized to 0..class_count-1 range and assigned to the node */
  classIdx: number;
  /** Index of the parent node */
  parent: number;
  /** Index of the left child node */
  left: number;
  /** Index of right child node */
  right: number;
  /** Default direction where to go (-1: left or +1: right) */
  defaultDir: number;
  /** Index of the first split */
  split: number;
}
export interface DTrees_NodeHost extends ClrHostType<DTrees_Node> {
  new (): DTrees_Node;
}

/** The class represents split in a decision tree */
export interface DTrees_Split extends ClrObject {
  /** Index of variable on which the split is created */
  varIdx: number;
  /** If not 0, then the inverse split rule is used */
  inversed: number;
  /** The split quality, a positive number */
  quality: number;
  /** Index of the next split in the list of splits for the node */
  next: number;
  /** The threshold value in case of split on an ordered variable */
  c: number;
  /** Offset of the bitset used by the split on a categorical variable */
  subsetOfs: number;
}
export interface DTrees_SplitHost extends ClrHostType<DTrees_Split> {
  new (): DTrees_Split;
}

/** K nearest neighbors classifier */
export interface KNearest extends Omit<StatModel, "isClassifier"> {
  /** Default number of neighbors to use in predict method */
  defaultK: number;
  /** Whether classification or regression model should be trained */
  isClassifier: boolean;
  /** Parameter for KDTree implementation */
  emax: number;
  /** Algorithm type, one of KNearest::Types */
  algorithmType: KNearest_Types;
  /**
   * Finds the neighbors and predicts responses for input vectors
   * @param samples Input samples stored by rows
   * @param k Number of used nearest neighbors
   * @param results Vector with results of prediction (regression or classification) for each input sample
   * @param neighborResponses neighborResponses Optional output values for corresponding neighbors
   * @param dist Optional output distances from the input vectors to the corresponding neighbors
   */
  findNearest(
    samples: InputArrayLike,
    k: number,
    results: OutputArrayLike,
    neighborResponses?: OutputArrayLike | null,
    dist?: OutputArrayLike | null
  ): number;
}
export interface KNearestHost extends ClrHostType<KNearest> {
  /** Creates the empty model */
  create(): KNearest;
  /**
   * Loads and creates a serialized model from a file
   * @param filePath File path
   */
  load(filePath: string): KNearest;
  /**
   * Loads algorithm from a String
   * @param strModel he string variable containing the model you want to load
   */
  loadFromString(strModel: string): KNearest;
  readonly Types: KNearest_TypesHost;
}

/** Implements Logistic Regression classifier */
export interface LogisticRegression extends Omit<StatModel, "predict"> {
  /** Learning rate */
  learningRate: number;
  /** Number of iterations */
  iterations: number;
  /** Kind of regularization to be applied */
  regularization: LogisticRegression_RegKinds;
  /** Kind of training method used */
  trainMethod: LogisticRegression_Methods;
  /** Specifies the number of training samples taken in each step of Mini-Batch Gradient */
  miniBatchSize: number;
  /** Termination criteria of the training algorithm */
  termCriteria: TermCriteria;
  /**
   * Predicts responses for input samples and returns a float type
   * @param samples The input data for the prediction algorithm
   * @param results Predicted labels as a column matrix of type CV_32S
   * @param flags Not used
   */
  predict(samples: InputArrayLike, results?: OutputArrayLike | null, flags?: number): number;
  /**
   * Predicts response(s) for the provided sample(s)
   * @param samples The input samples, floating-point matrix
   * @param results The optional output matrix of results
   * @param flags The optional flags, model-dependent
   */
  predict(
    samples: InputArrayLike,
    results?: OutputArrayLike | null,
    flags?: StatModel_Flags
  ): number;
  /** This function returns the trained parameters arranged across rows */
  getLearntThetas(): Mat;
}
export interface LogisticRegressionHost extends ClrHostType<LogisticRegression> {
  /** Creates the empty model */
  create(): LogisticRegression;
  /**
   * Loads and creates a serialized model from a file
   * @param filePath File path
   */
  load(filePath: string): LogisticRegression;
  /**
   * Loads algorithm from a String
   * @param strModel he string variable containing the model you want to load
   */
  loadFromString(strModel: string): LogisticRegression;
  readonly Methods: LogisticRegression_MethodsHost;
  readonly RegKinds: LogisticRegression_RegKindsHost;
}

/** Bayes classifier for normally distributed data */
export interface NormalBayesClassifier extends StatModel {
  /**
   * Predicts the response for sample(s)
   * @param inputs Inputs
   * @param outputs Outputs
   * @param outputProbs Output probs
   * @param flags Operation flags
   */
  predictProb(
    inputs: InputArrayLike,
    outputs: OutputArrayLike,
    outputProbs: OutputArrayLike,
    flags?: number
  ): number;
}
export interface NormalBayesClassifierHost extends ClrHostType<NormalBayesClassifier> {
  /** Creates empty model */
  create(): NormalBayesClassifier;
  /**
   * Loads and creates a serialized model from a file
   * @param filePath File path
   */
  load(filePath: string): NormalBayesClassifier;
  /**
   * Loads algorithm from a String
   * @param strModel he string variable containing the model you want to load
   */
  loadFromString(strModel: string): NormalBayesClassifier;
}

/** The structure represents the logarithmic grid range of statmodel parameters */
export interface ParamGrid extends ClrObject {
  /** Minimum value of the statmodel parameter */
  minVal: number;
  /** Maximum value of the statmodel parameter */
  maxVal: number;
  /** Logarithmic step for iterating the statmodel parameter */
  logStep: number;
}
export interface ParamGridHost extends ClrHostType<ParamGrid> {
  /**
   * Constructor with parameters
   * @param minVal Min val
   * @param maxVal Maximum value
   * @param logStep Log step
   */
  new (minVal: number, maxVal: number, logStep: number): ParamGrid;
  new (): ParamGrid;
}

/** The class implements the random forest predictor */
export interface RTrees extends DTrees {
  /** If true then variable importance will be calculated and then it can be retrieved by RTrees::getVarImportance */
  calculateVarImportance: boolean;
  /** The size of the randomly selected subset of features at each tree node and that are used to find the best */
  activeVarCount: number;
  /** The termination criteria that specifies when the training algorithm stops */
  termCriteria: TermCriteria;
  /** Returns the variable importance array */
  getVarImportance(): Mat;
}
export interface RTreesHost extends ClrHostType<RTrees> {
  /** Creates the empty model */
  create(): RTrees;
  /**
   * Loads and creates a serialized model from a file
   * @param filePath File path
   */
  load(filePath: string): RTrees;
  /**
   * Loads algorithm from a String
   * @param strModel he string variable containing the model you want to load
   */
  loadFromString(strModel: string): RTrees;
}

/** Support Vector Machines */
export interface SVM extends StatModel {
  /** Type of a %SVM formulation */
  type: SVM_Types;
  /** Parameter gamma of a kernel function */
  gamma: number;
  /** Parameter coef0 of a kernel function */
  coef0: number;
  /** Parameter degree of a kernel function */
  degree: number;
  /** Parameter C of a %SVM optimization problem */
  c: number;
  /** Parameter nu of a %SVM optimization problem */
  nu: number;
  /** Parameter epsilon of a %SVM optimization problem */
  p: number;
  /** Optional weights in the SVM::C_SVC problem, assigned to particular classes */
  classWeights: Mat;
  /** Termination criteria of the iterative SVM training procedure which solves a partial case of constrained */
  termCriteria: TermCriteria;
  /** Type of a %SVM kernel */
  kernelType: SVM_KernelTypes;
  /**
   * Trains an %SVM with optimal parameters
   * @param data the training data that can be constructed using TrainData::create
   * @param kFold Cross-validation parameter
   * @param cGrid grid for C
   * @param gammaGrid grid for gamma
   * @param pGrid grid for p
   * @param nuGrid grid for nu
   * @param coeffGrid grid for coeff
   * @param degreeGrid grid for degree
   * @param balanced If true and the problem is 2-class classification then the method creates more balanced
   */
  trainAuto(
    data: TrainData,
    kFold?: number,
    cGrid?: ParamGrid | null,
    gammaGrid?: ParamGrid | null,
    pGrid?: ParamGrid | null,
    nuGrid?: ParamGrid | null,
    coeffGrid?: ParamGrid | null,
    degreeGrid?: ParamGrid | null,
    balanced?: boolean
  ): boolean;
  /** Retrieves all the support vectors */
  getSupportVectors(): Mat;
  /**
   * Retrieves the decision function
   * @param i i the index of the decision function
   * @param alpha alpha the optional output vector for weights, corresponding to different support vectors
   * @param svidx the optional output vector of indices of support vectors within the matrix of support
   */
  getDecisionFunction(i: number, alpha: OutputArrayLike, svidx: OutputArrayLike): number;
}
export interface SVMHost extends ClrHostType<SVM> {
  /** Creates empty model */
  create(): SVM;
  /**
   * Loads and creates a serialized svm from a file
   * @param filePath File path
   */
  load(filePath: string): SVM;
  /**
   * Loads algorithm from a String
   * @param strModel The string variable containing the model you want to load
   */
  loadFromString(strModel: string): SVM;
  /**
   * Generates a grid for SVM parameters
   * @param paramId SVM parameters IDs that must be one of the SVM::ParamTypes
   */
  getDefaultGrid(paramId: SVM_ParamTypes): ParamGrid;
  readonly KernelTypes: SVM_KernelTypesHost;
  readonly ParamTypes: SVM_ParamTypesHost;
  readonly Types: SVM_TypesHost;
}

/** Base class for statistical models in ML */
export interface StatModel extends Omit<Algorithm, "empty"> {
  /** Returns the number of variables in training samples */
  getVarCount(): number;
  empty(): boolean;
  /** Returns true if the model is trained */
  isTrained(): boolean;
  /** Returns true if the model is classifier */
  isClassifier(): boolean;
  /**
   * Trains the statistical model
   * @param trainData training data that can be loaded from file using TrainData::loadFromCSV or created
   * @param flags optional flags, depending on the model
   */
  train(trainData: TrainData, flags?: number): boolean;
  /**
   * Trains the statistical model
   * @param samples training samples
   * @param layout SampleTypes value
   * @param responses vector of responses associated with the training samples
   */
  train(samples: InputArrayLike, layout: SampleTypes, responses: InputArrayLike): boolean;
  /**
   * Computes error on the training or test dataset
   * @param data the training data
   * @param test if true, the error is computed over the test subset of the data
   * @param resp the optional output responses
   */
  calcError(data: TrainData, test: boolean, resp: OutputArrayLike): number;
  /**
   * Predicts response(s) for the provided sample(s)
   * @param samples The input samples, floating-point matrix
   * @param results The optional output matrix of results
   * @param flags The optional flags, model-dependent
   */
  predict(
    samples: InputArrayLike,
    results?: OutputArrayLike | null,
    flags?: StatModel_Flags
  ): number;
}
export interface StatModelHost extends ClrHostType<StatModel> {
  readonly Flags: StatModel_FlagsHost;
}

export interface TrainData extends ClrObject {}
export interface TrainDataHost extends ClrHostType<TrainData> {
  new (): TrainData;
}
