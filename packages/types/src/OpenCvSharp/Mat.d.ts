// OpenCvSharp 4.11.0.20250507 generated declarations
import type {
  ClrArray,
  ClrArray2D,
  ClrEnumerable,
  ClrHostType,
  ClrObject,
  ClrReadOnlyIndexer,
  HostOut,
  HostRef,
  HostType
} from "../Microsoft/ClearScript";
import type { ClrMemoryStream, ClrStream } from "../System/IO/Stream";
import type { ConnectedComponents, DisposableCvObject, ImageEncodingParam, RNG } from "./Core";
import type {
  AccessFlag,
  AdaptiveThresholdTypes,
  BorderTypes,
  ColorConversionCodes,
  ContourApproximationModes,
  DctFlags,
  DecompTypes,
  DftFlags,
  DistanceTransformMasks,
  DistanceTypes,
  FlipMode,
  FloodFillFlags,
  FormatType,
  GrabCutModes,
  HersheyFonts,
  HoughModes,
  ImreadModes,
  InterpolationFlags,
  LineTypes,
  MarkerTypes,
  MatDiagType,
  MorphTypes,
  NormTypes,
  PixelConnectivity,
  ReduceDimension,
  ReduceTypes,
  RetrievalModes,
  SortFlags,
  TemplateMatchModes,
  ThresholdTypes,
  UMatUsageFlags
} from "./Enums";
import type {
  CircleSegment,
  HierarchyIndex,
  Line2D,
  Line3D,
  LineSegmentPoint,
  LineSegmentPolar,
  Moments,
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
  RotatedRect,
  Scalar,
  Size,
  Size2d,
  Size2f,
  TermCriteria
} from "./Geometry";
import type { InputArrayLike, InputOutputArrayLike, OutputArrayLike } from "./InputOutputArray";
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

/** Accepts `MatType` or any type with a C# implicit conversion to `MatType` */
export type MatTypeLike = MatType | number;

