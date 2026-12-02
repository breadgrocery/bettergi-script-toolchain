import type { ClrEnum, ClrReadOnlyList } from "../../../Microsoft/ClearScript";
import type { WpfColor, WpfPoint, WpfRect } from "../../../System/Drawing/Color";

/**
 * 遮罩绘制分组类型，决定显示规则
 * @since 0.67.0
 */
export type MaskWindowDrawingKind = ClrEnum<"BetterGenshinImpact.Core.Mask.MaskWindowDrawingKind">;

/**
 * 遮罩绘制分组，按 `name` 整体替换
 * @since 0.67.0
 */
export interface MaskWindowDrawingGroup {
  /** 分组名称 */
  readonly name: string;
  /** 分组显示类型，默认 `Recognition` */
  readonly kind: MaskWindowDrawingKind;
}

/**
 * 遮罩图形抽象基类（游戏截图区域物理像素坐标）
 * @since 0.67.0
 */
export interface MaskWindowDrawingShape {
  /** 返回图形字符串表示 */
  toString(): string;
}

/**
 * 遮罩绘制线条样式
 * @since 0.67.0
 */
export interface MaskWindowDrawingStroke {
  /** 线条颜色 */
  readonly color: WpfColor;
  /** 线条粗细（DIP），默认 `2` */
  readonly thickness: number;
}

/**
 * 遮罩绘制文字样式（`null` 字段用识别结果默认样式）
 * @since 0.67.0
 */
export interface MaskWindowDrawingTextStyle {
  /** 文字颜色，默认 `null` */
  readonly foreground: WpfColor | null;
  /** 字号（捕获像素），默认 `null` */
  readonly fontSize: number | null;
  /** 圆角底色，默认 `null`（不绘制背景） */
  readonly background: WpfColor | null;
  /** 是否使用数字字体（Fgi），默认 `false` */
  readonly numeric: boolean;
}

/**
 * 遮罩矩形绘制图形
 * @since 0.67.0
 */
export interface MaskWindowDrawingRect extends MaskWindowDrawingShape {
  /** 矩形边界 */
  readonly bounds: WpfRect;
  /** 线条样式，默认 `null` */
  readonly stroke: MaskWindowDrawingStroke | null;
}

/**
 * 遮罩直线绘制图形
 * @since 0.67.0
 */
export interface MaskWindowDrawingLine extends MaskWindowDrawingShape {
  /** 起点坐标 */
  readonly from: WpfPoint;
  /** 终点坐标 */
  readonly to: WpfPoint;
  /** 线条样式，默认 `null` */
  readonly stroke: MaskWindowDrawingStroke | null;
}

/**
 * 遮罩文字绘制图形
 * @since 0.67.0
 */
export interface MaskWindowDrawingText extends MaskWindowDrawingShape {
  /** 文字内容 */
  readonly text: string;
  /** 文字起点坐标 */
  readonly origin: WpfPoint;
  /** 文字样式，默认 `null` */
  readonly style: MaskWindowDrawingTextStyle | null;
}

/**
 * 遮罩窗口绘制入口（线程安全，立即返回）
 * @since 0.67.0
 */
export interface IMaskWindowDrawingBoard {
  /**
   * 整组替换图形，`shapes` 为 `null` 或空等价于 `clear`
   * @param group 绘制分组或分组名称
   * @param shapes 图形只读列表，为 `null` 时清除该分组
   * @since 0.67.0
   */
  set(
    group: MaskWindowDrawingGroup | string,
    shapes: ClrReadOnlyList<MaskWindowDrawingShape> | null
  ): void;
  /**
   * 清除指定分组
   * @param group 绘制分组或分组名称
   * @since 0.67.0
   */
  clear(group: MaskWindowDrawingGroup | string): void;
  /**
   * 清除全部绘制内容
   * @since 0.67.0
   */
  clearAll(): void;
}
