// OpenCvSharp 4.11.0.20250507 generated declarations
import type {
  ClrArray,
  ClrEnum,
  ClrEnumerable,
  ClrHostType,
  HostOut
} from "../../Microsoft/ClearScript";
import type { ClrStream } from "../../System/IO/Stream";
import type { DisposableCvObject } from "../Core";
import type { Rect, Rect2d, RotatedRect, Scalar, Size } from "../Geometry";
import type { Mat } from "../Mat";

/** Enum of computation backends supported by layers */
export type Backend = ClrEnum<"OpenCvSharp.Dnn.Backend">;
export interface BackendHost extends ClrHostType<Backend> {
  readonly DEFAULT: Backend;
  readonly HALIDE: Backend;
  readonly INFERENCE_ENGINE: Backend;
  readonly OPENCV: Backend;
  readonly VKCOM: Backend;
  readonly CUDA: Backend;
}

/** Enum of target devices for computations */
export type Target = ClrEnum<"OpenCvSharp.Dnn.Target">;
export interface TargetHost extends ClrHostType<Target> {
  readonly CPU: Target;
  readonly OPENCL: Target;
  readonly OPENCL_FP16: Target;
  readonly MYRIAD: Target;
  readonly VULKAN: Target;
  /** FPGA device with CPU fallbacks using Inference Engine's Heterogeneous plugin */
  readonly FPGA: Target;
  readonly CUDA: Target;
  readonly CUDA_FP16: Target;
  readonly HDDL: Target;
}

