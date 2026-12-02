/**
 * 鼠标输入接口
 * @since 0.67.0
 */
export interface IMouseInput {
  /**
   * 相对移动鼠标
   * @param dx 水平偏移量
   * @param dy 垂直偏移量
   * @since 0.67.0
   */
  moveMouseBy(dx: number, dy: number): IMouseInput;
  /**
   * 绝对定位鼠标（主屏归一化 `0`~`65535`）
   * @param absX 归一化横坐标
   * @param absY 归一化纵坐标
   * @since 0.67.0
   */
  moveMouseTo(absX: number, absY: number): IMouseInput;
  /**
   * 按下鼠标左键
   * @since 0.67.0
   */
  leftButtonDown(): IMouseInput;
  /**
   * 抬起鼠标左键
   * @since 0.67.0
   */
  leftButtonUp(): IMouseInput;
  /**
   * 单击鼠标左键
   * @since 0.67.0
   */
  leftButtonClick(): IMouseInput;
  /**
   * 按下鼠标右键
   * @since 0.67.0
   */
  rightButtonDown(): IMouseInput;
  /**
   * 抬起鼠标右键
   * @since 0.67.0
   */
  rightButtonUp(): IMouseInput;
  /**
   * 单击鼠标右键
   * @since 0.67.0
   */
  rightButtonClick(): IMouseInput;
  /**
   * 按下鼠标中键
   * @since 0.67.0
   */
  middleButtonDown(): IMouseInput;
  /**
   * 抬起鼠标中键
   * @since 0.67.0
   */
  middleButtonUp(): IMouseInput;
  /**
   * 单击鼠标中键
   * @since 0.67.0
   */
  middleButtonClick(): IMouseInput;
  /**
   * 按下侧键
   * @param buttonId `1` 为侧键 1（XBUTTON1），`2` 为侧键 2（XBUTTON2）
   * @since 0.67.0
   */
  xButtonDown(buttonId: number): IMouseInput;
  /**
   * 抬起侧键
   * @param buttonId `1` 为侧键 1（XBUTTON1），`2` 为侧键 2（XBUTTON2）
   * @since 0.67.0
   */
  xButtonUp(buttonId: number): IMouseInput;
  /**
   * 单击侧键
   * @param buttonId `1` 为侧键 1（XBUTTON1），`2` 为侧键 2（XBUTTON2）
   * @since 0.67.0
   */
  xButtonClick(buttonId: number): IMouseInput;
  /**
   * 垂直滚动滚轮
   * @param scrollAmountInClicks 滚动格数，正值向上、负值向下
   * @since 0.67.0
   */
  verticalScroll(scrollAmountInClicks: number): IMouseInput;
  /**
   * 等待指定时长
   * @param ms 等待时长（毫秒）
   * @since 0.67.0
   */
  sleep(ms: number): IMouseInput;
}
