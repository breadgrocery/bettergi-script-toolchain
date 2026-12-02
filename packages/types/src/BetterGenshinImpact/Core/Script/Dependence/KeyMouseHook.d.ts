import type { ClrDisposable, ClrObject } from "../../../../Microsoft/ClearScript/primitives";
import type { WinFormsKeys } from "../../../../System/Windows/Forms/Keys";
import type { MouseButton } from "../../../../domains/input";

/**
 * 全局键鼠钩子（回调直接传 JS 函数，结束前须 `dispose()`）
 * @since 0.55.0
 */
export interface KeyMouseHook extends ClrObject, ClrDisposable {
  /**
   * 注册键盘按下回调（仅返回 `KeyCode`）
   * @param callback 接收按键名的回调函数
   * @param useCodeOnly 是否仅返回 `KeyCode`，默认 `true`
   * @since 0.55.0
   */
  onKeyDown(callback: (keyCode: WinFormsKeys) => void, useCodeOnly?: true): void;
  /**
   * 注册键盘按下回调（返回含修饰键的 `KeyData`）
   * @param callback 接收 `KeyData` 字符串的回调函数
   * @param useCodeOnly 传 `false` 接收完整 `KeyData`
   * @since 0.55.0
   */
  onKeyDown(callback: (keyData: string) => void, useCodeOnly: false): void;
  /**
   * 注册键盘按下回调
   * @param callback 回调函数
   * @param useCodeOnly 是否仅返回 `KeyCode`，默认 `true`
   * @since 0.55.0
   */
  onKeyDown(callback: (key: string) => void, useCodeOnly: boolean): void;
  /**
   * 注册键盘释放回调（仅返回 `KeyCode`）
   * @param callback 接收按键名的回调函数
   * @param useCodeOnly 是否仅返回 `KeyCode`，默认 `true`
   * @since 0.55.0
   */
  onKeyUp(callback: (keyCode: WinFormsKeys) => void, useCodeOnly?: true): void;
  /**
   * 注册键盘释放回调（返回含修饰键的 `KeyData`）
   * @param callback 接收 `KeyData` 字符串的回调函数
   * @param useCodeOnly 传 `false` 接收完整 `KeyData`
   * @since 0.55.0
   */
  onKeyUp(callback: (keyData: string) => void, useCodeOnly: false): void;
  /**
   * 注册键盘释放回调
   * @param callback 回调函数
   * @param useCodeOnly 是否仅返回 `KeyCode`，默认 `true`
   * @since 0.55.0
   */
  onKeyUp(callback: (key: string) => void, useCodeOnly: boolean): void;
  /**
   * 注册鼠标按下回调
   * @param callback 回调函数（按键名、窗口局部 X/Y，失败为 `-1`）
   * @since 0.55.0
   */
  onMouseDown(callback: (button: MouseButton, localX: number, localY: number) => void): void;
  /**
   * 注册鼠标释放回调
   * @param callback 回调函数（按键名、窗口局部 X/Y，失败为 `-1`）
   * @since 0.55.0
   */
  onMouseUp(callback: (button: MouseButton, localX: number, localY: number) => void): void;
  /**
   * 注册鼠标移动回调
   * @param callback 回调函数（窗口局部 X/Y）
   * @param interval 节流间隔（毫秒），默认 `200`
   * @since 0.55.0
   */
  onMouseMove(callback: (x: number, y: number) => void, interval?: number): void;
  /**
   * 注册鼠标滚轮回调
   * @param callback 回调函数（滚轮增量 `delta`、窗口局部 X/Y）
   * @since 0.55.0
   */
  onMouseWheel(callback: (delta: number, x: number, y: number) => void): void;
  /**
   * 移除全部事件回调
   * @since 0.55.0
   */
  removeAllListeners(): void;
  /**
   * 释放钩子资源并停止事件处理
   * @since 0.55.0
   */
  dispose(): void;
}

/**
 * `KeyMouseHook` HostType
 * @since 0.55.0
 */
export interface KeyMouseHookHost {
  /**
   * 构造键鼠钩子实例
   * @since 0.55.0
   */
  new (): KeyMouseHook;
}
