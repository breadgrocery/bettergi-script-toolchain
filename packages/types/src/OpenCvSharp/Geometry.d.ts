// OpenCvSharp 4.11.0.20250507 generated declarations
import type {
  ClrArray,
  ClrArray2D,
  ClrEnumerable,
  ClrHostType,
  ClrIndexer,
  ClrObject,
  HostOut
} from "../Microsoft/ClearScript";
import type { CriteriaTypes } from "./Enums";
import type { InputArrayLike } from "./InputOutputArray";
import type { Mat } from "./Mat";
import type {
  Vec2d,
  Vec2f,
  Vec2i,
  Vec3b,
  Vec3d,
  Vec3f,
  Vec3i,
  Vec4d,
  Vec4f,
  Vec4i,
  Vec6d,
  Vec6f
} from "./Vec";

/** circle structure retrieved from cvHoughCircle */
export interface CircleSegment {
  /** Center coordinate of the circle */
  center: Point2f;
  /** Radius */
  radius: number;
  /**
   * Specifies whether this object contains the same members as the specified Object
   * @param other The Object to test
   */
  equals(other: CircleSegment): boolean;
  /**
   * Specifies whether this object contains the same members as the specified Object
   * @param obj The Object to test
   */
  equals(obj: unknown): boolean;
  /** Returns a hash code for this object */
  getHashCode(): number;
  /** Converts this object to a human readable string */
  toString(): string;
}
export interface CircleSegmentHost extends ClrHostType<CircleSegment> {
  /**
   * Constructor
   * @param center center
   * @param radius radius
   */
  new (center: Point2f, radius: number): CircleSegment;
  new (): CircleSegment;
}

/** Struct for matching: query descriptor index, train descriptor index */
export interface DMatch extends ClrObject {
  /** query descriptor index */
  queryIdx: number;
  /** train descriptor index */
  trainIdx: number;
  /** train image index */
  imgIdx: number;
  distance: number;
  /**
   * Compares by distance (less is better)
   * @param other Other instance
   */
  compareTo(other: DMatch): number;
  toVec4f(): Vec4f;
}
export interface DMatchHost extends ClrHostType<DMatch> {
  /**
   * Struct for matching: query descriptor index, train descriptor index
   * @param queryIdx Query idx
   * @param trainIdx Train idx
   * @param imgIdx Img idx
   * @param distance Distance
   */
  new (queryIdx: number, trainIdx: number, imgIdx: number, distance: number): DMatch;
  /**
   * Constructor
   * @param queryIdx Query idx
   * @param trainIdx Train idx
   * @param distance Distance
   */
  new (queryIdx: number, trainIdx: number, distance: number): DMatch;
  new (): DMatch;
  empty(): DMatch;
  /**
   * @param v Value
   */
  fromVec4f(v: Vec4f): DMatch;
}

/** Information about the image topology for cv::findContours */
export interface HierarchyIndex extends ClrObject {
  next: number;
  previous: number;
  child: number;
  parent: number;
  toVec4i(): Vec4i;
}
export interface HierarchyIndexHost extends ClrHostType<HierarchyIndex> {
  new (): HierarchyIndex;
  /**
   * @param next Next
   * @param previous Previous
   * @param child Child
   * @param parent Parent
   */
  new (next: number, previous: number, child: number, parent: number): HierarchyIndex;
  /**
   * @param vec Input vector
   */
  fromVec4i(vec: Vec4i): HierarchyIndex;
}

/** Data structure for salient point detectors */
export interface KeyPoint extends ClrObject {
  /** Coordinate of the point */
  pt: Point2f;
  /** Feature size */
  size: number;
  /** Feature orientation in degrees (has negative value if the orientation is not defined/not computed) */
  angle: number;
  /** Feature strength (can be used to select only the most prominent key points) */
  response: number;
  /** Scale-space octave in which the feature has been found; may correlate with the size */
  octave: number;
  /** Point class (can be used by feature classifiers or object detectors) */
  classId: number;
}
export interface KeyPointHost extends ClrHostType<KeyPoint> {
  /**
   * Data structure for salient point detectors
   * @param pt Coordinate of the point
   * @param size Feature size
   * @param angle Feature orientation in degrees
   * @param response Feature strength (can be used to select only the most prominent key points)
   * @param octave Scale-space octave in which the feature has been found; may correlate with the size
   * @param classId Point class (can be used by feature classifiers or object detectors)
   */
  new (
    pt: Point2f,
    size: number,
    angle?: number,
    response?: number,
    octave?: number,
    classId?: number
  ): KeyPoint;
  /**
   * Complete constructor
   * @param x X-coordinate of the point
   * @param y Y-coordinate of the point
   * @param size Feature size
   * @param angle Feature orientation in degrees
   * @param response Feature strength (can be used to select only the most prominent key points)
   * @param octave Scale-space octave in which the feature has been found; may correlate with the size
   * @param classId Point class (can be used by feature classifiers or object detectors)
   */
  new (
    x: number,
    y: number,
    size: number,
    angle?: number,
    response?: number,
    octave?: number,
    classId?: number
  ): KeyPoint;
  new (): KeyPoint;
}

/** A class filters a vector of keypoints */
export interface KeyPointsFilterHost extends ClrHostType<unknown> {
  /**
   * Remove keypoints within borderPixels of an image edge
   * @param keypoints Keypoints
   * @param imageSize Image size
   * @param borderSize Border size
   */
  runByImageBorder(
    keypoints: ClrEnumerable<KeyPoint>,
    imageSize: Size,
    borderSize: number
  ): ClrArray<KeyPoint>;
  /**
   * Remove keypoints of sizes out of range
   * @param keypoints Keypoints
   * @param minSize Min size
   * @param maxSize Max size
   */
  runByKeypointSize(
    keypoints: ClrEnumerable<KeyPoint>,
    minSize: number,
    maxSize?: number
  ): ClrArray<KeyPoint>;
  /**
   * Remove keypoints from some image by mask for pixels of this image
   * @param keypoints Keypoints
   * @param mask Optional operation mask
   */
  runByPixelsMask(keypoints: ClrEnumerable<KeyPoint>, mask: Mat): ClrArray<KeyPoint>;
  /**
   * Remove duplicated keypoints
   * @param keypoints Keypoints
   */
  removeDuplicated(keypoints: ClrEnumerable<KeyPoint>): ClrArray<KeyPoint>;
  /**
   * Remove duplicated keypoints and sort the remaining keypoints
   * @param keypoints Keypoints
   */
  removeDuplicatedSorted(keypoints: ClrEnumerable<KeyPoint>): ClrArray<KeyPoint>;
  /**
   * Retain the specified number of the best keypoints (according to the response)
   * @param keypoints Keypoints
   * @param nPoints N points
   */
  retainBest(keypoints: ClrEnumerable<KeyPoint>, nPoints: number): ClrArray<KeyPoint>;
}