/** cv::dnn functions */
export interface CvDnnHost extends ClrHostType<unknown> {
  /**
   * Reads a network model stored in Darknet (https://pjreddie.com/darknet/) model files
   * @param cfgFile path to the.cfg file with text description of the network architecture
   * @param darknetModel path to the.weights file with learned network
   */
  readNetFromDarknet(cfgFile: string, darknetModel?: string | null): Net | null;
  /**
   * Reads a network model stored in Darknet (https://pjreddie.com/darknet/) model files from memory
   * @param bufferCfg A buffer contains a content of.cfg file with text description of the network architecture
   * @param bufferModel A buffer contains a content of.weights file with learned network
   */
  readNetFromDarknet(
    bufferCfg: ClrArray<number>,
    bufferModel?: ClrArray<number> | null
  ): Net | null;
  /**
   * Reads a network model stored in Darknet (https://pjreddie.com/darknet/) model files from stream
   * @param bufferCfg A buffer contains a content of.cfg file with text description of the network architecture
   * @param bufferModel A buffer contains a content of.weights file with learned network
   */
  readNetFromDarknet(bufferCfg: ClrStream, bufferModel?: ClrStream | null): Net | null;
  /**
   * Reads a network model stored in Caffe model files
   * @param prototxt path to the.prototxt file with text description of the network architecture
   * @param caffeModel path to the.caffemodel file with learned network
   */
  readNetFromCaffe(prototxt: string, caffeModel?: string | null): Net | null;
  /**
   * Reads a network model stored in Caffe model files from memory
   * @param bufferProto buffer containing the content of the.prototxt file
   * @param bufferModel buffer containing the content of the.caffemodel file
   */
  readNetFromCaffe(
    bufferProto: ClrArray<number>,
    bufferModel?: ClrArray<number> | null
  ): Net | null;
  /**
   * Reads a network model stored in Caffe model files from Stream
   * @param bufferProto buffer containing the content of the.prototxt file
   * @param bufferModel buffer containing the content of the.caffemodel file
   */
  readNetFromCaffe(bufferProto: ClrStream, bufferModel?: ClrStream | null): Net | null;
  /**
   * Reads a network model stored in Tensorflow model file
   * @param model path to the.pb file with binary protobuf description of the network architecture
   * @param config path to the.pbtxt file that contains text graph definition in protobuf format
   */
  readNetFromTensorflow(model: string, config?: string | null): Net | null;
  /**
   * Reads a network model stored in Tensorflow model file from memory
   * @param bufferModel buffer containing the content of the pb file
   * @param bufferConfig buffer containing the content of the pbtxt file (optional)
   */
  readNetFromTensorflow(
    bufferModel: ClrArray<number>,
    bufferConfig?: ClrArray<number> | null
  ): Net | null;
  /**
   * Reads a network model stored in Tensorflow model file from stream
   * @param bufferModel buffer containing the content of the pb file
   * @param bufferConfig buffer containing the content of the pbtxt file (optional)
   */
  readNetFromTensorflow(bufferModel: ClrStream, bufferConfig?: ClrStream | null): Net | null;
  /**
   * Reads a network model stored in Torch model file
   * @param model Model
   * @param isBinary Is binary
   */
  readNetFromTorch(model: string, isBinary?: boolean): Net | null;
  /**
   * Read deep learning network represented in one of the supported formats
   * @param model Binary file contains trained weights
   * @param config Text file contains network configuration
   * @param framework Explicit framework name tag to determine a format
   */
  readNet(model: string, config?: string, framework?: string): Net;
  /**
   * Loads blob which was serialized as torch.Tensor object of Torch7 framework
   * @param fileName File path
   * @param isBinary Is binary
   */
  readTorchBlob(fileName: string, isBinary?: boolean): Mat;
  /**
   * Reads a network model ONNX https://onnx.ai/ from memory
   * @param onnxFile Onnx file
   */
  readNetFromOnnx(onnxFile: string): Net | null;
  /**
   * Reads a network model ONNX https://onnx.ai/ from memory
   * @param onnxFileData memory of the first byte of the buffer
   */
  readNetFromOnnx(onnxFileData: ClrArray<number>): Net | null;
  /**
   * Reads a network model ONNX https://onnx.ai/ from stream
   * @param onnxFileStream memory of the first byte of the buffer
   */
  readNetFromOnnx(onnxFileStream: ClrStream): Net | null;
  /**
   * Creates blob from.pb file
   * @param path path to the.pb file with input tensor
   */
  readTensorFromONNX(path: string): Mat | null;
  /**
   * Creates 4-dimensional blob from image
   * @param image input image (with 1- or 3-channels)
   * @param scaleFactor multiplier for `image` values
   * @param size spatial size for output image
   * @param mean scalar with mean values which are subtracted from channels
   * @param swapRB flag which indicates that swap first and last channels in 3-channel image is necessary
   * @param crop flag which indicates whether image will be cropped after resize or not
   */
  blobFromImage(
    image: Mat,
    scaleFactor?: number,
    size?: Size | null,
    mean?: Scalar | null,
    swapRB?: boolean,
    crop?: boolean
  ): Mat;
  /**
   * Creates 4-dimensional blob from series of images
   * @param images input images (all with 1- or 3-channels)
   * @param scaleFactor multiplier for `image` values
   * @param size spatial size for output image
   * @param mean scalar with mean values which are subtracted from channels
   * @param swapRB flag which indicates that swap first and last channels in 3-channel image is necessary
   * @param crop flag which indicates whether image will be cropped after resize or not
   */
  blobFromImages(
    images: ClrEnumerable<Mat>,
    scaleFactor: number,
    size?: Size | null,
    mean?: Scalar | null,
    swapRB?: boolean,
    crop?: boolean
  ): Mat;
  /**
   * Convert all weights of Caffe network to half precision floating point
   * @param src Path to origin model from Caffe framework contains single precision floating point
   * @param dst Path to destination model with updated weights
   * @param layersTypes Set of layers types which parameters will be converted
   */
  shrinkCaffeModel(src: string, dst: string, layersTypes?: ClrEnumerable<string> | null): void;
  /**
   * Create a text representation for a binary network stored in protocol buffer format
   * @param model A path to binary network
   * @param output A path to output text file to be created
   */
  writeTextGraph(model: string, output: string): void;
  /**
   * Performs non maximum suppression given boxes and corresponding scores
   * @param bboxes a set of bounding boxes to apply NMS
   * @param scores a set of corresponding confidences
   * @param scoreThreshold a threshold used to filter boxes by score
   * @param nmsThreshold a threshold used in non maximum suppression
   * @param indices the kept indices of bboxes after NMS
   * @param eta a coefficient in adaptive threshold formula
   * @param topK if `>0`, keep at most `top_k` picked indices
   */
  nmsBoxes(
    bboxes: ClrEnumerable<Rect>,
    scores: ClrEnumerable<number>,
    scoreThreshold: number,
    nmsThreshold: number,
    indices: HostOut<ClrArray<number>>,
    eta?: number,
    topK?: number
  ): void;
  /**
   * Performs non maximum suppression given boxes and corresponding scores
   * @param bboxes a set of bounding boxes to apply NMS
   * @param scores a set of corresponding confidences
   * @param scoreThreshold a threshold used to filter boxes by score
   * @param nmsThreshold a threshold used in non maximum suppression
   * @param indices the kept indices of bboxes after NMS
   * @param eta a coefficient in adaptive threshold formula
   * @param topK if `>0`, keep at most `top_k` picked indices
   */
  nmsBoxes(
    bboxes: ClrEnumerable<Rect2d>,
    scores: ClrEnumerable<number>,
    scoreThreshold: number,
    nmsThreshold: number,
    indices: HostOut<ClrArray<number>>,
    eta?: number,
    topK?: number
  ): void;
  /**
   * Performs non maximum suppression given boxes and corresponding scores
   * @param bboxes a set of bounding boxes to apply NMS
   * @param scores a set of corresponding confidences
   * @param scoreThreshold a threshold used to filter boxes by score
   * @param nmsThreshold a threshold used in non maximum suppression
   * @param indices the kept indices of bboxes after NMS
   * @param eta a coefficient in adaptive threshold formula
   * @param topK if `>0`, keep at most `top_k` picked indices
   */
  nmsBoxes(
    bboxes: ClrEnumerable<RotatedRect>,
    scores: ClrEnumerable<number>,
    scoreThreshold: number,
    nmsThreshold: number,
    indices: HostOut<ClrArray<number>>,
    eta?: number,
    topK?: number
  ): void;
  /** Release a Myriad device is binded by OpenCV */
  resetMyriadDevice(): void;
}

