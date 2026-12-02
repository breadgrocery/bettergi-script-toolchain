import type { ClrAction, ClrEnumerable, ClrFunc } from "../../../Microsoft/ClearScript";
import type { Rect } from "../../../OpenCvSharp/Geometry";
import type { KeyCode } from "../../../domains/input";
import type { BvFlow, BvFlowCallback } from "./BvFlow";
import type { BvLocator } from "./BvLocator";
import type { BvPage } from "./BvPage";

/**
 * 待提交的 BgiVision 流程动作，可配重试条件或衔接下一步
 * @since 0.63.0
 */
export interface BvFlowAction {
  /**
   * 设置条件动作超时时间（仅配 `until*` 使用）
   * @param milliseconds 超时时间（毫秒），须大于 `0`
   * @since 0.63.0
   */
  withTimeout(milliseconds: number): BvFlowAction;
  /**
   * 设置条件动作重试间隔（仅配 `until*` 使用）
   * @param milliseconds 重试间隔（毫秒），须大于 `0`
   * @since 0.63.0
   */
  withRetryInterval(milliseconds: number): BvFlowAction;
  /**
   * 提交当前动作并添加脚本回调动作
   * @param action 脚本回调或 CLR 委托
   * @since 0.63.0
   */
  do(action: BvFlowCallback | ClrAction<[]> | ClrFunc<[], Promise<void>>): BvFlowAction;
  /**
   * 提交当前动作并添加键盘单击动作
   * @param key 按键编码
   * @since 0.63.0
   */
  keyPress(key: KeyCode): BvFlowAction;
  /**
   * 提交当前动作并单击上一步匹配区域中心（左键）
   * @since 0.63.0
   */
  click(): BvFlowAction;
  /**
   * 提交当前动作并在 1080P 坐标单击左键
   * @param x 1080P 横坐标
   * @param y 1080P 纵坐标
   * @since 0.63.0
   */
  click(x: number, y: number): BvFlowAction;
  /**
   * 提交当前动作并单击上一步匹配区域中心（右键）
   * @since 0.63.0
   */
  rightClick(): BvFlowAction;
  /**
   * 提交当前动作并在 1080P 坐标单击右键
   * @param x 1080P 横坐标
   * @param y 1080P 纵坐标
   * @since 0.63.0
   */
  rightClick(x: number, y: number): BvFlowAction;
  /**
   * 提交当前动作并单击上一步匹配区域中心（中键）
   * @since 0.63.0
   */
  middleClick(): BvFlowAction;
  /**
   * 提交当前动作并在 1080P 坐标单击中键
   * @param x 1080P 横坐标
   * @param y 1080P 纵坐标
   * @since 0.63.0
   */
  middleClick(x: number, y: number): BvFlowAction;
  /**
   * 提交当前动作并移动鼠标到上一步匹配区域中心
   * @since 0.63.0
   */
  moveTo(): BvFlowAction;
  /**
   * 提交当前动作并移动鼠标到 1080P 指定坐标
   * @param x 1080P 横坐标
   * @param y 1080P 纵坐标
   * @since 0.63.0
   */
  moveTo(x: number, y: number): BvFlowAction;
  /**
   * 提交当前动作并按起止 1080P 坐标拖动
   * @param fromX 起点 1080P 横坐标
   * @param fromY 起点 1080P 纵坐标
   * @param toX 终点 1080P 横坐标
   * @param toY 终点 1080P 纵坐标
   * @param duration 拖动时长（毫秒），默认 `300`
   * @since 0.63.0
   */
  drag(fromX: number, fromY: number, toX: number, toY: number, duration?: number): BvFlowAction;
  /**
   * 提交当前动作并从上一步匹配区域中心拖动到指定坐标
   * @param toX 终点 1080P 横坐标
   * @param toY 终点 1080P 纵坐标
   * @param duration 拖动时长（毫秒），默认 `300`
   * @since 0.63.0
   */
  dragTo(toX: number, toY: number, duration?: number): BvFlowAction;
  /**
   * 提交当前动作并从指定坐标拖动到上一步匹配区域中心
   * @param fromX 起点 1080P 横坐标
   * @param fromY 起点 1080P 纵坐标
   * @param duration 拖动时长（毫秒），默认 `300`
   * @since 0.63.0
   */
  dragFrom(fromX: number, fromY: number, duration?: number): BvFlowAction;
  /**
   * 提交当前动作并等待指定文本出现
   * @param text 待匹配文本
   * @param rect 感兴趣区域，默认全画面
   * @param timeout 超时时间（毫秒），默认 `null`（用流程默认值）
   * @param retryInterval 重试间隔（毫秒），默认 `null`（用流程默认值）
   * @since 0.63.0
   */
  waitUntilText(
    text: string,
    rect?: Rect,
    timeout?: number | null,
    retryInterval?: number | null
  ): BvFlow;
  /**
   * 提交当前动作并等待任一指定文本出现
   * @param texts 候选文本集合或 JS 数组
   * @param rect 感兴趣区域，默认全画面
   * @param timeout 超时时间（毫秒），默认 `null`（用流程默认值）
   * @param retryInterval 重试间隔（毫秒），默认 `null`（用流程默认值）
   * @since 0.63.0
   */
  waitUntilAnyText(
    texts: readonly string[] | ClrEnumerable<string>,
    rect?: Rect,
    timeout?: number | null,
    retryInterval?: number | null
  ): BvFlow;
  /**
   * 提交当前动作并等待定位器目标出现
   * @param target 定位器
   * @param timeout 超时时间（毫秒），默认 `null`（用流程默认值）
   * @param retryInterval 重试间隔（毫秒），默认 `null`（用流程默认值）
   * @since 0.63.0
   */
  waitUntil(target: BvLocator, timeout?: number | null, retryInterval?: number | null): BvFlow;
  /**
   * 提交当前动作并等待任一定位器目标出现
   * @param targets 定位器集合或 JS 数组
   * @param timeout 超时时间（毫秒），默认 `null`（用流程默认值）
   * @param retryInterval 重试间隔（毫秒），默认 `null`（用流程默认值）
   * @since 0.63.0
   */
  waitUntilAny(
    targets: readonly BvLocator[] | ClrEnumerable<BvLocator>,
    timeout?: number | null,
    retryInterval?: number | null
  ): BvFlow;
  /**
   * 提交当前动作并等待定位器目标消失
   * @param target 定位器
   * @param timeout 超时时间（毫秒），默认 `null`（用流程默认值）
   * @param retryInterval 重试间隔（毫秒），默认 `null`（用流程默认值）
   * @since 0.63.0
   */
  waitUntilDisappear(
    target: BvLocator,
    timeout?: number | null,
    retryInterval?: number | null
  ): BvFlow;
  /**
   * 提交当前动作并等待全部定位器目标消失
   * @param targets 定位器集合或 JS 数组
   * @param timeout 超时时间（毫秒），默认 `null`（用流程默认值）
   * @param retryInterval 重试间隔（毫秒），默认 `null`（用流程默认值）
   * @since 0.63.0
   */
  waitUntilAllDisappear(
    targets: readonly BvLocator[] | ClrEnumerable<BvLocator>,
    timeout?: number | null,
    retryInterval?: number | null
  ): BvFlow;
  /**
   * 提交当前动作并添加固定等待步骤
   * @param milliseconds 等待时长（毫秒），不小于 `0`
   * @since 0.63.0
   */
  wait(milliseconds: number): BvFlow;
  /**
   * 重复当前动作直到指定文本出现
   * @param text 待匹配文本
   * @param rect 感兴趣区域，默认全画面
   * @since 0.63.0
   */
  untilText(text: string, rect?: Rect): BvFlow;
  /**
   * 重复当前动作直到任一指定文本出现
   * @param texts 候选文本集合或 JS 数组
   * @param rect 感兴趣区域，默认全画面
   * @since 0.63.0
   */
  untilAnyText(texts: readonly string[] | ClrEnumerable<string>, rect?: Rect): BvFlow;
  /**
   * 重复当前动作直到定位器目标出现
   * @param target 定位器
   * @since 0.63.0
   */
  until(target: BvLocator): BvFlow;
  /**
   * 重复当前动作直到任一定位器目标出现
   * @param targets 定位器集合或 JS 数组
   * @since 0.63.0
   */
  untilAny(targets: readonly BvLocator[] | ClrEnumerable<BvLocator>): BvFlow;
  /**
   * 重复当前动作直到定位器目标消失
   * @param target 定位器
   * @since 0.63.0
   */
  untilDisappear(target: BvLocator): BvFlow;
  /**
   * 重复当前动作直到全部定位器目标消失
   * @param targets 定位器集合或 JS 数组
   * @since 0.63.0
   */
  untilAllDisappear(targets: readonly BvLocator[] | ClrEnumerable<BvLocator>): BvFlow;
  /**
   * 提交当前动作并执行流程
   * @returns 完成后返回所属页面
   * @since 0.63.0
   */
  run(): Promise<BvPage>;
}