/** 2-dimentional line vector */
export interface Line2D extends ClrObject {
  /** The X component of the normalized vector collinear to the line */
  readonly vx: number;
  /** The Y component of the normalized vector collinear to the line */
  readonly vy: number;
  /** X-coordinate of some point on the line */
  readonly x1: number;
  /** Y-coordinate of some point on the line */
  readonly y1: number;
  getVectorRadian(): number;
  getVectorAngle(): number;
  /**
   * Returns the distance between this line and the specified point
   * @param point Point
   */
  distance(point: Point): number;
  /**
   * Returns the distance between this line and the specified point
   * @param point Point
   */
  distance(point: Point2f): number;
  /**
   * Returns the distance between this line and the specified point
   * @param point Point
   */
  distance(point: Point2d): number;
  /**
   * Returns the distance between this line and the specified point
   * @param x X coordinate
   * @param y Y coordinate
   */
  distance(x: number, y: number): number;
  /**
   * Fits this line to the specified size (for drawing)
   * @param width Width of fit size
   * @param height Height of fit size
   * @param pt1 1st edge point of fitted line
   * @param pt2 2nd edge point of fitted line
   */
  fitSize(width: number, height: number, pt1: HostOut<Point>, pt2: HostOut<Point>): void;
}
export interface Line2DHost extends ClrHostType<Line2D> {
  /**
   * Initializes this object
   * @param vx The X component of the normalized vector collinear to the line
   * @param vy The Y component of the normalized vector collinear to the line
   * @param x1 Z-coordinate of some point on the line
   * @param y1 Z-coordinate of some point on the line
   */
  new (vx: number, vy: number, x1: number, y1: number): Line2D;
  /**
   * Initializes by cvFitLine output
   * @param line The returned value from cvFitLine
   */
  new (line: ClrArray<number>): Line2D;
}

/** A 3-dimensional line object */
export interface Line3D extends ClrObject {
  /** The X component of the normalized vector collinear to the line */
  readonly vx: number;
  /** The Y component of the normalized vector collinear to the line */
  readonly vy: number;
  /** The Z component of the normalized vector collinear to the line */
  readonly vz: number;
  /** X-coordinate of some point on the line */
  readonly x1: number;
  /** Y-coordinate of some point on the line */
  readonly y1: number;
  /** Z-coordinate of some point on the line */
  readonly z1: number;
  /**
   * Perpendicular foot
   * @param point Point
   */
  perpendicularFoot(point: Point3f): Point3d;
  /**
   * Perpendicular foot
   * @param point Point
   */
  perpendicularFoot(point: Point3d): Point3d;
  /**
   * Perpendicular foot
   * @param x X coordinate
   * @param y Y coordinate
   * @param z Z coordinate
   */
  perpendicularFoot(x: number, y: number, z: number): Point3d;
  /**
   * Returns the distance between this line and the specified point
   * @param point Point
   */
  distance(point: Point3f): number;
  /**
   * Returns the distance between this line and the specified point
   * @param point Point
   */
  distance(point: Point3d): number;
  /**
   * Returns the distance between this line and the specified point
   * @param x X coordinate
   * @param y Y coordinate
   * @param z Z coordinate
   */
  distance(x: number, y: number, z: number): number;
}
export interface Line3DHost extends ClrHostType<Line3D> {
  /**
   * Initializes this object
   * @param vx The X component of the normalized vector collinear to the line
   * @param vy The Y component of the normalized vector collinear to the line
   * @param vz The Z component of the normalized vector collinear to the line
   * @param x1 Z-coordinate of some point on the line
   * @param y1 Z-coordinate of some point on the line
   * @param z1 Z-coordinate of some point on the line
   */
  new (vx: number, vy: number, vz: number, x1: number, y1: number, z1: number): Line3D;
  /**
   * Initializes by cvFitLine output
   * @param line The returned value from cvFitLine
   */
  new (line: ClrArray<number>): Line3D;
}

/** Line segment structure retrieved from cvHoughLines2 */
export interface LineSegmentPoint {
  /** 1st Point */
  p1: Point;
  /** 2nd Point */
  p2: Point;
  /**
   * Specifies whether this object contains the same members as the specified Object
   * @param other The Object to test
   */
  equals(other: LineSegmentPoint): boolean;
  /**
   * Specifies whether this object contains the same members as the specified Object
   * @param obj The Object to test
   */
  equals(obj: unknown): boolean;
  /** Returns a hash code for this object */
  getHashCode(): number;
  /** Converts this object to a human readable string */
  toString(): string;
  /**
   * Calculates a intersection of the specified two lines
   * @param line Line
   */
  lineIntersection(line: LineSegmentPoint): Point | null;
  /**
   * Calculates a intersection of the specified two segments
   * @param seg Seg
   */
  segmentIntersection(seg: LineSegmentPoint): Point | null;
  /**
   * Returns a boolean value indicating whether the specified two segments intersect
   * @param seg Seg
   */
  intersectedSegments(seg: LineSegmentPoint): boolean;
  length(): number;
  /**
   * Translates the Point by the specified amount
   * @param x The amount to offset the x-coordinate
   * @param y The amount to offset the y-coordinate
   */
  offset(x: number, y: number): void;
  /**
   * Translates the Point by the specified amount
   * @param p The Point used offset this CvPoint
   */
  offset(p: Point): void;
}
export interface LineSegmentPointHost extends ClrHostType<LineSegmentPoint> {
  /**
   * Constructor
   * @param p1 1st Point
   * @param p2 2nd Point
   */
  new (p1: Point, p2: Point): LineSegmentPoint;
  new (): LineSegmentPoint;
  /**
   * Calculates a intersection of the specified two lines
   * @param line1 Line1
   * @param line2 Line2
   */
  lineIntersection(line1: LineSegmentPoint, line2: LineSegmentPoint): Point | null;
  /**
   * Calculates a intersection of the specified two segments
   * @param seg1 Seg1
   * @param seg2 Seg2
   */
  segmentIntersection(seg1: LineSegmentPoint, seg2: LineSegmentPoint): Point | null;
  /**
   * Returns a boolean value indicating whether the specified two segments intersect
   * @param seg1 Seg1
   * @param seg2 Seg2
   */
  intersectedSegments(seg1: LineSegmentPoint, seg2: LineSegmentPoint): boolean;
  /**
   * Returns a boolean value indicating whether a line and a segment intersect
   * @param line Line
   * @param seg Segment
   */
  intersectedLineAndSegment(line: LineSegmentPoint, seg: LineSegmentPoint): boolean;
  /**
   * Calculates a intersection of a line and a segment
   * @param line Line
   * @param seg Seg
   */
  lineAndSegmentIntersection(line: LineSegmentPoint, seg: LineSegmentPoint): Point | null;
}

/** Polar line segment retrieved from cvHoughLines2 */
export interface LineSegmentPolar {
  /** Length of the line */
  rho: number;
  /** Angle of the line (radian) */
  theta: number;
  /**
   * Specifies whether this object contains the same members as the specified Object
   * @param other The Object to test
   */
  equals(other: LineSegmentPolar): boolean;
  /**
   * Specifies whether this object contains the same members as the specified Object
   * @param obj The Object to test
   */
  equals(obj: unknown): boolean;
  /** Returns a hash code for this object */
  getHashCode(): number;
  /** Converts this object to a human readable string */
  toString(): string;
  /**
   * Calculates a intersection of the specified two lines
   * @param line Line
   */
  lineIntersection(line: LineSegmentPolar): Point | null;
  /**
   * Convert To LineSegmentPoint
   * @param scale Scale factor
   */
  toSegmentPoint(scale: number): LineSegmentPoint;
  /**
   * Converts to a line segment with the specified x coordinates at both ends
   * @param x1 X1
   * @param x2 X2
   */
  toSegmentPointX(x1: number, x2: number): LineSegmentPoint;
  /**
   * Converts to a line segment with the specified y coordinates at both ends
   * @param y1 Y1
   * @param y2 Y2
   */
  toSegmentPointY(y1: number, y2: number): LineSegmentPoint;
  /**
   * @param y Y coordinate
   */
  xPosOfLine(y: number): number | null;
  /**
   * @param x X coordinate
   */
  yPosOfLine(x: number): number | null;
}
export interface LineSegmentPolarHost extends ClrHostType<LineSegmentPolar> {
  /**
   * Constructor
   * @param rho Length of the line
   * @param theta Angle of the line (radian)
   */
  new (rho: number, theta: number): LineSegmentPolar;
  new (): LineSegmentPolar;
  /**
   * Calculates a intersection of the specified two lines
   * @param line1 Line1
   * @param line2 Line2
   */
  lineIntersection(line1: LineSegmentPolar, line2: LineSegmentPolar): Point | null;
}

