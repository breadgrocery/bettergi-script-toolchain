// OpenCvSharp 4.11.0.20250507 generated declarations
import type { ClrArray, ClrHostType, HostOut } from "../../../Microsoft/ClearScript";
import type { Algorithm, Ptr } from "../../Core";
import type { Rect } from "../../Geometry";
import type { InputArrayLike, OutputArrayLike } from "../../InputOutputArray";

/** Graph Based Segmentation Algorithm */
export interface GraphSegmentation extends Algorithm {
  sigma: number;
  k: number;
  minSize: number;
  /**
   * Segment an image and store output in dst
   * @param src The input image
   * @param dst The output segmentation
   */
  processImage(src: InputArrayLike, dst: OutputArrayLike): void;
}
export interface GraphSegmentationHost extends ClrHostType<GraphSegmentation> {
  /**
   * Creates a graph based segmentor
   * @param sigma The sigma parameter, used to smooth image
   * @param k The k parameter of the algorithm
   * @param minSize The minimum size of segments
   */
  create(sigma?: number, k?: number, minSize?: number): GraphSegmentation;
}

/** Selective search segmentation algorithm */
export interface SelectiveSearchSegmentation extends Algorithm {
  /**
   * Set a image used by switch* functions to initialize the class
   * @param img The image
   */
  setBaseImage(img: InputArrayLike): void;
  /**
   * Initialize the class with the 'Single stragegy' parameters describled in
   * @param k The k parameter for the graph segmentation
   * @param sigma The sigma parameter for the graph segmentation
   */
  switchToSingleStrategy(k?: number, sigma?: number): void;
  /**
   * Initialize the class with the 'Selective search fast' parameters describled in
   * @param baseK The k parameter for the first graph segmentation
   * @param incK The increment of the k parameter for all graph segmentations
   * @param sigma The sigma parameter for the graph segmentation
   */
  switchToSelectiveSearchFast(baseK?: number, incK?: number, sigma?: number): void;
  /**
   * Initialize the class with the 'Selective search fast' parameters describled in
   * @param baseK The k parameter for the first graph segmentation
   * @param incK The increment of the k parameter for all graph segmentations
   * @param sigma The sigma parameter for the graph segmentation
   */
  switchToSelectiveSearchQuality(baseK?: number, incK?: number, sigma?: number): void;
  /**
   * Add a new image in the list of images to process
   * @param img The image
   */
  addImage(img: InputArrayLike): void;
  /** Clear the list of images to process */
  clearImages(): void;
  /**
   * Add a new graph segmentation in the list of graph segmentations to process
   * @param g The graph segmentation
   */
  addGraphSegmentation(g: GraphSegmentation): void;
  /** Clear the list of graph segmentations to process */
  clearGraphSegmentations(): void;
  /**
   * Add a new strategy in the list of strategy to process
   * @param s The strategy
   */
  addStrategy(s: SelectiveSearchSegmentationStrategy): void;
  /** Clear the list of strategy to process */
  clearStrategies(): void;
  /**
   * Based on all images, graph segmentations and stragies, computes all possible rects and return them
   * @param rects The list of rects
   */
  process(rects: HostOut<ClrArray<Rect>>): void;
}
export interface SelectiveSearchSegmentationHost extends ClrHostType<SelectiveSearchSegmentation> {
  /** Create a new SelectiveSearchSegmentation class */
  create(): SelectiveSearchSegmentation;
}

/** Strategy for the selective search segmentation algorithm */
export interface SelectiveSearchSegmentationStrategy extends Algorithm {
  readonly ptrObj: Ptr | null;
  /**
   * Set a initial image, with a segementation
   * @param img The input image
   * @param regions A segementation of the image
   * @param sizes The sizes of different regions
   * @param imageId If not set to -1, try to cache pre-computations
   */
  setImage(
    img: InputArrayLike,
    regions: InputArrayLike,
    sizes: InputArrayLike,
    imageId?: number
  ): void;
  /**
   * Return the score between two regions (between 0 and 1)
   * @param r1 The first region
   * @param r2 The second region
   */
  get(r1: number, r2: number): number;
  /**
   * Inform the strategy that two regions will be merged
   * @param r1 The first region
   * @param r2 The second region
   */
  merge(r1: number, r2: number): void;
}
export interface SelectiveSearchSegmentationStrategyHost extends ClrHostType<SelectiveSearchSegmentationStrategy> {}

