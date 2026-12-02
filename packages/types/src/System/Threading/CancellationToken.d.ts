import type {
  ClrAction,
  ClrArray,
  ClrAsyncDisposable,
  ClrDisposable,
  ClrObject,
  ClrRefArg
} from "../../Microsoft/ClearScript";
import type { ClrTimeSpan } from "../DateTime";

/** CLR `System.Threading.CancellationTokenRegistration` */
export interface CancellationTokenRegistration
  extends ClrObject, ClrDisposable, ClrAsyncDisposable {
  readonly token: CancellationToken;
  unregister(): boolean;
}

/**
 * CLR `System.Threading.CancellationToken` 实例
 * @since 0.45.1
 */
export interface CancellationToken extends ClrObject {
  readonly canBeCanceled: boolean;
  readonly isCancellationRequested: boolean;
  /**
   * 注册取消时执行的无参回调
   * @param callback 取消回调委托
   * @param useSynchronizationContext 是否捕获同步上下文，默认 `false`
   */
  register(
    callback: ClrAction<readonly []>,
    useSynchronizationContext?: boolean
  ): CancellationTokenRegistration;
  /**
   * 注册带状态对象的取消回调
   * @param callback 取消回调委托
   * @param state 传给回调的状态对象
   * @param useSynchronizationContext 是否捕获同步上下文，默认 `false`
   */
  register(
    callback: ClrAction<readonly [ClrRefArg]>,
    state: unknown,
    useSynchronizationContext?: boolean
  ): CancellationTokenRegistration;
  /**
   * 注册接收状态对象与令牌的取消回调
   * @param callback 取消回调委托
   * @param state 传给回调的状态对象
   */
  register(
    callback: ClrAction<readonly [ClrRefArg, CancellationToken]>,
    state: unknown
  ): CancellationTokenRegistration;
  throwIfCancellationRequested(): void;
  /**
   * 不流动执行上下文地注册带状态的取消回调
   * @param callback 取消回调委托
   * @param state 传给回调的状态对象
   */
  unsafeRegister(
    callback: ClrAction<readonly [ClrRefArg]>,
    state: unknown
  ): CancellationTokenRegistration;
  /**
   * 不流动执行上下文地注册接收状态与令牌的取消回调
   * @param callback 取消回调委托
   * @param state 传给回调的状态对象
   */
  unsafeRegister(
    callback: ClrAction<readonly [ClrRefArg, CancellationToken]>,
    state: unknown
  ): CancellationTokenRegistration;
}

/**
 * `System.Threading.CancellationToken` HostType
 * @since 0.45.1
 */
export interface CancellationTokenConstructor {
  /**
   * 创建取消令牌
   * @param canceled 初始是否已取消，默认 `false`
   */
  new (canceled?: boolean): CancellationToken;
  readonly none: CancellationToken;
}

/**
 * CLR `System.Threading.CancellationTokenSource` 实例
 * @since 0.45.1
 */
export interface CancellationTokenSource extends ClrObject, ClrDisposable {
  readonly isCancellationRequested: boolean;
  readonly token: CancellationToken;
  /**
   * 发出取消信号
   * @param throwOnFirstException 是否在首个回调异常时立即抛出，默认 `false`
   */
  cancel(throwOnFirstException?: boolean): void;
  /**
   * 延迟指定时间后自动取消
   * @param delay 延迟毫秒数或 `ClrTimeSpan`
   */
  cancelAfter(delay: number | ClrTimeSpan): void;
  cancelAsync(): Promise<void>;
  tryReset(): boolean;
}

/**
 * `System.Threading.CancellationTokenSource` HostType
 * @since 0.45.1
 */
export interface CancellationTokenSourceConstructor {
  new (): CancellationTokenSource;
  /**
   * 创建在指定毫秒后自动取消的令牌源
   * @param millisecondsDelay 延迟毫秒数
   */
  new (millisecondsDelay: number): CancellationTokenSource;
  /**
   * 创建在指定时间间隔后自动取消的令牌源
   * @param delay 延迟时间间隔
   */
  new (delay: ClrTimeSpan): CancellationTokenSource;
  /**
   * 创建与单个外部令牌联动的令牌源
   * @param token 外部取消令牌
   */
  createLinkedTokenSource(token: CancellationToken): CancellationTokenSource;
  /**
   * 创建与两个外部令牌联动的令牌源
   * @param token1 第一个取消令牌
   * @param token2 第二个取消令牌
   */
  createLinkedTokenSource(
    token1: CancellationToken,
    token2: CancellationToken
  ): CancellationTokenSource;
  /**
   * 创建与令牌数组联动的令牌源
   * @param tokens 取消令牌数组
   */
  createLinkedTokenSource(tokens: ClrArray<CancellationToken>): CancellationTokenSource;
  /**
   * 创建与多个外部令牌联动的令牌源
   * @param tokens 取消令牌列表
   */
  createLinkedTokenSource(...tokens: CancellationToken[]): CancellationTokenSource;
}