/** OpenCV C++ n-dimensional dense array class (cv::Mat) */
export interface Mat extends Omit<DisposableCvObject, "equals" | "toString"> {
  /** includes several bit-fields: - the magic signature - continuity flag - depth - number of channels */
  readonly flags: number;
  /** the array dimensionality, >= 2 */
  readonly dims: number;
  /** the number of rows or -1 when the array has more than 2 dimensions */
  readonly rows: number;
  /** the number of rows or -1 when the array has more than 2 dimensions */
  readonly height: number;
  /** the number of columns or -1 when the array has more than 2 dimensions */
  readonly cols: number;
  /** the number of columns or -1 when the array has more than 2 dimensions */
  readonly width: number;
  readonly item: {
    /**
     * @param rowStart Start row index
     * @param rowEnd End row index
     * @param colStart Start column index
     * @param colEnd End column index
     */
    (rowStart: number, rowEnd: number, colStart: number, colEnd: number): Mat;
    /**
     * @param rowRange Row range
     * @param colRange Column range
     */
    (rowRange: Range, colRange: Range): Mat;
    /**
     * @param roi Region of interest
     */
    (roi: Rect): Mat;
    /**
     * @param ranges Dimension ranges
     */
    (ranges: ClrArray<Range>): Mat;
    /**
     * @param rowStart Start row index
     * @param rowEnd End row index
     * @param colStart Start column index
     * @param colEnd End column index
     */
    get(rowStart: number, rowEnd: number, colStart: number, colEnd: number): Mat;
    /**
     * @param rowRange Row range
     * @param colRange Column range
     */
    get(rowRange: Range, colRange: Range): Mat;
    /**
     * @param roi Region of interest
     */
    get(roi: Rect): Mat;
    /**
     * @param ranges Dimension ranges
     */
    get(ranges: ClrArray<Range>): Mat;
    /**
     * @param rowStart Start row index
     * @param rowEnd End row index
     * @param colStart Start column index
     * @param colEnd End column index
     * @param value Value to assign
     */
    set(rowStart: number, rowEnd: number, colStart: number, colEnd: number, value: Mat): void;
    /**
     * @param rowRange Row range
     * @param colRange Column range
     * @param value Value to assign
     */
    set(rowRange: Range, colRange: Range, value: Mat): void;
    /**
     * @param roi Region of interest
     * @param value Value to assign
     */
    set(roi: Rect, value: Mat): void;
    /**
     * @param ranges Dimension ranges
     * @param value Value to assign
     */
    set(ranges: ClrArray<Range>, value: Mat): void;
  };
  /** Releases the resources */
  release(): void;
  plus(): MatExpr;
  negate(): MatExpr;
  /**
   * @param m Matrix
   */
  add(m: Mat): MatExpr;
  /**
   * @param s Scalar value
   */
  add(s: Scalar): MatExpr;
  /**
   * @param m Matrix
   */
  subtract(m: Mat): MatExpr;
  /**
   * @param s Scalar value
   */
  subtract(s: Scalar): MatExpr;
  /**
   * @param m Matrix
   */
  multiply(m: Mat): MatExpr;
  /**
   * @param s Scalar value
   */
  multiply(s: number): MatExpr;
  /**
   * @param m Matrix
   */
  divide(m: Mat): MatExpr;
  /**
   * @param s Scalar value
   */
  divide(s: number): MatExpr;
  /**
   * @param m Matrix
   */
  bitwiseAnd(m: Mat): MatExpr;
  /**
   * @param s Scalar value
   */
  bitwiseAnd(s: number): MatExpr;
  /**
   * @param m Matrix
   */
  bitwiseOr(m: Mat): MatExpr;
  /**
   * @param s Scalar value
   */
  bitwiseOr(s: number): MatExpr;
  /**
   * @param m Matrix
   */
  xor(m: Mat): MatExpr;
  /**
   * @param s Scalar value
   */
  xor(s: number): MatExpr;
  onesComplement(): MatExpr;
  /**
   * operator <
   * @param m Matrix
   */
  lessThan(m: Mat): MatExpr;
  /**
   * operator <
   * @param d Parameter `d`
   */
  lessThan(d: number): MatExpr;
  /**
   * operator <=
   * @param m Matrix
   */
  lessThanOrEqual(m: Mat): MatExpr;
  /**
   * operator <=
   * @param d Parameter `d`
   */
  lessThanOrEqual(d: number): MatExpr;
  /**
   * operator ==
   * @param m Matrix
   */
  equals(m: Mat): MatExpr;
  /**
   * operator ==
   * @param d Parameter `d`
   */
  equals(d: number): MatExpr;
  /**
   * operator !=
   * @param m Matrix
   */
  notEquals(m: Mat): MatExpr;
  /**
   * operator !=
   * @param d Parameter `d`
   */
  notEquals(d: number): MatExpr;
  /**
   * operator >
   * @param m Matrix
   */
  greaterThan(m: Mat): MatExpr;
  /**
   * operator >
   * @param d Parameter `d`
   */
  greaterThan(d: number): MatExpr;
  /**
   * operator >=
   * @param m Matrix
   */
  greaterThanOrEqual(m: Mat): MatExpr;
  /**
   * operator >=
   * @param d Parameter `d`
   */
  greaterThanOrEqual(d: number): MatExpr;
  /**
   * Retrieve UMat from Mat
   * @param accessFlags Access flags
   * @param usageFlags Usage flags
   */
  getUMat(accessFlags: AccessFlag, usageFlags: UMatUsageFlags): UMat;
  /**
   * Creates a matrix header for the specified matrix column
   * @param x A 0-based column index
   */
  col(x: number): Mat;
  /**
   * Creates a matrix header for the specified column span
   * @param startCol An inclusive 0-based start index of the column span
   * @param endCol An exclusive 0-based ending index of the column span
   */
  colRange(startCol: number, endCol: number): Mat;
  /**
   * Creates a matrix header for the specified column span
   * @param range Range
   */
  colRange(range: Range): Mat;
  /**
   * Creates a matrix header for the specified matrix row
   * @param y A 0-based row index
   */
  row(y: number): Mat;
  /**
   * Creates a matrix header for the specified row span
   * @param startRow Start row
   * @param endRow End row
   */
  rowRange(startRow: number, endRow: number): Mat;
  /**
   * Creates a matrix header for the specified row span
   * @param range Range
   */
  rowRange(range: Range): Mat;
  /**
   * Single-column matrix that forms a diagonal matrix or index of the diagonal, with the following values
   * @param d Single-column matrix that forms a diagonal matrix or index of the diagonal
   */
  diag(d?: MatDiagType): Mat;
  /** Creates a full copy of the matrix */
  clone(): Mat;
  /**
   * Returns the partial Mat of the specified Mat
   * @param roi Region of interest
   */
  clone(roi: Rect): Mat;
  /**
   * Copies the matrix to another one
   * @param m Destination matrix
   * @param mask Operation mask
   */
  copyTo(m: OutputArrayLike, mask?: InputArrayLike | null): void;
  /**
   * Copies the matrix to another one
   * @param m Destination matrix
   * @param mask Operation mask
   */
  copyTo(m: Mat, mask?: InputArrayLike | null): void;
  /**
   * Converts an array to another data type with optional scaling
   * @param m output matrix; if it does not have a proper size or type before the operation
   * @param rtype desired output matrix type or, rather
   * @param alpha optional scale factor
   * @param beta optional delta added to the scaled values
   */
  convertTo(m: OutputArrayLike, rtype: MatTypeLike, alpha?: number, beta?: number): void;
  /**
   * Provides a functional form of convertTo
   * @param m Destination array
   * @param type Desired destination array depth (or -1 if it should be the same as the source type)
   */
  assignTo(m: Mat, type?: MatTypeLike | null): void;
  /**
   * Sets all or some of the array elements to the specified value
   * @param value Value
   * @param mask Optional operation mask
   */
  setTo(value: Scalar, mask?: Mat | null): Mat;
  /**
   * Sets all or some of the array elements to the specified value
   * @param value Value
   * @param mask Optional operation mask
   */
  setTo(value: InputArrayLike, mask?: Mat | null): Mat;
  /**
   * Changes the shape and/or the number of channels of a 2D matrix without copying the data
   * @param cn New number of channels
   * @param rows New number of rows
   */
  reshape(cn: number, rows?: number): Mat;
  /**
   * Changes the shape and/or the number of channels of a 2D matrix without copying the data
   * @param cn New number of channels
   * @param newDims New number of rows
   */
  reshape(cn: number, ...newDims: number[]): Mat;
  /**
   * Changes the shape and/or the number of channels of a 2D matrix without copying the data
   * @param cn New number of channels
   * @param newDims New number of rows
   */
  reshape(cn: number, newDims: ClrArray<number>): Mat;
  /** Transposes a matrix */
  t(): MatExpr;
  /**
   * Inverses a matrix
   * @param method Matrix inversion method
   */
  inv(method?: DecompTypes): MatExpr;
  /**
   * Performs an element-wise multiplication or division of the two matrices
   * @param m Matrix
   * @param scale Scale factor
   */
  mul(m: InputArrayLike, scale?: number): MatExpr;
  /**
   * Computes a cross-product of two 3-element vectors
   * @param m Another cross-product operand
   */
  cross(m: InputArrayLike): Mat;
  /**
   * Computes a dot-product of two vectors
   * @param m another dot-product operand
   */
  dot(m: InputArrayLike): number;
  /**
   * Allocates new array data if needed
   * @param rows New number of rows
   * @param cols New number of columns
   * @param type New matrix type
   */
  create(rows: number, cols: number, type: MatTypeLike): void;
  /**
   * Allocates new array data if needed
   * @param size Alternative new matrix size specification: Size(cols, rows)
   * @param type New matrix type
   */
  create(size: Size, type: MatTypeLike): void;
  /**
   * Allocates new array data if needed
   * @param type New matrix type
   * @param sizes Array of integers specifying a new array shape
   */
  create(type: MatTypeLike, ...sizes: number[]): void;
  /**
   * Allocates new array data if needed
   * @param type New matrix type
   * @param sizes Array of integers specifying a new array shape
   */
  create(type: MatTypeLike, sizes: ClrArray<number>): void;
  /**
   * Reserves space for the certain number of rows
   * @param sz Number of rows
   */
  reserve(sz: number): void;
  /**
   * Reserves space for the certain number of bytes
   * @param sz Number of bytes
   */
  reserveBuffer(sz: number): void;
  /**
   * Changes the number of matrix rows
   * @param sz New number of rows
   */
  resize(sz: number): void;
  /**
   * Changes the number of matrix rows
   * @param sz New number of rows
   * @param s Value assigned to the newly added elements
   */
  resize(sz: number, s: Scalar): void;
  /**
   * Resizes an image
   * @param dsize output image size; if it equals zero, it is computed as: dsize = Size(round(fx*src.cols)
   * @param fx scale factor along the horizontal axis; when it equals 0, it is computed as
   * @param fy scale factor along the vertical axis; when it equals 0, it is computed as
   * @param interpolation interpolation method
   */
  resize(dsize: Size, fx?: number, fy?: number, interpolation?: InterpolationFlags): Mat;
  /**
   * removes several hyper-planes from bottom of the matrix (Mat.pop_back)
   * @param nElems N elems
   */
  popBack(nElems?: number): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: number): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Vec2b): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Vec3b): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Vec4b): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Vec6b): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Vec2w): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Vec3w): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Vec4w): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Vec6w): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Vec2s): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Vec3s): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Vec4s): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Vec6s): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Vec2i): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Vec3i): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Vec4i): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Vec6i): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Vec2f): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Vec3f): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Vec4f): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Vec6f): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Vec2d): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Vec3d): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Vec4d): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Vec6d): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Point): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Point2d): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Point2f): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Point3i): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Point3d): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Point3f): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Size): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Size2d): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Size2f): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Rect): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Rect2d): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param value Added element
   */
  pushBack(value: Rect2f): void;
  /**
   * Adds elements to the bottom of the matrix
   * @param m Added line(s)
   */
  pushBack(m: Mat): void;
  /**
   * Locates the matrix header within a parent matrix
   * @param wholeSize Output parameter that contains the size of the whole matrix containing *this as a part
   * @param ofs Output parameter that contains an offset of *this inside the whole matrix
   */
  locateROI(wholeSize: HostOut<Size>, ofs: HostOut<Point>): void;
  /**
   * Adjusts a submatrix size and position within the parent matrix
   * @param dtop Shift of the top submatrix boundary upwards
   * @param dbottom Shift of the bottom submatrix boundary downwards
   * @param dleft Shift of the left submatrix boundary to the left
   * @param dright Shift of the right submatrix boundary to the right
   */
  adjustROI(dtop: number, dbottom: number, dleft: number, dright: number): Mat;
  /**
   * Extracts a rectangular submatrix
   * @param rowStart Start row index
   * @param rowEnd End row index
   * @param colStart Start column index
   * @param colEnd End column index
   */
  subMat(rowStart: number, rowEnd: number, colStart: number, colEnd: number): Mat;
  /**
   * Extracts a rectangular submatrix
   * @param rowRange Start and end row of the extracted submatrix
   * @param colRange Start and end column of the extracted submatrix
   */
  subMat(rowRange: Range, colRange: Range): Mat;
  /**
   * Extracts a rectangular submatrix
   * @param roi Extracted submatrix specified as a rectangle
   */
  subMat(roi: Rect): Mat;
  /**
   * Extracts a rectangular submatrix
   * @param ranges Array of selected ranges along each array dimension
   */
  subMat(...ranges: Range[]): Mat;
  /**
   * Extracts a rectangular submatrix
   * @param ranges Array of selected ranges along each array dimension
   */
  subMat(ranges: ClrArray<Range>): Mat;
  /** Reports whether the matrix is continuous or not */
  isContinuous(): boolean;
  /** Returns whether this matrix is a part of other matrix or not */
  isSubmatrix(): boolean;
  /** Returns the matrix element size in bytes */
  elemSize(): number;
  /** Returns the size of each matrix element channel in bytes */
  elemSize1(): number;
  /** Returns the type of a matrix element */
  type(): MatType;
  /** Returns the depth of a matrix element */
  depth(): number;
  /** Returns the number of matrix channels */
  channels(): number;
  /**
   * Returns a normalized step
   * @param i Index
   */
  step1(i?: number): number;
  /** Returns true if the array has no elements */
  empty(): boolean;
  /** Returns the total number of array elements */
  total(): number;
  /**
   * Returns the total number of array elements
   * @param startDim Start dim
   * @param endDim End dim
   */
  total(startDim: number, endDim?: number): number;
  /**
   * @param elemChannels Number of channels or number of columns the matrix should have
   * @param depth The depth the matrix should have
   * @param requireContinuous Set it to true to require the matrix to be continuous
   */
  checkVector(elemChannels: number, depth?: number, requireContinuous?: boolean): number;
  /** Returns a matrix size */
  size(): Size;
  /**
   * Returns a matrix size
   * @param dim Dim
   */
  size(dim: number): number;
  /** Returns number of bytes each matrix row occupies */
  step(): number;
  /**
   * Returns number of bytes each matrix row occupies
   * @param i Index
   */
  step(i: number): number;
  /** Returns a string that represents this Mat */
  toString(): string;
  /**
   * Returns a string that represents each element value of Mat
   * @param format Format
   */
  dump(format?: FormatType): string;
  /** Makes a Mat that have the same size, depth and channels as this image */
  emptyClone(): Mat;
  /**
   * Gets a type-specific indexer
   * @param type Target host type
   */
  getGenericIndexer<T>(type: HostType<T>): Mat_Indexer<T>;
  /**
   * Gets a type-specific unsafe indexer
   * @param type Target host type
   */
  getUnsafeGenericIndexer<T>(type: HostType<T>): Mat_UnsafeIndexer<T>;
  /**
   * Returns a value to the specified array element
   * @param type Target host type
   * @param i0 Index along the dimension 0
   */
  get<T>(type: HostType<T>, i0: number): T;
  /**
   * Returns a value to the specified array element
   * @param type Target host type
   * @param i0 Index along the dimension 0
   * @param i1 Index along the dimension 1
   */
  get<T>(type: HostType<T>, i0: number, i1: number): T;
  /**
   * Returns a value to the specified array element
   * @param type Target host type
   * @param i0 Index along the dimension 0
   * @param i1 Index along the dimension 1
   * @param i2 Index along the dimension 2
   */
  get<T>(type: HostType<T>, i0: number, i1: number, i2: number): T;
  /**
   * Returns a value to the specified array element
   * @param type Target host type
   * @param idx Array of Mat::dims indices
   */
  get<T>(type: HostType<T>, ...idx: number[]): T;
  /**
   * Returns a value to the specified array element
   * @param type Target host type
   * @param idx Array of Mat::dims indices
   */
  get<T>(type: HostType<T>, idx: ClrArray<number>): T;
  /**
   * Returns a value to the specified array element
   * @param type Target host type
   * @param i0 Index along the dimension 0
   */
  at<T>(type: HostType<T>, i0: number): T;
  /**
   * Returns a value to the specified array element
   * @param type Target host type
   * @param i0 Index along the dimension 0
   * @param i1 Index along the dimension 1
   */
  at<T>(type: HostType<T>, i0: number, i1: number): T;
  /**
   * Returns a value to the specified array element
   * @param type Target host type
   * @param i0 Index along the dimension 0
   * @param i1 Index along the dimension 1
   * @param i2 Index along the dimension 2
   */
  at<T>(type: HostType<T>, i0: number, i1: number, i2: number): T;
  /**
   * Returns a value to the specified array element
   * @param type Target host type
   * @param idx Array of Mat::dims indices
   */
  at<T>(type: HostType<T>, ...idx: number[]): T;
  /**
   * Returns a value to the specified array element
   * @param type Target host type
   * @param idx Array of Mat::dims indices
   */
  at<T>(type: HostType<T>, idx: ClrArray<number>): T;
  /**
   * Set a value to the specified array element
   * @param i0 Index along the dimension 0
   * @param value Value
   */
  set<T>(i0: number, value: T): void;
  /**
   * Set a value to the specified array element
   * @param type Target host type
   * @param i0 Index along the dimension 0
   * @param value Value
   */
  set<T>(type: HostType<T>, i0: number, value: T): void;
  /**
   * Set a value to the specified array element
   * @param i0 Index along the dimension 0
   * @param i1 Index along the dimension 1
   * @param value Value
   */
  set<T>(i0: number, i1: number, value: T): void;
  /**
   * Set a value to the specified array element
   * @param type Target host type
   * @param i0 Index along the dimension 0
   * @param i1 Index along the dimension 1
   * @param value Value
   */
  set<T>(type: HostType<T>, i0: number, i1: number, value: T): void;
  /**
   * Set a value to the specified array element
   * @param i0 Index along the dimension 0
   * @param i1 Index along the dimension 1
   * @param i2 Index along the dimension 2
   * @param value Value
   */
  set<T>(i0: number, i1: number, i2: number, value: T): void;
  /**
   * Set a value to the specified array element
   * @param type Target host type
   * @param i0 Index along the dimension 0
   * @param i1 Index along the dimension 1
   * @param i2 Index along the dimension 2
   * @param value Value
   */
  set<T>(type: HostType<T>, i0: number, i1: number, i2: number, value: T): void;
  /**
   * Set a value to the specified array element
   * @param idx Array of Mat::dims indices
   * @param value Value
   */
  set<T>(idx: ClrArray<number>, value: T): void;
  /**
   * Set a value to the specified array element
   * @param type Target host type
   * @param idx Array of Mat::dims indices
   * @param value Value
   */
  set<T>(type: HostType<T>, idx: ClrArray<number>, value: T): void;
  /**
   * Get the data of this matrix as array
   * @param data Primitive or Vec array to be copied
   */
  getArray<T>(data: HostOut<ClrArray<T>>): boolean;
  /**
   * Get the data of this matrix as array
   * @param type Target host type
   * @param data Primitive or Vec array to be copied
   */
  getArray<T>(type: HostType<T>, data: HostOut<ClrArray<T>>): boolean;
  /**
   * Get the data of this matrix as array
   * @param data Primitive or Vec array to be copied
   */
  getRectangularArray<T>(data: HostOut<ClrArray2D<T>>): boolean;
  /**
   * Get the data of this matrix as array
   * @param type Target host type
   * @param data Primitive or Vec array to be copied
   */
  getRectangularArray<T>(type: HostType<T>, data: HostOut<ClrArray2D<T>>): boolean;
  /**
   * Set the specified array data to this matrix
   * @param data Primitive or Vec array to be copied
   */
  setArray<T>(...data: T[]): boolean;
  /**
   * Set the specified array data to this matrix
   * @param data Primitive or Vec array to be copied
   */
  setArray<T>(data: ClrArray<T>): boolean;
  /**
   * Set the specified array data to this matrix
   * @param type Target host type
   * @param data Primitive or Vec array to be copied
   */
  setArray<T>(type: HostType<T>, ...data: T[]): boolean;
  /**
   * Set the specified array data to this matrix
   * @param type Target host type
   * @param data Primitive or Vec array to be copied
   */
  setArray<T>(type: HostType<T>, data: ClrArray<T>): boolean;
  /**
   * Set the specified array data to this matrix
   * @param data Primitive or Vec array to be copied
   */
  setRectangularArray<T>(data: ClrArray2D<T>): boolean;
  /**
   * Set the specified array data to this matrix
   * @param type Target host type
   * @param data Primitive or Vec array to be copied
   */
  setRectangularArray<T>(type: HostType<T>, data: ClrArray2D<T>): boolean;
  /**
   * Encodes an image into a memory buffer
   * @param ext Encodes an image into a memory buffer
   * @param prms Format-specific parameters
   */
  toBytes(ext?: string, prms?: ClrArray<number> | null): ClrArray<number>;
  /**
   * Encodes an image into a memory buffer
   * @param ext Encodes an image into a memory buffer
   * @param prms Format-specific parameters
   */
  toBytes(ext?: string, ...prms: ImageEncodingParam[]): ClrArray<number>;
  /**
   * Encodes an image into a memory buffer
   * @param ext Encodes an image into a memory buffer
   * @param prms Format-specific parameters
   */
  toBytes(ext: string, prms: ClrArray<ImageEncodingParam>): ClrArray<number>;
  /**
   * Converts Mat to System.IO.MemoryStream
   * @param ext File extension
   * @param prms Additional parameters
   */
  toMemoryStream(ext?: string, ...prms: ImageEncodingParam[]): ClrMemoryStream;
  /**
   * Converts Mat to System.IO.MemoryStream
   * @param ext File extension
   * @param prms Additional parameters
   */
  toMemoryStream(ext: string, prms: ClrArray<ImageEncodingParam>): ClrMemoryStream;
  /**
   * Writes image data encoded from this Mat to System.IO.Stream
   * @param stream Data stream
   * @param ext File extension
   * @param prms Additional parameters
   */
  writeToStream(stream: ClrStream, ext?: string, ...prms: ImageEncodingParam[]): void;
  /**
   * Writes image data encoded from this Mat to System.IO.Stream
   * @param stream Data stream
   * @param ext File extension
   * @param prms Additional parameters
   */
  writeToStream(stream: ClrStream, ext: string, prms: ClrArray<ImageEncodingParam>): void;
  /**
   * @param n Count
   */
  alignment(n?: number): Mat;
  /**
   * Creates type-specific Mat instance from this
   * @param type Target host type
   */
  cast<TMat>(type: HostType<TMat>): TMat;
  /** Computes absolute value of each matrix element */
  abs(): MatExpr;
  /**
   * Scales, computes absolute values and converts the result to 8-bit
   * @param alpha The optional scale factor
   * @param beta The optional delta added to the scaled values
   */
  convertScaleAbs(alpha?: number, beta?: number): Mat;
  /**
   * transforms array of numbers using a lookup table: dst(i)=lut(src(i))
   * @param lut Look-up table of 256 elements
   */
  lut(lut: InputArrayLike): Mat;
  /**
   * transforms array of numbers using a lookup table: dst(i)=lut(src(i))
   * @param lut Look-up table of 256 elements
   */
  lut(lut: ClrArray<number>): Mat;
  /** computes sum of array elements */
  sum(): Scalar;
  /** computes the number of nonzero array elements */
  countNonZero(): number;
  /** returns the list of locations of non-zero pixels */
  findNonZero(): Mat;
  /**
   * computes mean value of selected array elements
   * @param mask The optional operation mask
   */
  mean(mask?: InputArrayLike | null): Scalar;
  /**
   * computes mean value and standard deviation of all or selected array elements
   * @param mean The output parameter: computed mean value
   * @param stddev The output parameter: computed standard deviation
   * @param mask The optional operation mask
   */
  meanStdDev(mean: OutputArrayLike, stddev: OutputArrayLike, mask?: InputArrayLike | null): void;
  /**
   * computes norm of the selected array part
   * @param normType Type of the norm
   * @param mask The optional operation mask
   */
  norm(normType?: NormTypes, mask?: InputArrayLike | null): number;
  /**
   * scales and shifts array elements so that either the specified norm (alpha) or the minimum (alpha) and maximum
   * @param alpha The norm value to normalize to or the lower range boundary in the case of range
   * @param beta The upper range boundary in the case of range normalization
   * @param normType The normalization type
   * @param dtype When the parameter is negative, the destination array will have the same type as src
   * @param mask The optional operation mask
   */
  normalize(
    alpha?: number,
    beta?: number,
    normType?: NormTypes,
    dtype?: number,
    mask?: InputArrayLike | null
  ): Mat;
  /**
   * finds global minimum and maximum array elements and returns their values and their locations
   * @param minVal Pointer to returned minimum value
   * @param maxVal Pointer to returned maximum value
   */
  minMaxLoc(minVal: HostOut<number>, maxVal: HostOut<number>): void;
  /**
   * finds global minimum and maximum array elements and returns their values and their locations
   * @param minLoc Pointer to returned minimum location
   * @param maxLoc Pointer to returned maximum location
   */
  minMaxLoc(minLoc: HostOut<Point>, maxLoc: HostOut<Point>): void;
  /**
   * finds global minimum and maximum array elements and returns their values and their locations
   * @param minVal Pointer to returned minimum value
   * @param maxVal Pointer to returned maximum value
   * @param minLoc Pointer to returned minimum location
   * @param maxLoc Pointer to returned maximum location
   * @param mask The optional mask used to select a sub-array
   */
  minMaxLoc(
    minVal: HostOut<number>,
    maxVal: HostOut<number>,
    minLoc: HostOut<Point>,
    maxLoc: HostOut<Point>,
    mask?: InputArrayLike | null
  ): void;
  /**
   * finds global minimum and maximum array elements and returns their values and their locations
   * @param minVal Pointer to returned minimum value
   * @param maxVal Pointer to returned maximum value
   */
  minMaxIdx(minVal: HostOut<number>, maxVal: HostOut<number>): void;
  /**
   * finds global minimum and maximum array elements and returns their values and their locations
   * @param minIdx Min idx
   * @param maxIdx Max idx
   */
  minMaxIdx(minIdx: ClrArray<number>, maxIdx: ClrArray<number>): void;
  /**
   * finds global minimum and maximum array elements and returns their values and their locations
   * @param minVal Pointer to returned minimum value
   * @param maxVal Pointer to returned maximum value
   * @param minIdx Min idx
   * @param maxIdx Max idx
   * @param mask Optional operation mask
   */
  minMaxIdx(
    minVal: HostOut<number>,
    maxVal: HostOut<number>,
    minIdx: ClrArray<number>,
    maxIdx: ClrArray<number>,
    mask?: InputArrayLike | null
  ): void;
  /**
   * transforms 2D matrix to 1D row or column vector by taking sum, minimum
   * @param dim The dimension index along which the matrix is reduced
   * @param rtype Rtype
   * @param dtype When it is negative, the destination vector will have the same type as the source matrix
   */
  reduce(dim: ReduceDimension, rtype: ReduceTypes, dtype: number): Mat;
  /** Copies each plane of a multi-channel array to a dedicated array */
  split(): ClrArray<Mat>;
  /**
   * extracts a single channel from src (coi is 0-based index)
   * @param coi Coi
   */
  extractChannel(coi: number): Mat;
  /**
   * inserts a single channel to dst (coi is 0-based index)
   * @param dst Destination array
   * @param coi Coi
   */
  insertChannel(dst: InputOutputArrayLike, coi: number): void;
  /**
   * reverses the order of the rows, columns or both in a matrix
   * @param flipCode Specifies how to flip the array: 0 means flipping around the x-axis, positive (e.g
   */
  flip(flipCode: FlipMode): Mat;
  /**
   * replicates the input matrix the specified number of times in the horizontal and/or vertical direction
   * @param ny How many times the src is repeated along the vertical axis
   * @param nx How many times the src is repeated along the horizontal axis
   */
  repeat(ny: number, nx: number): Mat;
  /**
   * Checks if array elements lie between the elements of two other arrays
   * @param lowerb inclusive lower boundary array or a scalar
   * @param upperb inclusive upper boundary array or a scalar
   */
  inRange(lowerb: InputArrayLike, upperb: InputArrayLike): Mat;
  /**
   * Checks if array elements lie between the elements of two other arrays
   * @param lowerb inclusive lower boundary array or a scalar
   * @param upperb inclusive upper boundary array or a scalar
   */
  inRange(lowerb: Scalar, upperb: Scalar): Mat;
  /** computes square root of each matrix element (dst = src**0.5) */
  sqrt(): Mat;
  /**
   * raises the input matrix elements to the specified power (b = a**power)
   * @param power The exponent of power
   */
  pow(power: number): Mat;
  /** computes exponent of each matrix element (dst = e**src) */
  exp(): Mat;
  /** computes natural logarithm of absolute value of each matrix element: dst = log(abs(src)) */
  log(): Mat;
  /**
   * checks that each matrix element is within the specified range
   * @param quiet The flag indicating whether the functions quietly return false when the array elements
   */
  checkRange(quiet?: boolean): boolean;
  /**
   * checks that each matrix element is within the specified range
   * @param quiet The flag indicating whether the functions quietly return false when the array elements
   * @param pos The optional output parameter, where the position of the first outlier is stored
   * @param minVal The inclusive lower boundary of valid values range
   * @param maxVal The exclusive upper boundary of valid values range
   */
  checkRange(quiet: boolean, pos: HostOut<Point>, minVal?: number, maxVal?: number): boolean;
  /**
   * converts NaN's to the given number
   * @param val Value
   */
  patchNaNs(val?: number): void;
  /**
   * multiplies matrix by its transposition from the left or from the right
   * @param aTa Specifies the multiplication ordering; see the description below
   * @param delta The optional delta matrix, subtracted from src before the multiplication
   * @param scale The optional scale factor for the matrix product
   * @param dtype When it’s negative, the destination matrix will have the same type as src
   */
  mulTransposed(aTa: boolean, delta?: InputArrayLike | null, scale?: number, dtype?: number): Mat;
  /** transposes the matrix */
  transpose(): Mat;
  /**
   * performs affine transformation of each element of multi-channel input matrix
   * @param m The transformation matrix
   */
  transform(m: InputArrayLike): Mat;
  /**
   * performs perspective transformation of each element of multi-channel input matrix
   * @param m 3x3 or 4x4 transformation matrix
   */
  perspectiveTransform(m: InputArrayLike): Mat;
  /**
   * extends the symmetrical matrix from the lower half or from the upper half
   * @param lowerToUpper If true, the lower half is copied to the upper half
   */
  completeSymm(lowerToUpper?: boolean): void;
  /**
   * initializes scaled identity matrix (not necessarily square)
   * @param s The value to assign to the diagonal elements
   */
  setIdentity(s?: Scalar | null): void;
  /** computes determinant of a square matrix */
  determinant(): number;
  /** computes trace of a matrix */
  trace(): Scalar;
  /**
   * sorts independently each matrix row or each matrix column
   * @param flags The operation flags, a combination of the SortFlag values
   */
  sort(flags: SortFlags): Mat;
  /**
   * sorts independently each matrix row or each matrix column
   * @param flags The operation flags, a combination of SortFlag values
   */
  sortIdx(flags: SortFlags): Mat;
  /**
   * Performs a forward Discrete Fourier transform of 1D or 2D floating-point array
   * @param flags Transformation flags, a combination of the DftFlag2 values
   * @param nonzeroRows When the parameter != 0, the function assumes that only the first nonzeroRows rows of
   */
  dft(flags?: DftFlags, nonzeroRows?: number): Mat;
  /**
   * Performs an inverse Discrete Fourier transform of 1D or 2D floating-point array
   * @param flags Transformation flags, a combination of the DftFlag2 values
   * @param nonzeroRows When the parameter != 0, the function assumes that only the first nonzeroRows rows of
   */
  idft(flags?: DftFlags, nonzeroRows?: number): Mat;
  /**
   * performs forward or inverse 1D or 2D Discrete Cosine Transformation
   * @param flags Transformation flags, a combination of DctFlag2 values
   */
  dct(flags?: DctFlags): Mat;
  /**
   * performs inverse 1D or 2D Discrete Cosine Transformation
   * @param flags Transformation flags, a combination of DctFlag2 values
   */
  idct(flags?: DctFlags): Mat;
  /**
   * fills array with uniformly-distributed random numbers from the range [low, high)
   * @param low The inclusive lower boundary of the generated random numbers
   * @param high The exclusive upper boundary of the generated random numbers
   */
  randu(low: InputArrayLike, high: InputArrayLike): void;
  /**
   * fills array with uniformly-distributed random numbers from the range [low, high)
   * @param low The inclusive lower boundary of the generated random numbers
   * @param high The exclusive upper boundary of the generated random numbers
   */
  randu(low: Scalar, high: Scalar): void;
  /**
   * fills array with normally-distributed random numbers with the specified mean and the standard deviation
   * @param mean The mean value (expectation) of the generated random numbers
   * @param stddev The standard deviation of the generated random numbers
   */
  randn(mean: InputArrayLike, stddev: InputArrayLike): void;
  /**
   * fills array with normally-distributed random numbers with the specified mean and the standard deviation
   * @param mean The mean value (expectation) of the generated random numbers
   * @param stddev The standard deviation of the generated random numbers
   */
  randn(mean: Scalar, stddev: Scalar): void;
  /**
   * shuffles the input array elements
   * @param iterFactor The scale factor that determines the number of random swap operations
   */
  randShuffle(iterFactor: number): void;
  /**
   * shuffles the input array elements
   * @param iterFactor The scale factor that determines the number of random swap operations
   * @param rng The optional random number generator used for shuffling
   */
  randShuffle(iterFactor: number, rng: HostRef<RNG>): void;
  /**
   * Draws a line segment connecting two points
   * @param pt1X First point's x-coordinate of the line segment
   * @param pt1Y First point's y-coordinate of the line segment
   * @param pt2X Second point's x-coordinate of the line segment
   * @param pt2Y Second point's y-coordinate of the line segment
   * @param color Line color
   * @param thickness Line thickness
   * @param lineType Type of the line
   * @param shift Number of fractional bits in the point coordinates
   */
  line(
    pt1X: number,
    pt1Y: number,
    pt2X: number,
    pt2Y: number,
    color: Scalar,
    thickness?: number,
    lineType?: LineTypes,
    shift?: number
  ): void;
  /**
   * Draws a line segment connecting two points
   * @param pt1 First point of the line segment
   * @param pt2 Second point of the line segment
   * @param color Line color
   * @param thickness Line thickness
   * @param lineType Type of the line
   * @param shift Number of fractional bits in the point coordinates
   */
  line(
    pt1: Point,
    pt2: Point,
    color: Scalar,
    thickness?: number,
    lineType?: LineTypes,
    shift?: number
  ): void;
  /**
   * Draws simple, thick or filled rectangle
   * @param pt1 One of the rectangle vertices
   * @param pt2 Opposite rectangle vertex
   * @param color Line color (RGB) or brightness (grayscale image)
   * @param thickness Thickness of lines that make up the rectangle
   * @param lineType Type of the line, see cvLine description
   * @param shift Number of fractional bits in the point coordinates
   */
  rectangle(
    pt1: Point,
    pt2: Point,
    color: Scalar,
    thickness?: number,
    lineType?: LineTypes,
    shift?: number
  ): void;
  /**
   * Draws simple, thick or filled rectangle
   * @param rect Rectangle
   * @param color Line color (RGB) or brightness (grayscale image)
   * @param thickness Thickness of lines that make up the rectangle
   * @param lineType Type of the line, see cvLine description
   * @param shift Number of fractional bits in the point coordinates
   */
  rectangle(
    rect: Rect,
    color: Scalar,
    thickness?: number,
    lineType?: LineTypes,
    shift?: number
  ): void;
  /**
   * Draws a circle
   * @param centerX X-coordinate of the center of the circle
   * @param centerY Y-coordinate of the center of the circle
   * @param radius Radius of the circle
   * @param color Circle color
   * @param thickness Thickness of the circle outline if positive
   * @param lineType Type of the circle boundary
   * @param shift Number of fractional bits in the center coordinates and radius value
   */
  circle(
    centerX: number,
    centerY: number,
    radius: number,
    color: Scalar,
    thickness?: number,
    lineType?: LineTypes,
    shift?: number
  ): void;
  /**
   * Draws a circle
   * @param center Center of the circle
   * @param radius Radius of the circle
   * @param color Circle color
   * @param thickness Thickness of the circle outline if positive
   * @param lineType Type of the circle boundary
   * @param shift Number of fractional bits in the center coordinates and radius value
   */
  circle(
    center: Point,
    radius: number,
    color: Scalar,
    thickness?: number,
    lineType?: LineTypes,
    shift?: number
  ): void;
  /**
   * Draws simple or thick elliptic arc or fills ellipse sector
   * @param center Center of the ellipse
   * @param axes Length of the ellipse axes
   * @param angle Rotation angle
   * @param startAngle Starting angle of the elliptic arc
   * @param endAngle Ending angle of the elliptic arc
   * @param color Ellipse color
   * @param thickness Thickness of the ellipse arc
   * @param lineType Type of the ellipse boundary
   * @param shift Number of fractional bits in the center coordinates and axes' values
   */
  ellipse(
    center: Point,
    axes: Size,
    angle: number,
    startAngle: number,
    endAngle: number,
    color: Scalar,
    thickness?: number,
    lineType?: LineTypes,
    shift?: number
  ): void;
  /**
   * Draws simple or thick elliptic arc or fills ellipse sector
   * @param box The enclosing box of the ellipse drawn
   * @param color Ellipse color
   * @param thickness Thickness of the ellipse boundary
   * @param lineType Type of the ellipse boundary
   */
  ellipse(box: RotatedRect, color: Scalar, thickness?: number, lineType?: LineTypes): void;
  /**
   * Draws a marker on a predefined position in an image
   * @param position The point where the crosshair is positioned
   * @param color Line color
   * @param markerType The specific type of marker you want to use
   * @param markerSize The length of the marker axis [default = 20 pixels]
   * @param thickness Line thickness
   * @param lineType Type of the line
   */
  drawMarker(
    position: Point,
    color: Scalar,
    markerType?: MarkerTypes,
    markerSize?: number,
    thickness?: number,
    lineType?: LineTypes
  ): void;
  /**
   * Fills a convex polygon
   * @param pts The polygon vertices
   * @param color Polygon color
   * @param lineType Type of the polygon boundaries
   * @param shift The number of fractional bits in the vertex coordinates
   */
  fillConvexPoly(
    pts: ClrEnumerable<Point>,
    color: Scalar,
    lineType?: LineTypes,
    shift?: number
  ): void;
  /**
   * Fills the area bounded by one or more polygons
   * @param pts Array of polygons, each represented as an array of points
   * @param color Polygon color
   * @param lineType Type of the polygon boundaries
   * @param shift The number of fractional bits in the vertex coordinates
   * @param offset Offset
   */
  fillPoly(
    pts: ClrEnumerable<ClrEnumerable<Point>>,
    color: Scalar,
    lineType?: LineTypes,
    shift?: number,
    offset?: Point | null
  ): void;
  /**
   * draws one or more polygonal curves
   * @param pts Pts
   * @param isClosed Is closed
   * @param color Color value
   * @param thickness Line thickness
   * @param lineType Line type
   * @param shift Number of fractional bits
   */
  polylines(
    pts: ClrEnumerable<ClrEnumerable<Point>>,
    isClosed: boolean,
    color: Scalar,
    thickness?: number,
    lineType?: LineTypes,
    shift?: number
  ): void;
  /**
   * renders text string in the image
   * @param text Text
   * @param org Org
   * @param fontFace Font face
   * @param fontScale Font scale
   * @param color Color value
   * @param thickness Line thickness
   * @param lineType Line type
   * @param bottomLeftOrigin Bottom left origin
   */
  putText(
    text: string,
    org: Point,
    fontFace: HersheyFonts,
    fontScale: number,
    color: Scalar,
    thickness?: number,
    lineType?: LineTypes,
    bottomLeftOrigin?: boolean
  ): void;
  /**
   * Encodes an image into a memory buffer
   * @param ext Encodes an image into a memory buffer
   * @param prms Format-specific parameters
   */
  imEncode(ext?: string, prms?: ClrArray<number> | null): ClrArray<number>;
  /**
   * Encodes an image into a memory buffer
   * @param ext Encodes an image into a memory buffer
   * @param prms Format-specific parameters
   */
  imEncode(ext?: string, ...prms: ImageEncodingParam[]): ClrArray<number>;
  /**
   * Encodes an image into a memory buffer
   * @param ext Encodes an image into a memory buffer
   * @param prms Format-specific parameters
   */
  imEncode(ext: string, prms: ClrArray<ImageEncodingParam>): ClrArray<number>;
  /**
   * Saves an image to a specified file
   * @param fileName File path
   * @param prms Additional parameters
   */
  imWrite(fileName: string, prms?: ClrArray<number> | null): boolean;
  /**
   * Saves an image to a specified file
   * @param fileName File path
   * @param prms Additional parameters
   */
  imWrite(fileName: string, ...prms: ImageEncodingParam[]): boolean;
  /**
   * Saves an image to a specified file
   * @param fileName File path
   * @param prms Additional parameters
   */
  imWrite(fileName: string, prms: ClrArray<ImageEncodingParam>): boolean;
  /**
   * Saves an image to a specified file
   * @param fileName File path
   * @param prms Additional parameters
   */
  saveImage(fileName: string, prms?: ClrArray<number> | null): boolean;
  /**
   * Saves an image to a specified file
   * @param fileName File path
   * @param prms Additional parameters
   */
  saveImage(fileName: string, ...prms: ImageEncodingParam[]): boolean;
  /**
   * Saves an image to a specified file
   * @param fileName File path
   * @param prms Additional parameters
   */
  saveImage(fileName: string, prms: ClrArray<ImageEncodingParam>): boolean;
  /**
   * Forms a border around the image
   * @param top Specify how much pixels in each direction from the source image rectangle one needs
   * @param bottom Specify how much pixels in each direction from the source image rectangle one needs
   * @param left Specify how much pixels in each direction from the source image rectangle one needs
   * @param right Specify how much pixels in each direction from the source image rectangle one needs
   * @param borderType The border type
   * @param value The border value if borderType == Constant
   */
  copyMakeBorder(
    top: number,
    bottom: number,
    left: number,
    right: number,
    borderType: BorderTypes,
    value?: Scalar | null
  ): Mat;
  /**
   * Smoothes image using median filter
   * @param ksize The aperture linear size
   */
  medianBlur(ksize: number): Mat;
  /**
   * Blurs an image using a Gaussian filter
   * @param ksize Gaussian kernel size
   * @param sigmaX Gaussian kernel standard deviation in X direction
   * @param sigmaY Gaussian kernel standard deviation in Y direction; if sigmaY is zero
   * @param borderType pixel extrapolation method
   */
  gaussianBlur(ksize: Size, sigmaX: number, sigmaY?: number, borderType?: BorderTypes): Mat;
  /**
   * Applies bilateral filter to the image The source image must be a 8-bit or floating-point
   * @param d The diameter of each pixel neighborhood, that is used during filtering
   * @param sigmaColor Filter sigma in the color space
   * @param sigmaSpace Filter sigma in the coordinate space
   * @param borderType Pixel extrapolation method
   */
  bilateralFilter(d: number, sigmaColor: number, sigmaSpace: number, borderType?: BorderTypes): Mat;
  /**
   * Smoothes image using box filter
   * @param ddepth Ddepth
   * @param ksize The smoothing kernel size
   * @param anchor The anchor point
   * @param normalize Indicates, whether the kernel is normalized by its area or not
   * @param borderType The border mode used to extrapolate pixels outside of the image
   */
  boxFilter(
    ddepth: MatTypeLike,
    ksize: Size,
    anchor?: Point | null,
    normalize?: boolean,
    borderType?: BorderTypes
  ): Mat;
  /**
   * Smoothes image using normalized box filter
   * @param ksize The smoothing kernel size
   * @param anchor The anchor point
   * @param borderType The border mode used to extrapolate pixels outside of the image
   */
  blur(ksize: Size, anchor?: Point | null, borderType?: BorderTypes): Mat;
  /**
   * Convolves an image with the kernel
   * @param ddepth The desired depth of the destination image
   * @param kernel Convolution kernel (or rather a correlation kernel)
   * @param anchor The anchor of the kernel that indicates the relative position of a filtered point within
   * @param delta The optional value added to the filtered pixels before storing them in dst
   * @param borderType The pixel extrapolation method
   */
  filter2D(
    ddepth: MatTypeLike,
    kernel: InputArrayLike,
    anchor?: Point | null,
    delta?: number,
    borderType?: BorderTypes
  ): Mat;
  /**
   * Applies separable linear filter to an image
   * @param ddepth The destination image depth
   * @param kernelX The coefficients for filtering each row
   * @param kernelY The coefficients for filtering each column
   * @param anchor The anchor position within the kernel; The default value (-1
   * @param delta The value added to the filtered results before storing them
   * @param borderType The pixel extrapolation method
   */
  sepFilter2D(
    ddepth: MatTypeLike,
    kernelX: InputArrayLike,
    kernelY: InputArrayLike,
    anchor?: Point | null,
    delta?: number,
    borderType?: BorderTypes
  ): Mat;
  /**
   * Calculates the first, second, third or mixed image derivatives using an extended Sobel operator
   * @param ddepth The destination image depth
   * @param xorder Order of the derivative x
   * @param yorder Order of the derivative y
   * @param ksize Size of the extended Sobel kernel, must be 1, 3, 5 or 7
   * @param scale The optional scale factor for the computed derivative values (by default
   * @param delta The optional delta value, added to the results prior to storing them in dst
   * @param borderType The pixel extrapolation method
   */
  sobel(
    ddepth: MatTypeLike,
    xorder: number,
    yorder: number,
    ksize?: number,
    scale?: number,
    delta?: number,
    borderType?: BorderTypes
  ): Mat;
  /**
   * Calculates the first x- or y- image derivative using Scharr operator
   * @param ddepth The destination image depth
   * @param xorder Order of the derivative x
   * @param yorder Order of the derivative y
   * @param scale The optional scale factor for the computed derivative values (by default
   * @param delta The optional delta value, added to the results prior to storing them in dst
   * @param borderType The pixel extrapolation method
   */
  scharr(
    ddepth: MatTypeLike,
    xorder: number,
    yorder: number,
    scale?: number,
    delta?: number,
    borderType?: BorderTypes
  ): Mat;
  /**
   * Calculates the Laplacian of an image
   * @param ddepth The desired depth of the destination image
   * @param ksize The aperture size used to compute the second-derivative filters
   * @param scale The optional scale factor for the computed Laplacian values (by default
   * @param delta The optional delta value, added to the results prior to storing them in dst
   * @param borderType The pixel extrapolation method
   */
  laplacian(
    ddepth: MatTypeLike,
    ksize?: number,
    scale?: number,
    delta?: number,
    borderType?: BorderTypes
  ): Mat;
  /**
   * Finds edges in an image using Canny algorithm
   * @param threshold1 The first threshold for the hysteresis procedure
   * @param threshold2 The second threshold for the hysteresis procedure
   * @param apertureSize Aperture size for the Sobel operator [By default this is ApertureSize.Size3]
   * @param l2gradient Indicates, whether the more accurate L2 norm should be used to compute the image gradient
   */
  canny(threshold1: number, threshold2: number, apertureSize?: number, l2gradient?: boolean): Mat;
  /**
   * computes both eigenvalues and the eigenvectors of 2x2 derivative covariation matrix at each pixel
   * @param blockSize Block size
   * @param ksize Kernel size
   * @param borderType Pixel extrapolation method
   */
  cornerEigenValsAndVecs(blockSize: number, ksize: number, borderType?: BorderTypes): Mat;
  /**
   * computes another complex cornerness criteria at each pixel
   * @param ksize Kernel size
   * @param borderType Pixel extrapolation method
   */
  preCornerDetect(ksize: number, borderType?: BorderTypes): Mat;
  /**
   * adjusts the corner locations with sub-pixel accuracy to maximize the certain cornerness criteria
   * @param inputCorners Initial coordinates of the input corners and refined coordinates provided for output
   * @param winSize Half of the side length of the search window
   * @param zeroZone Half of the size of the dead region in the middle of the search zone over which
   * @param criteria Criteria for termination of the iterative process of corner refinement
   */
  cornerSubPix(
    inputCorners: ClrEnumerable<Point2f>,
    winSize: Size,
    zeroZone: Size,
    criteria: TermCriteria
  ): ClrArray<Point2f>;
  /**
   * Finds the strong enough corners where the cornerMinEigenVal() or cornerHarris() report the local maxima
   * @param maxCorners Maximum number of corners to return
   * @param qualityLevel Parameter characterizing the minimal accepted quality of image corners
   * @param minDistance Minimum possible Euclidean distance between the returned corners
   * @param mask Optional region of interest
   * @param blockSize Size of an average block for computing a derivative covariation matrix over each pixel
   * @param useHarrisDetector Parameter indicating whether to use a Harris detector
   * @param k Free parameter of the Harris detector
   */
  goodFeaturesToTrack(
    maxCorners: number,
    qualityLevel: number,
    minDistance: number,
    mask: InputArrayLike,
    blockSize: number,
    useHarrisDetector: boolean,
    k: number
  ): ClrArray<Point2f>;
  /**
   * Finds lines in a binary image using standard Hough transform
   * @param rho Distance resolution of the accumulator in pixels
   * @param theta Angle resolution of the accumulator in radians
   * @param threshold The accumulator threshold parameter
   * @param srn For the multi-scale Hough transform it is the divisor for the distance resolution rho
   * @param stn For the multi-scale Hough transform it is the divisor for the distance resolution theta
   */
  houghLines(
    rho: number,
    theta: number,
    threshold: number,
    srn?: number,
    stn?: number
  ): ClrArray<LineSegmentPolar>;
  /**
   * Finds lines segments in a binary image using probabilistic Hough transform
   * @param rho Distance resolution of the accumulator in pixels
   * @param theta Angle resolution of the accumulator in radians
   * @param threshold The accumulator threshold parameter
   * @param minLineLength The minimum line length
   * @param maxLineGap The maximum allowed gap between points on the same line to link them
   */
  houghLinesP(
    rho: number,
    theta: number,
    threshold: number,
    minLineLength?: number,
    maxLineGap?: number
  ): ClrArray<LineSegmentPoint>;
  /**
   * Finds circles in a grayscale image using a Hough transform
   * @param method The available methods are HoughMethods.Gradient and HoughMethods.GradientAlt
   * @param dp The inverse ratio of the accumulator resolution to the image resolution
   * @param minDist Minimum distance between the centers of the detected circles
   * @param param1 The first method-specific parameter
   * @param param2 The second method-specific parameter
   * @param minRadius Minimum circle radius
   * @param maxRadius Maximum circle radius
   */
  houghCircles(
    method: HoughModes,
    dp: number,
    minDist: number,
    param1?: number,
    param2?: number,
    minRadius?: number,
    maxRadius?: number
  ): ClrArray<CircleSegment>;
  /**
   * Dilates an image by using a specific structuring element
   * @param element The structuring element used for dilation
   * @param anchor Position of the anchor within the element
   * @param iterations The number of times dilation is applied
   * @param borderType The pixel extrapolation method
   * @param borderValue The border value in case of a constant border
   */
  dilate(
    element: InputArrayLike | null,
    anchor?: Point | null,
    iterations?: number,
    borderType?: BorderTypes,
    borderValue?: Scalar | null
  ): Mat;
  /**
   * Erodes an image by using a specific structuring element
   * @param element The structuring element used for dilation
   * @param anchor Position of the anchor within the element
   * @param iterations The number of times erosion is applied
   * @param borderType The pixel extrapolation method
   * @param borderValue The border value in case of a constant border
   */
  erode(
    element: InputArrayLike | null,
    anchor?: Point | null,
    iterations?: number,
    borderType?: BorderTypes,
    borderValue?: Scalar | null
  ): Mat;
  /**
   * Performs advanced morphological transformations
   * @param op Type of morphological operation
   * @param element Structuring element
   * @param anchor Position of the anchor within the element
   * @param iterations Number of times erosion and dilation are applied
   * @param borderType The pixel extrapolation method
   * @param borderValue The border value in case of a constant border
   */
  morphologyEx(
    op: MorphTypes,
    element: InputArrayLike | null,
    anchor?: Point | null,
    iterations?: number,
    borderType?: BorderTypes,
    borderValue?: Scalar | null
  ): Mat;
  /**
   * Applies an affine transformation to an image
   * @param m 2x3 transformation matrix
   * @param dsize size of the output image
   * @param flags combination of interpolation methods and the optional flag WARP_INVERSE_MAP that means
   * @param borderMode pixel extrapolation method; when borderMode=BORDER_TRANSPARENT
   * @param borderValue value used in case of a constant border; by default, it is 0
   */
  warpAffine(
    m: InputArrayLike,
    dsize: Size,
    flags?: InterpolationFlags,
    borderMode?: BorderTypes,
    borderValue?: Scalar | null
  ): Mat;
  /**
   * Applies a perspective transformation to an image
   * @param m 3x3 transformation matrix
   * @param dsize size of the output image
   * @param flags combination of interpolation methods
   * @param borderMode pixel extrapolation method (BORDER_CONSTANT or BORDER_REPLICATE)
   * @param borderValue value used in case of a constant border; by default, it equals 0
   */
  warpPerspective(
    m: Mat,
    dsize: Size,
    flags?: InterpolationFlags,
    borderMode?: BorderTypes,
    borderValue?: Scalar | null
  ): Mat;
  /**
   * Applies a generic geometrical transformation to an image
   * @param map1 The first map of either (x,y) points or just x values having the type CV_16SC2, CV_32FC1
   * @param map2 The second map of y values having the type CV_16UC1, CV_32FC1, or none
   * @param interpolation Interpolation method
   * @param borderMode Pixel extrapolation method
   * @param borderValue Value used in case of a constant border
   */
  remap(
    map1: InputArrayLike,
    map2: InputArrayLike,
    interpolation?: InterpolationFlags,
    borderMode?: BorderTypes,
    borderValue?: Scalar | null
  ): Mat;
  /** Inverts an affine transformation */
  invertAffineTransform(): Mat;
  /**
   * Retrieves a pixel rectangle from an image with sub-pixel accuracy
   * @param patchSize Size of the extracted patch
   * @param center Floating point coordinates of the center of the extracted rectangle within the source
   * @param patchType Depth of the extracted pixels
   */
  getRectSubPix(patchSize: Size, center: Point2f, patchType?: number): Mat;
  /**
   * Adds an image to the accumulator
   * @param mask Optional operation mask
   */
  accumulate(mask: InputArrayLike): Mat;
  /**
   * Adds the square of a source image to the accumulator
   * @param mask Optional operation mask
   */
  accumulateSquare(mask: InputArrayLike): Mat;
  /**
   * Computes a Hanning window coefficients in two dimensions
   * @param winSize The window size specifications
   * @param type Created array type
   */
  createHanningWindow(winSize: Size, type: MatTypeLike): void;
  /**
   * Applies a fixed-level threshold to each array element
   * @param thresh threshold value
   * @param maxval maximum value to use with the THRESH_BINARY and THRESH_BINARY_INV thresholding types
   * @param type thresholding type (see the details below)
   */
  threshold(thresh: number, maxval: number, type: ThresholdTypes): Mat;
  /**
   * Applies an adaptive threshold to an array
   * @param maxValue Non-zero value assigned to the pixels for which the condition is satisfied
   * @param adaptiveMethod Adaptive thresholding algorithm to use
   * @param thresholdType Thresholding type that must be either THRESH_BINARY or THRESH_BINARY_INV
   * @param blockSize Size of a pixel neighborhood that is used to calculate a threshold value for the pixel: 3
   * @param c Constant subtracted from the mean or weighted mean (see the details below)
   */
  adaptiveThreshold(
    maxValue: number,
    adaptiveMethod: AdaptiveThresholdTypes,
    thresholdType: ThresholdTypes,
    blockSize: number,
    c: number
  ): Mat;
  /**
   * Blurs an image and downsamples it
   * @param dstSize size of the output image; by default, it is computed as Size((src.cols+1)/2
   * @param borderType Pixel extrapolation method
   */
  pyrDown(dstSize?: Size | null, borderType?: BorderTypes): Mat;
  /**
   * Upsamples an image and then blurs it
   * @param dstSize size of the output image; by default, it is computed as Size(src.cols*2, (src.rows*2)
   * @param borderType Pixel extrapolation method
   */
  pyrUp(dstSize?: Size | null, borderType?: BorderTypes): Mat;
  /**
   * Upsamples an image and then blurs it
   * @param maxlevel Maxlevel
   * @param borderType Pixel extrapolation method
   */
  buildPyramid(maxlevel: number, borderType?: BorderTypes): ClrEnumerable<Mat>;
  /**
   * corrects lens distortion for the given camera matrix and distortion coefficients
   * @param cameraMatrix Input camera matrix
   * @param distCoeffs Input vector of distortion coefficients (k_1, k_2, p_1, p_2[, k_3[, k_4, k_5, k_6]]) of 4
   * @param newCameraMatrix Camera matrix of the distorted image
   */
  undistort(
    cameraMatrix: InputArrayLike,
    distCoeffs: InputArrayLike,
    newCameraMatrix?: InputArrayLike | null
  ): Mat;
  /**
   * returns the default new camera matrix
   * @param imgSize Camera view image size in pixels
   * @param centerPrincipalPoint Location of the principal point in the new camera matrix
   */
  getDefaultNewCameraMatrix(imgSize?: Size | null, centerPrincipalPoint?: boolean): Mat;
  /**
   * Computes the ideal point coordinates from the observed point coordinates
   * @param cameraMatrix Camera matrix
   * @param distCoeffs Input vector of distortion coefficients (k_1, k_2, p_1, p_2[, k_3[, k_4, k_5, k_6]]) of 4
   * @param r Rectification transformation in the object space (3x3 matrix)
   * @param p New camera matrix (3x3) or new projection matrix (3x4)
   */
  undistortPoints(
    cameraMatrix: InputArrayLike,
    distCoeffs: InputArrayLike,
    r?: InputArrayLike | null,
    p?: InputArrayLike | null
  ): Mat;
  /** Normalizes the grayscale image brightness and contrast by normalizing its histogram */
  equalizeHist(): Mat;
  /**
   * Performs a marker-based image segmentation using the watershed algorithm
   * @param markers Input/output 32-bit single-channel image (map) of markers
   */
  watershed(markers: InputOutputArrayLike): void;
  /**
   * Performs initial step of meanshift segmentation of an image
   * @param sp The spatial window radius
   * @param sr The color window radius
   * @param maxLevel Maximum level of the pyramid for the segmentation
   * @param termcrit Termination criteria: when to stop meanshift iterations
   */
  pyrMeanShiftFiltering(
    sp: number,
    sr: number,
    maxLevel?: number,
    termcrit?: TermCriteria | null
  ): Mat;
  /**
   * Segments the image using GrabCut algorithm
   * @param mask Input/output 8-bit single-channel mask
   * @param rect ROI containing a segmented object
   * @param bgdModel Temporary array for the background model
   * @param fgdModel Temporary arrays for the foreground model
   * @param iterCount Number of iterations the algorithm should make before returning the result
   * @param mode Operation mode that could be one of GrabCutFlag value
   */
  grabCut(
    mask: InputOutputArrayLike,
    rect: Rect,
    bgdModel: InputOutputArrayLike,
    fgdModel: InputOutputArrayLike,
    iterCount: number,
    mode: GrabCutModes
  ): void;
  /**
   * Fills a connected component with the given color
   * @param seedPoint Starting point
   * @param newVal New value of the repainted domain pixels
   */
  floodFill(seedPoint: Point, newVal: Scalar): number;
  /**
   * Fills a connected component with the given color
   * @param seedPoint Starting point
   * @param newVal New value of the repainted domain pixels
   * @param rect Optional output parameter set by the function to the minimum bounding rectangle of
   * @param loDiff Maximal lower brightness/color difference between the currently observed pixel and one
   * @param upDiff Maximal upper brightness/color difference between the currently observed pixel and one
   * @param flags Operation flags
   */
  floodFill(
    seedPoint: Point,
    newVal: Scalar,
    rect: HostOut<Rect>,
    loDiff?: Scalar | null,
    upDiff?: Scalar | null,
    flags?: FloodFillFlags
  ): number;
  /**
   * Fills a connected component with the given color
   * @param mask (For the second function only) Operation mask that should be a single-channel 8-bit image
   * @param seedPoint Starting point
   * @param newVal New value of the repainted domain pixels
   */
  floodFill(mask: InputOutputArrayLike, seedPoint: Point, newVal: Scalar): number;
  /**
   * Fills a connected component with the given color
   * @param mask (For the second function only) Operation mask that should be a single-channel 8-bit image
   * @param seedPoint Starting point
   * @param newVal New value of the repainted domain pixels
   * @param rect Optional output parameter set by the function to the minimum bounding rectangle of
   * @param loDiff Maximal lower brightness/color difference between the currently observed pixel and one
   * @param upDiff Maximal upper brightness/color difference between the currently observed pixel and one
   * @param flags Operation flags
   */
  floodFill(
    mask: InputOutputArrayLike,
    seedPoint: Point,
    newVal: Scalar,
    rect: HostOut<Rect>,
    loDiff?: Scalar | null,
    upDiff?: Scalar | null,
    flags?: FloodFillFlags
  ): number;
  /**
   * Converts image from one color space to another
   * @param code The color space conversion code
   * @param dstCn The number of channels in the destination image; if the parameter is 0
   */
  cvtColor(code: ColorConversionCodes, dstCn?: number): Mat;
  /**
   * Calculates all of the moments up to the third order of a polygon or rasterized shape
   * @param binaryImage If it is true, then all the non-zero image pixels are treated as 1’s
   */
  moments(binaryImage?: boolean): Moments;
  /**
   * Computes the proximity map for the raster template and the image where the template is searched for The input
   * @param templ Searched template; must be not greater than the source image and have the same data type
   * @param method Specifies the comparison method
   * @param mask Mask of searched template
   */
  matchTemplate(
    templ: InputArrayLike,
    method: TemplateMatchModes,
    mask?: InputArrayLike | null
  ): Mat;
  /**
   * computes the connected components labeled image of boolean image
   * @param labels destination labeled image
   * @param connectivity 8 or 4 for 8-way or 4-way connectivity respectively
   */
  connectedComponents(labels: OutputArrayLike, connectivity?: PixelConnectivity): number;
  /**
   * computes the connected components labeled image of boolean image
   * @param labels destination labeled image
   * @param connectivity 8 or 4 for 8-way or 4-way connectivity respectively
   * @param ltype output image label type
   */
  connectedComponents(
    labels: OutputArrayLike,
    connectivity: PixelConnectivity,
    ltype: MatTypeLike
  ): number;
  /**
   * computes the connected components labeled image of boolean image
   * @param labels destination labeled rectangular array
   * @param connectivity 8 or 4 for 8-way or 4-way connectivity respectively
   */
  connectedComponents(labels: HostOut<ClrArray2D<number>>, connectivity: PixelConnectivity): number;
  /**
   * computes the connected components labeled image of boolean image
   * @param labels destination labeled image
   * @param stats statistics output for each label, including the background label
   * @param centroids floating point centroid (x,y) output for each label, including the background label
   * @param connectivity 8 or 4 for 8-way or 4-way connectivity respectively
   */
  connectedComponentsWithStats(
    labels: OutputArrayLike,
    stats: OutputArrayLike,
    centroids: OutputArrayLike,
    connectivity?: PixelConnectivity
  ): number;
  /**
   * computes the connected components labeled image of boolean image
   * @param labels destination labeled image
   * @param stats statistics output for each label, including the background label
   * @param centroids floating point centroid (x,y) output for each label, including the background label
   * @param connectivity 8 or 4 for 8-way or 4-way connectivity respectively
   * @param ltype output image label type
   */
  connectedComponentsWithStats(
    labels: OutputArrayLike,
    stats: OutputArrayLike,
    centroids: OutputArrayLike,
    connectivity: PixelConnectivity,
    ltype: MatTypeLike
  ): number;
  /**
   * computes the connected components labeled image of boolean image
   * @param connectivity 8 or 4 for 8-way or 4-way connectivity respectively
   */
  connectedComponentsEx(connectivity?: PixelConnectivity): ConnectedComponents;
  /**
   * Finds contours in a binary image
   * @param contours Detected contours
   * @param hierarchy Optional output vector, containing information about the image topology
   * @param mode Contour retrieval mode
   * @param method Contour approximation method
   * @param offset Optional offset by which every contour point is shifted
   */
  findContours(
    contours: HostOut<ClrArray<ClrArray<Point>>>,
    hierarchy: HostOut<ClrArray<HierarchyIndex>>,
    mode: RetrievalModes,
    method: ContourApproximationModes,
    offset?: Point | null
  ): void;
  /**
   * Finds contours in a binary image
   * @param contours Detected contours
   * @param hierarchy Optional output vector, containing information about the image topology
   * @param mode Contour retrieval mode
   * @param method Contour approximation method
   * @param offset Optional offset by which every contour point is shifted
   */
  findContours(
    contours: HostOut<ClrArray<Mat>>,
    hierarchy: OutputArrayLike,
    mode: RetrievalModes,
    method: ContourApproximationModes,
    offset?: Point | null
  ): void;
  /**
   * Finds contours in a binary image
   * @param mode Contour retrieval mode
   * @param method Contour approximation method
   * @param offset Optional offset by which every contour point is shifted
   */
  findContoursAsArray(
    mode: RetrievalModes,
    method: ContourApproximationModes,
    offset?: Point | null
  ): ClrArray<ClrArray<Point>>;
  /**
   * Finds contours in a binary image
   * @param mode Contour retrieval mode
   * @param method Contour approximation method
   * @param offset Optional offset by which every contour point is shifted
   */
  findContoursAsMat(
    mode: RetrievalModes,
    method: ContourApproximationModes,
    offset?: Point | null
  ): ClrArray<MatOf<Point>>;
  /**
   * Draws contours in the image
   * @param contours All the input contours
   * @param contourIdx Parameter indicating a contour to draw
   * @param color Color of the contours
   * @param thickness Thickness of lines the contours are drawn with
   * @param lineType Line connectivity
   * @param hierarchy Optional information about hierarchy
   * @param maxLevel Maximal level for drawn contours
   * @param offset Optional contour shift parameter
   */
  drawContours(
    contours: ClrEnumerable<ClrEnumerable<Point>>,
    contourIdx: number,
    color: Scalar,
    thickness?: number,
    lineType?: LineTypes,
    hierarchy?: ClrEnumerable<HierarchyIndex> | null,
    maxLevel?: number,
    offset?: Point | null
  ): void;
  /**
   * Draws contours in the image
   * @param contours All the input contours
   * @param contourIdx Parameter indicating a contour to draw
   * @param color Color of the contours
   * @param thickness Thickness of lines the contours are drawn with
   * @param lineType Line connectivity
   * @param hierarchy Optional information about hierarchy
   * @param maxLevel Maximal level for drawn contours
   * @param offset Optional contour shift parameter
   */
  drawContours(
    contours: ClrEnumerable<Mat>,
    contourIdx: number,
    color: Scalar,
    thickness?: number,
    lineType?: LineTypes,
    hierarchy?: Mat | null,
    maxLevel?: number,
    offset?: Point | null
  ): void;
  /**
   * Approximates contour or a curve using Douglas-Peucker algorithm
   * @param epsilon Specifies the approximation accuracy
   * @param closed The result of the approximation; The type should match the type of the input curve
   */
  approxPolyDP(epsilon: number, closed: boolean): Mat;
  /**
   * Calculates a contour perimeter or a curve length
   * @param closed Indicates, whether the curve is closed or not
   */
  arcLength(closed: boolean): number;
  /** Calculates the up-right bounding rectangle of a point set */
  boundingRect(): Rect;
  /**
   * Calculates the contour area
   * @param oriented Oriented
   */
  contourArea(oriented?: boolean): number;
  /** Finds the minimum area rotated rectangle enclosing a 2D point set */
  minAreaRect(): RotatedRect;
  /**
   * Finds the minimum area circle enclosing a 2D point set
   * @param center The output center of the circle
   * @param radius The output radius of the circle
   */
  minEnclosingCircle(center: HostOut<Point2f>, radius: HostOut<number>): void;
  /**
   * Computes convex hull for a set of 2D points
   * @param clockwise If true, the output convex hull will be oriented clockwise
   * @param returnPoints Return points
   */
  convexHull(clockwise?: boolean, returnPoints?: boolean): Mat;
  /**
   * Computes convex hull for a set of 2D points
   * @param clockwise If true, the output convex hull will be oriented clockwise
   */
  convexHullPoints(clockwise?: boolean): ClrArray<Point>;
  /**
   * Computes convex hull for a set of 2D points
   * @param clockwise If true, the output convex hull will be oriented clockwise
   */
  convexHullFloatPoints(clockwise?: boolean): ClrArray<Point2f>;
  /**
   * Computes convex hull for a set of 2D points
   * @param clockwise If true, the output convex hull will be oriented clockwise
   */
  convexHullIndices(clockwise?: boolean): ClrArray<number>;
  /**
   * Computes the contour convexity defects
   * @param convexHull Convex hull obtained using convexHull() that should contain indices of the contour points
   */
  convexityDefects(convexHull: InputArrayLike): Mat;
  /**
   * Computes the contour convexity defects
   * @param convexHull Convex hull obtained using convexHull() that should contain indices of the contour points
   */
  convexityDefectsAsVec(convexHull: InputArrayLike): ClrArray<Vec4i>;
  /** Returns true if the contour is convex */
  isContourConvex(): boolean;
  /** Fits ellipse to the set of 2D points */
  fitEllipse(): RotatedRect;
  /**
   * Fits line to the set of 2D points using M-estimator algorithm
   * @param distType Distance used by the M-estimator
   * @param param Numerical parameter ( C ) for some types of distances
   * @param reps Sufficient accuracy for the radius (distance between the coordinate origin and the line)
   * @param aeps Sufficient accuracy for the angle
   */
  fitLine2D(distType: DistanceTypes, param: number, reps: number, aeps: number): Line2D;
  /**
   * Fits line to the set of 3D points using M-estimator algorithm
   * @param distType Distance used by the M-estimator
   * @param param Numerical parameter ( C ) for some types of distances
   * @param reps Sufficient accuracy for the radius (distance between the coordinate origin and the line)
   * @param aeps Sufficient accuracy for the angle
   */
  fitLine3D(distType: DistanceTypes, param: number, reps: number, aeps: number): Line3D;
  /**
   * Checks if the point is inside the contour
   * @param pt Point tested against the contour
   * @param measureDist If true, the function estimates the signed distance from the point to the nearest contour
   */
  pointPolygonTest(pt: Point2f, measureDist: boolean): number;
  /**
   * Computes the distance transform map
   * @param distanceType Distance type
   * @param maskSize Mask size
   */
  distanceTransform(distanceType: DistanceTypes, maskSize: DistanceTransformMasks): MatOf<number>;
}
export interface MatHost extends ClrHostType<Mat> {
  /** Creates empty Mat */
  new (): Mat;
  /**
   * Loads an image from a file
   * @param fileName Name of file to be loaded
   * @param flags Specifies color type of the loaded image
   */
  new (fileName: string, flags?: ImreadModes): Mat;
  /**
   * constructs 2D matrix of the specified size and type
   * @param rows Number of rows in a 2D array
   * @param cols Number of columns in a 2D array
   * @param type Array type
   */
  new (rows: number, cols: number, type: MatTypeLike): Mat;
  /**
   * constructs 2D matrix of the specified size and type
   * @param size 2D array size: Size(cols, rows)
   * @param type Array type
   */
  new (size: Size, type: MatTypeLike): Mat;
  /**
   * constructs 2D matrix and fills it with the specified Scalar value
   * @param rows Number of rows in a 2D array
   * @param cols Number of columns in a 2D array
   * @param type Array type
   * @param s An optional value to initialize each matrix element with
   */
  new (rows: number, cols: number, type: MatTypeLike, s: Scalar): Mat;
  /**
   * constructs 2D matrix and fills it with the specified Scalar value
   * @param size 2D array size: Size(cols, rows)
   * @param type Array type
   * @param s An optional value to initialize each matrix element with
   */
  new (size: Size, type: MatTypeLike, s: Scalar): Mat;
  /**
   * creates a matrix header for a part of the bigger matrix
   * @param m Array that (as a whole or partly) is assigned to the constructed matrix
   * @param rowRange Range of the m rows to take
   * @param colRange Range of the m columns to take
   */
  new (m: Mat, rowRange: Range, colRange?: Range | null): Mat;
  /**
   * creates a matrix header for a part of the bigger matrix
   * @param m Array that (as a whole or partly) is assigned to the constructed matrix
   * @param ranges Array of selected ranges of m along each dimensionality
   */
  new (m: Mat, ...ranges: Range[]): Mat;
  /**
   * creates a matrix header for a part of the bigger matrix
   * @param m Array that (as a whole or partly) is assigned to the constructed matrix
   * @param ranges Array of selected ranges of m along each dimensionality
   */
  new (m: Mat, ranges: ClrArray<Range>): Mat;
  /**
   * creates a matrix header for a part of the bigger matrix
   * @param m Array that (as a whole or partly) is assigned to the constructed matrix
   * @param roi Region of interest
   */
  new (m: Mat, roi: Rect): Mat;
  /**
   * constructs n-dimensional matrix
   * @param sizes Array of integers specifying an n-dimensional array shape
   * @param type Array type
   */
  new (sizes: ClrEnumerable<number>, type: MatTypeLike): Mat;
  /**
   * constructs n-dimensional matrix
   * @param sizes Array of integers specifying an n-dimensional array shape
   * @param type Array type
   * @param s An optional value to initialize each matrix element with
   */
  new (sizes: ClrEnumerable<number>, type: MatTypeLike, s: Scalar): Mat;
  /**
   * constructor for matrix headers pointing to user-allocated data
   * @param rows Number of rows in a 2D array
   * @param cols Number of columns in a 2D array
   * @param type Array type
   * @param data Pointer to the user data
   * @param step Number of bytes each matrix row occupies
   */
  fromPixelData(
    rows: number,
    cols: number,
    type: MatTypeLike,
    data: ClrArray<unknown>,
    step?: number
  ): Mat;
  /**
   * constructor for matrix headers pointing to user-allocated data
   * @param sizes Array of integers specifying an n-dimensional array shape
   * @param type Array type
   * @param data Pointer to the user data
   * @param steps Array of ndims-1 steps in case of a multi-dimensional array
   */
  fromPixelData(
    sizes: ClrEnumerable<number>,
    type: MatTypeLike,
    data: ClrArray<unknown>,
    steps?: ClrEnumerable<number> | null
  ): Mat;
  /**
   * Creates the Mat instance from System.IO.Stream
   * @param stream Data stream
   * @param mode Mode
   */
  fromStream(stream: ClrStream, mode: ImreadModes): Mat;
  /**
   * Creates the Mat instance from image data (using cv::decode)
   * @param imageBytes Image bytes
   * @param mode The same flags as in imread
   */
  imDecode(imageBytes: ClrArray<number>, mode?: ImreadModes): Mat;
  /**
   * Creates the Mat instance from image data (using cv::decode)
   * @param imageBytes Image bytes
   * @param mode The same flags as in imread
   */
  fromImageData(imageBytes: ClrArray<number>, mode?: ImreadModes): Mat;
  /**
   * Extracts a diagonal from a matrix, or creates a diagonal matrix
   * @param d One-dimensional matrix that represents the main diagonal
   */
  diag(d: Mat): Mat;
  /**
   * Returns a zero array of the specified size and type
   * @param rows Number of rows
   * @param cols Number of columns
   * @param type Created matrix type
   */
  zeros(rows: number, cols: number, type: MatTypeLike): MatExpr;
  /**
   * Returns a zero array of the specified size and type
   * @param size Alternative to the matrix size specification Size(cols, rows)
   * @param type Created matrix type
   */
  zeros(size: Size, type: MatTypeLike): MatExpr;
  /**
   * Returns a zero array of the specified size and type
   * @param type Created matrix type
   * @param sizes Sizes
   */
  zeros(type: MatTypeLike, ...sizes: number[]): MatExpr;
  /**
   * Returns a zero array of the specified size and type
   * @param type Created matrix type
   * @param sizes Sizes
   */
  zeros(type: MatTypeLike, sizes: ClrArray<number>): MatExpr;
  /**
   * Returns an array of all 1’s of the specified size and type
   * @param rows Number of rows
   * @param cols Number of columns
   * @param type Created matrix type
   */
  ones(rows: number, cols: number, type: MatTypeLike): MatExpr;
  /**
   * Returns an array of all 1’s of the specified size and type
   * @param size Alternative to the matrix size specification Size(cols, rows)
   * @param type Created matrix type
   */
  ones(size: Size, type: MatTypeLike): MatExpr;
  /**
   * Returns an array of all 1’s of the specified size and type
   * @param type Created matrix type
   * @param sizes Array of integers specifying the array shape
   */
  ones(type: MatTypeLike, ...sizes: number[]): MatExpr;
  /**
   * Returns an array of all 1’s of the specified size and type
   * @param type Created matrix type
   * @param sizes Array of integers specifying the array shape
   */
  ones(type: MatTypeLike, sizes: ClrArray<number>): MatExpr;
  /**
   * Returns an identity matrix of the specified size and type
   * @param size Alternative to the matrix size specification Size(cols, rows)
   * @param type Created matrix type
   */
  eye(size: Size, type: MatTypeLike): MatExpr;
  /**
   * Returns an identity matrix of the specified size and type
   * @param rows Number of rows
   * @param cols Number of columns
   * @param type Created matrix type
   */
  eye(rows: number, cols: number, type: MatTypeLike): MatExpr;
  /**
   * Initializes as N x 1 matrix and copies array data to this
   * @param arr Source array data to be copied to this
   */
  fromArray<TElem>(...arr: TElem[]): MatOf<TElem>;
  /**
   * Initializes as N x 1 matrix and copies array data to this
   * @param arr Source array data to be copied to this
   */
  fromArray<TElem>(arr: ClrArray<TElem>): MatOf<TElem>;
  /**
   * Initializes as N x 1 matrix and copies array data to this
   * @param type Target host type
   * @param arr Source array data to be copied to this
   */
  fromArray<TElem>(type: HostType<TElem>, ...arr: TElem[]): MatOf<TElem>;
  /**
   * Initializes as N x 1 matrix and copies array data to this
   * @param type Target host type
   * @param arr Source array data to be copied to this
   */
  fromArray<TElem>(type: HostType<TElem>, arr: ClrArray<TElem>): MatOf<TElem>;
  /**
   * Initializes as M x N matrix and copies array data to this
   * @param arr Source array data to be copied to this
   */
  fromArray<TElem>(arr: ClrArray2D<TElem>): MatOf<TElem>;
  /**
   * Initializes as M x N matrix and copies array data to this
   * @param type Target host type
   * @param arr Source array data to be copied to this
   */
  fromArray<TElem>(type: HostType<TElem>, arr: ClrArray2D<TElem>): MatOf<TElem>;
  /**
   * Initializes as N x 1 matrix and copies array data to this
   * @param enumerable Source array data to be copied to this
   */
  fromArray<TElem>(enumerable: ClrEnumerable<TElem>): MatOf<TElem>;
  /**
   * Initializes as N x 1 matrix and copies array data to this
   * @param type Target host type
   * @param enumerable Source array data to be copied to this
   */
  fromArray<TElem>(type: HostType<TElem>, enumerable: ClrEnumerable<TElem>): MatOf<TElem>;
  readonly Indexer: Mat_IndexerHost<any>;
  readonly UnsafeIndexer: Mat_UnsafeIndexerHost<any>;
}

