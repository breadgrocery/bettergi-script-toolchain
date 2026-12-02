import type { ClrDisposable, ClrObject } from "../../Microsoft/ClearScript";

/** `SixLabors.ImageSharp.PixelFormats.Rgb24` 像素结构 */
export interface ImageSharpRgb24 extends ClrObject {
  r: number;
  g: number;
  b: number;
}

/** `SixLabors.ImageSharp.Size` */
export interface ImageSharpSize extends ClrObject {
  width: number;
  height: number;
  readonly isEmpty: boolean;
}

/** `SixLabors.ImageSharp.Rectangle` */
export interface ImageSharpRectangle extends ClrObject {
  x: number;
  y: number;
  width: number;
  height: number;
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
  readonly isEmpty: boolean;
}

/** `SixLabors.ImageSharp.Image<TPixel>` 轻量截断接口 */
export interface ImageSharpImage<TPixel = ImageSharpRgb24> extends ClrObject, ClrDisposable {
  readonly width: number;
  readonly height: number;
  readonly size: ImageSharpSize;
  readonly bounds: ImageSharpRectangle;
  clone(): ImageSharpImage<TPixel>;
}
