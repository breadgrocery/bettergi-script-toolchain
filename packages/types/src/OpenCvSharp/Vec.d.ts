// OpenCvSharp 4.11.0.20250507 generated declarations
import type {
  ClrHostType,
  ClrIndexer,
  ClrObject,
  ClrReadOnlyIndexer,
  HostOut
} from "../Microsoft/ClearScript";

/** Vec empty interface */
export interface IVec {}
export interface IVecHost extends ClrHostType<IVec> {}

/** Vec** interface */
export interface IVec2<TSelf, TElem> {
  readonly item: ClrReadOnlyIndexer<number, TElem>;
  /**
   * this + other
   * @param other Other instance
   */
  add(other: TSelf): TSelf;
  /**
   * this - other
   * @param other Other instance
   */
  subtract(other: TSelf): TSelf;
  /**
   * this * alpha
   * @param alpha Scale factor
   */
  multiply(alpha: number): TSelf;
  /**
   * this * alpha
   * @param alpha Scale factor
   */
  divide(alpha: number): TSelf;
}
export interface IVec2Host<TSelf, TElem> extends ClrHostType<IVec2<TSelf, TElem>> {}

/** 2-Tuple of byte (System.Byte) */
export interface Vec2b {
  /** The value of the first component of this object */
  item0: number;
  /** The value of the second component of this object */
  item1: number;
  readonly item: ClrIndexer<number, number>;
  /**
   * Deconstructing a Vector
   * @param item0 Item0
   * @param item1 Item1
   */
  deconstruct(item0: HostOut<number>, item1: HostOut<number>): void;
  /**
   * this + other
   * @param other Other instance
   */
  add(other: Vec2b): Vec2b;
  /**
   * this - other
   * @param other Other instance
   */
  subtract(other: Vec2b): Vec2b;
  /**
   * this * alpha
   * @param alpha Scale factor
   */
  multiply(alpha: number): Vec2b;
  /**
   * this / alpha
   * @param alpha Scale factor
   */
  divide(alpha: number): Vec2b;
  toVec2s(): Vec2s;
  toVec2w(): Vec2w;
  toVec2i(): Vec2i;
  toVec2f(): Vec2f;
  toVec2d(): Vec2d;
  /**
   * @param other Other instance
   */
  equals(other: Vec2b): boolean;
  /**
   * @param obj Object to compare
   */
  equals(obj: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}
export interface Vec2bHost extends ClrHostType<Vec2b> {
  /**
   * Initializer
   * @param item0 Item0
   * @param item1 Item1
   */
  new (item0: number, item1: number): Vec2b;
  new (): Vec2b;
  /**
   * returns a Vec with all elements set to v0
   * @param v0 Channel 0 value
   */
  all(v0: number): Vec2b;
}

/** 2-Tuple of double (System.Double) */
export interface Vec2d {
  /** The value of the first component of this object */
  item0: number;
  /** The value of the second component of this object */
  item1: number;
  readonly item: ClrIndexer<number, number>;
  /**
   * Deconstructing a Vector
   * @param item0 Item0
   * @param item1 Item1
   */
  deconstruct(item0: HostOut<number>, item1: HostOut<number>): void;
  /**
   * this + other
   * @param other Other instance
   */
  add(other: Vec2d): Vec2d;
  /**
   * this - other
   * @param other Other instance
   */
  subtract(other: Vec2d): Vec2d;
  /**
   * this * alpha
   * @param alpha Scale factor
   */
  multiply(alpha: number): Vec2d;
  /**
   * this / alpha
   * @param alpha Scale factor
   */
  divide(alpha: number): Vec2d;
  /**
   * @param other Other instance
   */
  equals(other: Vec2d): boolean;
  /**
   * @param obj Object to compare
   */
  equals(obj: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}
export interface Vec2dHost extends ClrHostType<Vec2d> {
  /**
   * Initializer
   * @param item0 Item0
   * @param item1 Item1
   */
  new (item0: number, item1: number): Vec2d;
  new (): Vec2d;
}

/** 2-Tuple of float (System.Single) */
export interface Vec2f {
  /** The value of the first component of this object */
  item0: number;
  /** The value of the second component of this object */
  item1: number;
  readonly item: ClrIndexer<number, number>;
  /**
   * Deconstructing a Vector
   * @param item0 Item0
   * @param item1 Item1
   */
  deconstruct(item0: HostOut<number>, item1: HostOut<number>): void;
  /**
   * this + other
   * @param other Other instance
   */
  add(other: Vec2f): Vec2f;
  /**
   * this - other
   * @param other Other instance
   */
  subtract(other: Vec2f): Vec2f;
  /**
   * this * alpha
   * @param alpha Scale factor
   */
  multiply(alpha: number): Vec2f;
  /**
   * this / alpha
   * @param alpha Scale factor
   */
  divide(alpha: number): Vec2f;
  toVec2i(): Vec2i;
  toVec2d(): Vec2d;
  /**
   * @param other Other instance
   */
  equals(other: Vec2f): boolean;
  /**
   * @param obj Object to compare
   */
  equals(obj: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}
export interface Vec2fHost extends ClrHostType<Vec2f> {
  /**
   * Initializer
   * @param item0 Item0
   * @param item1 Item1
   */
  new (item0: number, item1: number): Vec2f;
  new (): Vec2f;
}

/** 2-Tuple of int (System.Int32) */
export interface Vec2i {
  /** The value of the first component of this object */
  item0: number;
  /** The value of the second component of this object */
  item1: number;
  readonly item: ClrIndexer<number, number>;
  /**
   * Deconstructing a Vector
   * @param item0 Item0
   * @param item1 Item1
   */
  deconstruct(item0: HostOut<number>, item1: HostOut<number>): void;
  /**
   * this + other
   * @param other Other instance
   */
  add(other: Vec2i): Vec2i;
  /**
   * this - other
   * @param other Other instance
   */
  subtract(other: Vec2i): Vec2i;
  /**
   * this * alpha
   * @param alpha Scale factor
   */
  multiply(alpha: number): Vec2i;
  /**
   * this / alpha
   * @param alpha Scale factor
   */
  divide(alpha: number): Vec2i;
  toVec2f(): Vec2f;
  toVec2d(): Vec2d;
  /**
   * @param other Other instance
   */
  equals(other: Vec2i): boolean;
  /**
   * @param obj Object to compare
   */
  equals(obj: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}
export interface Vec2iHost extends ClrHostType<Vec2i> {
  /**
   * Initializer
   * @param item0 Item0
   * @param item1 Item1
   */
  new (item0: number, item1: number): Vec2i;
  new (): Vec2i;
}

/** 2-Tuple of short (System.Int16) */
export interface Vec2s {
  /** The value of the first component of this object */
  item0: number;
  /** The value of the second component of this object */
  item1: number;
  readonly item: ClrIndexer<number, number>;
  /**
   * Deconstructing a Vector
   * @param item0 Item0
   * @param item1 Item1
   */
  deconstruct(item0: HostOut<number>, item1: HostOut<number>): void;
  /**
   * this + other
   * @param other Other instance
   */
  add(other: Vec2s): Vec2s;
  /**
   * this - other
   * @param other Other instance
   */
  subtract(other: Vec2s): Vec2s;
  /**
   * this * alpha
   * @param alpha Scale factor
   */
  multiply(alpha: number): Vec2s;
  /**
   * this / alpha
   * @param alpha Scale factor
   */
  divide(alpha: number): Vec2s;
  toVec2w(): Vec2w;
  toVec2i(): Vec2i;
  toVec2f(): Vec2f;
  toVec2d(): Vec2d;
  /**
   * @param other Other instance
   */
  equals(other: Vec2s): boolean;
  /**
   * @param obj Object to compare
   */
  equals(obj: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}
export interface Vec2sHost extends ClrHostType<Vec2s> {
  /**
   * Initializer
   * @param item0 Item0
   * @param item1 Item1
   */
  new (item0: number, item1: number): Vec2s;
  new (): Vec2s;
}

/** 2-Tuple of ushort (System.UInt16) */
export interface Vec2w {
  /** The value of the first component of this object */
  item0: number;
  /** The value of the second component of this object */
  item1: number;
  readonly item: ClrIndexer<number, number>;
  /**
   * Deconstructing a Vector
   * @param item0 Item0
   * @param item1 Item1
   */
  deconstruct(item0: HostOut<number>, item1: HostOut<number>): void;
  /**
   * this + other
   * @param other Other instance
   */
  add(other: Vec2w): Vec2w;
  /**
   * this - other
   * @param other Other instance
   */
  subtract(other: Vec2w): Vec2w;
  /**
   * this * alpha
   * @param alpha Scale factor
   */
  multiply(alpha: number): Vec2w;
  /**
   * this / alpha
   * @param alpha Scale factor
   */
  divide(alpha: number): Vec2w;
  toVec2s(): Vec2s;
  toVec2i(): Vec2i;
  toVec2f(): Vec2f;
  toVec2d(): Vec2d;
  /**
   * @param other Other instance
   */
  equals(other: Vec2w): boolean;
  /**
   * @param obj Object to compare
   */
  equals(obj: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}
export interface Vec2wHost extends ClrHostType<Vec2w> {
  /**
   * Initializer
   * @param item0 Item0
   * @param item1 Item1
   */
  new (item0: number, item1: number): Vec2w;
  new (): Vec2w;
}

/** 3-Tuple of byte (System.Byte) */
export interface Vec3b {
  /** The value of the first component of this object */
  item0: number;
  /** The value of the second component of this object */
  item1: number;
  /** The value of the third component of this object */
  item2: number;
  readonly item: ClrIndexer<number, number>;
  /**
   * Deconstructing a Vector
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   */
  deconstruct(item0: HostOut<number>, item1: HostOut<number>, item2: HostOut<number>): void;
  /**
   * this + other
   * @param other Other instance
   */
  add(other: Vec3b): Vec3b;
  /**
   * this - other
   * @param other Other instance
   */
  subtract(other: Vec3b): Vec3b;
  /**
   * this * alpha
   * @param alpha Scale factor
   */
  multiply(alpha: number): Vec3b;
  /**
   * this / alpha
   * @param alpha Scale factor
   */
  divide(alpha: number): Vec3b;
  toVec3s(): Vec3s;
  toVec3w(): Vec3w;
  toVec3i(): Vec3i;
  toVec3f(): Vec3f;
  toVec3d(): Vec3d;
  /**
   * @param other Other instance
   */
  equals(other: Vec3b): boolean;
  /**
   * @param obj Object to compare
   */
  equals(obj: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}
export interface Vec3bHost extends ClrHostType<Vec3b> {
  /**
   * Initializer
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   */
  new (item0: number, item1: number, item2: number): Vec3b;
  new (): Vec3b;
}

/** 3-Tuple of double (System.Double) */
export interface Vec3d {
  /** The value of the first component of this object */
  item0: number;
  /** The value of the second component of this object */
  item1: number;
  /** The value of the third component of this object */
  item2: number;
  readonly item: ClrIndexer<number, number>;
  /**
   * Deconstructing a Vector
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   */
  deconstruct(item0: HostOut<number>, item1: HostOut<number>, item2: HostOut<number>): void;
  /**
   * this + other
   * @param other Other instance
   */
  add(other: Vec3d): Vec3d;
  /**
   * this - other
   * @param other Other instance
   */
  subtract(other: Vec3d): Vec3d;
  /**
   * this * alpha
   * @param alpha Scale factor
   */
  multiply(alpha: number): Vec3d;
  /**
   * this / alpha
   * @param alpha Scale factor
   */
  divide(alpha: number): Vec3d;
  /**
   * @param other Other instance
   */
  equals(other: Vec3d): boolean;
  /**
   * @param obj Object to compare
   */
  equals(obj: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}
export interface Vec3dHost extends ClrHostType<Vec3d> {
  /**
   * Initializer
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   */
  new (item0: number, item1: number, item2: number): Vec3d;
  new (): Vec3d;
}

/** 3-Tuple of float (System.Single) */
export interface Vec3f {
  /** The value of the first component of this object */
  item0: number;
  /** The value of the second component of this object */
  item1: number;
  /** The value of the third component of this object */
  item2: number;
  readonly item: ClrIndexer<number, number>;
  /**
   * Deconstructing a Vector
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   */
  deconstruct(item0: HostOut<number>, item1: HostOut<number>, item2: HostOut<number>): void;
  /**
   * this + other
   * @param other Other instance
   */
  add(other: Vec3f): Vec3f;
  /**
   * this - other
   * @param other Other instance
   */
  subtract(other: Vec3f): Vec3f;
  /**
   * this * alpha
   * @param alpha Scale factor
   */
  multiply(alpha: number): Vec3f;
  /**
   * this / alpha
   * @param alpha Scale factor
   */
  divide(alpha: number): Vec3f;
  toVec3i(): Vec3i;
  toVec3d(): Vec3d;
  /**
   * @param other Other instance
   */
  equals(other: Vec3f): boolean;
  /**
   * @param obj Object to compare
   */
  equals(obj: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}
export interface Vec3fHost extends ClrHostType<Vec3f> {
  /**
   * Initializer
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   */
  new (item0: number, item1: number, item2: number): Vec3f;
  new (): Vec3f;
}

/** 3-Tuple of int (System.Int32) */
export interface Vec3i {
  /** The value of the first component of this object */
  item0: number;
  /** The value of the second component of this object */
  item1: number;
  /** The value of the third component of this object */
  item2: number;
  readonly item: ClrIndexer<number, number>;
  /**
   * Deconstructing a Vector
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   */
  deconstruct(item0: HostOut<number>, item1: HostOut<number>, item2: HostOut<number>): void;
  /**
   * this + other
   * @param other Other instance
   */
  add(other: Vec3i): Vec3i;
  /**
   * this - other
   * @param other Other instance
   */
  subtract(other: Vec3i): Vec3i;
  /**
   * this * alpha
   * @param alpha Scale factor
   */
  multiply(alpha: number): Vec3i;
  /**
   * this / alpha
   * @param alpha Scale factor
   */
  divide(alpha: number): Vec3i;
  toVec3f(): Vec3f;
  toVec3d(): Vec3d;
  /**
   * @param other Other instance
   */
  equals(other: Vec3i): boolean;
  /**
   * @param obj Object to compare
   */
  equals(obj: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}
export interface Vec3iHost extends ClrHostType<Vec3i> {
  /**
   * Initializer
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   */
  new (item0: number, item1: number, item2: number): Vec3i;
  new (): Vec3i;
}

/** 3-Tuple of short (System.Int16) */
export interface Vec3s {
  /** The value of the first component of this object */
  item0: number;
  /** The value of the second component of this object */
  item1: number;
  /** The value of the third component of this object */
  item2: number;
  readonly item: ClrIndexer<number, number>;
  /**
   * Deconstructing a Vector
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   */
  deconstruct(item0: HostOut<number>, item1: HostOut<number>, item2: HostOut<number>): void;
  /**
   * this + other
   * @param other Other instance
   */
  add(other: Vec3s): Vec3s;
  /**
   * this - other
   * @param other Other instance
   */
  subtract(other: Vec3s): Vec3s;
  /**
   * this * alpha
   * @param alpha Scale factor
   */
  multiply(alpha: number): Vec3s;
  /**
   * this / alpha
   * @param alpha Scale factor
   */
  divide(alpha: number): Vec3s;
  toVec3w(): Vec3w;
  toVec3i(): Vec3i;
  toVec3f(): Vec3f;
  toVec3d(): Vec3d;
  /**
   * @param other Other instance
   */
  equals(other: Vec3s): boolean;
  /**
   * @param obj Object to compare
   */
  equals(obj: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}
export interface Vec3sHost extends ClrHostType<Vec3s> {
  /**
   * Initializer
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   */
  new (item0: number, item1: number, item2: number): Vec3s;
  new (): Vec3s;
}

/** 3-Tuple of ushort (System.UInt16) */
export interface Vec3w {
  /** The value of the first component of this object */
  item0: number;
  /** The value of the second component of this object */
  item1: number;
  /** The value of the third component of this object */
  item2: number;
  readonly item: ClrIndexer<number, number>;
  /**
   * Deconstructing a Vector
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   */
  deconstruct(item0: HostOut<number>, item1: HostOut<number>, item2: HostOut<number>): void;
  /**
   * this + other
   * @param other Other instance
   */
  add(other: Vec3w): Vec3w;
  /**
   * this - other
   * @param other Other instance
   */
  subtract(other: Vec3w): Vec3w;
  /**
   * this * alpha
   * @param alpha Scale factor
   */
  multiply(alpha: number): Vec3w;
  /**
   * this / alpha
   * @param alpha Scale factor
   */
  divide(alpha: number): Vec3w;
  toVec3s(): Vec3s;
  toVec3i(): Vec3i;
  toVec3f(): Vec3f;
  toVec3d(): Vec3d;
  /**
   * @param other Other instance
   */
  equals(other: Vec3w): boolean;
  /**
   * @param obj Object to compare
   */
  equals(obj: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}
export interface Vec3wHost extends ClrHostType<Vec3w> {
  /**
   * Initializer
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   */
  new (item0: number, item1: number, item2: number): Vec3w;
  new (): Vec3w;
}

/** 4-Tuple of byte (System.Byte) */
export interface Vec4b {
  /** The value of the first component of this object */
  item0: number;
  /** The value of the second component of this object */
  item1: number;
  /** The value of the third component of this object */
  item2: number;
  /** The value of the fourth component of this object */
  item3: number;
  readonly item: ClrIndexer<number, number>;
  /**
   * Deconstructing a Vector
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   * @param item3 Item3
   */
  deconstruct(
    item0: HostOut<number>,
    item1: HostOut<number>,
    item2: HostOut<number>,
    item3: HostOut<number>
  ): void;
  /**
   * this + other
   * @param other Other instance
   */
  add(other: Vec4b): Vec4b;
  /**
   * this - other
   * @param other Other instance
   */
  subtract(other: Vec4b): Vec4b;
  /**
   * this * alpha
   * @param alpha Scale factor
   */
  multiply(alpha: number): Vec4b;
  /**
   * this / alpha
   * @param alpha Scale factor
   */
  divide(alpha: number): Vec4b;
  toVec4s(): Vec4s;
  toVec4w(): Vec4w;
  toVec4i(): Vec4i;
  toVec4f(): Vec4f;
  toVec4d(): Vec4d;
  /**
   * @param other Other instance
   */
  equals(other: Vec4b): boolean;
  /**
   * @param obj Object to compare
   */
  equals(obj: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}
export interface Vec4bHost extends ClrHostType<Vec4b> {
  /**
   * Initializer
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   * @param item3 Item3
   */
  new (item0: number, item1: number, item2: number, item3: number): Vec4b;
  new (): Vec4b;
}

/** 4-Tuple of double (System.Double) */
export interface Vec4d {
  /** The value of the first component of this object */
  item0: number;
  /** The value of the second component of this object */
  item1: number;
  /** The value of the third component of this object */
  item2: number;
  /** The value of the fourth component of this object */
  item3: number;
  readonly item: ClrIndexer<number, number>;
  /**
   * Deconstructing a Vector
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   * @param item3 Item3
   */
  deconstruct(
    item0: HostOut<number>,
    item1: HostOut<number>,
    item2: HostOut<number>,
    item3: HostOut<number>
  ): void;
  /**
   * this + other
   * @param other Other instance
   */
  add(other: Vec4d): Vec4d;
  /**
   * this - other
   * @param other Other instance
   */
  subtract(other: Vec4d): Vec4d;
  /**
   * this * alpha
   * @param alpha Scale factor
   */
  multiply(alpha: number): Vec4d;
  /**
   * this / alpha
   * @param alpha Scale factor
   */
  divide(alpha: number): Vec4d;
  /**
   * @param other Other instance
   */
  equals(other: Vec4d): boolean;
  /**
   * @param obj Object to compare
   */
  equals(obj: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}
export interface Vec4dHost extends ClrHostType<Vec4d> {
  /**
   * Initializer
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   * @param item3 Item3
   */
  new (item0: number, item1: number, item2: number, item3: number): Vec4d;
  new (): Vec4d;
}

/** 4-Tuple of float (System.Single) */
export interface Vec4f {
  /** The value of the first component of this object */
  item0: number;
  /** The value of the second component of this object */
  item1: number;
  /** The value of the third component of this object */
  item2: number;
  /** The value of the fourth component of this object */
  item3: number;
  readonly item: ClrIndexer<number, number>;
  /**
   * Deconstructing a Vector
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   * @param item3 Item3
   */
  deconstruct(
    item0: HostOut<number>,
    item1: HostOut<number>,
    item2: HostOut<number>,
    item3: HostOut<number>
  ): void;
  /**
   * this + other
   * @param other Other instance
   */
  add(other: Vec4f): Vec4f;
  /**
   * this - other
   * @param other Other instance
   */
  subtract(other: Vec4f): Vec4f;
  /**
   * this * alpha
   * @param alpha Scale factor
   */
  multiply(alpha: number): Vec4f;
  /**
   * this / alpha
   * @param alpha Scale factor
   */
  divide(alpha: number): Vec4f;
  toVec4i(): Vec4i;
  toVec4d(): Vec4d;
  /**
   * @param other Other instance
   */
  equals(other: Vec4f): boolean;
  /**
   * @param obj Object to compare
   */
  equals(obj: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}
export interface Vec4fHost extends ClrHostType<Vec4f> {
  /**
   * Initializer
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   * @param item3 Item3
   */
  new (item0: number, item1: number, item2: number, item3: number): Vec4f;
  new (): Vec4f;
}

/** 4-Tuple of int (System.Int32) */
export interface Vec4i {
  /** The value of the first component of this object */
  item0: number;
  /** The value of the second component of this object */
  item1: number;
  /** The value of the third component of this object */
  item2: number;
  /** The value of the fourth component of this object */
  item3: number;
  readonly item: ClrIndexer<number, number>;
  /**
   * Deconstructing a Vector
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   * @param item3 Item3
   */
  deconstruct(
    item0: HostOut<number>,
    item1: HostOut<number>,
    item2: HostOut<number>,
    item3: HostOut<number>
  ): void;
  /**
   * this + other
   * @param other Other instance
   */
  add(other: Vec4i): Vec4i;
  /**
   * this - other
   * @param other Other instance
   */
  subtract(other: Vec4i): Vec4i;
  /**
   * this * alpha
   * @param alpha Scale factor
   */
  multiply(alpha: number): Vec4i;
  /**
   * this / alpha
   * @param alpha Scale factor
   */
  divide(alpha: number): Vec4i;
  toVec4f(): Vec4f;
  toVec4d(): Vec4d;
  /**
   * @param other Other instance
   */
  equals(other: Vec4i): boolean;
  /**
   * @param obj Object to compare
   */
  equals(obj: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}
export interface Vec4iHost extends ClrHostType<Vec4i> {
  /**
   * Initializer
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   * @param item3 Item3
   */
  new (item0: number, item1: number, item2: number, item3: number): Vec4i;
  new (): Vec4i;
}

/** 4-Tuple of short (System.Int16) */
export interface Vec4s {
  /** The value of the first component of this object */
  item0: number;
  /** The value of the second component of this object */
  item1: number;
  /** The value of the third component of this object */
  item2: number;
  /** The value of the fourth component of this object */
  item3: number;
  readonly item: ClrIndexer<number, number>;
  /**
   * Deconstructing a Vector
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   * @param item3 Item3
   */
  deconstruct(
    item0: HostOut<number>,
    item1: HostOut<number>,
    item2: HostOut<number>,
    item3: HostOut<number>
  ): void;
  /**
   * this + other
   * @param other Other instance
   */
  add(other: Vec4s): Vec4s;
  /**
   * this - other
   * @param other Other instance
   */
  subtract(other: Vec4s): Vec4s;
  /**
   * this * alpha
   * @param alpha Scale factor
   */
  multiply(alpha: number): Vec4s;
  /**
   * this / alpha
   * @param alpha Scale factor
   */
  divide(alpha: number): Vec4s;
  toVec4w(): Vec4w;
  toVec4i(): Vec4i;
  toVec4f(): Vec4f;
  toVec4d(): Vec4d;
  /**
   * @param other Other instance
   */
  equals(other: Vec4s): boolean;
  /**
   * @param obj Object to compare
   */
  equals(obj: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}
export interface Vec4sHost extends ClrHostType<Vec4s> {
  /**
   * Initializer
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   * @param item3 Item3
   */
  new (item0: number, item1: number, item2: number, item3: number): Vec4s;
  new (): Vec4s;
}

/** 4-Tuple of ushort (System.UInt16) */
export interface Vec4w {
  /** The value of the first component of this object */
  item0: number;
  /** The value of the second component of this object */
  item1: number;
  /** The value of the third component of this object */
  item2: number;
  /** The value of the fourth component of this object */
  item3: number;
  readonly item: ClrIndexer<number, number>;
  /**
   * Deconstructing a Vector
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   * @param item3 Item3
   */
  deconstruct(
    item0: HostOut<number>,
    item1: HostOut<number>,
    item2: HostOut<number>,
    item3: HostOut<number>
  ): void;
  /**
   * this + other
   * @param other Other instance
   */
  add(other: Vec4w): Vec4w;
  /**
   * this - other
   * @param other Other instance
   */
  subtract(other: Vec4w): Vec4w;
  /**
   * this * alpha
   * @param alpha Scale factor
   */
  multiply(alpha: number): Vec4w;
  /**
   * this / alpha
   * @param alpha Scale factor
   */
  divide(alpha: number): Vec4w;
  toVec4s(): Vec4s;
  toVec4i(): Vec4i;
  toVec4f(): Vec4f;
  toVec4d(): Vec4d;
  /**
   * @param other Other instance
   */
  equals(other: Vec4w): boolean;
  /**
   * @param obj Object to compare
   */
  equals(obj: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}
export interface Vec4wHost extends ClrHostType<Vec4w> {
  /**
   * Initializer
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   * @param item3 Item3
   */
  new (item0: number, item1: number, item2: number, item3: number): Vec4w;
  new (): Vec4w;
}

/** 6-Tuple of byte (System.Byte) */
export interface Vec6b {
  /** The value of the first component of this object */
  item0: number;
  /** The value of the second component of this object */
  item1: number;
  /** The value of the third component of this object */
  item2: number;
  /** The value of the fourth component of this object */
  item3: number;
  /** The value of the fifth component of this object */
  item4: number;
  /** The value of the sixth component of this object */
  item5: number;
  readonly item: ClrIndexer<number, number>;
  /**
   * Deconstructing a Vector
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   * @param item3 Item3
   * @param item4 Item4
   * @param item5 Item5
   */
  deconstruct(
    item0: HostOut<number>,
    item1: HostOut<number>,
    item2: HostOut<number>,
    item3: HostOut<number>,
    item4: HostOut<number>,
    item5: HostOut<number>
  ): void;
  /**
   * this + other
   * @param other Other instance
   */
  add(other: Vec6b): Vec6b;
  /**
   * this - other
   * @param other Other instance
   */
  subtract(other: Vec6b): Vec6b;
  /**
   * this * alpha
   * @param alpha Scale factor
   */
  multiply(alpha: number): Vec6b;
  /**
   * this / alpha
   * @param alpha Scale factor
   */
  divide(alpha: number): Vec6b;
  toVec6s(): Vec6s;
  toVec6w(): Vec6w;
  toVec6i(): Vec6i;
  toVec6f(): Vec6f;
  toVec6d(): Vec6d;
  /**
   * @param other Other instance
   */
  equals(other: Vec6b): boolean;
  /**
   * @param obj Object to compare
   */
  equals(obj: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}
export interface Vec6bHost extends ClrHostType<Vec6b> {
  /**
   * Initializer
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   * @param item3 Item3
   * @param item4 Item4
   * @param item5 Item5
   */
  new (
    item0: number,
    item1: number,
    item2: number,
    item3: number,
    item4: number,
    item5: number
  ): Vec6b;
  new (): Vec6b;
}

/** 6-Tuple of double (System.Double) */
export interface Vec6d {
  /** The value of the first component of this object */
  item0: number;
  /** The value of the second component of this object */
  item1: number;
  /** The value of the third component of this object */
  item2: number;
  /** The value of the fourth component of this object */
  item3: number;
  /** The value of the fifth component of this object */
  item4: number;
  /** The value of the sixth component of this object */
  item5: number;
  readonly item: ClrIndexer<number, number>;
  /**
   * Deconstructing a Vector
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   * @param item3 Item3
   * @param item4 Item4
   * @param item5 Item5
   */
  deconstruct(
    item0: HostOut<number>,
    item1: HostOut<number>,
    item2: HostOut<number>,
    item3: HostOut<number>,
    item4: HostOut<number>,
    item5: HostOut<number>
  ): void;
  /**
   * this + other
   * @param other Other instance
   */
  add(other: Vec6d): Vec6d;
  /**
   * this - other
   * @param other Other instance
   */
  subtract(other: Vec6d): Vec6d;
  /**
   * this * alpha
   * @param alpha Scale factor
   */
  multiply(alpha: number): Vec6d;
  /**
   * this / alpha
   * @param alpha Scale factor
   */
  divide(alpha: number): Vec6d;
  /**
   * @param other Other instance
   */
  equals(other: Vec6d): boolean;
  /**
   * @param obj Object to compare
   */
  equals(obj: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}
export interface Vec6dHost extends ClrHostType<Vec6d> {
  /**
   * Initializer
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   * @param item3 Item3
   * @param item4 Item4
   * @param item5 Item5
   */
  new (
    item0: number,
    item1: number,
    item2: number,
    item3: number,
    item4: number,
    item5: number
  ): Vec6d;
  new (): Vec6d;
}

/** 6-Tuple of float (System.Single) */
export interface Vec6f {
  /** The value of the first component of this object */
  item0: number;
  /** The value of the second component of this object */
  item1: number;
  /** The value of the third component of this object */
  item2: number;
  /** The value of the fourth component of this object */
  item3: number;
  /** The value of the fifth component of this object */
  item4: number;
  /** The value of the sixth component of this object */
  item5: number;
  readonly item: ClrIndexer<number, number>;
  /**
   * Deconstructing a Vector
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   * @param item3 Item3
   * @param item4 Item4
   * @param item5 Item5
   */
  deconstruct(
    item0: HostOut<number>,
    item1: HostOut<number>,
    item2: HostOut<number>,
    item3: HostOut<number>,
    item4: HostOut<number>,
    item5: HostOut<number>
  ): void;
  /**
   * this + other
   * @param other Other instance
   */
  add(other: Vec6f): Vec6f;
  /**
   * this - other
   * @param other Other instance
   */
  subtract(other: Vec6f): Vec6f;
  /**
   * this * alpha
   * @param alpha Scale factor
   */
  multiply(alpha: number): Vec6f;
  /**
   * this / alpha
   * @param alpha Scale factor
   */
  divide(alpha: number): Vec6f;
  toVec6i(): Vec6i;
  toVec6d(): Vec6d;
  /**
   * @param other Other instance
   */
  equals(other: Vec6f): boolean;
  /**
   * @param obj Object to compare
   */
  equals(obj: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}
export interface Vec6fHost extends ClrHostType<Vec6f> {
  /**
   * Initializer
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   * @param item3 Item3
   * @param item4 Item4
   * @param item5 Item5
   */
  new (
    item0: number,
    item1: number,
    item2: number,
    item3: number,
    item4: number,
    item5: number
  ): Vec6f;
  new (): Vec6f;
}

/** 6-Tuple of int (System.Int32) */
export interface Vec6i {
  /** The value of the first component of this object */
  item0: number;
  /** The value of the second component of this object */
  item1: number;
  /** The value of the third component of this object */
  item2: number;
  /** The value of the fourth component of this object */
  item3: number;
  /** The value of the fourth component of this object */
  item4: number;
  /** The value of the sixth component of this object */
  item5: number;
  readonly item: ClrIndexer<number, number>;
  /**
   * Deconstructing a Vector
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   * @param item3 Item3
   * @param item4 Item4
   * @param item5 Item5
   */
  deconstruct(
    item0: HostOut<number>,
    item1: HostOut<number>,
    item2: HostOut<number>,
    item3: HostOut<number>,
    item4: HostOut<number>,
    item5: HostOut<number>
  ): void;
  /**
   * this + other
   * @param other Other instance
   */
  add(other: Vec6i): Vec6i;
  /**
   * this - other
   * @param other Other instance
   */
  subtract(other: Vec6i): Vec6i;
  /**
   * this * alpha
   * @param alpha Scale factor
   */
  multiply(alpha: number): Vec6i;
  /**
   * this / alpha
   * @param alpha Scale factor
   */
  divide(alpha: number): Vec6i;
  toVec6f(): Vec6f;
  toVec6d(): Vec6d;
  /**
   * @param other Other instance
   */
  equals(other: Vec6i): boolean;
  /**
   * @param obj Object to compare
   */
  equals(obj: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}
export interface Vec6iHost extends ClrHostType<Vec6i> {
  /**
   * Initializer
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   * @param item3 Item3
   * @param item4 Item4
   * @param item5 Item5
   */
  new (
    item0: number,
    item1: number,
    item2: number,
    item3: number,
    item4: number,
    item5: number
  ): Vec6i;
  new (): Vec6i;
}

/** 6-Tuple of short (System.Int16) */
export interface Vec6s {
  /** The value of the first component of this object */
  item0: number;
  /** The value of the second component of this object */
  item1: number;
  /** The value of the third component of this object */
  item2: number;
  /** The value of the fourth component of this object */
  item3: number;
  /** The value of the fifth component of this object */
  item4: number;
  /** The value of the sixth component of this object */
  item5: number;
  readonly item: ClrIndexer<number, number>;
  /**
   * Deconstructing a Vector
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   * @param item3 Item3
   * @param item4 Item4
   * @param item5 Item5
   */
  deconstruct(
    item0: HostOut<number>,
    item1: HostOut<number>,
    item2: HostOut<number>,
    item3: HostOut<number>,
    item4: HostOut<number>,
    item5: HostOut<number>
  ): void;
  /**
   * this + other
   * @param other Other instance
   */
  add(other: Vec6s): Vec6s;
  /**
   * this - other
   * @param other Other instance
   */
  subtract(other: Vec6s): Vec6s;
  /**
   * this * alpha
   * @param alpha Scale factor
   */
  multiply(alpha: number): Vec6s;
  /**
   * this / alpha
   * @param alpha Scale factor
   */
  divide(alpha: number): Vec6s;
  toVec6w(): Vec6w;
  toVec6i(): Vec6i;
  toVec6f(): Vec6f;
  toVec6d(): Vec6d;
  /**
   * @param other Other instance
   */
  equals(other: Vec6s): boolean;
  /**
   * @param obj Object to compare
   */
  equals(obj: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}
export interface Vec6sHost extends ClrHostType<Vec6s> {
  /**
   * Initializer
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   * @param item3 Item3
   * @param item4 Item4
   * @param item5 Item5
   */
  new (
    item0: number,
    item1: number,
    item2: number,
    item3: number,
    item4: number,
    item5: number
  ): Vec6s;
  new (): Vec6s;
}

/** 4-Tuple of ushort (System.UInt16) */
export interface Vec6w {
  /** The value of the first component of this object */
  item0: number;
  /** The value of the second component of this object */
  item1: number;
  /** The value of the third component of this object */
  item2: number;
  /** The value of the fourth component of this object */
  item3: number;
  /** The value of the fifth component of this object */
  item4: number;
  /** The value of the sixth component of this object */
  item5: number;
  readonly item: ClrIndexer<number, number>;
  /**
   * Deconstructing a Vector
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   * @param item3 Item3
   * @param item4 Item4
   * @param item5 Item5
   */
  deconstruct(
    item0: HostOut<number>,
    item1: HostOut<number>,
    item2: HostOut<number>,
    item3: HostOut<number>,
    item4: HostOut<number>,
    item5: HostOut<number>
  ): void;
  /**
   * this + other
   * @param other Other instance
   */
  add(other: Vec6w): Vec6w;
  /**
   * this - other
   * @param other Other instance
   */
  subtract(other: Vec6w): Vec6w;
  /**
   * this * alpha
   * @param alpha Scale factor
   */
  multiply(alpha: number): Vec6w;
  /**
   * this / alpha
   * @param alpha Scale factor
   */
  divide(alpha: number): Vec6w;
  toVec6s(): Vec6s;
  toVec6i(): Vec6i;
  toVec6f(): Vec6f;
  toVec6d(): Vec6d;
  /**
   * @param other Other instance
   */
  equals(other: Vec6w): boolean;
  /**
   * @param obj Object to compare
   */
  equals(obj: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}
export interface Vec6wHost extends ClrHostType<Vec6w> {
  /**
   * Initializer
   * @param item0 Item0
   * @param item1 Item1
   * @param item2 Item2
   * @param item3 Item3
   * @param item4 Item4
   * @param item5 Item5
   */
  new (
    item0: number,
    item1: number,
    item2: number,
    item3: number,
    item4: number,
    item5: number
  ): Vec6w;
  new (): Vec6w;
}
