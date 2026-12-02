// OpenCvSharp 4.11.0.20250507 generated declarations
import type { ClrArray, ClrEnum, ClrHostType, HostOut } from "../../Microsoft/ClearScript";
import type { DisposableCvObject } from "../Core";
import type { InputArrayLike } from "../InputOutputArray";
import type { Mat } from "../Mat";

/** The algorithm to use for selecting the initial centers when performing a k-means clustering step */
export type FlannCentersInit = ClrEnum<"OpenCvSharp.Flann.FlannCentersInit">;
export interface FlannCentersInitHost extends ClrHostType<FlannCentersInit> {
  /** picks the initial cluster centers randomly [flann_centers_init_t::CENTERS_RANDOM] */
  readonly random: FlannCentersInit;
  /** picks the initial centers using Gonzales’ algorithm [flann_centers_init_t::CENTERS_GONZALES] */
  readonly gonzales: FlannCentersInit;
  /** picks the initial centers using the algorithm suggested in [arthur_kmeanspp_2007] */
  readonly kmeansPP: FlannCentersInit;
}

export type FlannDistance = ClrEnum<"OpenCvSharp.Flann.FlannDistance">;
export interface FlannDistanceHost extends ClrHostType<FlannDistance> {
  readonly euclidean: FlannDistance;
  readonly l2: FlannDistance;
  readonly manhattan: FlannDistance;
  readonly l1: FlannDistance;
  readonly minkowski: FlannDistance;
  readonly max: FlannDistance;
  readonly histIntersect: FlannDistance;
  readonly hellinger: FlannDistance;
  readonly chiSquare: FlannDistance;
  readonly CS: FlannDistance;
  readonly kullbackLeibler: FlannDistance;
  readonly KL: FlannDistance;
  readonly hamming: FlannDistance;
}

/** hierarchical k-means tree */
export interface AutotunedIndexParams extends IndexParams {}
export interface AutotunedIndexParamsHost extends ClrHostType<AutotunedIndexParams> {
  /**
   * @param targetPrecision Is a number between 0 and 1 specifying the percentage of the approximate nearest-neighbor
   * @param buildWeight Specifies the importance of the index build time raported to the nearest-neighbor search
   * @param memoryWeight Is used to specify the tradeoff between time
   * @param sampleFraction Is a number between 0 and 1 indicating what fraction of the dataset to use in
   */
  new (
    targetPrecision?: number,
    buildWeight?: number,
    memoryWeight?: number,
    sampleFraction?: number
  ): AutotunedIndexParams;
}

/** When using a parameters object of this type the index created combines the randomized kd-trees and */
export interface CompositeIndexParams extends IndexParams {}
export interface CompositeIndexParamsHost extends ClrHostType<CompositeIndexParams> {
  /**
   * @param trees The number of parallel kd-trees to use
   * @param branching The branching factor to use for the hierarchical k-means tree
   * @param iterations The maximum number of iterations to use in the k-means clustering stage when building
   * @param centersInit The algorithm to use for selecting the initial centers when performing a k-means
   * @param cbIndex This parameter (cluster boundary index) influences the way exploration is performed in
   */
  new (
    trees?: number,
    branching?: number,
    iterations?: number,
    centersInit?: FlannCentersInit,
    cbIndex?: number
  ): CompositeIndexParams;
}

/** The FLANN nearest neighbor index class */
export interface Index extends DisposableCvObject {
  /**
   * Performs a K-nearest neighbor search for multiple query points
   * @param queries The query points, one per row
   * @param indices Indices of the nearest neighbors found
   * @param dists Distances to the nearest neighbors found
   * @param knn Number of nearest neighbors to search
   * @param params Search parameters
   */
  knnSearch(
    queries: ClrArray<number>,
    indices: HostOut<ClrArray<number>>,
    dists: HostOut<ClrArray<number>>,
    knn: number,
    params: SearchParams
  ): void;
  /**
   * Performs a K-nearest neighbor search for multiple query points
   * @param queries The query points, one per row
   * @param indices Indices of the nearest neighbors found
   * @param dists Distances to the nearest neighbors found
   * @param knn Number of nearest neighbors to search
   * @param params Search parameters
   */
  knnSearch(queries: Mat, indices: Mat, dists: Mat, knn: number, params: SearchParams): void;
  /**
   * Performs a K-nearest neighbor search for multiple query points
   * @param queries The query points, one per row
   * @param indices Indices of the nearest neighbors found
   * @param dists Distances to the nearest neighbors found
   * @param knn Number of nearest neighbors to search
   * @param params Search parameters
   */
  knnSearch(
    queries: Mat,
    indices: HostOut<ClrArray<number>>,
    dists: HostOut<ClrArray<number>>,
    knn: number,
    params: SearchParams
  ): void;
  /**
   * Performs a radius nearest neighbor search for a given query point
   * @param queries The query point
   * @param indices Indices of the nearest neighbors found
   * @param dists Distances to the nearest neighbors found
   * @param radius Number of nearest neighbors to search
   * @param maxResults Max results
   * @param params Search parameters
   */
  radiusSearch(
    queries: ClrArray<number>,
    indices: ClrArray<number>,
    dists: ClrArray<number>,
    radius: number,
    maxResults: number,
    params: SearchParams
  ): void;
  /**
   * Performs a radius nearest neighbor search for a given query point
   * @param queries The query point
   * @param indices Indices of the nearest neighbors found
   * @param dists Distances to the nearest neighbors found
   * @param radius Number of nearest neighbors to search
   * @param maxResults Max results
   * @param params Search parameters
   */
  radiusSearch(
    queries: Mat,
    indices: Mat,
    dists: Mat,
    radius: number,
    maxResults: number,
    params: SearchParams
  ): void;
  /**
   * Performs a radius nearest neighbor search for a given query point
   * @param queries The query point
   * @param indices Indices of the nearest neighbors found
   * @param dists Distances to the nearest neighbors found
   * @param radius Number of nearest neighbors to search
   * @param maxResults Max results
   * @param params Search parameters
   */
  radiusSearch(
    queries: Mat,
    indices: ClrArray<number>,
    dists: ClrArray<number>,
    radius: number,
    maxResults: number,
    params: SearchParams
  ): void;
  /**
   * Saves the index to a file
   * @param filename The file to save the index to
   */
  save(filename: string): void;
}
export interface IndexHost extends ClrHostType<Index> {
  /**
   * Constructs a nearest neighbor search index for a given dataset
   * @param features features – Matrix of type CV _ 32F containing the features(points) to index
   * @param params Structure containing the index parameters
   * @param distType Dist type
   */
  new (features: InputArrayLike, params: IndexParams, distType?: FlannDistance): Index;
}

