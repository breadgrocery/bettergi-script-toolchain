import type {
  ClrAction,
  ClrFunc,
  ClrHostType,
  ClrList,
  ScriptCallback
} from "../../../Microsoft/ClearScript";
import type { Rect } from "../../../OpenCvSharp/Geometry";
import type { CancellationToken } from "../../../System/Threading/CancellationToken";
import type { Region } from "../../GameTask/Model/Area/Region";
import type { RecognitionObject } from "../Recognition/RecognitionObject";

/**
 * `BvLocator.withRetryAction` 接受的脚本回调
 * @since 0.61.0
 */
export type BvLocatorRetryAction = ScriptCallback<[regions: ClrList<Region>]>;

/**
 * BgiVision 定位器，按识别配置查找并操作目标
 * @since 0.57.0
 */
export interface BvLocator {
  /**
   * 识别对象副本
   * @since 0.57.0
   */
  readonly recognitionObject: RecognitionObject;
  /**
   * 每次重试前执行的 CLR 委托；脚本侧请用 `withRetryAction`
   * @since 0.57.0
   */
  retryAction: ClrFunc<[regions: ClrList<Region>], Promise<void>> | null;
  /**
   * 单次查找全部匹配区域
   * @since 0.57.0
   */
  findAll(): ClrList<Region>;
  /**
   * 检查目标是否存在
   * @since 0.57.0
   */
  isExist(): boolean;
  /**
   * 等待目标出现并单击
   * @param timeout 超时时间（毫秒），默认 `null`（用定位器或全局默认值）
   * @returns 被点击的区域，超时则拒绝
   * @since 0.57.0
   */
  click(timeout?: number | null): Promise<Region>;
  /**
   * 等待目标出现后持续点击直至消失
   * @param timeout 超时时间（毫秒），默认 `null`（用定位器或全局默认值）
   * @returns 首次被点击的区域，超时则拒绝
   * @since 0.57.0
   */
  clickUntilDisappears(timeout?: number | null): Promise<Region>;
  /**
   * 等待目标出现并双击
   * @param timeout 超时时间（毫秒），默认 `null`（用定位器或全局默认值）
   * @returns 被双击的区域，超时则拒绝
   * @since 0.57.0
   */
  doubleClick(timeout?: number | null): Promise<Region>;
  /**
   * 等待目标出现并返回匹配区域列表
   * @param timeout 超时时间（毫秒），默认 `null`（用定位器或全局默认值）
   * @returns 匹配区域列表，超时则拒绝
   * @since 0.57.0
   */
  waitFor(timeout?: number | null): Promise<ClrList<Region>>;
  /**
   * 尝试等待目标出现，超时返回空列表
   * @param timeout 超时时间（毫秒），默认 `null`（用定位器或全局默认值）
   * @since 0.57.0
   */
  tryWaitFor(timeout?: number | null): Promise<ClrList<Region>>;
  /**
   * 等待目标消失，超时则拒绝
   * @param timeout 超时时间（毫秒），默认 `null`（用定位器或全局默认值）
   * @since 0.57.0
   */
  waitForDisappear(timeout?: number | null): Promise<void>;
  /**
   * 尝试等待目标消失，超时不拒绝
   * @param timeout 超时时间（毫秒），默认 `null`（用定位器或全局默认值）
   * @since 0.57.0
   */
  tryWaitForDisappear(timeout?: number | null): Promise<void>;
  /**
   * 设置感兴趣区域，覆盖 `recognitionObject.regionOfInterest`
   * @param rect 感兴趣区域矩形
   * @since 0.57.0
   */
  withRoi(rect: Rect): BvLocator;
  /**
   * 由当前最大 1080P 捕获矩形计算感兴趣区域
   * @deprecated JS 无法构造含值类型参数的 `Func<Rect, Rect>`，请改用 `withRoi(rect)`
   * @param deltaFunc 计算感兴趣区域的 CLR 委托
   * @since 0.57.0
   */
  withRoi(deltaFunc: ClrFunc<[captureRect: Rect], Rect>): BvLocator;
  /**
   * 设置重试前回调（支持 JS 函数、CLR 委托或 `null` 清除）
   * @param action 回调函数、CLR 委托或 `null`
   * @since 0.61.0
   */
  withRetryAction(
    action: BvLocatorRetryAction | ClrAction<[regions: ClrList<Region>]> | null
  ): BvLocator;
  /**
   * 设置超时时间
   * @param timeout 超时时间（毫秒），须大于 `0`
   * @since 0.61.0
   */
  withTimeout(timeout: number): BvLocator;
  /**
   * 设置重试间隔
   * @param retryInterval 重试间隔（毫秒），须大于 `0`
   * @since 0.61.0
   */
  withRetryInterval(retryInterval: number): BvLocator;
}

/**
 * BgiVision 定位器 HostType
 * @since 0.57.0
 */
export interface BvLocatorHost extends ClrHostType<BvLocator> {
  /**
   * 由识别对象与取消令牌创建定位器
   * @param recognitionObject 识别对象
   * @param cancellationToken 取消令牌
   * @since 0.57.0
   */
  new (recognitionObject: RecognitionObject, cancellationToken: CancellationToken): BvLocator;
  /**
   * 全局默认超时时间（毫秒），默认 `10000`
   * @since 0.57.0
   */
  defaultTimeout: number;
  /**
   * 全局默认重试间隔（毫秒），默认 `250`
   * @since 0.57.0
   */
  defaultRetryInterval: number;
}
