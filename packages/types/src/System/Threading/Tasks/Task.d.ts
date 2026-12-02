import type {
  ClrAction,
  ClrArray,
  ClrEnumerable,
  ClrException,
  ClrFunc,
  ClrHostType,
  HostType
} from "../../../Microsoft/ClearScript";
import type { ClrTimeSpan } from "../../DateTime";
import type { CancellationToken } from "../CancellationToken";

/** CLR `System.Runtime.CompilerServices.YieldAwaitable` */
export interface TaskYieldAwaitable {
  getAwaiter(): {
    readonly isCompleted: boolean;
    getResult(): void;
  };
}

/**
 * `System.Threading.Tasks.Task` 静态 HostType（仅非泛型 `Task`，不支持 `Task(T)` 工厂）
 * @since 0.43.1
 */
export interface TaskStatic extends ClrHostType<Promise<void>> {
  readonly completedTask: Promise<void>;
  readonly currentId: number | null;
  /**
   * 异步延时指定毫秒
   * @param millisecondsDelay 延时毫秒数
   * @param cancellationToken 取消令牌
   */
  delay(millisecondsDelay: number, cancellationToken?: CancellationToken): Promise<void>;
  /**
   * 异步延时指定时间间隔
   * @param delay 延时时间间隔
   * @param cancellationToken 取消令牌
   */
  delay(delay: ClrTimeSpan, cancellationToken?: CancellationToken): Promise<void>;
  /**
   * 创建已完成的带值任务
   * @param result 任务结果
   */
  fromResult<T>(result: T): Promise<T>;
  /**
   * 按显式 HostType 创建已完成的带值任务
   * @param type 结果 HostType
   * @param result 任务结果
   */
  fromResult<T>(type: HostType<T>, result: T): Promise<T>;
  /**
   * 创建以指定异常失败的任务
   * @param exception CLR 异常对象
   */
  fromException(exception: ClrException): Promise<void>;
  /**
   * 按显式结果类型创建以指定异常失败的任务
   * @param type 结果 HostType
   * @param exception CLR 异常对象
   */
  fromException<T>(type: HostType<T>, exception: ClrException): Promise<T>;
  /**
   * 创建已取消的任务
   * @param cancellationToken 已取消的令牌
   */
  fromCanceled(cancellationToken: CancellationToken): Promise<void>;
  /**
   * 按显式结果类型创建已取消的任务
   * @param type 结果 HostType
   * @param cancellationToken 已取消的令牌
   */
  fromCanceled<T>(type: HostType<T>, cancellationToken: CancellationToken): Promise<T>;
  /**
   * 在线程池执行无返回值委托
   * @param action CLR `Action` 委托
   * @param cancellationToken 取消令牌
   */
  run(action: ClrAction<readonly []>, cancellationToken?: CancellationToken): Promise<void>;
  /**
   * 在线程池执行带返回值委托
   * @param func CLR `Func<T>` 委托
   * @param cancellationToken 取消令牌
   */
  run<T>(func: ClrFunc<readonly [], T>, cancellationToken?: CancellationToken): Promise<T>;
  /**
   * 按显式结果类型在线程池执行同步委托
   * @param type 结果 HostType
   * @param func CLR `Func<T>` 委托
   * @param cancellationToken 取消令牌
   */
  run<T>(
    type: HostType<T>,
    func: ClrFunc<readonly [], T>,
    cancellationToken?: CancellationToken
  ): Promise<T>;
  /**
   * 按显式结果类型在线程池执行异步委托
   * @param type 结果 HostType
   * @param func 返回 `Promise<T>` 的 CLR 委托
   * @param cancellationToken 取消令牌
   */
  run<T>(
    type: HostType<T>,
    func: ClrFunc<readonly [], Promise<T>>,
    cancellationToken?: CancellationToken
  ): Promise<T>;
  /**
   * 等待任务集合全部完成（推荐优先使用原生 `Promise.all`）
   * @param tasks 任务集合或 CLR 数组
   */
  whenAll(tasks: ClrEnumerable<Promise<void>> | ClrArray<Promise<void>>): Promise<void>;
  /**
   * 按显式结果类型等待任务集合全部完成
   * @param type 结果 HostType
   * @param tasks 任务集合或 CLR 数组
   */
  whenAll<T>(
    type: HostType<T>,
    tasks: ClrEnumerable<Promise<T>> | ClrArray<Promise<T>>
  ): Promise<ClrArray<T>>;
  /**
   * 按显式结果类型等待可变参数任务全部完成
   * @param type 结果 HostType
   * @param tasks 任务列表
   */
  whenAll<T>(type: HostType<T>, ...tasks: Promise<T>[]): Promise<ClrArray<T>>;
  /**
   * 等待可变参数任务全部完成（运行时解析为 `ClrArray<unknown>`，推荐改用 `Promise.all`）
   * @param tasks 任务列表
   */
  whenAll(...tasks: Promise<unknown>[]): Promise<ClrArray<unknown>>;
  /**
   * 等待任务集合中任意一个率先完成（推荐优先使用原生 `Promise.race`）
   * @param tasks 任务集合或 CLR 数组
   */
  whenAny(tasks: ClrEnumerable<Promise<void>> | ClrArray<Promise<void>>): Promise<void>;
  /**
   * 等待可变参数任务中任意一个率先完成（推荐优先使用原生 `Promise.race`）
   * @param tasks 任务列表
   */
  whenAny(...tasks: Promise<void>[]): Promise<void>;
  /**
   * 按显式结果类型等待任务集合中任意一个率先完成
   * @param type 结果 HostType
   * @param tasks 任务集合或 CLR 数组
   */
  whenAny<T>(
    type: HostType<T>,
    tasks: ClrEnumerable<Promise<T>> | ClrArray<Promise<T>>
  ): Promise<T>;
  /**
   * 按显式结果类型等待可变参数任务中任意一个率先完成
   * @param type 结果 HostType
   * @param tasks 任务列表
   */
  whenAny<T>(type: HostType<T>, ...tasks: Promise<T>[]): Promise<T>;
  /**
   * 等待可变参数任务中任意一个率先完成（推荐优先使用原生 `Promise.race`）
   * @param tasks 任务列表
   */
  whenAny(...tasks: Promise<unknown>[]): Promise<unknown>;
  yield(): TaskYieldAwaitable;
}
