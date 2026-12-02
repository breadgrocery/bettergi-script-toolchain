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
  /** 空颜色 #00000000 */
  readonly empty: Color;
  /** 透明色 #ffffff00 */
  readonly transparent: Color;
  /** 爱丽丝蓝 #f0f8ffff */
  readonly aliceBlue: Color;
  /** 古董白 #faebd7ff */
  readonly antiqueWhite: Color;
  /** 水绿色 #00ffffff */
  readonly aqua: Color;
  /** 碧绿色 #7fffd4ff */
  readonly aquamarine: Color;
  /** 天青白 #f0ffffff */
  readonly azure: Color;
  /** 米色 #f5f5dcff */
  readonly beige: Color;
  /** 陶坯黄 #ffe4c4ff */
  readonly bisque: Color;
  /** 黑色 #000000ff */
  readonly black: Color;
  /** 杏仁白 #ffebcdff */
  readonly blanchedAlmond: Color;
  /** 蓝色 #0000ffff */
  readonly blue: Color;
  /** 蓝紫色 #8a2be2ff */
  readonly blueViolet: Color;
  /** 棕色 #a52a2aff */
  readonly brown: Color;
  /** 原木色 #deb887ff */
  readonly burlyWood: Color;
  /** 军服蓝 #5f9ea0ff */
  readonly cadetBlue: Color;
  /** 查特酒绿 #7fff00ff */
  readonly chartreuse: Color;
  /** 巧克力色 #d2691eff */
  readonly chocolate: Color;
  /** 珊瑚红 #ff7f50ff */
  readonly coral: Color;
  /** 矢车菊蓝 #6495edff */
  readonly cornflowerBlue: Color;
  /** 玉米丝色 #fff8dcff */
  readonly cornsilk: Color;
  /** 猩红色 #dc143cff */
  readonly crimson: Color;
  /** 青色 #00ffffff */
  readonly cyan: Color;
  /** 深蓝色 #00008bff */
  readonly darkBlue: Color;
  /** 深青色 #008b8bff */
  readonly darkCyan: Color;
  /** 深秋麒麟黄 #b8860bff */
  readonly darkGoldenrod: Color;
  /** 深灰色 #a9a9a9ff */
  readonly darkGray: Color;
  /** 深绿色 #006400ff */
  readonly darkGreen: Color;
  /** 深卡其色 #bdb76bff */
  readonly darkKhaki: Color;
  /** 深洋红色 #8b008bff */
  readonly darkMagenta: Color;
  /** 深橄榄绿 #556b2fff */
  readonly darkOliveGreen: Color;
  /** 深橙色 #ff8c00ff */
  readonly darkOrange: Color;
  /** 深兰花紫 #9932ccff */
  readonly darkOrchid: Color;
  /** 深红色 #8b0000ff */
  readonly darkRed: Color;
  /** 深鲑鱼红 #e9967aff */
  readonly darkSalmon: Color;
  /** 深海藻绿 #8fbc8bff */
  readonly darkSeaGreen: Color;
  /** 深石板蓝 #483d8bff */
  readonly darkSlateBlue: Color;
  /** 深石板灰 #2f4f4fff */
  readonly darkSlateGray: Color;
  /** 深绿松石色 #00ced1ff */
  readonly darkTurquoise: Color;
  /** 深紫罗兰色 #9400d3ff */
  readonly darkViolet: Color;
  /** 深粉红色 #ff1493ff */
  readonly deepPink: Color;
  /** 深天蓝色 #00bfffff */
  readonly deepSkyBlue: Color;
  /** 暗灰色 #696969ff */
  readonly dimGray: Color;
  /** 道奇蓝 #1e90ffff */
  readonly dodgerBlue: Color;
  /** 耐火砖红 #b22222ff */
  readonly firebrick: Color;
  /** 花卉白 #fffaf0ff */
  readonly floralWhite: Color;
  /** 森林绿 #228b22ff */
  readonly forestGreen: Color;
  /** 品红色 #ff00ffff */
  readonly fuchsia: Color;
  /** 淡灰色 #dcdcdcff */
  readonly gainsboro: Color;
  /** 幽灵白 #f8f8ffff */
  readonly ghostWhite: Color;
  /** 金色 #ffd700ff */
  readonly gold: Color;
  /** 秋麒麟黄 #daa520ff */
  readonly goldenrod: Color;
  /** 灰色 #808080ff */
  readonly gray: Color;
  /** 绿色 #008000ff */
  readonly green: Color;
  /** 绿黄色 #adff2fff */
  readonly greenYellow: Color;
  /** 蜜瓜绿 #f0fff0ff */
  readonly honeydew: Color;
  /** 亮粉红色 #ff69b4ff */
  readonly hotPink: Color;
  /** 印度红 #cd5c5cff */
  readonly indianRed: Color;
  /** 靛青色 #4b0082ff */
  readonly indigo: Color;
  /** 象牙白 #fffff0ff */
  readonly ivory: Color;
  /** 卡其色 #f0e68cff */
  readonly khaki: Color;
  /** 薰衣草紫 #e6e6faff */
  readonly lavender: Color;
  /** 薰衣草红 #fff0f5ff */
  readonly lavenderBlush: Color;
  /** 草坪绿 #7cfc00ff */
  readonly lawnGreen: Color;
  /** 柠檬绸色 #fffacdff */
  readonly lemonChiffon: Color;
  /** 浅蓝色 #add8e6ff */
  readonly lightBlue: Color;
  /** 浅珊瑚红 #f08080ff */
  readonly lightCoral: Color;
  /** 浅青色 #e0ffffff */
  readonly lightCyan: Color;
  /** 浅秋麒麟黄 #fafad2ff */
  readonly lightGoldenrodYellow: Color;
  /** 浅绿色 #90ee90ff */
  readonly lightGreen: Color;
  /** 浅灰色 #d3d3d3ff */
  readonly lightGray: Color;
  /** 浅粉红色 #ffb6c1ff */
  readonly lightPink: Color;
  /** 浅鲑鱼红 #ffa07aff */
  readonly lightSalmon: Color;
  /** 浅海藻绿 #20b2aaff */
  readonly lightSeaGreen: Color;
  /** 浅天蓝色 #87cefaff */
  readonly lightSkyBlue: Color;
  /** 浅石板灰 #778899ff */
  readonly lightSlateGray: Color;
  /** 浅钢蓝色 #b0c4deff */
  readonly lightSteelBlue: Color;
  /** 浅黄色 #ffffe0ff */
  readonly lightYellow: Color;
  /** 鲜绿色 #00ff00ff */
  readonly lime: Color;
  /** 酸橙绿 #32cd32ff */
  readonly limeGreen: Color;
  /** 亚麻色 #faf0e6ff */
  readonly linen: Color;
  /** 洋红色 #ff00ffff */
  readonly magenta: Color;
  /** 栗色 #800000ff */
  readonly maroon: Color;
  /** 中碧绿色 #66cdaaff */
  readonly mediumAquamarine: Color;
  /** 中蓝色 #0000cdff */
  readonly mediumBlue: Color;
  /** 中兰花紫 #ba55d3ff */
  readonly mediumOrchid: Color;
  /** 中紫色 #9370dbff */
  readonly mediumPurple: Color;
  /** 中海藻绿 #3cb371ff */
  readonly mediumSeaGreen: Color;
  /** 中石板蓝 #7b68eeff */
  readonly mediumSlateBlue: Color;
  /** 中春绿色 #00fa9aff */
  readonly mediumSpringGreen: Color;
  /** 中绿松石色 #48d1ccff */
  readonly mediumTurquoise: Color;
  /** 中紫罗兰红 #c71585ff */
  readonly mediumVioletRed: Color;
  /** 午夜蓝 #191970ff */
  readonly midnightBlue: Color;
  /** 薄荷奶油色 #f5fffaff */
  readonly mintCream: Color;
  /** 浅玫瑰红 #ffe4e1ff */
  readonly mistyRose: Color;
  /** 鹿皮鞋色 #ffe4b5ff */
  readonly moccasin: Color;
  /** 纳瓦霍白 #ffdeadff */
  readonly navajoWhite: Color;
  /** 海军蓝 #000080ff */
  readonly navy: Color;
  /** 旧蕾丝色 #fdf5e6ff */
  readonly oldLace: Color;
  /** 橄榄色 #808000ff */
  readonly olive: Color;
  /** 橄榄褐 #6b8e23ff */
  readonly oliveDrab: Color;
  /** 橙色 #ffa500ff */
  readonly orange: Color;
  /** 橙红色 #ff4500ff */
  readonly orangeRed: Color;
  /** 兰花紫 #da70d6ff */
  readonly orchid: Color;
  /** 苍秋麒麟黄 #eee8aaff */
  readonly paleGoldenrod: Color;
  /** 苍绿色 #98fb98ff */
  readonly paleGreen: Color;
  /** 苍绿松石色 #afeeeeff */
  readonly paleTurquoise: Color;
  /** 苍紫罗兰红 #db7093ff */
  readonly paleVioletRed: Color;
  /** 番木瓜色 #ffefd5ff */
  readonly papayaWhip: Color;
  /** 桃色 #ffdab9ff */
  readonly peachPuff: Color;
  /** 秘鲁褐 #cd853fff */
  readonly peru: Color;
  /** 粉红色 #ffc0cbff */
  readonly pink: Color;
  /** 梅红色 #dda0ddff */
  readonly plum: Color;
  /** 粉蓝色 #b0e0e6ff */
  readonly powderBlue: Color;
  /** 紫色 #800080ff */
  readonly purple: Color;
  /** 丽贝卡紫 #663399ff */
  readonly rebeccaPurple: Color;
  /** 红色 #ff0000ff */
  readonly red: Color;
  /** 玫瑰褐 #bc8f8fff */
  readonly rosyBrown: Color;
  /** 宝蓝色 #4169e1ff */
  readonly royalBlue: Color;
  /** 鞍褐色 #8b4513ff */
  readonly saddleBrown: Color;
  /** 鲑鱼红 #fa8072ff */
  readonly salmon: Color;
  /** 沙褐色 #f4a460ff */
  readonly sandyBrown: Color;
  /** 海藻绿 #2e8b57ff */
  readonly seaGreen: Color;
  /** 海贝色 #fff5eeff */
  readonly seaShell: Color;
  /** 赭色 #a0522dff */
  readonly sienna: Color;
  /** 银色 #c0c0c0ff */
  readonly silver: Color;
  /** 天蓝色 #87ceebff */
  readonly skyBlue: Color;
  /** 石板蓝 #6a5acdff */
  readonly slateBlue: Color;
  /** 石板灰 #708090ff */
  readonly slateGray: Color;
  /** 雪白色 #fffafaff */
  readonly snow: Color;
  /** 春绿色 #00ff7fff */
  readonly springGreen: Color;
  /** 钢蓝色 #4682b4ff */
  readonly steelBlue: Color;
  /** 棕褐色 #d2b48cff */
  readonly tan: Color;
  /** 水鸭青 #008080ff */
  readonly teal: Color;
  /** 蓟紫色 #d8bfd8ff */
  readonly thistle: Color;
  /** 番茄红 #ff6347ff */
  readonly tomato: Color;
  /** 绿松石色 #40e0d0ff */
  readonly turquoise: Color;
  /** 紫罗兰色 #ee82eeff */
  readonly violet: Color;
  /** 小麦色 #f5deb3ff */
  readonly wheat: Color;
  /** 白色 #ffffffff */
  readonly white: Color;
  /** 烟白色 #f5f5f5ff */
  readonly whiteSmoke: Color;
  /** 黄色 #ffff00ff */
  readonly yellow: Color;
  /** 黄绿色 #9acd32ff */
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