/** Raster image moments */
export interface Moments extends ClrObject {
  /** spatial moments */
  m00: number;
  /** spatial moments */
  m10: number;
  /** spatial moments */
  m01: number;
  /** spatial moments */
  m20: number;
  /** spatial moments */
  m11: number;
  /** spatial moments */
  m02: number;
  /** spatial moments */
  m30: number;
  /** spatial moments */
  m21: number;
  /** spatial moments */
  m12: number;
  /** spatial moments */
  m03: number;
  /** central moments */
  mu20: number;
  /** central moments */
  mu11: number;
  /** central moments */
  mu02: number;
  /** central moments */
  mu30: number;
  /** central moments */
  mu21: number;
  /** central moments */
  mu12: number;
  /** central moments */
  mu03: number;
  /** central normalized moments */
  nu20: number;
  /** central normalized moments */
  nu11: number;
  /** central normalized moments */
  nu02: number;
  /** central normalized moments */
  nu30: number;
  /** central normalized moments */
  nu21: number;
  /** central normalized moments */
  nu12: number;
  /** central normalized moments */
  nu03: number;
  /** computes 7 Hu invariants from the moments */
  huMoments(): ClrArray<number>;
}
export interface MomentsHost extends ClrHostType<Moments> {
  /** Default constructor */
  new (): Moments;
  /**
   * @param m00 M00
   * @param m10 M10
   * @param m01 M01
   * @param m20 M20
   * @param m11 M11
   * @param m02 M02
   * @param m30 M30
   * @param m21 M21
   * @param m12 M12
   * @param m03 M03
   */
  new (
    m00: number,
    m10: number,
    m01: number,
    m20: number,
    m11: number,
    m02: number,
    m30: number,
    m21: number,
    m12: number,
    m03: number
  ): Moments;
  /**
   * Calculates all of the moments up to the third order of a polygon or rasterized shape
   * @param array A raster image (single-channel, 8-bit or floating-point 2D array) or an array
   * @param binaryImage If it is true, then all the non-zero image pixels are treated as 1’s
   */
  new (array: InputArrayLike, binaryImage?: boolean): Moments;
  /**
   * Calculates all of the moments up to the third order of a polygon or rasterized shape
   * @param array A raster image (8-bit) 2D array
   * @param binaryImage If it is true, then all the non-zero image pixels are treated as 1’s
   */
  new (array: ClrArray2D<number>, binaryImage?: boolean): Moments;
  /**
   * Calculates all of the moments up to the third order of a polygon or rasterized shape
   * @param array Array of 2D points
   * @param binaryImage If it is true, then all the non-zero image pixels are treated as 1’s
   */
  new (array: ClrEnumerable<Point>, binaryImage?: boolean): Moments;
  /**
   * Calculates all of the moments up to the third order of a polygon or rasterized shape
   * @param array Array of 2D points
   * @param binaryImage If it is true, then all the non-zero image pixels are treated as 1’s
   */
  new (array: ClrEnumerable<Point2f>, binaryImage?: boolean): Moments;
  readonly NativeStruct: Moments_NativeStructHost;
}

export interface Moments_NativeStruct extends ClrObject {
  m00: number;
  m10: number;
  m01: number;
  m20: number;
  m11: number;
  m02: number;
  m30: number;
  m21: number;
  m12: number;
  m03: number;
  mu20: number;
  mu11: number;
  mu02: number;
  mu30: number;
  mu21: number;
  mu12: number;
  mu03: number;
  inv_sqrt_m00: number;
}
export interface Moments_NativeStructHost extends ClrHostType<Moments_NativeStruct> {
  new (): Moments_NativeStruct;
}

export interface Point extends ClrObject {
  x: number;
  y: number;
  toVec2i(): Vec2i;
  /** Unary plus operator */
  plus(): Point;
  /** Unary minus operator */
  negate(): Point;
  /**
   * Shifts point by a certain offset
   * @param p Point
   */
  add(p: Point): Point;
  /**
   * Shifts point by a certain offset
   * @param p Point
   */
  subtract(p: Point): Point;
  /**
   * Shifts point by a certain offset
   * @param scale Scale factor
   */
  multiply(scale: number): Point;
  /**
   * Returns the distance between the specified two points
   * @param p Point
   */
  distanceTo(p: Point): number;
  /**
   * Calculates the dot product of two 2D vectors
   * @param p Point
   */
  dotProduct(p: Point): number;
  /**
   * Calculates the cross product of two 2D vectors
   * @param p Point
   */
  crossProduct(p: Point): number;
}
export interface PointHost extends ClrHostType<Point> {
  /**
   * @param x X coordinate
   * @param y Y coordinate
   */
  new (x: number, y: number): Point;
  new (): Point;
  /**
   * @param vec Input vector
   */
  fromVec2i(vec: Vec2i): Point;
  /**
   * Returns the distance between the specified two points
   * @param p1 First point
   * @param p2 Second point
   */
  distance(p1: Point, p2: Point): number;
  /**
   * Calculates the dot product of two 2D vectors
   * @param p1 First point
   * @param p2 Second point
   */
  dotProduct(p1: Point, p2: Point): number;
  /**
   * Calculates the cross product of two 2D vectors
   * @param p1 First point
   * @param p2 Second point
   */
  crossProduct(p1: Point, p2: Point): number;
}

export interface Point2d extends ClrObject {
  x: number;
  y: number;
  toPoint(): Point;
  toVec2d(): Vec2d;
  /** Unary plus operator */
  plus(): Point2d;
  /** Unary minus operator */
  negate(): Point2d;
  /**
   * Shifts point by a certain offset
   * @param p Point
   */
  add(p: Point2d): Point2d;
  /**
   * Shifts point by a certain offset
   * @param p Point
   */
  subtract(p: Point2d): Point2d;
  /**
   * Shifts point by a certain offset
   * @param scale Scale factor
   */
  multiply(scale: number): Point2d;
  /**
   * Returns the distance between the specified two points
   * @param p Point
   */
  distanceTo(p: Point2d): number;
  /**
   * Calculates the dot product of two 2D vectors
   * @param p Point
   */
  dotProduct(p: Point2d): number;
  /**
   * Calculates the cross product of two 2D vectors
   * @param p Point
   */
  crossProduct(p: Point2d): number;
}
export interface Point2dHost extends ClrHostType<Point2d> {
  /**
   * @param x X coordinate
   * @param y Y coordinate
   */
  new (x: number, y: number): Point2d;
  new (): Point2d;
  /**
   * @param point Point
   */
  fromPoint(point: Point): Point2d;
  /**
   * @param vec Input vector
   */
  fromVec2d(vec: Vec2d): Point2d;
  /**
   * Returns the distance between the specified two points
   * @param p1 First point
   * @param p2 Second point
   */
  distance(p1: Point2d, p2: Point2d): number;
  /**
   * Calculates the dot product of two 2D vectors
   * @param p1 First point
   * @param p2 Second point
   */
  dotProduct(p1: Point2d, p2: Point2d): number;
  /**
   * Calculates the cross product of two 2D vectors
   * @param p1 First point
   * @param p2 Second point
   */
  crossProduct(p1: Point2d, p2: Point2d): number;
}

