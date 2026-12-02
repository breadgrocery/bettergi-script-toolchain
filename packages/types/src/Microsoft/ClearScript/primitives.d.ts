import type { ValueTask } from "../../System/Threading/Tasks/ValueTask";

/** CLR 枚举名义基类（不透明对象；组合 `[Flags]` 须用 `host.flags`，不可用 `|` 或数字） */
export declare class ClrEnum<Name extends string = string> {
  private readonly _enumName: Name;
  /**
   * 比较值相等
   * @param other 待比较对象
   */
  equals(other: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}

/** CLR `System.Char` 装箱值（通过 `host.toChar` 构造；C# 返回 `char` 会自动转为 JS `number`） */
export declare class ClrChar {
  private readonly _clrType: "System.Char";
  /**
   * 比较值相等
   * @param other 待比较对象
   */
  equals(other: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}

/** CLR `System.Decimal` 装箱值（通过 `host.toDecimal` 构造，用于小数 `decimal` 参数） */
export declare class ClrDecimal {
  private readonly _clrType: "System.Decimal";
  /**
   * 比较值相等
   * @param other 待比较对象
   */
  equals(other: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}

/** CLR 装箱数值对象（`host.toInt32` 等返回值；不可直接参与 JS 算术运算，仅用于重载消歧） */
export declare class ClrBoxedNumber {
  private readonly _clrType: "ClrBoxedNumber";
  /**
   * 比较值相等
   * @param other 待比较对象
   */
  equals(other: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}

/** CLR `System.Object` 公开基类成员（已省略因禁用反射不可调用的 `getType`） */
export interface ClrObject {
  /**
   * 比较对象相等
   * @param other 待比较对象
   */
  equals(other: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}

/** CLR `System.IDisposable` */
export interface ClrDisposable {
  dispose(): void;
}

/** CLR `System.IAsyncDisposable`（调用后须 `await obj.disposeAsync().asTask()`） */
export interface ClrAsyncDisposable {
  disposeAsync(): ValueTask<void>;
}

/** CLR `System.Exception` */
export interface ClrException extends ClrObject {
  readonly message: string;
  readonly source: string | null;
  readonly stackTrace: string | null;
  readonly innerException: ClrException | null;
  readonly hResult: number;
  readonly helpLink: string | null;
  getBaseException(): ClrException;
}

/** ClearScript `ref` / `in` 引用传参句柄（来自 `host.newVar(...).ref`） */
export declare class HostRef<T> {
  private readonly _hostRef: (value: T) => T;
}

/** ClearScript `out` 输出传参句柄（来自 `host.newVar(...).out`） */
export declare class HostOut<T> {
  private readonly _hostOut: (value: T) => T;
}

/** ClearScript 宿主变量（通过 `host.newVar` 或 `host.newVarOfArr` 创建） */
export interface HostVariable<T> {
  value: T;
  readonly ref: HostRef<T>;
  readonly out: HostOut<T>;
}

/** 非可构造 CLR HostType（枚举 / 静态类）的名义基类 */
export declare class ClrHostType<T = unknown> {
  private readonly _hostType: T;
}

/** ClearScript HostType 引用（兼容类/结构体构造器、`ClrHostType<T>` 及 `{ readonly __hostType: T }`） */
export type HostType<T = unknown> =
  (abstract new (...args: any[]) => T) | ClrHostType<T> | { readonly __hostType: T };

/** CLR 委托基类（普通 JS 函数不能直接绑定，须用 `host.del` / `host.proc` / `host.func` 包装） */
export declare class ClrDelegate<
  Args extends readonly unknown[] = readonly unknown[],
  Ret = unknown
> {
  private readonly _delegate: (...args: Args) => Ret;
  /**
   * 调用委托
   * @param args 委托实参列表
   */
  invoke(...args: Args): Ret;
  /**
   * 比较委托相等
   * @param other 待比较对象
   */
  equals(other: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}

/** CLR `System.Action` / `System.Action<...>` 委托 */
export declare class ClrAction<Args extends readonly unknown[] = readonly []> extends ClrDelegate<
  Args,
  void
> {
  private readonly _action: void;
}

/** CLR `System.Func<..., TResult>` 委托 */
export declare class ClrFunc<
  Args extends readonly unknown[] = readonly [],
  Ret = unknown
> extends ClrDelegate<Args, Ret> {
  private readonly _func: Ret;
}

/** CLR `System.Predicate<T>` 委托 */
export declare class ClrPredicate<T> extends ClrDelegate<readonly [T], boolean> {
  private readonly _predicate: (item: T) => boolean;
}

/** CLR `System.Comparison<T>` 委托 */
export declare class ClrComparison<T> extends ClrDelegate<readonly [T, T], number> {
  private readonly _comparison: (x: T, y: T) => number;
}

/** ClearScript CLR 事件连接句柄 */
export interface ClrEventConnection {
  disconnect(): void;
}

/** ClearScript CLR 事件源（`connect` 可直接传入普通 JS 函数） */
export interface ClrEvent<Fn extends (...args: any[]) => any = (...args: any[]) => void> {
  /**
   * 订阅事件
   * @param handler 事件处理函数
   */
  connect(handler: Fn): ClrEventConnection;
}

/** 接受同步或异步 JS 回调的通用类型（函数级联合，默认 `Ret = void` 时保留 `void` 返回值宽容性） */
export type ScriptCallback<Args extends readonly unknown[] = [], Ret = void> =
  ((...args: Args) => Ret) | ((...args: Args) => Promise<Ret>);