/** Matrix expression */
export interface MatExpr extends DisposableCvObject {
  readonly item: {
    /**
     * @param rowStart Start row index
     * @param rowEnd End row index
     * @param colStart Start column index
     * @param colEnd End column index
     */
    (rowStart: number, rowEnd: number, colStart: number, colEnd: number): MatExpr;
    /**
     * @param rowRange Row range
     * @param colRange Column range
     */
    (rowRange: Range, colRange: Range): MatExpr;
    /**
     * @param roi Region of interest
     */
    (roi: Rect): MatExpr;
    /**
     * @param rowStart Start row index
     * @param rowEnd End row index
     * @param colStart Start column index
     * @param colEnd End column index
     */
    get(rowStart: number, rowEnd: number, colStart: number, colEnd: number): MatExpr;
    /**
     * @param rowRange Row range
     * @param colRange Column range
     */
    get(rowRange: Range, colRange: Range): MatExpr;
    /**
     * @param roi Region of interest
     */
    get(roi: Rect): MatExpr;
  };
  /** Convert to cv::Mat */
  toMat(): Mat;
  plus(): MatExpr;
  negate(): MatExpr;
  onesComplement(): MatExpr;
  /**
   * @param m Matrix
   */
  add(m: Mat): MatExpr;
  /**
   * @param me Me
   */
  add(me: MatExpr): MatExpr;
  /**
   * @param s Scalar value
   */
  add(s: Scalar): MatExpr;
  /**
   * @param m Matrix
   */
  subtract(m: Mat): MatExpr;
  /**
   * @param me Me
   */
  subtract(me: MatExpr): MatExpr;
  /**
   * @param s Scalar value
   */
  subtract(s: Scalar): MatExpr;
  /**
   * @param m Matrix
   */
  multiply(m: Mat): MatExpr;
  /**
   * @param me Me
   */
  multiply(me: MatExpr): MatExpr;
  /**
   * @param s Scalar value
   */
  multiply(s: number): MatExpr;
  /**
   * @param m Matrix
   */
  divide(m: Mat): MatExpr;
  /**
   * @param me Me
   */
  divide(me: MatExpr): MatExpr;
  /**
   * @param s Scalar value
   */
  divide(s: number): MatExpr;
  /**
   * Creates a matrix header for the specified matrix row
   * @param y A 0-based row index
   */
  row(y: number): MatExpr;
  /**
   * Creates a matrix header for the specified matrix column
   * @param x A 0-based column index
   */
  col(x: number): MatExpr;
  /**
   * Extracts a diagonal from a matrix
   * @param d d index of the diagonal, with the following values: - d=0 is the main diagonal
   */
  diag(d?: MatDiagType): MatExpr;
  /**
   * Extracts a rectangular submatrix
   * @param rowStart Start row index
   * @param rowEnd End row index
   * @param colStart Start column index
   * @param colEnd End column index
   */
  subMat(rowStart: number, rowEnd: number, colStart: number, colEnd: number): MatExpr;
  /**
   * Extracts a rectangular submatrix
   * @param rowRange Row range
   * @param colRange Column range
   */
  subMat(rowRange: Range, colRange: Range): MatExpr;
  /**
   * Extracts a rectangular submatrix
   * @param roi Region of interest
   */
  subMat(roi: Rect): MatExpr;
  /** Transposes a matrix */
  t(): MatExpr;
  /**
   * Inverses a matrix
   * @param method Method
   */
  inv(method?: DecompTypes): MatExpr;
  /**
   * Performs an element-wise multiplication or division of the two matrices
   * @param e Another array of the same type and the same size as this, or a matrix expression
   * @param scale Optional scale factor
   */
  mul(e: MatExpr, scale?: number): MatExpr;
  /**
   * Performs an element-wise multiplication or division of the two matrices
   * @param m Another array of the same type and the same size as this, or a matrix expression
   * @param scale Optional scale factor
   */
  mul(m: Mat, scale?: number): MatExpr;
  /**
   * Computes a cross-product of two 3-element vectors
   * @param m Another cross-product operand
   */
  cross(m: Mat): Mat;
  /**
   * Computes a dot-product of two vectors
   * @param m another dot-product operand
   */
  dot(m: Mat): number;
  /** Returns the size of a matrix element */
  size(): Size;
  /** Returns the type of a matrix element */
  type(): MatType;
  /** Computes absolute value of each matrix element */
  abs(): MatExpr;
}
export interface MatExprHost extends ClrHostType<MatExpr> {
  /**
   * Convert cv::Mat to cv::MatExpr
   * @param mat Matrix
   */
  fromMat(mat: Mat): MatExpr;
}