export interface Point2f extends ClrObject {
  x: number;
  y: number;
  toPoint(): Point;
  toVec2f(): Vec2f;
  /** Unary plus operator */
  plus(): Point2f;
  /** Unary minus operator */
  negate(): Point2f;
  /**
   * Shifts point by a certain offset
   * @param p Point
   */
  add(p: Point2f): Point2f;
  /**
   * Shifts point by a certain offset
   * @param p Point
   */
  subtract(p: Point2f): Point2f;
  /**
   * Shifts point by a certain offset
   * @param scale Scale factor
   */
  multiply(scale: number): Point2f;
  /**
   * Returns the distance between the specified two points
   * @param p Point
   */
  distanceTo(p: Point2f): number;
  /**
   * Calculates the dot product of two 2D vectors
   * @param p Point
   */
  dotProduct(p: Point2f): number;
  /**
   * Calculates the cross product of two 2D vectors
   * @param p Point
   */
  crossProduct(p: Point2f): number;
}
export interface Point2fHost extends ClrHostType<Point2f> {
  /**
   * @param x X coordinate
   * @param y Y coordinate
   */
  new (x: number, y: number): Point2f;
  new (): Point2f;
  /**
   * @param point Point
   */
  fromPoint(point: Point): Point2f;
  /**
   * @param vec Input vector
   */
  fromVec2f(vec: Vec2f): Point2f;
  /**
   * Returns the distance between the specified two points
   * @param p1 First point
   * @param p2 Second point
   */
  distance(p1: Point2f, p2: Point2f): number;
  /**
   * Calculates the dot product of two 2D vectors
   * @param p1 First point
   * @param p2 Second point
   */
  dotProduct(p1: Point2f, p2: Point2f): number;
  /**
   * Calculates the cross product of two 2D vectors
   * @param p1 First point
   * @param p2 Second point
   */
  crossProduct(p1: Point2f, p2: Point2f): number;
}

export interface Point3d extends ClrObject {
  x: number;
  y: number;
  z: number;
  toPoint3i(): Point3i;
  toVec3d(): Vec3d;
  /** Unary plus operator */
  plus(): Point3d;
  /** Unary minus operator */
  negate(): Point3d;
  /**
   * Shifts point by a certain offset
   * @param p Point
   */
  add(p: Point3d): Point3d;
  /**
   * Shifts point by a certain offset
   * @param p Point
   */
  subtract(p: Point3d): Point3d;
  /**
   * Shifts point by a certain offset
   * @param scale Scale factor
   */
  multiply(scale: number): Point3d;
}
export interface Point3dHost extends ClrHostType<Point3d> {
  /**
   * @param x X coordinate
   * @param y Y coordinate
   * @param z Z coordinate
   */
  new (x: number, y: number, z: number): Point3d;
  new (): Point3d;
  /**
   * @param point Point
   */
  fromPoint3i(point: Point3i): Point3d;
  /**
   * @param vec Input vector
   */
  fromVec3d(vec: Vec3d): Point3d;
}

export interface Point3f extends ClrObject {
  x: number;
  y: number;
  z: number;
  toPoint3i(): Point3i;
  toVec3f(): Vec3f;
  /** Unary plus operator */
  plus(): Point3f;
  /** Unary minus operator */
  negate(): Point3f;
  /**
   * Shifts point by a certain offset
   * @param p Point
   */
  add(p: Point3f): Point3f;
  /**
   * Shifts point by a certain offset
   * @param p Point
   */
  subtract(p: Point3f): Point3f;
  /**
   * Shifts point by a certain offset
   * @param scale Scale factor
   */
  multiply(scale: number): Point3f;
}
export interface Point3fHost extends ClrHostType<Point3f> {
  /**
   * @param x X coordinate
   * @param y Y coordinate
   * @param z Z coordinate
   */
  new (x: number, y: number, z: number): Point3f;
  new (): Point3f;
  /**
   * @param point Point
   */
  fromPoint3i(point: Point3i): Point3f;
  /**
   * @param vec Input vector
   */
  fromVec3f(vec: Vec3f): Point3f;
}

export interface Point3i extends ClrObject {
  x: number;
  y: number;
  z: number;
  toVec3i(): Vec3i;
  /** Unary plus operator */
  plus(): Point3i;
  /** Unary minus operator */
  negate(): Point3i;
  /**
   * Shifts point by a certain offset
   * @param p Point
   */
  add(p: Point3i): Point3i;
  /**
   * Shifts point by a certain offset
   * @param p Point
   */
  subtract(p: Point3i): Point3i;
  /**
   * Shifts point by a certain offset
   * @param scale Scale factor
   */
  multiply(scale: number): Point3i;
}
export interface Point3iHost extends ClrHostType<Point3i> {
  /**
   * @param x X coordinate
   * @param y Y coordinate
   * @param z Z coordinate
   */
  new (x: number, y: number, z: number): Point3i;
  new (): Point3i;
  /**
   * @param vec Input vector
   */
  fromVec3i(vec: Vec3i): Point3i;
}

/** Template class specifying a continuous subsequence (slice) of a sequence */
export interface Range extends ClrObject {
  readonly start: number;
  readonly end: number;
}
export interface RangeHost extends ClrHostType<Range> {
  /**
   * Template class specifying a continuous subsequence (slice) of a sequence
   * @param start Start
   * @param end End
   */
  new (start: number, end: number): Range;
  new (): Range;
  readonly all: Range;
}

/** float Range class */
export interface Rangef extends ClrObject {
  readonly start: number;
  readonly end: number;
  /** Convert to Range */
  toRange(): Range;
}
export interface RangefHost extends ClrHostType<Rangef> {
  /**
   * float Range class
   * @param start Start
   * @param end End
   */
  new (start: number, end: number): Rangef;
  new (): Rangef;
  /** Range(int.MinValue, int.MaxValue) */
  readonly all: Range;
}