/** Color-based strategy for the selective search segmentation algorithm */
export interface SelectiveSearchSegmentationStrategyColor extends SelectiveSearchSegmentationStrategy {}
export interface SelectiveSearchSegmentationStrategyColorHost extends ClrHostType<SelectiveSearchSegmentationStrategyColor> {
  /** Create a new color-based strategy */
  create(): SelectiveSearchSegmentationStrategyColor;
}

/** Fill-based strategy for the selective search segmentation algorithm */
export interface SelectiveSearchSegmentationStrategyFill extends SelectiveSearchSegmentationStrategy {}
export interface SelectiveSearchSegmentationStrategyFillHost extends ClrHostType<SelectiveSearchSegmentationStrategyFill> {
  /** Create a new fill-based strategy */
  create(): SelectiveSearchSegmentationStrategyFill;
}

/** Regroup multiple strategies for the selective search segmentation algorithm */
export interface SelectiveSearchSegmentationStrategyMultiple extends Omit<
  SelectiveSearchSegmentationStrategy,
  "get" | "merge" | "setImage"
> {
  /**
   * Set a initial image, with a segementation
   * @param img The input image
   * @param regions A segementation of the image
   * @param sizes The sizes of different regions
   * @param imageId If not set to -1, try to cache pre-computations
   */
  setImage(
    img: InputArrayLike,
    regions: InputArrayLike,
    sizes: InputArrayLike,
    imageId?: number
  ): void;
  /**
   * Return the score between two regions (between 0 and 1)
   * @param r1 The first region
   * @param r2 The second region
   */
  get(r1: number, r2: number): number;
  /**
   * Inform the strategy that two regions will be merged
   * @param r1 The first region
   * @param r2 The second region
   */
  merge(r1: number, r2: number): void;
}
export interface SelectiveSearchSegmentationStrategyMultipleHost extends ClrHostType<SelectiveSearchSegmentationStrategyMultiple> {
  /** Create a new multiple strategy */
  create(): SelectiveSearchSegmentationStrategyMultiple;
  /**
   * Create a new multiple strategy and set one subtrategy
   * @param s1 The first strategy
   */
  create(s1: SelectiveSearchSegmentationStrategy): SelectiveSearchSegmentationStrategyMultiple;
  /**
   * Create a new multiple strategy and set one subtrategy
   * @param s1 The first strategy
   * @param s2 The second strategy
   */
  create(
    s1: SelectiveSearchSegmentationStrategy,
    s2: SelectiveSearchSegmentationStrategy
  ): SelectiveSearchSegmentationStrategyMultiple;
  /**
   * Create a new multiple strategy and set one subtrategy
   * @param s1 The first strategy
   * @param s2 The second strategy
   * @param s3 The third strategy
   */
  create(
    s1: SelectiveSearchSegmentationStrategy,
    s2: SelectiveSearchSegmentationStrategy,
    s3: SelectiveSearchSegmentationStrategy
  ): SelectiveSearchSegmentationStrategyMultiple;
  /**
   * Create a new multiple strategy and set one subtrategy
   * @param s1 The first strategy
   * @param s2 The second strategy
   * @param s3 The third strategy
   * @param s4 The forth strategy
   */
  create(
    s1: SelectiveSearchSegmentationStrategy,
    s2: SelectiveSearchSegmentationStrategy,
    s3: SelectiveSearchSegmentationStrategy,
    s4: SelectiveSearchSegmentationStrategy
  ): SelectiveSearchSegmentationStrategyMultiple;
}

/** Size-based strategy for the selective search segmentation algorithm */
export interface SelectiveSearchSegmentationStrategySize extends SelectiveSearchSegmentationStrategy {}
export interface SelectiveSearchSegmentationStrategySizeHost extends ClrHostType<SelectiveSearchSegmentationStrategySize> {
  /** Create a new size-based strategy */
  create(): SelectiveSearchSegmentationStrategySize;
}

/** Texture-based strategy for the selective search segmentation algorithm */
export interface SelectiveSearchSegmentationStrategyTexture extends SelectiveSearchSegmentationStrategy {}
export interface SelectiveSearchSegmentationStrategyTextureHost extends ClrHostType<SelectiveSearchSegmentationStrategyTexture> {
  /** Create a new size-based strategy */
  create(): SelectiveSearchSegmentationStrategyTexture;
}
