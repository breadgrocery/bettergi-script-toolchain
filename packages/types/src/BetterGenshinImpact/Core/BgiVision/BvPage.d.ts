import type { ClrEnumerable, ClrHostType, ClrList } from "../../../Microsoft/ClearScript";
import type { Rect } from "../../../OpenCvSharp/Geometry";
import type { CancellationToken } from "../../../System/Threading/CancellationToken";
import type { ImageRegion } from "../../GameTask/Model/Area/ImageRegion";
import type { Region } from "../../GameTask/Model/Area/Region";
import type { IKeyboardInput } from "../Input/IKeyboardInput";
import type { IMouseInput } from "../Input/IMouseInput";
import type { RecognitionObject } from "../Recognition/RecognitionObject";
import type { BvFlow } from "./BvFlow";
import type { BvImage } from "./BvImage";
import type { BvLocator } from "./BvLocator";

/**
 * BgiVision 页面，提供截图、定位、链式流程与输入能力
 * @since 0.57.0
 */
export interface BvPage {
  /**
   * 前台键盘输入接口
   * @since 0.57.0
   */
  readonly keyboard: IKeyboardInput;
  /**
   * 前台鼠标输入接口
   * @since 0.57.0
   */
  readonly mouse: IMouseInput;
  /**
   * 默认超时时间（毫秒），默认 `10000`
   * @since 0.57.0
   */
  defaultTimeout: number;
  /**
   * 默认重试间隔（毫秒），默认 `1000`
   * @since 0.57.0
   */
  defaultRetryInterval: number;
  /**
   * 创建继承当前默认超时与重试间隔的链式流程
   * @since 0.63.0
   */
  flow(): BvFlow;
  /**
   * 截取当前游戏画面为图像区域
   * @since 0.57.0
   */
  screenshot(): ImageRegion;
  /**
   * 等待指定时长后返回自身
   * @param milliseconds 等待时长（毫秒）
   * @returns 当前页面
   * @since 0.57.0
   */
  wait(milliseconds: number): Promise<BvPage>;
  /**
   * 按 BgiVision 模板图像定位目标
   * @param image BgiVision 模板图像
   * @since 0.57.0
   */
  locator(image: BvImage): BvLocator;
  /**
   * 按识别对象定位目标
   * @param ro 识别对象
   * @since 0.57.0
   */
  locator(ro: RecognitionObject): BvLocator;
  /**
   * 按文本定位目标
   * @param text 待匹配文本
   * @param rect 感兴趣区域，默认全画面
   * @since 0.57.0
   */
  locator(text: string, rect?: Rect): BvLocator;
  /**
   * 按文本创建定位器
   * @param text 待匹配文本，默认 `""`（匹配任意 OCR 结果）
   * @param rect 感兴趣区域，默认全画面
   * @since 0.57.0
   */
  getByText(text?: string, rect?: Rect): BvLocator;
  /**
   * 按任一指定文本创建定位器
   * @param texts 候选文本集合或 JS 数组（不可为空或含空白项）
   * @param rect 感兴趣区域，默认全画面
   * @since 0.63.0
   */
  getByAnyText(texts: readonly string[] | ClrEnumerable<string>, rect?: Rect): BvLocator;
  /**
   * 按图像创建定位器
   * @param image BgiVision 模板图像
   * @since 0.57.0
   */
  getByImage(image: BvImage): BvLocator;
  /**
   * 在指定区域执行 OCR
   * @param rect 感兴趣区域，默认全画面
   * @since 0.57.0
   */
  ocr(rect?: Rect): ClrList<Region>;
  /**
   * 在 1080P 坐标系下单击坐标
   * @param x 1080P 横坐标
   * @param y 1080P 纵坐标
   * @since 0.57.0
   */
  click(x: number, y: number): void;
}

/**
 * BgiVision 页面 HostType
 * @since 0.57.0
 */
export interface BvPageHost extends ClrHostType<BvPage> {
  /**
   * 创建 BgiVision 页面
   * @param cancellationToken 取消令牌，默认 `CancellationToken.none`
   * @since 0.57.0
   */
  new (cancellationToken?: CancellationToken): BvPage;
}