/** Stores a set of four integers that represent the location and size of a rectangle */
export interface Rect extends ClrObject {
  /** The x-coordinate of the upper-left corner of the rectangle */
  x: number;
  /** The y-coordinate of the upper-left corner of the rectangle */
  y: number;
  /** The width of the rectangle */
  width: number;
  /** The height of the rectangle */
  height: number;
  /** Gets the y-coordinate of the top edge of this Rect structure */
  top: number;
  /** Gets the y-coordinate that is the sum of the Y and Height property values of this Rect structure */
  readonly bottom: number;
  /** Gets the x-coordinate of the left edge of this Rect structure */
  left: number;
  /** Gets the x-coordinate that is the sum of X and Width property values of this Rect structure */
  readonly right: number;
  /** Coordinate of the left-most rectangle corner [Point(X, Y)] */
  location: Point;
  /** Size of the rectangle [CvSize(Width, Height)] */
  size: Size;
  /** Coordinate of the left-most rectangle corner [Point(X, Y)] */
  readonly topLeft: Point;
  /** Coordinate of the right-most rectangle corner [Point(X+Width, Y+Height)] */
  readonly bottomRight: Point;
  /**
   * Shifts rectangle by a certain offset
   * @param pt Point
   */
  add(pt: Point): Rect;
  /**
   * Expands or shrinks rectangle by a certain amount
   * @param size Size
   */
  add(size: Size): Rect;
  /**
   * Shifts rectangle by a certain offset
   * @param pt Point
   */
  subtract(pt: Point): Rect;
  /**
   * Expands or shrinks rectangle by a certain amount
   * @param size Size
   */
  subtract(size: Size): Rect;
  /**
   * Determines if the specified point is contained within the rectangular region defined by this Rectangle
   * @param x x-coordinate of the point
   * @param y y-coordinate of the point
   */
  contains(x: number, y: number): boolean;
  /**
   * Determines if the specified point is contained within the rectangular region defined by this Rectangle
   * @param pt point
   */
  contains(pt: Point): boolean;
  /**
   * Determines if the specified rectangle is contained within the rectangular region defined by this Rectangle
   * @param rect rectangle
   */
  contains(rect: Rect): boolean;
  /**
   * Inflates this Rect by the specified amount
   * @param width The amount to inflate this Rectangle horizontally
   * @param height The amount to inflate this Rectangle vertically
   */
  inflate(width: number, height: number): void;
  /**
   * Inflates this Rect by the specified amount
   * @param size The amount to inflate this rectangle
   */
  inflate(size: Size): void;
  /**
   * Determines the Rect structure that represents the intersection of two rectangles
   * @param rect A rectangle to intersect
   */
  intersect(rect: Rect): Rect;
  /**
   * Determines if this rectangle intersects with rect
   * @param rect Rectangle
   */
  intersectsWith(rect: Rect): boolean;
  /**
   * Gets a Rect structure that contains the union of two Rect structures
   * @param rect A rectangle to union
   */
  union(rect: Rect): Rect;
}
export interface RectHost extends ClrHostType<Rect> {
  /**
   * Stores a set of four integers that represent the location and size of a rectangle
   * @param x The x-coordinate of the upper-left corner of the rectangle
   * @param y The y-coordinate of the upper-left corner of the rectangle
   * @param width The width of the rectangle
   * @param height The height of the rectangle
   */
  new (x: number, y: number, width: number, height: number): Rect;
  /**
   * Initializes a new instance of the Rectangle class with the specified location and size
   * @param location A Point that represents the upper-left corner of the rectangular region
   * @param size A Size that represents the width and height of the rectangular region
   */
  new (location: Point, size: Size): Rect;
  new (): Rect;
  /**
   * Creates a Rectangle structure with the specified edge locations
   * @param left The x-coordinate of the upper-left corner of this Rectangle structure
   * @param top The y-coordinate of the upper-left corner of this Rectangle structure
   * @param right The x-coordinate of the lower-right corner of this Rectangle structure
   * @param bottom The y-coordinate of the lower-right corner of this Rectangle structure
   */
  fromLTRB(left: number, top: number, right: number, bottom: number): Rect;
  /**
   * Creates and returns an inflated copy of the specified Rect structure
   * @param rect The Rectangle with which to start
   * @param x The amount to inflate this Rectangle horizontally
   * @param y The amount to inflate this Rectangle vertically
   */
  inflate(rect: Rect, x: number, y: number): Rect;
  /**
   * Determines the Rect structure that represents the intersection of two rectangles
   * @param a A rectangle to intersect
   * @param b A rectangle to intersect
   */
  intersect(a: Rect, b: Rect): Rect;
  /**
   * Gets a Rect structure that contains the union of two Rect structures
   * @param a A rectangle to union
   * @param b A rectangle to union
   */
  union(a: Rect, b: Rect): Rect;
}

/** Stores a set of four double-precision floating-point numbers that represent the location and size of */
export interface Rect2d extends ClrObject {
  /** The x-coordinate of the upper-left corner of the rectangle */
  x: number;
  /** The y-coordinate of the upper-left corner of the rectangle */
  y: number;
  /** The width of the rectangle */
  width: number;
  /** The height of the rectangle */
  height: number;
  /** Gets the y-coordinate of the top edge of this Rect2d structure */
  top: number;
  /** Gets the y-coordinate that is the sum of the Y and Height property values of this Rect2d structure */
  readonly bottom: number;
  /** Gets the x-coordinate of the left edge of this Rect2d structure */
  left: number;
  /** Gets the x-coordinate that is the sum of X and Width property values of this Rect2d structure */
  readonly right: number;
  /** Coordinate of the left-most rectangle corner [Point2d(X, Y)] */
  location: Point2d;
  /** Size of the rectangle [CvSize(Width, Height)] */
  size: Size2d;
  /** Coordinate of the left-most rectangle corner [Point2d(X, Y)] */
  readonly topLeft: Point2d;
  /** Coordinate of the right-most rectangle corner [Point2d(X+Width, Y+Height)] */
  readonly bottomRight: Point2d;
  /**
   * Shifts rectangle by a certain offset
   * @param pt Point
   */
  add(pt: Point2d): Rect2d;
  /**
   * Shifts rectangle by a certain offset
   * @param size Size
   */
  add(size: Size2d): Rect2d;
  /**
   * Shifts rectangle by a certain offset
   * @param pt Point
   */
  subtract(pt: Point2d): Rect2d;
  /**
   * Shifts rectangle by a certain offset
   * @param size Size
   */
  subtract(size: Size2d): Rect2d;
  toRect(): Rect;
  /**
   * Determines if the specified point is contained within the rectangular region defined by this Rectangle
   * @param x x-coordinate of the point
   * @param y y-coordinate of the point
   */
  contains(x: number, y: number): boolean;
  /**
   * Determines if the specified point is contained within the rectangular region defined by this Rectangle
   * @param pt point
   */
  contains(pt: Point2d): boolean;
  /**
   * Determines if the specified rectangle is contained within the rectangular region defined by this Rectangle
   * @param rect rectangle
   */
  contains(rect: Rect2d): boolean;
  /**
   * Inflates this Rect by the specified amount
   * @param width The amount to inflate this Rectangle horizontally
   * @param height The amount to inflate this Rectangle vertically
   */
  inflate(width: number, height: number): void;
  /**
   * Inflates this Rect by the specified amount
   * @param size The amount to inflate this rectangle
   */
  inflate(size: Size2d): void;
  /**
   * Determines the Rect2d structure that represents the intersection of two rectangles
   * @param rect A rectangle to intersect
   */
  intersect(rect: Rect2d): Rect2d;
  /**
   * Determines if this rectangle intersects with rect
   * @param rect Rectangle
   */
  intersectsWith(rect: Rect2d): boolean;
  /**
   * Gets a Rect2d structure that contains the union of two Rect2d structures
   * @param rect A rectangle to union
   */
  union(rect: Rect2d): Rect2d;
}
export interface Rect2dHost extends ClrHostType<Rect2d> {
  /**
   * Stores a set of four double-precision floating-point numbers that represent the location and size of
   * @param x The x-coordinate of the upper-left corner of the rectangle
   * @param y The y-coordinate of the upper-left corner of the rectangle
   * @param width The width of the rectangle
   * @param height The height of the rectangle
   */
  new (x: number, y: number, width: number, height: number): Rect2d;
  /**
   * Constructor
   * @param location Location
   * @param size Size
   */
  new (location: Point2d, size: Size2d): Rect2d;
  new (): Rect2d;
  /**
   * @param left Left
   * @param top Top
   * @param right Right
   * @param bottom Bottom
   */
  fromLTRB(left: number, top: number, right: number, bottom: number): Rect2d;
  /**
   * Creates and returns an inflated copy of the specified Rect2d structure
   * @param rect The Rectangle with which to start
   * @param x The amount to inflate this Rectangle horizontally
   * @param y The amount to inflate this Rectangle vertically
   */
  inflate(rect: Rect, x: number, y: number): Rect;
  /**
   * Determines the Rect2d structure that represents the intersection of two rectangles
   * @param a A rectangle to intersect
   * @param b A rectangle to intersect
   */
  intersect(a: Rect2d, b: Rect2d): Rect2d;
  /**
   * Gets a Rect2d structure that contains the union of two Rect2d structures
   * @param a A rectangle to union
   * @param b A rectangle to union
   */
  union(a: Rect2d, b: Rect2d): Rect2d;
}