export interface MatExprRowColIndexer extends ClrObject {
  readonly item: ClrReadOnlyIndexer<number, MatExpr>;
  /**
   * @param pos Position index
   */
  get(pos: number): MatExpr;
}
export interface MatExprRowColIndexerHost extends ClrHostType<MatExprRowColIndexer> {}

/** Abstract definition of Mat indexer */
export interface MatIndexer<T> extends ClrObject {
  readonly item: {
    /**
     * @param i0 Dimension 0 index
     */
    (i0: number): T;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     */
    (i0: number, i1: number): T;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     * @param i2 Dimension 2 index
     */
    (i0: number, i1: number, i2: number): T;
    /**
     * @param idx Index
     */
    (idx: ClrArray<number>): T;
    /**
     * @param i0 Dimension 0 index
     */
    get(i0: number): T;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     */
    get(i0: number, i1: number): T;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     * @param i2 Dimension 2 index
     */
    get(i0: number, i1: number, i2: number): T;
    /**
     * @param idx Index
     */
    get(idx: ClrArray<number>): T;
    /**
     * @param i0 Dimension 0 index
     * @param value Value to assign
     */
    set(i0: number, value: T): void;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     * @param value Value to assign
     */
    set(i0: number, i1: number, value: T): void;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     * @param i2 Dimension 2 index
     * @param value Value to assign
     */
    set(i0: number, i1: number, i2: number, value: T): void;
    /**
     * @param idx Index
     * @param value Value to assign
     */
    set(idx: ClrArray<number>, value: T): void;
  };
}
export interface MatIndexerHost<T> extends ClrHostType<MatIndexer<T>> {}

