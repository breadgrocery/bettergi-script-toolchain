import type { User32VK } from "../../../Vanara/PInvoke/User32";

/**
 * 键盘输入接口（传入鼠标虚拟键时按对应鼠标键处理）
 * @since 0.67.0
 */
export interface IKeyboardInput {
  /**
   * 按下指定虚拟键
   * @param key 虚拟键码
   * @since 0.67.0
   */
  keyDown(key: User32VK): IKeyboardInput;
  /**
   * 抬起指定虚拟键
   * @param key 虚拟键码
   * @since 0.67.0
   */
  keyUp(key: User32VK): IKeyboardInput;
  /**
   * 单击指定虚拟键
   * @param key 虚拟键码
   * @since 0.67.0
   */
  keyPress(key: User32VK): IKeyboardInput;
  /**
   * 等待指定时长
   * @param ms 等待时长（毫秒）
   * @since 0.67.0
   */
  sleep(ms: number): IKeyboardInput;
}
