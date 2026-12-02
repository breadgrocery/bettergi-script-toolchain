// OpenCvSharp 4.11.0.20250507 generated declarations
import type { ClrArray, ClrEnum, ClrHostType, HostOut } from "../../Microsoft/ClearScript";
import type { DisposableCvObject } from "../Core";
import type { Rect } from "../Geometry";
import type { InputArrayLike, OutputArrayLike } from "../InputOutputArray";
import type { Mat } from "../Mat";

export type ComponentLevels = ClrEnum<"OpenCvSharp.Text.ComponentLevels">;
export interface ComponentLevelsHost extends ClrHostType<ComponentLevels> {
  readonly word: ComponentLevels;
  readonly textLine: ComponentLevels;
}

/** base class BaseOCR declares a common API that would be used in a typical text recognition scenario */
export interface BaseOCR extends DisposableCvObject {
  /**
   * @param image Input image
   * @param outputText Output text
   * @param componentRects Component rects
   * @param componentTexts Component texts
   * @param componentConfidences Component confidences
   * @param componentLevel Component level
   */
  run(
    image: Mat,
    outputText: HostOut<string>,
    componentRects: HostOut<ClrArray<Rect>>,
    componentTexts: HostOut<ClrArray<string | null>>,
    componentConfidences: HostOut<ClrArray<number>>,
    componentLevel?: ComponentLevels
  ): void;
  /**
   * @param image Input image
   * @param mask Optional operation mask
   * @param outputText Output text
   * @param componentRects Component rects
   * @param componentTexts Component texts
   * @param componentConfidences Component confidences
   * @param componentLevel Component level
   */
  run(
    image: Mat,
    mask: Mat,
    outputText: HostOut<string>,
    componentRects: HostOut<ClrArray<Rect>>,
    componentTexts: HostOut<ClrArray<string | null>>,
    componentConfidences: HostOut<ClrArray<number>>,
    componentLevel?: ComponentLevels
  ): void;
}
export interface BaseOCRHost extends ClrHostType<BaseOCR> {}

/** cv::text functions */
export interface CvTextHost extends ClrHostType<unknown> {
  /**
   * Applies the Stroke Width Transform operator followed by filtering of connected components of similar Stroke
   * @param input input the input image with 3 channels
   * @param darkOnLight a boolean value signifying whether the text is darker or lighter than the background
   * @param draw an optional Mat of type CV_8UC3 which visualises the detected letters using bounding boxes
   * @param chainBBs an optional parameter which chains the letter candidates according to heuristics in
   */
  detectTextSWT(
    input: InputArrayLike,
    darkOnLight: boolean,
    draw?: OutputArrayLike | null,
    chainBBs?: OutputArrayLike | null
  ): ClrArray<Rect>;
}

/** Recognize text using the tesseract-ocr API */
export interface OCRTesseract extends Omit<BaseOCR, "run"> {
  /**
   * Recognize text using the tesseract-ocr API
   * @param image Input image CV_8UC1 or CV_8UC3
   * @param outputText Output text of the tesseract-ocr
   * @param componentRects If provided the method will output a list of Rects for the individual text elements
   * @param componentTexts If provided the method will output a list of text strings for the recognition
   * @param componentConfidences If provided the method will output a list of confidence values for the recognition
   * @param componentLevel OCR_LEVEL_WORD (by default), or OCR_LEVEL_TEXT_LINE
   */
  run(
    image: Mat,
    outputText: HostOut<string>,
    componentRects: HostOut<ClrArray<Rect>>,
    componentTexts: HostOut<ClrArray<string | null>>,
    componentConfidences: HostOut<ClrArray<number>>,
    componentLevel?: ComponentLevels
  ): void;
  /**
   * Recognize text using the tesseract-ocr API
   * @param image Input image CV_8UC1 or CV_8UC3
   * @param mask Optional operation mask
   * @param outputText Output text of the tesseract-ocr
   * @param componentRects If provided the method will output a list of Rects for the individual text elements
   * @param componentTexts If provided the method will output a list of text strings for the recognition
   * @param componentConfidences If provided the method will output a list of confidence values for the recognition
   * @param componentLevel OCR_LEVEL_WORD (by default), or OCR_LEVEL_TEXT_LINE
   */
  run(
    image: Mat,
    mask: Mat,
    outputText: HostOut<string>,
    componentRects: HostOut<ClrArray<Rect>>,
    componentTexts: HostOut<ClrArray<string | null>>,
    componentConfidences: HostOut<ClrArray<number>>,
    componentLevel?: ComponentLevels
  ): void;
  /**
   * @param charWhitelist Char whitelist
   */
  setWhiteList(charWhitelist: string): void;
}
export interface OCRTesseractHost extends ClrHostType<OCRTesseract> {
  /**
   * Creates an instance of the OCRTesseract class
   * @param datapath datapath the name of the parent directory of tessdata ended with "/"
   * @param language an ISO 639-3 code or NULL will default to "eng"
   * @param charWhitelist specifies the list of characters used for recognition
   * @param oem tesseract-ocr offers different OCR Engine Modes (OEM)
   * @param psmode tesseract-ocr offers different Page Segmentation Modes (PSM) tesseract::PSM_AUTO
   */
  create(
    datapath?: string | null,
    language?: string | null,
    charWhitelist?: string | null,
    oem?: number,
    psmode?: number
  ): OCRTesseract;
}