/** Type-specific abstract matrix */
export interface MatOf<TElem> extends Omit<Mat, "clone" | "item" | "reshape" | "subMat" | "t"> {
  readonly item: {
    /**
     * @param rowStart Start row index
     * @param rowEnd End row index
     * @param colStart Start column index
     * @param colEnd End column index
     */
    (rowStart: number, rowEnd: number, colStart: number, colEnd: number): MatOf<TElem>;
    /**
     * @param rowRange Row range
     * @param colRange Column range
     */
    (rowRange: Range, colRange: Range): MatOf<TElem>;
    /**
     * @param roi Region of interest
     */
    (roi: Rect): MatOf<TElem>;
    /**
     * @param ranges Dimension ranges
     */
    (ranges: ClrArray<Range>): MatOf<TElem>;
    /**
     * @param rowStart Start row index
     * @param rowEnd End row index
     * @param colStart Start column index
     * @param colEnd End column index
     */
    get(rowStart: number, rowEnd: number, colStart: number, colEnd: number): MatOf<TElem>;
    /**
     * @param rowRange Row range
     * @param colRange Column range
     */
    get(rowRange: Range, colRange: Range): MatOf<TElem>;
    /**
     * @param roi Region of interest
     */
    get(roi: Rect): MatOf<TElem>;
    /**
     * @param ranges Dimension ranges
     */
    get(ranges: ClrArray<Range>): MatOf<TElem>;
    /**
     * @param rowStart Start row index
     * @param rowEnd End row index
     * @param colStart Start column index
     * @param colEnd End column index
     * @param value Value to assign
     */
    set(
      rowStart: number,
      rowEnd: number,
      colStart: number,
      colEnd: number,
      value: MatOf<TElem>
    ): void;
    /**
     * @param rowRange Row range
     * @param colRange Column range
     * @param value Value to assign
     */
    set(rowRange: Range, colRange: Range, value: MatOf<TElem>): void;
    /**
     * @param roi Region of interest
     * @param value Value to assign
     */
    set(roi: Rect, value: MatOf<TElem>): void;
    /**
     * @param ranges Dimension ranges
     * @param value Value to assign
     */
    set(ranges: ClrArray<Range>, value: MatOf<TElem>): void;
  };
  /** Gets a type-specific indexer */
  getIndexer(): MatIndexer<TElem>;
  /** Convert this mat to managed array */
  toArray(): ClrArray<TElem>;
  /** Convert this mat to managed rectangular array */
  toRectangularArray(): ClrArray2D<TElem>;
  /** Creates a full copy of the matrix */
  clone(): MatOf<TElem>;
  /** Creates a full copy of the matrix */
  clone(): Mat;
  /**
   * Returns the partial Mat of the specified Mat
   * @param roi Region of interest
   */
  clone(roi: Rect): Mat;
  /**
   * Changes the shape of channels of a 2D matrix without copying the data
   * @param rows New number of rows
   */
  reshape(rows: number): MatOf<TElem>;
  /**
   * Changes the shape of a 2D matrix without copying the data
   * @param newDims New number of rows
   */
  reshape(...newDims: number[]): MatOf<TElem>;
  /**
   * Changes the shape of a 2D matrix without copying the data
   * @param newDims New number of rows
   */
  reshape(newDims: ClrArray<number>): MatOf<TElem>;
  /**
   * Changes the shape and/or the number of channels of a 2D matrix without copying the data
   * @param cn New number of channels
   * @param rows New number of rows
   */
  reshape(cn: number, rows?: number): Mat;
  /**
   * Changes the shape and/or the number of channels of a 2D matrix without copying the data
   * @param cn New number of channels
   * @param newDims New number of rows
   */
  reshape(cn: number, ...newDims: number[]): Mat;
  /**
   * Changes the shape and/or the number of channels of a 2D matrix without copying the data
   * @param cn New number of channels
   * @param newDims New number of rows
   */
  reshape(cn: number, newDims: ClrArray<number>): Mat;
  /** Transposes a matrix */
  t(): MatOf<TElem>;
  /** Transposes a matrix */
  t(): MatExpr;
  /**
   * Extracts a rectangular submatrix
   * @param rowStart Start row of the extracted submatrix
   * @param rowEnd End row of the extracted submatrix
   * @param colStart Start column of the extracted submatrix
   * @param colEnd End column of the extracted submatrix
   */
  subMat(rowStart: number, rowEnd: number, colStart: number, colEnd: number): MatOf<TElem>;
  /**
   * Extracts a rectangular submatrix
   * @param rowRange Start and end row of the extracted submatrix
   * @param colRange Start and end column of the extracted submatrix
   */
  subMat(rowRange: Range, colRange: Range): MatOf<TElem>;
  /**
   * Extracts a rectangular submatrix
   * @param roi Extracted submatrix specified as a rectangle
   */
  subMat(roi: Rect): MatOf<TElem>;
  /**
   * Extracts a rectangular submatrix
   * @param ranges Array of selected ranges along each array dimension
   */
  subMat(...ranges: Range[]): MatOf<TElem>;
  /**
   * Extracts a rectangular submatrix
   * @param ranges Array of selected ranges along each array dimension
   */
  subMat(ranges: ClrArray<Range>): MatOf<TElem>;
  /**
   * Extracts a rectangular submatrix
   * @param rowStart Start row index
   * @param rowEnd End row index
   * @param colStart Start column index
   * @param colEnd End column index
   */
  subMat(rowStart: number, rowEnd: number, colStart: number, colEnd: number): Mat;
  /**
   * Extracts a rectangular submatrix
   * @param rowRange Start and end row of the extracted submatrix
   * @param colRange Start and end column of the extracted submatrix
   */
  subMat(rowRange: Range, colRange: Range): Mat;
  /**
   * Extracts a rectangular submatrix
   * @param roi Extracted submatrix specified as a rectangle
   */
  subMat(roi: Rect): Mat;
  /**
   * Extracts a rectangular submatrix
   * @param ranges Array of selected ranges along each array dimension
   */
  subMat(...ranges: Range[]): Mat;
  /**
   * Extracts a rectangular submatrix
   * @param ranges Array of selected ranges along each array dimension
   */
  subMat(ranges: ClrArray<Range>): Mat;
}
export interface MatOfHost<TElem> extends ClrHostType<MatOf<TElem>> {
  /** Creates empty Mat */
  new (): MatOf<TElem>;
  /**
   * Initializes by Mat object
   * @param mat Managed Mat object
   */
  new (mat: Mat): MatOf<TElem>;
  /**
   * constructs 2D matrix of the specified size and type
   * @param rows Number of rows in a 2D array
   * @param cols Number of columns in a 2D array
   */
  new (rows: number, cols: number): MatOf<TElem>;
  /**
   * constructs 2D matrix of the specified size and type
   * @param size 2D array size: Size(cols, rows)
   */
  new (size: Size): MatOf<TElem>;
  /**
   * constructs 2D matrix and fills it with the specified Scalar value
   * @param rows Number of rows in a 2D array
   * @param cols Number of columns in a 2D array
   * @param s An optional value to initialize each matrix element with
   */
  new (rows: number, cols: number, s: Scalar): MatOf<TElem>;
  /**
   * constructs 2D matrix and fills it with the specified Scalar value
   * @param size 2D array size: Size(cols, rows)
   * @param s An optional value to initialize each matrix element with
   */
  new (size: Size, s: Scalar): MatOf<TElem>;
  /**
   * creates a matrix header for a part of the bigger matrix
   * @param m Array that (as a whole or partly) is assigned to the constructed matrix
   * @param rowRange Range of the m rows to take
   * @param colRange Range of the m columns to take
   */
  new (m: MatOf<TElem>, rowRange: Range, colRange?: Range | null): MatOf<TElem>;
  /**
   * creates a matrix header for a part of the bigger matrix
   * @param m Array that (as a whole or partly) is assigned to the constructed matrix
   * @param roi Region of interest
   */
  new (m: MatOf<TElem>, roi: Rect): MatOf<TElem>;
  /**
   * constructor for matrix headers pointing to user-allocated data
   * @param sizes Array of integers specifying an n-dimensional array shape
   * @param data Pointer to the user data
   * @param steps Array of ndims-1 steps in case of a multi-dimensional array
   */
  new (
    sizes: ClrEnumerable<number>,
    data: ClrArray<unknown>,
    steps?: ClrEnumerable<number> | null
  ): MatOf<TElem>;
  /**
   * constructs n-dimensional matrix
   * @param sizes Array of integers specifying an n-dimensional array shape
   */
  new (sizes: ClrEnumerable<number>): MatOf<TElem>;
  /**
   * constructs n-dimensional matrix
   * @param sizes Array of integers specifying an n-dimensional array shape
   * @param s An optional value to initialize each matrix element with
   */
  new (sizes: ClrEnumerable<number>, s: Scalar): MatOf<TElem>;
  /**
   * constructor for matrix headers pointing to user-allocated data
   * @param rows Number of rows in a 2D array
   * @param cols Number of columns in a 2D array
   * @param data Pointer to the user data
   * @param step Number of bytes each matrix row occupies
   */
  fromPixelData(rows: number, cols: number, data: ClrArray<unknown>, step?: number): MatOf<TElem>;
  readonly Indexer: MatOf_IndexerHost<TElem>;
}

