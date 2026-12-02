import type { ClrObject } from "../../../../../Microsoft/ClearScript/primitives";
import type { KeyCode } from "../../../../../domains/input";

/**
 * 后台输入模拟（走 `InputHub.Background`，网页版同前台通道）
 * @since 0.43.1
 */
export interface PostMessage extends ClrObject {
  /**
   * 按下按键
   * @param key 按键编码
   * @since 0.43.1
   */
  keyDown(key: KeyCode): void;
  /**
   * 释放按键
   * @param key 按键编码
   * @since 0.43.1
   */
  keyUp(key: KeyCode): void;
  /**
   * 单击按键
   * @param key 按键编码
   * @since 0.43.1
   */
  keyPress(key: KeyCode): void;
  /**
   * 单击鼠标左键
   * @since 0.43.1
   */
  click(): void;
}

/**
 * `PostMessage` HostType
 * @since 0.43.1
 */
export interface PostMessageHost {
  /**
   * 构造后台输入模拟实例
   * @since 0.43.1
   */
  new (): PostMessage;
}