/** A rectangle with float type coordinates in 2D space */
export interface Rect2f extends ClrObject {
  /** The x-coordinate of the upper-left corner of the rectangle */
  x: number;
  /** The y-coordinate of the upper-left corner of the rectangle */
  y: number;
  /** The width of the rectangle */
  width: number;
  /** The height of the rectangle */
  height: number;
  /** Gets the y-coordinate of the top edge of this Rect2f structure */
  top: number;
  /** Gets the y-coordinate that is the sum of the Y and Height property values of this Rect2f structure */
  readonly bottom: number;
  /** Gets the x-coordinate of the left edge of this Rect2f structure */
  left: number;
  /** Gets the x-coordinate that is the sum of X and Width property values of this Rect2f structure */
  readonly right: number;
  /** Coordinate of the left-most rectangle corner [Point2f(X, Y)] */
  location: Point2f;
  /** Size of the rectangle [CvSize(Width, Height)] */
  size: Size2f;
  /** Coordinate of the left-most rectangle corner [Point2f(X, Y)] */
  readonly topLeft: Point2f;
  /** Coordinate of the right-most rectangle corner [Point2f(X+Width, Y+Height)] */
  readonly bottomRight: Point2f;
  /**
   * Shifts rectangle by a certain offset
   * @param pt Point
   */
  add(pt: Point2f): Rect2f;
  /**
   * Expands or shrinks rectangle by a certain amount
   * @param size Size
   */
  add(size: Size2f): Rect2f;
  /**
   * Shifts rectangle by a certain offset
   * @param pt Point
   */
  subtract(pt: Point2f): Rect2f;
  /**
   * Expands or shrinks rectangle by a certain amount
   * @param size Size
   */
  subtract(size: Size2f): Rect2f;
  /**
   * Determines if the specified point is contained within the rectangular region defined by this Rectangle
   * @param x x-coordinate of the point
   * @param y y-coordinate of the point
   */
  contains(x: number, y: number): boolean;
  /**
   * Determines if the specified point is contained within the rectangular region defined by this Rectangle
   * @param pt point
   */
  contains(pt: Point2f): boolean;
  /**
   * Determines if the specified rectangle is contained within the rectangular region defined by this Rectangle
   * @param rect rectangle
   */
  contains(rect: Rect2f): boolean;
  /**
   * Inflates this Rect by the specified amount
   * @param width The amount to inflate this Rectangle horizontally
   * @param height The amount to inflate this Rectangle vertically
   */
  inflate(width: number, height: number): void;
  /**
   * Inflates this Rect by the specified amount
   * @param size The amount to inflate this rectangle
   */
  inflate(size: Size2f): void;
  /**
   * Determines the Rect2f structure that represents the intersection of two rectangles
   * @param rect A rectangle to intersect
   */
  intersect(rect: Rect2f): Rect2f;
  /**
   * Determines if this rectangle intersects with rect
   * @param rect Rectangle
   */
  intersectsWith(rect: Rect2f): boolean;
  /**
   * Gets a Rect2f structure that contains the union of two Rect2f structures
   * @param rect A rectangle to union
   */
  union(rect: Rect2f): Rect2f;
}
export interface Rect2fHost extends ClrHostType<Rect2f> {
  /**
   * A rectangle with float type coordinates in 2D space
   * @param x The x-coordinate of the upper-left corner of the rectangle
   * @param y The y-coordinate of the upper-left corner of the rectangle
   * @param width The width of the rectangle
   * @param height The height of the rectangle
   */
  new (x: number, y: number, width: number, height: number): Rect2f;
  /**
   * Constructor
   * @param location Location
   * @param size Size
   */
  new (location: Point2f, size: Size2f): Rect2f;
  new (): Rect2f;
  /**
   * @param left Left
   * @param top Top
   * @param right Right
   * @param bottom Bottom
   */
  fromLTRB(left: number, top: number, right: number, bottom: number): Rect2f;
  /**
   * Creates and returns an inflated copy of the specified Rect2f structure
   * @param rect The Rectangle with which to start
   * @param x The amount to inflate this Rectangle horizontally
   * @param y The amount to inflate this Rectangle vertically
   */
  inflate(rect: Rect, x: number, y: number): Rect;
  /**
   * Determines the Rect2f structure that represents the intersection of two rectangles
   * @param a A rectangle to intersect
   * @param b A rectangle to intersect
   */
  intersect(a: Rect2f, b: Rect2f): Rect2f;
  /**
   * Gets a Rect2f structure that contains the union of two Rect2f structures
   * @param a A rectangle to union
   * @param b A rectangle to union
   */
  union(a: Rect2f, b: Rect2f): Rect2f;
}

/** The class represents rotated (i.e. not up-right) rectangles on a plane */
export interface RotatedRect extends ClrObject {
  /** the rectangle mass center */
  center: Point2f;
  /** width and height of the rectangle */
  size: Size2f;
  /** the rotation angle */
  angle: number;
  /** returns 4 vertices of the rectangle */
  points(): ClrArray<Point2f>;
  /** returns the minimal up-right rectangle containing the rotated rectangle */
  boundingRect(): Rect;
}
export interface RotatedRectHost extends ClrHostType<RotatedRect> {
  /**
   * Constructor
   * @param center Center point
   * @param size Size
   * @param angle Rotation angle
   */
  new (center: Point2f, size: Size2f, angle: number): RotatedRect;
  /**
   * Any 3 end points of the RotatedRect
   * @param point1 Point1
   * @param point2 Point2
   * @param point3 Point3
   */
  new (point1: Point2f, point2: Point2f, point3: Point2f): RotatedRect;
  new (): RotatedRect;
  /**
   * Any 3 end points of the RotatedRect
   * @param point1 Point1
   * @param point2 Point2
   * @param point3 Point3
   */
  fromThreeVertexPoints(point1: Point2f, point2: Point2f, point3: Point2f): RotatedRect;
}