/** Matrix indexer */
export interface MatOf_Indexer<TElem> extends Omit<MatIndexer<TElem>, "item"> {
  readonly item: {
    /**
     * @param i0 Dimension 0 index
     */
    (i0: number): TElem;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     */
    (i0: number, i1: number): TElem;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     * @param i2 Dimension 2 index
     */
    (i0: number, i1: number, i2: number): TElem;
    /**
     * @param idx Index
     */
    (idx: ClrArray<number>): TElem;
    /**
     * @param i0 Dimension 0 index
     */
    get(i0: number): TElem;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     */
    get(i0: number, i1: number): TElem;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     * @param i2 Dimension 2 index
     */
    get(i0: number, i1: number, i2: number): TElem;
    /**
     * @param idx Index
     */
    get(idx: ClrArray<number>): TElem;
    /**
     * @param i0 Dimension 0 index
     * @param value Value to assign
     */
    set(i0: number, value: TElem): void;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     * @param value Value to assign
     */
    set(i0: number, i1: number, value: TElem): void;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     * @param i2 Dimension 2 index
     * @param value Value to assign
     */
    set(i0: number, i1: number, i2: number, value: TElem): void;
    /**
     * @param idx Index
     * @param value Value to assign
     */
    set(idx: ClrArray<number>, value: TElem): void;
  };
}
export interface MatOf_IndexerHost<TElem> extends ClrHostType<MatOf_Indexer<TElem>> {}

/** Matrix data type (depth and number of channels) */
export interface MatType extends Omit<ClrObject, "equals" | "toString"> {
  /** Entity value */
  readonly value: number;
  readonly depth: number;
  readonly isInteger: boolean;
  readonly channels: number;
  toInt32(): number;
  /**
   * @param other Other instance
   */
  equals(other: number): boolean;
  toString(): string;
}
export interface MatTypeHost extends ClrHostType<MatType> {
  /**
   * Matrix data type (depth and number of channels)
   * @param value Value
   */
  new (value: number): MatType;
  new (): MatType;
  /** type depth constants */
  readonly CV_8U: number;
  /** type depth constants */
  readonly CV_8S: number;
  /** type depth constants */
  readonly CV_16U: number;
  /** type depth constants */
  readonly CV_16S: number;
  /** type depth constants */
  readonly CV_32S: number;
  /** type depth constants */
  readonly CV_32F: number;
  /** type depth constants */
  readonly CV_64F: number;
  /** type depth constants */
  readonly CV_USRTYPE1: number;
  /** predefined type constants */
  readonly CV_8UC1: MatType;
  /** predefined type constants */
  readonly CV_8UC2: MatType;
  /** predefined type constants */
  readonly CV_8UC3: MatType;
  /** predefined type constants */
  readonly CV_8UC4: MatType;
  /** predefined type constants */
  readonly CV_8SC1: MatType;
  /** predefined type constants */
  readonly CV_8SC2: MatType;
  /** predefined type constants */
  readonly CV_8SC3: MatType;
  /** predefined type constants */
  readonly CV_8SC4: MatType;
  /** predefined type constants */
  readonly CV_16UC1: MatType;
  /** predefined type constants */
  readonly CV_16UC2: MatType;
  /** predefined type constants */
  readonly CV_16UC3: MatType;
  /** predefined type constants */
  readonly CV_16UC4: MatType;
  /** predefined type constants */
  readonly CV_16SC1: MatType;
  /** predefined type constants */
  readonly CV_16SC2: MatType;
  /** predefined type constants */
  readonly CV_16SC3: MatType;
  /** predefined type constants */
  readonly CV_16SC4: MatType;
  /** predefined type constants */
  readonly CV_32SC1: MatType;
  /** predefined type constants */
  readonly CV_32SC2: MatType;
  /** predefined type constants */
  readonly CV_32SC3: MatType;
  /** predefined type constants */
  readonly CV_32SC4: MatType;
  /** predefined type constants */
  readonly CV_32FC1: MatType;
  /** predefined type constants */
  readonly CV_32FC2: MatType;
  /** predefined type constants */
  readonly CV_32FC3: MatType;
  /** predefined type constants */
  readonly CV_32FC4: MatType;
  /** predefined type constants */
  readonly CV_64FC1: MatType;
  /** predefined type constants */
  readonly CV_64FC2: MatType;
  /** predefined type constants */
  readonly CV_64FC3: MatType;
  /** predefined type constants */
  readonly CV_64FC4: MatType;
  /**
   * @param value Value
   */
  fromInt32(value: number): MatType;
  /**
   * @param ch Channel count
   */
  CV_8UC(ch: number): MatType;
  /**
   * @param ch Channel count
   */
  CV_8SC(ch: number): MatType;
  /**
   * @param ch Channel count
   */
  CV_16UC(ch: number): MatType;
  /**
   * @param ch Channel count
   */
  CV_16SC(ch: number): MatType;
  /**
   * @param ch Channel count
   */
  CV_32SC(ch: number): MatType;
  /**
   * @param ch Channel count
   */
  CV_32FC(ch: number): MatType;
  /**
   * @param ch Channel count
   */
  CV_64FC(ch: number): MatType;
  /**
   * @param depth Depth
   * @param channels Channels
   */
  makeType(depth: number, channels: number): MatType;
}

