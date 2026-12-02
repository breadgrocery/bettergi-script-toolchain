import type { ClrEnum, ClrHostType, ClrObject } from "../../Microsoft/ClearScript";

/** CLR `System.Drawing.KnownColor` 枚举值 */
export type KnownColor = ClrEnum<"System.Drawing.KnownColor">;

/** WPF `System.Windows.Media.Color` 轻量结构 */
export interface WpfColor extends ClrObject {
  a: number;
  r: number;
  g: number;
  b: number;
  scA: number;
  scR: number;
  scG: number;
  scB: number;
}

/** WPF `System.Windows.Point` 轻量结构 */
export interface WpfPoint extends ClrObject {
  x: number;
  y: number;
  /**
   * 平移坐标
   * @param offsetX X 轴偏移量
   * @param offsetY Y 轴偏移量
   */
  offset(offsetX: number, offsetY: number): void;
}

/** WPF `System.Windows.Rect` 轻量结构 */
export interface WpfRect extends ClrObject {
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

/**
 * CLR `System.Drawing.Color` 实例
 * @since 0.63.0
 */
export interface Color extends ClrObject {
  readonly a: number;
  readonly r: number;
  readonly g: number;
  readonly b: number;
  readonly isEmpty: boolean;
  readonly isKnownColor: boolean;
  readonly isNamedColor: boolean;
  readonly isSystemColor: boolean;
  readonly name: string;
  getBrightness(): number;
  getHue(): number;
  getSaturation(): number;
  toArgb(): number;
  toKnownColor(): KnownColor;
}

/**
 * `System.Drawing.Color` HostType（静态属性与工厂方法）
 * @since 0.63.0
 */
export interface ColorStatic extends ClrHostType<Color> {
  readonly empty: Color;
  readonly transparent: Color;
  readonly aliceBlue: Color;
  readonly antiqueWhite: Color;
  readonly aqua: Color;
  readonly aquamarine: Color;
  readonly azure: Color;
  readonly beige: Color;
  readonly bisque: Color;
  readonly black: Color;
  readonly blanchedAlmond: Color;
  readonly blue: Color;
  readonly blueViolet: Color;
  readonly brown: Color;
  readonly burlyWood: Color;
  readonly cadetBlue: Color;
  readonly chartreuse: Color;
  readonly chocolate: Color;
  readonly coral: Color;
  readonly cornflowerBlue: Color;
  readonly cornsilk: Color;
  readonly crimson: Color;
  readonly cyan: Color;
  readonly darkBlue: Color;
  readonly darkCyan: Color;
  readonly darkGoldenrod: Color;
  readonly darkGray: Color;
  readonly darkGreen: Color;
  readonly darkKhaki: Color;
  readonly darkMagenta: Color;
  readonly darkOliveGreen: Color;
  readonly darkOrange: Color;
  readonly darkOrchid: Color;
  readonly darkRed: Color;
  readonly darkSalmon: Color;
  readonly darkSeaGreen: Color;
  readonly darkSlateBlue: Color;
  readonly darkSlateGray: Color;
  readonly darkTurquoise: Color;
  readonly darkViolet: Color;
  readonly deepPink: Color;
  readonly deepSkyBlue: Color;
  readonly dimGray: Color;
  readonly dodgerBlue: Color;
  readonly firebrick: Color;
  readonly floralWhite: Color;
  readonly forestGreen: Color;
  readonly fuchsia: Color;
  readonly gainsboro: Color;
  readonly ghostWhite: Color;
  readonly gold: Color;
  readonly goldenrod: Color;
  readonly gray: Color;
  readonly green: Color;
  readonly greenYellow: Color;
  readonly honeydew: Color;
  readonly hotPink: Color;
  readonly indianRed: Color;
  readonly indigo: Color;
  readonly ivory: Color;
  readonly khaki: Color;
  readonly lavender: Color;
  readonly lavenderBlush: Color;
  readonly lawnGreen: Color;
  readonly lemonChiffon: Color;
  readonly lightBlue: Color;
  readonly lightCoral: Color;
  readonly lightCyan: Color;
  readonly lightGoldenrodYellow: Color;
  readonly lightGreen: Color;
  readonly lightGray: Color;
  readonly lightPink: Color;
  readonly lightSalmon: Color;
  readonly lightSeaGreen: Color;
  readonly lightSkyBlue: Color;
  readonly lightSlateGray: Color;
  readonly lightSteelBlue: Color;
  readonly lightYellow: Color;
  readonly lime: Color;
  readonly limeGreen: Color;
  readonly linen: Color;
  readonly magenta: Color;
  readonly maroon: Color;
  readonly mediumAquamarine: Color;
  readonly mediumBlue: Color;
  readonly mediumOrchid: Color;
  readonly mediumPurple: Color;
  readonly mediumSeaGreen: Color;
  readonly mediumSlateBlue: Color;
  readonly mediumSpringGreen: Color;
  readonly mediumTurquoise: Color;
  readonly mediumVioletRed: Color;
  readonly midnightBlue: Color;
  readonly mintCream: Color;
  readonly mistyRose: Color;
  readonly moccasin: Color;
  readonly navajoWhite: Color;
  readonly navy: Color;
  readonly oldLace: Color;
  readonly olive: Color;
  readonly oliveDrab: Color;
  readonly orange: Color;
  readonly orangeRed: Color;
  readonly orchid: Color;
  readonly paleGoldenrod: Color;
  readonly paleGreen: Color;
  readonly paleTurquoise: Color;
  readonly paleVioletRed: Color;
  readonly papayaWhip: Color;
  readonly peachPuff: Color;
  readonly peru: Color;
  readonly pink: Color;
  readonly plum: Color;
  readonly powderBlue: Color;
  readonly purple: Color;
  readonly rebeccaPurple: Color;
  readonly red: Color;
  readonly rosyBrown: Color;
  readonly royalBlue: Color;
  readonly saddleBrown: Color;
  readonly salmon: Color;
  readonly sandyBrown: Color;
  readonly seaGreen: Color;
  readonly seaShell: Color;
  readonly sienna: Color;
  readonly silver: Color;
  readonly skyBlue: Color;
  readonly slateBlue: Color;
  readonly slateGray: Color;
  readonly snow: Color;
  readonly springGreen: Color;
  readonly steelBlue: Color;
  readonly tan: Color;
  readonly teal: Color;
  readonly thistle: Color;
  readonly tomato: Color;
  readonly turquoise: Color;
  readonly violet: Color;
  readonly wheat: Color;
  readonly white: Color;
  readonly whiteSmoke: Color;
  readonly yellow: Color;
  readonly yellowGreen: Color;
  /**
   * 从 32 位 ARGB 整数创建颜色
   * @param argb 32 位 ARGB 值
   */
  fromArgb(argb: number): Color;
  /**
   * 基于已有颜色与新透明度创建颜色
   * @param alpha 透明度（0–255）
   * @param baseColor 基础颜色
   */
  fromArgb(alpha: number, baseColor: Color): Color;
  /**
   * 从 RGB 分量创建不透明颜色
   * @param red 红色分量（0–255）
   * @param green 绿色分量（0–255）
   * @param blue 蓝色分量（0–255）
   */
  fromArgb(red: number, green: number, blue: number): Color;
  /**
   * 从 ARGB 分量创建颜色
   * @param alpha 透明度（0–255）
   * @param red 红色分量（0–255）
   * @param green 绿色分量（0–255）
   * @param blue 蓝色分量（0–255）
   */
  fromArgb(alpha: number, red: number, green: number, blue: number): Color;
  /**
   * 从预定义 `KnownColor` 创建颜色
   * @param color 预定义颜色枚举值
   */
  fromKnownColor(color: KnownColor): Color;
  /**
   * 按名称创建预定义颜色
   * @param name 颜色名称
   */
  fromName(name: string): Color;
}