/** Template class for a 4-element vector derived from Vec */
export interface Scalar extends ClrObject {
  val0: number;
  val1: number;
  val2: number;
  val3: number;
  readonly item: ClrIndexer<number, number>;
  toDouble(): number;
  toDMatch(): DMatch;
  /**
   * @param it It
   * @param scale Scale factor
   */
  mul(it: Scalar, scale: number): Scalar;
  /**
   * @param it It
   */
  mul(it: Scalar): Scalar;
  conj(): Scalar;
  isReal(): boolean;
  toVec3b(): Vec3b;
}
export interface ScalarHost extends ClrHostType<Scalar> {
  /**
   * Template class for a 4-element vector derived from Vec
   * @param val0 Channel 0 value
   * @param val1 Channel 1 value
   * @param val2 Channel 2 value
   * @param val3 Channel 3 value
   */
  new (val0: number, val1: number, val2: number, val3: number): Scalar;
  /**
   * @param val0 Channel 0 value
   */
  new (val0: number): Scalar;
  /**
   * @param val0 Channel 0 value
   * @param val1 Channel 1 value
   */
  new (val0: number, val1: number): Scalar;
  /**
   * @param val0 Channel 0 value
   * @param val1 Channel 1 value
   * @param val2 Channel 2 value
   */
  new (val0: number, val1: number, val2: number): Scalar;
  new (): Scalar;
  /** 爱丽丝蓝 #f0f8ff */
  readonly aliceBlue: Scalar;
  /** 古董白 #faebd7 */
  readonly antiqueWhite: Scalar;
  /** 水绿色 #00ffff */
  readonly aqua: Scalar;
  /** 碧绿色 #7fffd4 */
  readonly aquamarine: Scalar;
  /** 天青白 #f0ffff */
  readonly azure: Scalar;
  /** 米色 #f5f5dc */
  readonly beige: Scalar;
  /** 陶坯黄 #ffe4c4 */
  readonly bisque: Scalar;
  /** 黑色 #000000 */
  readonly black: Scalar;
  /** 杏仁白 #ffebcd */
  readonly blanchedAlmond: Scalar;
  /** 蓝色 #0000ff */
  readonly blue: Scalar;
  /** 蓝紫色 #8a2be2 */
  readonly blueViolet: Scalar;
  /** 棕色 #a52a2a */
  readonly brown: Scalar;
  /** 原木色 #deb887 */
  readonly burlyWood: Scalar;
  /** 军服蓝 #5f9ea0 */
  readonly cadetBlue: Scalar;
  /** 查特酒绿 #7fff00 */
  readonly chartreuse: Scalar;
  /** 巧克力色 #d2691e */
  readonly chocolate: Scalar;
  /** 珊瑚红 #ff7f50 */
  readonly coral: Scalar;
  /** 矢车菊蓝 #6495ed */
  readonly cornflowerBlue: Scalar;
  /** 玉米丝色 #fff8dc */
  readonly cornsilk: Scalar;
  /** 猩红色 #dc143c */
  readonly crimson: Scalar;
  /** 青色 #00ffff */
  readonly cyan: Scalar;
  /** 深蓝色 #00008b */
  readonly darkBlue: Scalar;
  /** 深青色 #008b8b */
  readonly darkCyan: Scalar;
  /** 深秋麒麟黄 #b8860b */
  readonly darkGoldenrod: Scalar;
  /** 深灰色 #a9a9a9 */
  readonly darkGray: Scalar;
  /** 深绿色 #006400 */
  readonly darkGreen: Scalar;
  /** 深卡其色 #bdb76b */
  readonly darkKhaki: Scalar;
  /** 深洋红色 #8b008b */
  readonly darkMagenta: Scalar;
  /** 深橄榄绿 #556b2f */
  readonly darkOliveGreen: Scalar;
  /** 深橙色 #ff8c00 */
  readonly darkOrange: Scalar;
  /** 深兰花紫 #9932cc */
  readonly darkOrchid: Scalar;
  /** 深红色 #8b0000 */
  readonly darkRed: Scalar;
  /** 深鲑鱼红 #e9967a */
  readonly darkSalmon: Scalar;
  /** 深海藻绿 #8fbc8f */
  readonly darkSeaGreen: Scalar;
  /** 深石板蓝 #483d8b */
  readonly darkSlateBlue: Scalar;
  /** 深石板灰 #2f4f4f */
  readonly darkSlateGray: Scalar;
  /** 深绿松石色 #00ced1 */
  readonly darkTurquoise: Scalar;
  /** 深紫罗兰色 #9400d3 */
  readonly darkViolet: Scalar;
  /** 深粉红色 #ff1493 */
  readonly deepPink: Scalar;
  /** 深天蓝色 #00bfff */
  readonly deepSkyBlue: Scalar;
  /** 暗灰色 #696969 */
  readonly dimGray: Scalar;
  /** 道奇蓝 #1e90ff */
  readonly dodgerBlue: Scalar;
  /** 耐火砖红 #b22222 */
  readonly firebrick: Scalar;
  /** 花卉白 #fffaf0 */
  readonly floralWhite: Scalar;
  /** 森林绿 #228b22 */
  readonly forestGreen: Scalar;
  /** 品红色 #ff00ff */
  readonly fuchsia: Scalar;
  /** 淡灰色 #dcdcdc */
  readonly gainsboro: Scalar;
  /** 幽灵白 #f8f8ff */
  readonly ghostWhite: Scalar;
  /** 金色 #ffd700 */
  readonly gold: Scalar;
  /** 秋麒麟黄 #daa520 */
  readonly goldenrod: Scalar;
  /** 灰色 #808080 */
  readonly gray: Scalar;
  /** 绿色 #008000 */
  readonly green: Scalar;
  /** 绿黄色 #adff2f */
  readonly greenYellow: Scalar;
  /** 蜜瓜绿 #f0fff0 */
  readonly honeydew: Scalar;
  /** 亮粉红色 #ff69b4 */
  readonly hotPink: Scalar;
  /** 印度红 #cd5c5c */
  readonly indianRed: Scalar;
  /** 靛青色 #4b0082 */
  readonly indigo: Scalar;
  /** 象牙白 #fffff0 */
  readonly ivory: Scalar;
  /** 卡其色 #f0e68c */
  readonly khaki: Scalar;
  /** 薰衣草紫 #e6e6fa */
  readonly lavender: Scalar;
  /** 薰衣草红 #fff0f5 */
  readonly lavenderBlush: Scalar;
  /** 草坪绿 #7cfc00 */
  readonly lawnGreen: Scalar;
  /** 柠檬绸色 #fffacd */
  readonly lemonChiffon: Scalar;
  /** 浅蓝色 #add8e6 */
  readonly lightBlue: Scalar;
  /** 浅珊瑚红 #f08080 */
  readonly lightCoral: Scalar;
  /** 浅青色 #e0ffff */
  readonly lightCyan: Scalar;
  /** 浅秋麒麟黄 #fafad2 */
  readonly lightGoldenrodYellow: Scalar;
  /** 浅灰色 #d3d3d3 */
  readonly lightGray: Scalar;
  /** 浅绿色 #90ee90 */
  readonly lightGreen: Scalar;
  /** 浅粉红色 #ffb6c1 */
  readonly lightPink: Scalar;
  /** 浅鲑鱼红 #ffa07a */
  readonly lightSalmon: Scalar;
  /** 浅海藻绿 #20b2aa */
  readonly lightSeaGreen: Scalar;
  /** 浅天蓝色 #87cefa */
  readonly lightSkyBlue: Scalar;
  /** 浅石板灰 #778899 */
  readonly lightSlateGray: Scalar;
  /** 浅钢蓝色 #b0c4de */
  readonly lightSteelBlue: Scalar;
  /** 浅黄色 #ffffe0 */
  readonly lightYellow: Scalar;
  /** 鲜绿色 #00ff00 */
  readonly lime: Scalar;
  /** 酸橙绿 #32cd32 */
  readonly limeGreen: Scalar;
  /** 亚麻色 #faf0e6 */
  readonly linen: Scalar;
  /** 洋红色 #ff00ff */
  readonly magenta: Scalar;
  /** 栗色 #800000 */
  readonly maroon: Scalar;
  /** 中碧绿色 #66cdaa */
  readonly mediumAquamarine: Scalar;
  /** 中蓝色 #0000cd */
  readonly mediumBlue: Scalar;
  /** 中兰花紫 #ba55d3 */
  readonly mediumOrchid: Scalar;
  /** 中紫色 #9370db */
  readonly mediumPurple: Scalar;
  /** 中海藻绿 #3cb371 */
  readonly mediumSeaGreen: Scalar;
  /** 中石板蓝 #7b68ee */
  readonly mediumSlateBlue: Scalar;
  /** 中春绿色 #00fa9a */
  readonly mediumSpringGreen: Scalar;
  /** 中绿松石色 #48d1cc */
  readonly mediumTurquoise: Scalar;
  /** 中紫罗兰红 #c71585 */
  readonly mediumVioletRed: Scalar;
  /** 午夜蓝 #191970 */
  readonly midnightBlue: Scalar;
  /** 薄荷奶油色 #f5fffa */
  readonly mintCream: Scalar;
  /** 浅玫瑰红 #ffe4e1 */
  readonly mistyRose: Scalar;
  /** 鹿皮鞋色 #ffe4b5 */
  readonly moccasin: Scalar;
  /** 纳瓦霍白 #ffdead */
  readonly navajoWhite: Scalar;
  /** 海军蓝 #000080 */
  readonly navy: Scalar;
  /** 旧蕾丝色 #fdf5e6 */
  readonly oldLace: Scalar;
  /** 橄榄色 #808000 */
  readonly olive: Scalar;
  /** 橄榄褐 #6b8e23 */
  readonly oliveDrab: Scalar;
  /** 橙色 #ffa500 */
  readonly orange: Scalar;
  /** 橙红色 #ff4500 */
  readonly orangeRed: Scalar;
  /** 兰花紫 #da70d6 */
  readonly orchid: Scalar;
  /** 苍秋麒麟黄 #eee8aa */
  readonly paleGoldenrod: Scalar;
  /** 苍绿色 #98fb98 */
  readonly paleGreen: Scalar;
  /** 苍绿松石色 #afeeee */
  readonly paleTurquoise: Scalar;
  /** 苍紫罗兰红 #db7093 */
  readonly paleVioletRed: Scalar;
  /** 番木瓜色 #ffefd5 */
  readonly papayaWhip: Scalar;
  /** 桃色 #ffdab9 */
  readonly peachPuff: Scalar;
  /** 秘鲁褐 #cd853f */
  readonly peru: Scalar;
  /** 粉红色 #ffc0cb */
  readonly pink: Scalar;
  /** 梅红色 #dda0dd */
  readonly plum: Scalar;
  /** 粉蓝色 #b0e0e6 */
  readonly powderBlue: Scalar;
  /** 紫色 #800080 */
  readonly purple: Scalar;
  /** 红色 #ff0000 */
  readonly red: Scalar;
  /** 玫瑰褐 #bc8f8f */
  readonly rosyBrown: Scalar;
  /** 宝蓝色 #4169e1 */
  readonly royalBlue: Scalar;
  /** 鞍褐色 #8b4513 */
  readonly saddleBrown: Scalar;
  /** 鲑鱼红 #fa8072 */
  readonly salmon: Scalar;
  /** 沙褐色 #f4a460 */
  readonly sandyBrown: Scalar;
  /** 海藻绿 #2e8b57 */
  readonly seaGreen: Scalar;
  /** 海贝色 #fff5ee */
  readonly seaShell: Scalar;
  /** 赭色 #a0522d */
  readonly sienna: Scalar;
  /** 银色 #c0c0c0 */
  readonly silver: Scalar;
  /** 天蓝色 #87ceeb */
  readonly skyBlue: Scalar;
  /** 石板蓝 #6a5acd */
  readonly slateBlue: Scalar;
  /** 石板灰 #708090 */
  readonly slateGray: Scalar;
  /** 雪白色 #fffafa */
  readonly snow: Scalar;
  /** 春绿色 #00ff7f */
  readonly springGreen: Scalar;
  /** 钢蓝色 #4682b4 */
  readonly steelBlue: Scalar;
  /** 棕褐色 #d2b48c */
  readonly tan: Scalar;
  /** 水鸭青 #008080 */
  readonly teal: Scalar;
  /** 蓟紫色 #d8bfd8 */
  readonly thistle: Scalar;
  /** 番茄红 #ff6347 */
  readonly tomato: Scalar;
  /** 绿松石色 #40e0d0 */
  readonly turquoise: Scalar;
  /** 紫罗兰色 #ee82ee */
  readonly violet: Scalar;
  /** 小麦色 #f5deb3 */
  readonly wheat: Scalar;
  /** 白色 #ffffff */
  readonly white: Scalar;
  /** 烟白色 #f5f5f5 */
  readonly whiteSmoke: Scalar;
  /** 黄色 #ffff00 */
  readonly yellow: Scalar;
  /** 黄绿色 #9acd32 */
  readonly yellowGreen: Scalar;
  /**
   * @param r Parameter `r`
   * @param g Green channel value
   * @param b Blue channel value
   */
  fromRgb(r: number, g: number, b: number): Scalar;
  /** Gets random color */
  randomColor(): Scalar;
  /**
   * @param val Value
   */
  fromDouble(val: number): Scalar;
  /**
   * @param d Parameter `d`
   */
  fromDMatch(d: DMatch): Scalar;
  /**
   * @param v Value
   */
  fromVec3b(v: Vec3b): Scalar;
  /**
   * @param v Value
   */
  fromVec3f(v: Vec3f): Scalar;
  /**
   * @param v Value
   */
  fromVec4f(v: Vec4f): Scalar;
  /**
   * @param v Value
   */
  fromVec6f(v: Vec6f): Scalar;
  /**
   * @param v Value
   */
  fromVec3d(v: Vec3d): Scalar;
  /**
   * @param v Value
   */
  fromVec4d(v: Vec4d): Scalar;
  /**
   * @param v Value
   */
  fromVec6d(v: Vec6d): Scalar;
  /**
   * @param p Point
   */
  fromPoint(p: Point): Scalar;
  /**
   * @param p Point
   */
  fromPoint2f(p: Point2f): Scalar;
  /**
   * @param p Point
   */
  fromPoint2d(p: Point2d): Scalar;
  /**
   * @param p Point
   */
  fromPoint3i(p: Point3i): Scalar;
  /**
   * @param p Point
   */
  fromPoint3f(p: Point3f): Scalar;
  /**
   * @param p Point
   */
  fromPoint3d(p: Point3d): Scalar;
  /**
   * @param p Point
   */
  fromRect(p: Rect): Scalar;
  /**
   * @param v Value
   */
  all(v: number): Scalar;
}