/** Mat Indexer */
export interface Mat_Indexer<T> extends Omit<MatIndexer<T>, "item"> {
  readonly item: {
    /**
     * @param i0 Dimension 0 index
     */
    (i0: number): T;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     */
    (i0: number, i1: number): T;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     * @param i2 Dimension 2 index
     */
    (i0: number, i1: number, i2: number): T;
    /**
     * @param idx Index
     */
    (idx: ClrArray<number>): T;
    /**
     * @param i0 Dimension 0 index
     */
    get(i0: number): T;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     */
    get(i0: number, i1: number): T;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     * @param i2 Dimension 2 index
     */
    get(i0: number, i1: number, i2: number): T;
    /**
     * @param idx Index
     */
    get(idx: ClrArray<number>): T;
    /**
     * @param i0 Dimension 0 index
     * @param value Value to assign
     */
    set(i0: number, value: T): void;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     * @param value Value to assign
     */
    set(i0: number, i1: number, value: T): void;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     * @param i2 Dimension 2 index
     * @param value Value to assign
     */
    set(i0: number, i1: number, i2: number, value: T): void;
    /**
     * @param idx Index
     * @param value Value to assign
     */
    set(idx: ClrArray<number>, value: T): void;
  };
}
export interface Mat_IndexerHost<T> extends ClrHostType<Mat_Indexer<T>> {}

/** Mat Indexer */
export interface Mat_UnsafeIndexer<T> extends Omit<MatIndexer<T>, "item"> {
  readonly item: {
    /**
     * @param i0 Dimension 0 index
     */
    (i0: number): T;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     */
    (i0: number, i1: number): T;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     * @param i2 Dimension 2 index
     */
    (i0: number, i1: number, i2: number): T;
    /**
     * @param idx Index
     */
    (idx: ClrArray<number>): T;
    /**
     * @param i0 Dimension 0 index
     */
    get(i0: number): T;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     */
    get(i0: number, i1: number): T;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     * @param i2 Dimension 2 index
     */
    get(i0: number, i1: number, i2: number): T;
    /**
     * @param idx Index
     */
    get(idx: ClrArray<number>): T;
    /**
     * @param i0 Dimension 0 index
     * @param value Value to assign
     */
    set(i0: number, value: T): void;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     * @param value Value to assign
     */
    set(i0: number, i1: number, value: T): void;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     * @param i2 Dimension 2 index
     * @param value Value to assign
     */
    set(i0: number, i1: number, i2: number, value: T): void;
    /**
     * @param idx Index
     * @param value Value to assign
     */
    set(idx: ClrArray<number>, value: T): void;
  };
}
export interface Mat_UnsafeIndexerHost<T> extends ClrHostType<Mat_UnsafeIndexer<T>> {}

/** Sparse matrix class */
export interface SparseMat extends Omit<DisposableCvObject, "toString"> {
  /** Releases the resources */
  release(): void;
  /**
   * Assignment operator
   * @param m Matrix
   */
  assignFrom(m: SparseMat): SparseMat;
  /**
   * Assignment operator
   * @param m Matrix
   */
  assignFrom(m: Mat): SparseMat;
  /** creates full copy of the matrix */
  clone(): SparseMat;
  /**
   * copies all the data to the destination matrix
   * @param m Matrix
   */
  copyTo(m: SparseMat): void;
  /**
   * converts sparse matrix to dense matrix
   * @param m Matrix
   */
  copyTo(m: Mat): void;
  /**
   * multiplies all the matrix elements by the specified scale factor alpha and converts the results to
   * @param m Matrix
   * @param rtype The output matrix data type
   * @param alpha The scale factor
   */
  convertTo(m: SparseMat, rtype: MatTypeLike, alpha?: number): void;
  /**
   * converts sparse matrix to dense n-dim matrix with optional type conversion and scaling
   * @param m Matrix
   * @param rtype The output matrix data type
   * @param alpha The scale factor
   * @param beta The optional delta added to the scaled values before the conversion
   */
  convertTo(m: Mat, rtype: MatTypeLike, alpha?: number, beta?: number): void;
  /**
   * not used now
   * @param m Matrix
   * @param type Type
   */
  assignTo(m: SparseMat, type?: MatTypeLike | null): void;
  /**
   * Reallocates sparse matrix
   * @param type Type
   * @param sizes Sizes
   */
  create(type: MatTypeLike, ...sizes: number[]): void;
  /**
   * Reallocates sparse matrix
   * @param type Type
   * @param sizes Sizes
   */
  create(type: MatTypeLike, sizes: ClrArray<number>): void;
  /** sets all the sparse matrix elements to 0, which means clearing the hash table */
  clear(): void;
  /** manually increments the reference counter to the header */
  addRef(): void;
  /** returns the size of each element in bytes (not including the overhead */
  elemSize(): number;
  /** returns elemSize()/channels() */
  elemSize1(): number;
  /** Returns the type of sparse matrix element */
  type(): MatType;
  /** Returns the depth of sparse matrix element */
  depth(): number;
  /** Returns the matrix dimensionality */
  dims(): number;
  /** Returns the number of sparse matrix channels */
  channels(): number;
  /** Returns the array of sizes, or null if the matrix is not allocated */
  size(): ClrArray<number>;
  /**
   * Returns the size of i-th matrix dimension (or 0)
   * @param dim Dim
   */
  size(dim: number): number;
  /** returns the number of non-zero elements (=the number of hash table nodes) */
  nzCount(): number;
  /**
   * Computes the element hash value (1D case)
   * @param i0 Index along the dimension 0
   */
  hash(i0: number): number;
  /**
   * Computes the element hash value (2D case)
   * @param i0 Index along the dimension 0
   * @param i1 Index along the dimension 1
   */
  hash(i0: number, i1: number): number;
  /**
   * Computes the element hash value (3D case)
   * @param i0 Index along the dimension 0
   * @param i1 Index along the dimension 1
   * @param i2 Index along the dimension 2
   */
  hash(i0: number, i1: number, i2: number): number;
  /**
   * Computes the element hash value (nD case)
   * @param idx Array of Mat::dims indices
   */
  hash(...idx: number[]): number;
  /**
   * Computes the element hash value (nD case)
   * @param idx Array of Mat::dims indices
   */
  hash(idx: ClrArray<number>): number;
  /**
   * Return pthe specified sparse matrix element if it exists; otherwise, null
   * @param type Target host type
   * @param i0 Index along the dimension 0
   * @param hashVal If hashVal is not null, the element hash value is not computed but hashval is taken
   */
  find<T>(type: HostType<T>, i0: number, hashVal?: number | null): T | null;
  /**
   * Return pthe specified sparse matrix element if it exists; otherwise, null
   * @param type Target host type
   * @param i0 Index along the dimension 0
   * @param i1 Index along the dimension 1
   * @param hashVal If hashVal is not null, the element hash value is not computed but hashval is taken
   */
  find<T>(type: HostType<T>, i0: number, i1: number, hashVal?: number | null): T | null;
  /**
   * Return pthe specified sparse matrix element if it exists; otherwise, null
   * @param type Target host type
   * @param i0 Index along the dimension 0
   * @param i1 Index along the dimension 1
   * @param i2 Index along the dimension 2
   * @param hashVal If hashVal is not null, the element hash value is not computed but hashval is taken
   */
  find<T>(type: HostType<T>, i0: number, i1: number, i2: number, hashVal?: number | null): T | null;
  /**
   * Return pthe specified sparse matrix element if it exists; otherwise, null
   * @param type Target host type
   * @param idx Array of Mat::dims indices
   * @param hashVal If hashVal is not null, the element hash value is not computed but hashval is taken
   */
  find<T>(type: HostType<T>, idx: ClrArray<number>, hashVal?: number | null): T | null;
  /**
   * Return pthe specified sparse matrix element if it exists; otherwise, default(T)
   * @param type Target host type
   * @param i0 Index along the dimension 0
   * @param hashVal If hashVal is not null, the element hash value is not computed but hashval is taken
   */
  value<T>(type: HostType<T>, i0: number, hashVal?: number | null): T;
  /**
   * Return pthe specified sparse matrix element if it exists; otherwise, default(T)
   * @param type Target host type
   * @param i0 Index along the dimension 0
   * @param i1 Index along the dimension 1
   * @param hashVal If hashVal is not null, the element hash value is not computed but hashval is taken
   */
  value<T>(type: HostType<T>, i0: number, i1: number, hashVal?: number | null): T;
  /**
   * Return pthe specified sparse matrix element if it exists; otherwise, default(T)
   * @param type Target host type
   * @param i0 Index along the dimension 0
   * @param i1 Index along the dimension 1
   * @param i2 Index along the dimension 2
   * @param hashVal If hashVal is not null, the element hash value is not computed but hashval is taken
   */
  value<T>(type: HostType<T>, i0: number, i1: number, i2: number, hashVal?: number | null): T;
  /**
   * Return pthe specified sparse matrix element if it exists; otherwise, default(T)
   * @param type Target host type
   * @param idx Array of Mat::dims indices
   * @param hashVal If hashVal is not null, the element hash value is not computed but hashval is taken
   */
  value<T>(type: HostType<T>, idx: ClrArray<number>, hashVal?: number | null): T;
  /**
   * Gets a type-specific indexer
   * @param type Target host type
   */
  ref<T>(type: HostType<T>): SparseMat_Indexer<T>;
  /**
   * Gets a type-specific indexer
   * @param type Target host type
   */
  getIndexer<T>(type: HostType<T>): SparseMat_Indexer<T>;
  /**
   * Returns a value to the specified array element
   * @param type Target host type
   * @param i0 Index along the dimension 0
   * @param hashVal If hashVal is not null, the element hash value is not computed but hashval is taken
   */
  get<T>(type: HostType<T>, i0: number, hashVal?: number | null): T;
  /**
   * Returns a value to the specified array element
   * @param type Target host type
   * @param i0 Index along the dimension 0
   * @param i1 Index along the dimension 1
   * @param hashVal If hashVal is not null, the element hash value is not computed but hashval is taken
   */
  get<T>(type: HostType<T>, i0: number, i1: number, hashVal?: number | null): T;
  /**
   * Returns a value to the specified array element
   * @param type Target host type
   * @param i0 Index along the dimension 0
   * @param i1 Index along the dimension 1
   * @param i2 Index along the dimension 2
   * @param hashVal If hashVal is not null, the element hash value is not computed but hashval is taken
   */
  get<T>(type: HostType<T>, i0: number, i1: number, i2: number, hashVal?: number | null): T;
  /**
   * Returns a value to the specified array element
   * @param type Target host type
   * @param idx Array of Mat::dims indices
   * @param hashVal If hashVal is not null, the element hash value is not computed but hashval is taken
   */
  get<T>(type: HostType<T>, idx: ClrArray<number>, hashVal?: number | null): T;
  /**
   * Set a value to the specified array element
   * @param i0 Index along the dimension 0
   * @param value Value
   * @param hashVal If hashVal is not null, the element hash value is not computed but hashval is taken
   */
  set<T>(i0: number, value: T, hashVal?: number | null): void;
  /**
   * Set a value to the specified array element
   * @param type Target host type
   * @param i0 Index along the dimension 0
   * @param value Value
   * @param hashVal If hashVal is not null, the element hash value is not computed but hashval is taken
   */
  set<T>(type: HostType<T>, i0: number, value: T, hashVal?: number | null): void;
  /**
   * Set a value to the specified array element
   * @param i0 Index along the dimension 0
   * @param i1 Index along the dimension 1
   * @param value Value
   * @param hashVal If hashVal is not null, the element hash value is not computed but hashval is taken
   */
  set<T>(i0: number, i1: number, value: T, hashVal?: number | null): void;
  /**
   * Set a value to the specified array element
   * @param type Target host type
   * @param i0 Index along the dimension 0
   * @param i1 Index along the dimension 1
   * @param value Value
   * @param hashVal If hashVal is not null, the element hash value is not computed but hashval is taken
   */
  set<T>(type: HostType<T>, i0: number, i1: number, value: T, hashVal?: number | null): void;
  /**
   * Set a value to the specified array element
   * @param i0 Index along the dimension 0
   * @param i1 Index along the dimension 1
   * @param i2 Index along the dimension 2
   * @param value Value
   * @param hashVal If hashVal is not null, the element hash value is not computed but hashval is taken
   */
  set<T>(i0: number, i1: number, i2: number, value: T, hashVal?: number | null): void;
  /**
   * Set a value to the specified array element
   * @param type Target host type
   * @param i0 Index along the dimension 0
   * @param i1 Index along the dimension 1
   * @param i2 Index along the dimension 2
   * @param value Value
   * @param hashVal If hashVal is not null, the element hash value is not computed but hashval is taken
   */
  set<T>(
    type: HostType<T>,
    i0: number,
    i1: number,
    i2: number,
    value: T,
    hashVal?: number | null
  ): void;
  /**
   * Set a value to the specified array element
   * @param idx Array of Mat::dims indices
   * @param value Value
   * @param hashVal If hashVal is not null, the element hash value is not computed but hashval is taken
   */
  set<T>(idx: ClrArray<number>, value: T, hashVal?: number | null): void;
  /**
   * Set a value to the specified array element
   * @param type Target host type
   * @param idx Array of Mat::dims indices
   * @param value Value
   * @param hashVal If hashVal is not null, the element hash value is not computed but hashval is taken
   */
  set<T>(type: HostType<T>, idx: ClrArray<number>, value: T, hashVal?: number | null): void;
  /** Returns a string that represents this Mat */
  toString(): string;
}
export interface SparseMatHost extends ClrHostType<SparseMat> {
  /** Creates empty SparseMat */
  new (): SparseMat;
  /**
   * constructs n-dimensional sparse matrix
   * @param sizes Array of integers specifying an n-dimensional array shape
   * @param type Array type
   */
  new (sizes: ClrEnumerable<number>, type: MatTypeLike): SparseMat;
  /**
   * converts old-style CvMat to the new matrix; the data is not copied by default
   * @param m cv::Mat object
   */
  new (m: Mat): SparseMat;
  /**
   * Create SparseMat from Mat
   * @param mat Matrix
   */
  fromMat(mat: Mat): SparseMat;
  readonly Indexer: SparseMat_IndexerHost<any>;
}

/** Abstract definition of Mat indexer */
export interface SparseMatIndexer<T> extends ClrObject {
  readonly item: {
    /**
     * @param i0 Dimension 0 index
     * @param hashVal Optional precomputed hash value
     */
    (i0: number, hashVal?: number | null): T;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     * @param hashVal Optional precomputed hash value
     */
    (i0: number, i1: number, hashVal?: number | null): T;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     * @param i2 Dimension 2 index
     * @param hashVal Optional precomputed hash value
     */
    (i0: number, i1: number, i2: number, hashVal?: number | null): T;
    /**
     * @param idx Index
     * @param hashVal Optional precomputed hash value
     */
    (idx: ClrArray<number>, hashVal?: number | null): T;
    /**
     * @param i0 Dimension 0 index
     * @param hashVal Optional precomputed hash value
     */
    get(i0: number, hashVal?: number | null): T;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     * @param hashVal Optional precomputed hash value
     */
    get(i0: number, i1: number, hashVal?: number | null): T;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     * @param i2 Dimension 2 index
     * @param hashVal Optional precomputed hash value
     */
    get(i0: number, i1: number, i2: number, hashVal?: number | null): T;
    /**
     * @param idx Index
     * @param hashVal Optional precomputed hash value
     */
    get(idx: ClrArray<number>, hashVal?: number | null): T;
    /**
     * @param i0 Dimension 0 index
     * @param hashVal Optional precomputed hash value
     * @param value Value to assign
     */
    set(i0: number, hashVal: number | null, value: T): void;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     * @param hashVal Optional precomputed hash value
     * @param value Value to assign
     */
    set(i0: number, i1: number, hashVal: number | null, value: T): void;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     * @param i2 Dimension 2 index
     * @param hashVal Optional precomputed hash value
     * @param value Value to assign
     */
    set(i0: number, i1: number, i2: number, hashVal: number | null, value: T): void;
    /**
     * @param idx Index
     * @param hashVal Optional precomputed hash value
     * @param value Value to assign
     */
    set(idx: ClrArray<number>, hashVal: number | null, value: T): void;
  };
}
export interface SparseMatIndexerHost<T> extends ClrHostType<SparseMatIndexer<T>> {}

/** Mat Indexer */
export interface SparseMat_Indexer<T> extends Omit<SparseMatIndexer<T>, "item"> {
  readonly item: {
    /**
     * @param i0 Dimension 0 index
     * @param hashVal Optional precomputed hash value
     */
    (i0: number, hashVal?: number | null): T;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     * @param hashVal Optional precomputed hash value
     */
    (i0: number, i1: number, hashVal?: number | null): T;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     * @param i2 Dimension 2 index
     * @param hashVal Optional precomputed hash value
     */
    (i0: number, i1: number, i2: number, hashVal?: number | null): T;
    /**
     * @param idx Index
     * @param hashVal Optional precomputed hash value
     */
    (idx: ClrArray<number>, hashVal?: number | null): T;
    /**
     * @param i0 Dimension 0 index
     * @param hashVal Optional precomputed hash value
     */
    get(i0: number, hashVal?: number | null): T;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     * @param hashVal Optional precomputed hash value
     */
    get(i0: number, i1: number, hashVal?: number | null): T;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     * @param i2 Dimension 2 index
     * @param hashVal Optional precomputed hash value
     */
    get(i0: number, i1: number, i2: number, hashVal?: number | null): T;
    /**
     * @param idx Index
     * @param hashVal Optional precomputed hash value
     */
    get(idx: ClrArray<number>, hashVal?: number | null): T;
    /**
     * @param i0 Dimension 0 index
     * @param hashVal Optional precomputed hash value
     * @param value Value to assign
     */
    set(i0: number, hashVal: number | null, value: T): void;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     * @param hashVal Optional precomputed hash value
     * @param value Value to assign
     */
    set(i0: number, i1: number, hashVal: number | null, value: T): void;
    /**
     * @param i0 Dimension 0 index
     * @param i1 Dimension 1 index
     * @param i2 Dimension 2 index
     * @param hashVal Optional precomputed hash value
     * @param value Value to assign
     */
    set(i0: number, i1: number, i2: number, hashVal: number | null, value: T): void;
    /**
     * @param idx Index
     * @param hashVal Optional precomputed hash value
     * @param value Value to assign
     */
    set(idx: ClrArray<number>, hashVal: number | null, value: T): void;
  };
}
export interface SparseMat_IndexerHost<T> extends ClrHostType<SparseMat_Indexer<T>> {}

