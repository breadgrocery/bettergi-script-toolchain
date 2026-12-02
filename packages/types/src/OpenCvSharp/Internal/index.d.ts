// OpenCvSharp 4.11.0.20250507 generated declarations
import type { ClrArray2D, ClrHostType, ClrObject } from "../../Microsoft/ClearScript";

/** Readonly rectangular array (T[,]) */
export interface ReadOnlyArray2D<T> extends ClrObject {
  /** Gets the total number of elements in all the dimensions of the System.Array */
  readonly length: number;
  readonly item: {
    /**
     * @param index0 Index0
     * @param index1 Index1
     */
    (index0: number, index1: number): T;
    /**
     * @param index0 Index0
     * @param index1 Index1
     */
    get(index0: number, index1: number): T;
  };
  /**
   * Gets a 32-bit integer that represents the number of elements in the specified dimension of the System.Array
   * @param dimension Dimension
   */
  getLength(dimension: number): number;
  /** Returns internal buffer */
  getBuffer(): ClrArray2D<T>;
}
export interface ReadOnlyArray2DHost<T> extends ClrHostType<ReadOnlyArray2D<T>> {
  /**
   * Constructor
   * @param data Data
   */
  new (data: ClrArray2D<T>): ReadOnlyArray2D<T>;
}
