// OpenCvSharp 4.11.0.20250507 generated declarations
import type { ClrArray, ClrEnumerable, ClrHostType, HostOut } from "../../Microsoft/ClearScript";
import type { DisposableCvObject } from "../Core";
import type { Backend, Target } from "../Dnn";
import type { InputArrayLike, OutputArrayLike } from "../InputOutputArray";
import type { Mat } from "../Mat";

/** A class to upscale images via convolutional neural networks */
export interface DnnSuperResImpl extends DisposableCvObject {
  /**
   * Read the model from the given path
   * @param path Path to the model file
   */
  readModel(path: string): void;
  /**
   * Read the model from the given path
   * @param weights Path to the model weights file
   * @param definition Path to the model definition file
   */
  readModel(weights: string, definition: string): void;
  /**
   * Set desired model
   * @param algo String containing one of the desired models: - edsr - espcn - fsrcnn - lapsrn
   * @param scale Integer specifying the upscale factor
   */
  setModel(algo: string, scale: number): void;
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
   * Upsample via neural network
   * @param img Image to upscale
   * @param result Destination upscaled image
   */
  upsample(img: InputArrayLike, result: OutputArrayLike): void;
  /**
   * Upsample via neural network of multiple outputs
   * @param img Image to upscale
   * @param imgsNew Destination upscaled images
   * @param scaleFactors Scaling factors of the output nodes
   * @param nodeNames Names of the output nodes in the neural network
   */
  upsampleMultioutput(
    img: InputArrayLike,
    imgsNew: HostOut<ClrArray<Mat>>,
    scaleFactors: ClrEnumerable<number>,
    nodeNames: ClrEnumerable<string>
  ): void;
  /** Returns the scale factor of the model */
  getScale(): number;
  /** Returns the scale factor of the model */
  getAlgorithm(): string;
}
export interface DnnSuperResImplHost extends ClrHostType<DnnSuperResImpl> {
  /** Empty constructor */
  new (): DnnSuperResImpl;
  /**
   * Constructor which immediately sets the desired model
   * @param algo String containing one of the desired models: - edsr - espcn - fsrcnn - lapsrn
   * @param scale Integer specifying the upscale factor
   */
  new (algo: string, scale: number): DnnSuperResImpl;
}