export interface IndexParams extends DisposableCvObject {
  /**
   * @param key Key
   * @param defaultVal Default val
   */
  getString(key: string, defaultVal?: string | null): string;
  /**
   * @param key Key
   * @param defaultVal Default val
   */
  getInt(key: string, defaultVal?: number): number;
  /**
   * @param key Key
   * @param defaultVal Default val
   */
  getDouble(key: string, defaultVal?: number): number;
  /**
   * @param key Key
   * @param value Value
   */
  setString(key: string, value: string): void;
  /**
   * @param key Key
   * @param value Value
   */
  setInt(key: string, value: number): void;
  /**
   * @param key Key
   * @param value Value
   */
  setDouble(key: string, value: number): void;
  /**
   * @param key Key
   * @param value Value
   */
  setFloat(key: string, value: number): void;
  /**
   * @param key Key
   * @param value Value
   */
  setBool(key: string, value: boolean): void;
  /**
   * @param value Value
   */
  setAlgorithm(value: number): void;
}
export interface IndexParamsHost extends ClrHostType<IndexParams> {
  new (): IndexParams;
}

/** When passing an object of this type the index constructed will consist of a set of randomized kd-trees */
export interface KDTreeIndexParams extends IndexParams {}
export interface KDTreeIndexParamsHost extends ClrHostType<KDTreeIndexParams> {
  /**
   * Constructor
   * @param trees The number of parallel kd-trees to use
   */
  new (trees?: number): KDTreeIndexParams;
}

/** When passing an object of this type the index constructed will be a hierarchical k-means tree */
export interface KMeansIndexParams extends IndexParams {}
export interface KMeansIndexParamsHost extends ClrHostType<KMeansIndexParams> {
  /**
   * Constructor
   * @param branching The branching factor to use for the hierarchical k-means tree
   * @param iterations The maximum number of iterations to use in the k-means clustering stage when building
   * @param centersInit The algorithm to use for selecting the initial centers when performing a k-means
   * @param cbIndex This parameter (cluster boundary index) influences the way exploration is performed in
   */
  new (
    branching?: number,
    iterations?: number,
    centersInit?: FlannCentersInit,
    cbIndex?: number
  ): KMeansIndexParams;
}

/** the index will perform a linear, brute-force search */
export interface LinearIndexParams extends IndexParams {}
export interface LinearIndexParamsHost extends ClrHostType<LinearIndexParams> {
  /** Constructor */
  new (): LinearIndexParams;
}

/** When using a parameters object of this type the index created uses multi-probe LSH */
export interface LshIndexParams extends IndexParams {}
export interface LshIndexParamsHost extends ClrHostType<LshIndexParams> {
  /**
   * Constructor
   * @param tableNumber The number of hash tables to use (between 10 and 30 usually)
   * @param keySize The size of the hash key in bits (between 10 and 20 usually)
   * @param multiProbeLevel The number of bits to shift to check for neighboring buckets (0 is regular LSH
   */
  new (tableNumber: number, keySize: number, multiProbeLevel: number): LshIndexParams;
}

/** This object type is used for loading a previously saved index from the disk */
export interface SavedIndexParams extends IndexParams {}
export interface SavedIndexParamsHost extends ClrHostType<SavedIndexParams> {
  /**
   * Constructor
   * @param fileName File path
   */
  new (fileName: string): SavedIndexParams;
}

export interface SearchParams extends IndexParams {}
export interface SearchParamsHost extends ClrHostType<SearchParams> {
  /**
   * @param checks Checks
   * @param eps Accuracy threshold
   * @param sorted Sorted
   */
  new (checks?: number, eps?: number, sorted?: boolean): SearchParams;
}
