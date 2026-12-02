// OpenCvSharp 4.11.0.20250507 generated declarations
import type {
  ClrArray,
  ClrArray2D,
  ClrEnumerable,
  ClrHostType,
  ClrList,
  HostType
} from "../Microsoft/ClearScript";
import type { DisposableCvObject } from "./Core";
import type { InOutArrayKind } from "./Enums";
import type { Scalar, Size } from "./Geometry";
import type { Mat, MatExpr, MatTypeLike, UMat } from "./Mat";
import type {
  IVec,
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

/** Accepts `InputArray` or any type with a C# implicit conversion to `InputArray` */
export type InputArrayLike =
  | InputArray
  | Mat
  | MatExpr
  | Scalar
  | UMat
  | Vec2b
  | Vec2d
  | Vec2f
  | Vec2i
  | Vec2s
  | Vec2w
  | Vec3b
  | Vec3d
  | Vec3f
  | Vec3i
  | Vec3s
  | Vec3w
  | Vec4b
  | Vec4d
  | Vec4f
  | Vec4i
  | Vec4s
  | Vec4w
  | Vec6b
  | Vec6d
  | Vec6f
  | Vec6i
  | Vec6s
  | Vec6w
  | number;
/** Accepts `InputOutputArray` or any type with a C# implicit conversion to `InputOutputArray` */
export type InputOutputArrayLike = InputOutputArray | Mat | UMat;
/** Accepts `OutputArray` or any type with a C# implicit conversion to `OutputArray` */
export type OutputArrayLike = OutputArray | Mat | UMat;

/** Proxy data type for passing Mat's and vector<>'s as input parameters */
export interface InputArray extends DisposableCvObject {
  /**
   * @param i Index
   */
  getMat(i?: number): Mat;
  getMatVector(): ClrArray<Mat>;
  /**
   * @param i Index
   */
  getUMat(i?: number): UMat;
  getFlags(): number;
  getSz(): Size;
  kind(): InOutArrayKind;
  /**
   * @param i Index
   */
  dims(i?: number): number;
  /**
   * @param i Index
   */
  cols(i?: number): number;
  /**
   * @param i Index
   */
  rows(i?: number): number;
  /**
   * @param i Index
   */
  size(i?: number): Size;
  /**
   * @param sz Size
   * @param i Index
   */
  sizeND(sz: ClrArray<number>, i?: number): number;
  /**
   * @param arr Input array
   */
  sameSize(arr: InputArrayLike): boolean;
  /**
   * @param i Index
   */
  total(i?: number): number;
  /**
   * @param i Index
   */
  type(i?: number): number;
  /**
   * @param i Index
   */
  depth(i?: number): number;
  /**
   * @param i Index
   */
  channels(i?: number): number;
  /**
   * @param i Index
   */
  isContinuous(i?: number): boolean;
  /**
   * @param i Index
   */
  isSubmatrix(i?: number): boolean;
  empty(): boolean;
  /**
   * @param arr Input array
   */
  copyTo(arr: OutputArrayLike): void;
  /**
   * @param arr Input array
   * @param mask Optional operation mask
   */
  copyTo(arr: OutputArrayLike, mask: InputArrayLike): void;
  /**
   * @param i Index
   */
  offset(i?: number): number;
  /**
   * @param i Index
   */
  step(i?: number): number;
  isMat(): boolean;
  isUMat(): boolean;
  isMatVector(): boolean;
  isUMatVector(): boolean;
  isMatx(): boolean;
  isVector(): boolean;
  isGpuMatVector(): boolean;
}
export interface InputArrayHost extends ClrHostType<InputArray> {
  readonly KIND_SHIFT: number;
  readonly KIND_MASK: number;
  /**
   * Creates a proxy class of the specified Mat
   * @param mat Matrix
   */
  create(mat: Mat): InputArray;
  /**
   * Creates a proxy class of the specified Mat
   * @param mat Matrix
   */
  create(mat: UMat): InputArray;
  /**
   * Creates a proxy class of the specified MatExpr
   * @param expr Expr
   */
  create(expr: MatExpr): InputArray;
  /**
   * Creates a proxy class of the specified Scalar
   * @param val Value
   */
  create(val: Scalar): InputArray;
  /**
   * Creates a proxy class of the specified double
   * @param val Value
   */
  create(val: number): InputArray;
  /**
   * Creates a proxy class of the specified array of Mat
   * @param matVector Mat vector
   */
  create(matVector: ClrEnumerable<Mat>): InputArray;
  /**
   * Creates a proxy class of the specified list
   * @param enumerable Array object
   */
  create<T>(enumerable: ClrEnumerable<T>): InputArray;
  /**
   * Creates a proxy class of the specified list
   * @param type Target host type
   * @param enumerable Array object
   */
  create<T>(type: HostType<T>, enumerable: ClrEnumerable<T>): InputArray;
  /**
   * Creates a proxy class of the specified list
   * @param enumerable Array object
   * @param type Matrix depth and channels for converting array to cv::Mat
   */
  create<T>(enumerable: ClrEnumerable<T>, type: MatTypeLike): InputArray;
  /**
   * Creates a proxy class of the specified list
   * @param typeArg Target host type
   * @param enumerable Array object
   * @param type Matrix depth and channels for converting array to cv::Mat
   */
  create<T>(typeArg: HostType<T>, enumerable: ClrEnumerable<T>, type: MatTypeLike): InputArray;
  /**
   * Creates a proxy class of the specified list
   * @param array Array object
   */
  create<T>(array: ClrArray<T>): InputArray;
  /**
   * Creates a proxy class of the specified list
   * @param type Target host type
   * @param array Array object
   */
  create<T>(type: HostType<T>, array: ClrArray<T>): InputArray;
  /**
   * Creates a proxy class of the specified list
   * @param array Array object
   * @param type Matrix depth and channels for converting array to cv::Mat
   */
  create<T>(array: ClrArray<T>, type: MatTypeLike): InputArray;
  /**
   * Creates a proxy class of the specified list
   * @param typeArg Target host type
   * @param array Array object
   * @param type Matrix depth and channels for converting array to cv::Mat
   */
  create<T>(typeArg: HostType<T>, array: ClrArray<T>, type: MatTypeLike): InputArray;
  /**
   * Creates a proxy class of the specified list
   * @param array Array object
   */
  create<T>(array: ClrArray2D<T>): InputArray;
  /**
   * Creates a proxy class of the specified list
   * @param type Target host type
   * @param array Array object
   */
  create<T>(type: HostType<T>, array: ClrArray2D<T>): InputArray;
  /**
   * Creates a proxy class of the specified list
   * @param array Array object
   * @param type Matrix depth and channels for converting array to cv::Mat
   */
  create<T>(array: ClrArray2D<T>, type: MatTypeLike): InputArray;
  /**
   * Creates a proxy class of the specified list
   * @param typeArg Target host type
   * @param array Array object
   * @param type Matrix depth and channels for converting array to cv::Mat
   */
  create<T>(typeArg: HostType<T>, array: ClrArray2D<T>, type: MatTypeLike): InputArray;
  /**
   * Creates a proxy class of the specified Vec*b
   * @param vec Input vector
   */
  create(vec: IVec): InputArray;
}

/** Proxy data type for passing Mat's and vector<>'s as input parameters */
export interface InputOutputArray extends OutputArray {}
export interface InputOutputArrayHost extends ClrHostType<InputOutputArray> {
  /**
   * Creates a proxy class of the specified Mat
   * @param mat Matrix
   */
  create(mat: Mat): InputOutputArray;
  /**
   * Creates a proxy class of the specified UMat
   * @param mat Matrix
   */
  create(mat: UMat): InputOutputArray;
}

/** Proxy datatype for passing Mat's and List<>'s as output parameters */
export interface OutputArray extends DisposableCvObject {
  isMat(): boolean;
  isUMat(): boolean;
  getMat(): Mat | null;
  isVectorOfMat(): boolean;
  getVectorOfMat(): ClrEnumerable<Mat> | null;
  assignResult(): void;
  fix(): void;
  isReady(): boolean;
  throwIfNotReady(): void;
}
export interface OutputArrayHost extends ClrHostType<OutputArray> {
  /**
   * Creates a proxy class of the specified matrix
   * @param mat Matrix
   */
  create(mat: Mat): OutputArray;
  /**
   * Creates a proxy class of the specified matrix
   * @param mat Matrix
   */
  create(mat: UMat): OutputArray;
  /**
   * Creates a proxy class of the specified list
   * @param list List
   */
  create<T>(list: ClrList<T>): OutputArrayOfStructList<T>;
  /**
   * Creates a proxy class of the specified list
   * @param type Target host type
   * @param list List
   */
  create<T>(type: HostType<T>, list: ClrList<T>): OutputArrayOfStructList<T>;
  /**
   * Creates a proxy class of the specified list
   * @param list List
   */
  create(list: ClrList<Mat>): OutputArrayOfMatList;
}

/** Proxy datatype for passing Mat's and List<>'s as output parameters */
export interface OutputArrayOfMatList extends Omit<OutputArray, "assignResult" | "getVectorOfMat"> {
  getVectorOfMat(): ClrEnumerable<Mat>;
  getVectorOfMat(): ClrEnumerable<Mat> | null;
  assignResult(): void;
}
export interface OutputArrayOfMatListHost extends ClrHostType<OutputArrayOfMatList> {}

/** Proxy datatype for passing Mat's and List<>'s as output parameters */
export interface OutputArrayOfStructList<T> extends Omit<OutputArray, "assignResult"> {
  assignResult(): void;
}
export interface OutputArrayOfStructListHost<T> extends ClrHostType<OutputArrayOfStructList<T>> {}
