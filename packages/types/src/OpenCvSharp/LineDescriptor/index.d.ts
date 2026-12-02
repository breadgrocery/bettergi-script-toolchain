// OpenCvSharp 4.11.0.20250507 generated declarations
import type { ClrHostType, ClrObject } from "../../Microsoft/ClearScript";
import type { Point2f } from "../Geometry";

/** A class to represent a line As aformentioned */
export interface KeyLine extends ClrObject {
  /** orientation of the line */
  readonly angle: number;
  /** object ID, that can be used to cluster keylines by the line they represent */
  readonly classId: number;
  /** octave (pyramid layer), from which the keyline has been extracted */
  readonly octave: number;
  /** coordinates of the middlepoint */
  readonly pt: Point2f;
  /** the response, by which the strongest keylines have been selected */
  readonly response: number;
  /** minimum area containing line */
  readonly size: number;
  /** lines' extremes in original image */
  readonly startPointX: number;
  /** lines' extremes in original image */
  readonly startPointY: number;
  /** lines' extremes in original image */
  readonly endPointX: number;
  /** lines' extremes in original image */
  readonly endPointY: number;
  /** line's extremes in image it was extracted from */
  readonly sPointInOctaveX: number;
  /** line's extremes in image it was extracted from */
  readonly sPointInOctaveY: number;
  /** line's extremes in image it was extracted from */
  readonly ePointInOctaveX: number;
  /** line's extremes in image it was extracted from */
  readonly ePointInOctaveY: number;
  /** the length of line */
  readonly lineLength: number;
  /** number of pixels covered by the line */
  readonly numOfPixels: number;
  /** Returns the start point of the line in the original image */
  readonly startPoint: Point2f;
  /** Returns the end point of the line in the original image */
  readonly endPoint: Point2f;
  /** Returns the start point of the line in the octave it was extracted from */
  readonly startPointInOctave: Point2f;
  /** Returns the end point of the line in the octave it was extracted from */
  readonly endPointInOctave: Point2f;
}
export interface KeyLineHost extends ClrHostType<KeyLine> {
  /**
   * Constructor
   * @param angle Rotation angle
   * @param classId Class id
   * @param octave Octave
   * @param pt Point
   * @param response Response
   * @param size Size
   * @param startPointX Start point x
   * @param startPointY Start point y
   * @param endPointX End point x
   * @param endPointY End point y
   * @param sPointInOctaveX S point in octave x
   * @param sPointInOctaveY S point in octave y
   * @param ePointInOctaveX E point in octave x
   * @param ePointInOctaveY E point in octave y
   * @param lineLength Line length
   * @param numOfPixels Num of pixels
   */
  new (
    angle?: number,
    classId?: number,
    octave?: number,
    pt?: Point2f | null,
    response?: number,
    size?: number,
    startPointX?: number,
    startPointY?: number,
    endPointX?: number,
    endPointY?: number,
    sPointInOctaveX?: number,
    sPointInOctaveY?: number,
    ePointInOctaveX?: number,
    ePointInOctaveY?: number,
    lineLength?: number,
    numOfPixels?: number
  ): KeyLine;
}

export interface LSDParam extends ClrObject {
  readonly scale: number;
  readonly sigmaScale: number;
  readonly quant: number;
  readonly angTh: number;
  readonly logEps: number;
  readonly densityTh: number;
  readonly nBins: number;
}
export interface LSDParamHost extends ClrHostType<LSDParam> {
  /**
   * @param scale Scale factor
   * @param sigmaScale Sigma scale
   * @param quant Quant
   * @param angTh Ang th
   * @param logEps Log eps
   * @param densityTh Density th
   * @param nBins N bins
   */
  new (
    scale?: number,
    sigmaScale?: number,
    quant?: number,
    angTh?: number,
    logEps?: number,
    densityTh?: number,
    nBins?: number
  ): LSDParam;
}