/** OpenCV C++ n-dimensional dense array class (cv::Mat) */
export interface UMat extends Omit<DisposableCvObject, "toString"> {
  /** includes several bit-fields: - the magic signature - continuity flag - depth - number of channels */
  readonly flags: number;
  /** the array dimensionality, >= 2 */
  readonly dims: number;
  /** the number of rows or -1 when the array has more than 2 dimensions */
  readonly rows: number;
  /** the number of rows or -1 when the array has more than 2 dimensions */
  readonly height: number;
  /** the number of columns or -1 when the array has more than 2 dimensions */
  readonly cols: number;
  /** the number of columns or -1 when the array has more than 2 dimensions */
  readonly width: number;
  readonly item: {
    /**
     * @param rowStart Start row index
     * @param rowEnd End row index
     * @param colStart Start column index
     * @param colEnd End column index
     */
    (rowStart: number, rowEnd: number, colStart: number, colEnd: number): UMat;
    /**
     * @param rowRange Row range
     * @param colRange Column range
     */
    (rowRange: Range, colRange: Range): UMat;
    /**
     * @param roi Region of interest
     */
    (roi: Rect): UMat;
    /**
     * @param ranges Dimension ranges
     */
    (ranges: ClrArray<Range>): UMat;
    /**
     * @param rowStart Start row index
     * @param rowEnd End row index
     * @param colStart Start column index
     * @param colEnd End column index
     */
    get(rowStart: number, rowEnd: number, colStart: number, colEnd: number): UMat;
    /**
     * @param rowRange Row range
     * @param colRange Column range
     */
    get(rowRange: Range, colRange: Range): UMat;
    /**
     * @param roi Region of interest
     */
    get(roi: Rect): UMat;
    /**
     * @param ranges Dimension ranges
     */
    get(ranges: ClrArray<Range>): UMat;
    /**
     * @param rowStart Start row index
     * @param rowEnd End row index
     * @param colStart Start column index
     * @param colEnd End column index
     * @param value Value to assign
     */
    set(rowStart: number, rowEnd: number, colStart: number, colEnd: number, value: UMat): void;
    /**
     * @param rowRange Row range
     * @param colRange Column range
     * @param value Value to assign
     */
    set(rowRange: Range, colRange: Range, value: UMat): void;
    /**
     * @param roi Region of interest
     * @param value Value to assign
     */
    set(roi: Rect, value: UMat): void;
    /**
     * @param ranges Dimension ranges
     * @param value Value to assign
     */
    set(ranges: ClrArray<Range>, value: UMat): void;
  };
  /** Releases the resources */
  release(): void;
  /**
   * Returns the UMat data as a Mat
   * @param accessFlags AccessFlag determining the mode in which the data is to be acquired
   */
  getMat(accessFlags: AccessFlag): Mat;
  /**
   * Creates a matrix header for the specified matrix column
   * @param x A 0-based column index
   */
  col(x: number): UMat;
  /**
   * Creates a matrix header for the specified column span
   * @param startCol An inclusive 0-based start index of the column span
   * @param endCol An exclusive 0-based ending index of the column span
   */
  colRange(startCol: number, endCol: number): UMat;
  /**
   * Creates a matrix header for the specified column span
   * @param range Range
   */
  colRange(range: Range): UMat;
  /**
   * Creates a matrix header for the specified matrix row
   * @param y A 0-based row index
   */
  row(y: number): UMat;
  /**
   * Creates a matrix header for the specified row span
   * @param startRow Start row
   * @param endRow End row
   */
  rowRange(startRow: number, endRow: number): UMat;
  /**
   * Creates a matrix header for the specified row span
   * @param range Range
   */
  rowRange(range: Range): UMat;
  /**
   * Single-column matrix that forms a diagonal matrix or index of the diagonal, with the following values
   * @param d Single-column matrix that forms a diagonal matrix or index of the diagonal
   */
  diag(d?: MatDiagType): UMat;
  /** Creates a full copy of the matrix */
  clone(): UMat;
  /**
   * Returns the partial Mat of the specified Mat
   * @param roi Region of interest
   */
  clone(roi: Rect): UMat;
  /**
   * Copies the matrix to another one
   * @param m Destination matrix
   * @param mask Operation mask
   */
  copyTo(m: OutputArrayLike, mask?: InputArrayLike | null): void;
  /**
   * Copies the matrix to another one
   * @param m Destination matrix
   * @param mask Operation mask
   */
  copyTo(m: UMat, mask?: InputArrayLike | null): void;
  /**
   * Converts an array to another data type with optional scaling
   * @param m output matrix; if it does not have a proper size or type before the operation
   * @param rtype desired output matrix type or, rather
   * @param alpha optional scale factor
   * @param beta optional delta added to the scaled values
   */
  convertTo(m: OutputArrayLike, rtype: MatTypeLike, alpha?: number, beta?: number): void;
  /**
   * Provides a functional form of convertTo
   * @param m Destination array
   * @param type Desired destination array depth (or -1 if it should be the same as the source type)
   */
  assignTo(m: UMat, type?: MatTypeLike | null): void;
  /**
   * Sets all or some of the array elements to the specified value
   * @param value Value
   * @param mask Optional operation mask
   */
  setTo(value: Scalar, mask?: UMat | null): UMat;
  /**
   * Sets all or some of the array elements to the specified value
   * @param value Value
   * @param mask Optional operation mask
   */
  setTo(value: InputArrayLike, mask?: UMat | null): UMat;
  /**
   * Changes the shape and/or the number of channels of a 2D matrix without copying the data
   * @param cn New number of channels
   * @param rows New number of rows
   */
  reshape(cn: number, rows?: number): UMat;
  /**
   * Changes the shape and/or the number of channels of a 2D matrix without copying the data
   * @param cn New number of channels
   * @param newDims New number of rows
   */
  reshape(cn: number, ...newDims: number[]): UMat;
  /**
   * Changes the shape and/or the number of channels of a 2D matrix without copying the data
   * @param cn New number of channels
   * @param newDims New number of rows
   */
  reshape(cn: number, newDims: ClrArray<number>): UMat;
  /** Transposes a matrix */
  t(): UMat;
  /**
   * Inverses a matrix
   * @param method Matrix inversion method
   */
  inv(method?: DecompTypes): UMat;
  /**
   * Performs an element-wise multiplication or division of the two matrices
   * @param m Matrix
   * @param scale Scale factor
   */
  mul(m: InputArrayLike, scale?: number): UMat;
  /**
   * Computes a dot-product of two vectors
   * @param m another dot-product operand
   */
  dot(m: InputArrayLike): number;
  /**
   * Allocates new array data if needed
   * @param rows New number of rows
   * @param cols New number of columns
   * @param type New matrix type
   */
  create(rows: number, cols: number, type: MatTypeLike): void;
  /**
   * Allocates new array data if needed
   * @param size Alternative new matrix size specification: Size(cols, rows)
   * @param type New matrix type
   */
  create(size: Size, type: MatTypeLike): void;
  /**
   * Allocates new array data if needed
   * @param type New matrix type
   * @param sizes Array of integers specifying a new array shape
   */
  create(type: MatTypeLike, ...sizes: number[]): void;
  /**
   * Allocates new array data if needed
   * @param type New matrix type
   * @param sizes Array of integers specifying a new array shape
   */
  create(type: MatTypeLike, sizes: ClrArray<number>): void;
  /**
   * Locates the matrix header within a parent matrix
   * @param wholeSize Output parameter that contains the size of the whole matrix containing *this as a part
   * @param ofs Output parameter that contains an offset of *this inside the whole matrix
   */
  locateROI(wholeSize: HostOut<Size>, ofs: HostOut<Point>): void;
  /**
   * Adjusts a submatrix size and position within the parent matrix
   * @param dtop Shift of the top submatrix boundary upwards
   * @param dbottom Shift of the bottom submatrix boundary downwards
   * @param dleft Shift of the left submatrix boundary to the left
   * @param dright Shift of the right submatrix boundary to the right
   */
  adjustROI(dtop: number, dbottom: number, dleft: number, dright: number): UMat;
  /**
   * Extracts a rectangular submatrix
   * @param rowStart Start row index
   * @param rowEnd End row index
   * @param colStart Start column index
   * @param colEnd End column index
   */
  subMat(rowStart: number, rowEnd: number, colStart: number, colEnd: number): UMat;
  /**
   * Extracts a rectangular submatrix
   * @param rowRange Start and end row of the extracted submatrix
   * @param colRange Start and end column of the extracted submatrix
   */
  subMat(rowRange: Range, colRange: Range): UMat;
  /**
   * Extracts a rectangular submatrix
   * @param roi Extracted submatrix specified as a rectangle
   */
  subMat(roi: Rect): UMat;
  /**
   * Extracts a rectangular submatrix
   * @param ranges Array of selected ranges along each array dimension
   */
  subMat(...ranges: Range[]): UMat;
  /**
   * Extracts a rectangular submatrix
   * @param ranges Array of selected ranges along each array dimension
   */
  subMat(ranges: ClrArray<Range>): UMat;
  /** Reports whether the matrix is continuous or not */
  isContinuous(): boolean;
  /** Returns whether this matrix is a part of other matrix or not */
  isSubmatrix(): boolean;
  /** Returns the matrix element size in bytes */
  elemSize(): number;
  /** Returns the size of each matrix element channel in bytes */
  elemSize1(): number;
  /** Returns the type of a matrix element */
  type(): MatType;
  /** Returns the depth of a matrix element */
  depth(): number;
  /** Returns the number of matrix channels */
  channels(): number;
  /**
   * Returns a normalized step
   * @param i Index
   */
  step1(i?: number): number;
  /** Returns true if the array has no elements */
  empty(): boolean;
  /** Returns the total number of array elements */
  total(): number;
  /**
   * @param elemChannels Number of channels or number of columns the matrix should have
   * @param depth The depth the matrix should have
   * @param requireContinuous Set it to true to require the matrix to be continuous
   */
  checkVector(elemChannels: number, depth?: number, requireContinuous?: boolean): number;
  /** Returns a matrix size */
  size(): Size;
  /**
   * Returns a matrix size
   * @param dim Dim
   */
  size(dim: number): number;
  /** Returns number of bytes each matrix row occupies */
  step(): number;
  /**
   * Returns number of bytes each matrix row occupies
   * @param i Index
   */
  step(i: number): number;
  /** Returns a string that represents this Mat */
  toString(): string;
  /**
   * Makes a Mat that have the same size, depth and channels as this image
   * @param usageFlags Usage flags
   */
  emptyClone(usageFlags?: UMatUsageFlags): UMat;
  /**
   * @param n Count
   * @param usageFlags usage flags for allocator
   */
  alignment(n?: number, usageFlags?: UMatUsageFlags): UMat;
}
export interface UMatHost extends ClrHostType<UMat> {
  /**
   * Creates empty Mat
   * @param usageFlags usage flags for allocator
   */
  new (usageFlags?: UMatUsageFlags): UMat;
  /**
   * constructs 2D matrix of the specified size and type
   * @param rows Number of rows in a 2D array
   * @param cols Number of columns in a 2D array
   * @param type Array type
   * @param usageFlags usage flags for allocator
   */
  new (rows: number, cols: number, type: MatTypeLike, usageFlags?: UMatUsageFlags): UMat;
  /**
   * constructs 2D matrix of the specified size and type
   * @param size 2D array size: Size(cols, rows)
   * @param type Array type
   * @param usageFlags usage flags for allocator
   */
  new (size: Size, type: MatTypeLike, usageFlags?: UMatUsageFlags): UMat;
  /**
   * constructs 2D matrix and fills it with the specified Scalar value
   * @param rows Number of rows in a 2D array
   * @param cols Number of columns in a 2D array
   * @param type Array type
   * @param s An optional value to initialize each matrix element with
   * @param usageFlags usage flags for allocator
   */
  new (rows: number, cols: number, type: MatTypeLike, s: Scalar, usageFlags?: UMatUsageFlags): UMat;
  /**
   * constructs 2D matrix and fills it with the specified Scalar value
   * @param size 2D array size: Size(cols, rows)
   * @param type Array type
   * @param s An optional value to initialize each matrix element with
   * @param usageFlags usage flags for allocator
   */
  new (size: Size, type: MatTypeLike, s: Scalar, usageFlags?: UMatUsageFlags): UMat;
  /**
   * creates a matrix header for a part of the bigger matrix
   * @param m Array that (as a whole or partly) is assigned to the constructed matrix
   * @param rowRange Range of the m rows to take
   * @param colRange Range of the m columns to take
   * @param usageFlags usage flags for allocator
   */
  new (m: UMat, rowRange: Range, colRange: Range, usageFlags?: UMatUsageFlags): UMat;
  /**
   * creates a matrix header for a part of the bigger matrix
   * @param m Array that (as a whole or partly) is assigned to the constructed matrix
   * @param ranges Array of selected ranges of m along each dimensionality
   */
  new (m: UMat, ...ranges: Range[]): UMat;
  /**
   * creates a matrix header for a part of the bigger matrix
   * @param m Array that (as a whole or partly) is assigned to the constructed matrix
   * @param ranges Array of selected ranges of m along each dimensionality
   */
  new (m: UMat, ranges: ClrArray<Range>): UMat;
  /**
   * creates a matrix header for a part of the bigger matrix
   * @param m Array that (as a whole or partly) is assigned to the constructed matrix
   * @param roi Region of interest
   */
  new (m: UMat, roi: Rect): UMat;
  /**
   * constructs n-dimensional matrix
   * @param sizes Array of integers specifying an n-dimensional array shape
   * @param type Array type
   */
  new (sizes: ClrEnumerable<number>, type: MatTypeLike): UMat;
  /**
   * constructs n-dimensional matrix
   * @param sizes Array of integers specifying an n-dimensional array shape
   * @param type Array type
   * @param s An optional value to initialize each matrix element with
   */
  new (sizes: ClrEnumerable<number>, type: MatTypeLike, s: Scalar): UMat;
  /**
   * Extracts a diagonal from a matrix, or creates a diagonal matrix
   * @param d One-dimensional matrix that represents the main diagonal
   */
  diag(d: UMat): UMat;
  /**
   * Returns a zero array of the specified size and type
   * @param rows Number of rows
   * @param cols Number of columns
   * @param type Created matrix type
   */
  zeros(rows: number, cols: number, type: MatTypeLike): UMat;
  /**
   * Returns a zero array of the specified size and type
   * @param size Alternative to the matrix size specification Size(cols, rows)
   * @param type Created matrix type
   */
  zeros(size: Size, type: MatTypeLike): UMat;
  /**
   * Returns a zero array of the specified size and type
   * @param type Created matrix type
   * @param sizes Sizes
   */
  zeros(type: MatTypeLike, ...sizes: number[]): UMat;
  /**
   * Returns a zero array of the specified size and type
   * @param type Created matrix type
   * @param sizes Sizes
   */
  zeros(type: MatTypeLike, sizes: ClrArray<number>): UMat;
  /**
   * Returns an array of all 1’s of the specified size and type
   * @param rows Number of rows
   * @param cols Number of columns
   * @param type Created matrix type
   */
  ones(rows: number, cols: number, type: MatTypeLike): UMat;
  /**
   * Returns an array of all 1’s of the specified size and type
   * @param size Alternative to the matrix size specification Size(cols, rows)
   * @param type Created matrix type
   */
  ones(size: Size, type: MatTypeLike): UMat;
  /**
   * Returns an array of all 1’s of the specified size and type
   * @param type Created matrix type
   * @param sizes Array of integers specifying the array shape
   */
  ones(type: MatTypeLike, ...sizes: number[]): UMat;
  /**
   * Returns an array of all 1’s of the specified size and type
   * @param type Created matrix type
   * @param sizes Array of integers specifying the array shape
   */
  ones(type: MatTypeLike, sizes: ClrArray<number>): UMat;
  /**
   * Returns an identity matrix of the specified size and type
   * @param size Alternative to the matrix size specification Size(cols, rows)
   * @param type Created matrix type
   */
  eye(size: Size, type: MatTypeLike): UMat;
  /**
   * Returns an identity matrix of the specified size and type
   * @param rows Number of rows
   * @param cols Number of columns
   * @param type Created matrix type
   */
  eye(rows: number, cols: number, type: MatTypeLike): UMat;
}