/** This class allows to create and manipulate comprehensive artificial neural networks */
export interface Net extends DisposableCvObject {
  /** Returns true if there are no layers in the network */
  empty(): boolean;
  /** Dump net to String */
  dump(): string;
  /**
   * Dump net structure, hyperparameters, backend, target and fusion to dot file
   * @param path path to output file with.dot extension
   */
  dumpToFile(path: string): void;
  /**
   * Converts string name of the layer to the integer identifier
   * @param layer Layer
   */
  getLayerId(layer: string): number;
  getLayerNames(): ClrArray<string | null>;
  /**
   * Connects output of the first layer to input of the second layer
   * @param outPin descriptor of the first layer output
   * @param inpPin descriptor of the second layer input
   */
  connect(outPin: string, inpPin: string): void;
  /**
   * Connects #`outNum` output of the first layer to #`inNum` input of the second layer
   * @param outLayerId identifier of the first layer
   * @param outNum identifier of the second layer
   * @param inpLayerId number of the first layer output
   * @param inpNum number of the second layer input
   */
  connect(outLayerId: number, outNum: number, inpLayerId: number, inpNum: number): void;
  /**
   * Sets outputs names of the network input pseudo layer
   * @param inputBlobNames Input blob names
   */
  setInputsNames(inputBlobNames: ClrEnumerable<string>): void;
  /**
   * Runs forward pass to compute output of layer with name `outputName.` By default runs forward pass for
   * @param outputName name for layer which output is needed to get
   */
  forward(outputName?: string | null): Mat;
  /**
   * Runs forward pass to compute output of layer with name `outputName.`
   * @param outputBlobs contains all output blobs for specified layer
   * @param outputName name for layer which output is needed to get
   */
  forward(outputBlobs: ClrEnumerable<Mat>, outputName?: string | null): void;
  /**
   * Runs forward pass to compute outputs of layers listed in `outBlobNames.`
   * @param outputBlobs contains blobs for first outputs of specified layers
   * @param outBlobNames names for layers which outputs are needed to get
   */
  forward(outputBlobs: ClrEnumerable<Mat>, outBlobNames: ClrEnumerable<string>): void;
  /**
   * Compile Halide layers
   * @param scheduler Path to YAML file with scheduling directives
   */
  setHalideScheduler(scheduler: string): void;
  /**
   * Ask network to use specific computation backend where it supported
   * @param backendId backend identifier
   */
  setPreferableBackend(backendId: Backend): void;
  /**
   * Ask network to make computations on specific target device
   * @param targetId target identifier
   */
  setPreferableTarget(targetId: Target): void;
  /**
   * Sets the new value for the layer output blob
   * @param blob new blob
   * @param name descriptor of the updating layer output blob
   */
  setInput(blob: Mat, name?: string): void;
  /** Returns indexes of layers with unconnected outputs */
  getUnconnectedOutLayers(): ClrArray<number>;
  /** Returns names of layers with unconnected outputs */
  getUnconnectedOutLayersNames(): ClrArray<string | null>;
  /**
   * Enables or disables layer fusion in the network
   * @param fusion true to enable the fusion, false to disable
   */
  enableFusion(fusion: boolean): void;
  /**
   * Returns overall time for inference and timings (in ticks) for layers
   * @param timings vector for tick timings for all layers
   */
  getPerfProfile(timings: HostOut<ClrArray<number>>): number;
}
export interface NetHost extends ClrHostType<Net> {
  /** Default constructor */
  new (): Net;
  /**
   * Create a network from Intel's Model Optimizer intermediate representation (IR)
   * @param xml XML configuration file with network's topology
   * @param bin Binary file with trained weights
   */
  readFromModelOptimizer(xml: string, bin: string): Net | null;
  /**
   * Reads a network model stored in Darknet (https://pjreddie.com/darknet/) model files
   * @param cfgFile path to the.cfg file with text description of the network architecture
   * @param darknetModel path to the.weights file with learned network
   */
  readNetFromDarknet(cfgFile: string, darknetModel?: string | null): Net | null;
  /**
   * Reads a network model stored in Caffe model files from memory
   * @param bufferCfg A buffer contains a content of.cfg file with text description of the network architecture
   * @param bufferModel A buffer contains a content of.weights file with learned network
   */
  readNetFromDarknet(
    bufferCfg: ClrArray<number>,
    bufferModel?: ClrArray<number> | null
  ): Net | null;
  /**
   * Reads a network model stored in Caffe model files
   * @param prototxt path to the.prototxt file with text description of the network architecture
   * @param caffeModel path to the.caffemodel file with learned network
   */
  readNetFromCaffe(prototxt: string, caffeModel?: string | null): Net | null;
  /**
   * Reads a network model stored in Caffe model in memory
   * @param bufferProto buffer containing the content of the.prototxt file
   * @param bufferModel buffer containing the content of the.caffemodel file
   */
  readNetFromCaffe(
    bufferProto: ClrArray<number>,
    bufferModel?: ClrArray<number> | null
  ): Net | null;
  /**
   * Reads a network model stored in Tensorflow model file
   * @param model path to the.pb file with binary protobuf description of the network architecture
   * @param config path to the.pbtxt file that contains text graph definition in protobuf format
   */
  readNetFromTensorflow(model: string, config?: string | null): Net | null;
  /**
   * Reads a network model stored in Tensorflow model from memory
   * @param bufferModel buffer containing the content of the pb file
   * @param bufferConfig buffer containing the content of the pbtxt file (optional)
   */
  readNetFromTensorflow(
    bufferModel: ClrArray<number>,
    bufferConfig?: ClrArray<number> | null
  ): Net | null;
  /**
   * Reads a network model stored in Torch model file
   * @param model Model
   * @param isBinary Is binary
   */
  readNetFromTorch(model: string, isBinary?: boolean): Net | null;
  /**
   * Read deep learning network represented in one of the supported formats
   * @param model Binary file contains trained weights
   * @param config Text file contains network configuration
   * @param framework Explicit framework name tag to determine a format
   */
  readNet(model: string, config?: string, framework?: string): Net;
  /**
   * Load a network from Intel's Model Optimizer intermediate representation
   * @param xml XML configuration file with network's topology
   * @param bin Binary file with trained weights
   */
  readNetFromModelOptimizer(xml: string, bin: string): Net | null;
  /**
   * Reads a network model ONNX https://onnx.ai
   * @param onnxFile path to the.onnx file with text description of the network architecture
   */
  readNetFromONNX(onnxFile: string): Net | null;
  /**
   * Reads a network model ONNX https://onnx.ai/ from memory
   * @param onnxFileData memory of the first byte of the buffer
   */
  readNetFromONNX(onnxFileData: ClrArray<number>): Net | null;
}