export interface Size extends ClrObject {
  width: number;
  height: number;
}
export interface SizeHost extends ClrHostType<Size> {
  /**
   * @param width Width
   * @param height Height
   */
  new (width: number, height: number): Size;
  new (): Size;
}

export interface Size2d extends ClrObject {
  width: number;
  height: number;
  toSize(): Size;
  toSize2f(): Size2f;
}
export interface Size2dHost extends ClrHostType<Size2d> {
  /**
   * @param width Width
   * @param height Height
   */
  new (width: number, height: number): Size2d;
  new (): Size2d;
}

export interface Size2f extends ClrObject {
  width: number;
  height: number;
  toSize(): Size;
  toSize2d(): Size2d;
}
export interface Size2fHost extends ClrHostType<Size2f> {
  /**
   * @param width Width
   * @param height Height
   */
  new (width: number, height: number): Size2f;
  new (): Size2f;
}

/** The class defining termination criteria for iterative algorithms */
export interface TermCriteria extends ClrObject {
  /** the type of termination criteria: COUNT, EPS or COUNT + EPS */
  readonly type: CriteriaTypes;
  /** the maximum number of iterations/elements */
  readonly maxCount: number;
  /** the desired accuracy */
  readonly epsilon: number;
}
export interface TermCriteriaHost extends ClrHostType<TermCriteria> {
  /**
   * The class defining termination criteria for iterative algorithms
   * @param type Type
   * @param maxCount Max count
   * @param epsilon Accuracy threshold
   */
  new (type: CriteriaTypes, maxCount: number, epsilon: number): TermCriteria;
  new (): TermCriteria;
  /**
   * full constructor with both type (count | epsilon)
   * @param maxCount Max count
   * @param epsilon Accuracy threshold
   */
  both(maxCount: number, epsilon: number): TermCriteria;
}
