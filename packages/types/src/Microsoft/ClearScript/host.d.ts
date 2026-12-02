import type { ClrArray, ClrArray2D } from "./collections";
import type {
  ClrAction,
  ClrBoxedNumber,
  ClrChar,
  ClrDecimal,
  ClrDelegate,
  ClrEnum,
  ClrFunc,
  ClrObject,
  HostType,
  HostVariable
} from "./primitives";

/** `host.proc`/`func` 委托逆变可绑定的引用类型参数上界（排除 `number`/`boolean` 值类型） */
export type ClrRefArg = object | string | null | undefined;

/** 可传入 `host.toInt32`..`toDecimal` / `toChar` 的输入值类型 */
export type HostConvertibleValue =
  number | string | boolean | ClrEnum | ClrBoxedNumber | ClrChar | ClrDecimal;

/**
 * BetterGI 扩展的 ClearScript 宿主函数（`CustomHostFunctions : HostFunctions`，不含 `ExtendedHostFunctions` 与 `typeOf`）
 * @since 0.58.0
 */
export interface HostFunctions extends ClrObject {
  /**
   * 创建 1 维数组宿主变量 `T[]`
   * @param type 元素 HostType
   * @param dimensions 数组维度（`1`）
   * @since 0.58.0
   */
  newVarOfArr<T>(type: HostType<T>, dimensions: 1): HostVariable<ClrArray<T>>;
  /**
   * 创建 2 维交错数组宿主变量 `T[][]`
   * @param type 元素 HostType
   * @param dimensions 数组维度（`2`）
   * @since 0.58.0
   */
  newVarOfArr<T>(type: HostType<T>, dimensions: 2): HostVariable<ClrArray<ClrArray<T>>>;
  /**
   * 创建 3 维交错数组宿主变量 `T[][][]`
   * @param type 元素 HostType
   * @param dimensions 数组维度（`3`）
   * @since 0.58.0
   */
  newVarOfArr<T>(type: HostType<T>, dimensions: 3): HostVariable<ClrArray<ClrArray<ClrArray<T>>>>;
  /**
   * 创建指定维度的交错数组宿主变量
   * @param type 元素 HostType
   * @param dimensions 数组维度
   * @since 0.58.0
   */
  newVarOfArr<T>(type: HostType<T>, dimensions: number): HostVariable<ClrArray<unknown>>;

  /**
   * 按 HostType 创建 `HostVariable<T>`（用于 `ref`/`out`/`in` 传参）
   * @param type 变量 HostType
   * @param initValue 初始值
   * @since 0.58.0
   */
  newVar<T>(type: HostType<T>, initValue?: T): HostVariable<T>;
  /**
   * 由数值推断创建 `HostVariable<number>`
   * @param initValue 初始数值
   * @since 0.58.0
   */
  newVar(initValue: number): HostVariable<number>;
  /**
   * 由字符串推断创建 `HostVariable<string>`
   * @param initValue 初始字符串
   * @since 0.58.0
   */
  newVar(initValue: string): HostVariable<string>;
  /**
   * 由布尔值推断创建 `HostVariable<boolean>`
   * @param initValue 初始布尔值
   * @since 0.58.0
   */
  newVar(initValue: boolean): HostVariable<boolean>;
  /**
   * 由初始值推断创建 `HostVariable<T>`
   * @param initValue 初始值
   * @since 0.58.0
   */
  newVar<T>(initValue: T): HostVariable<T>;

  /**
   * 创建一维 `object[]` 数组
   * @param length 数组长度
   * @since 0.58.0
   */
  newArr(length: number): ClrArray<unknown>;
  /**
   * 创建二维 `object[,]` 数组
   * @param length1 第一维长度
   * @param length2 第二维长度
   * @since 0.58.0
   */
  newArr(length1: number, length2: number): ClrArray2D<unknown>;
  /**
   * 创建多维 `object` 数组
   * @param lengths 各维度长度
   * @since 0.58.0
   */
  newArr(...lengths: number[]): ClrArray<unknown>;
  /**
   * 创建指定元素类型的一维 CLR 数组 `T[]`
   * @param type 元素 HostType
   * @param length 数组长度
   * @since 0.58.0
   */
  newArr<T>(type: HostType<T>, length: number): ClrArray<T>;
  /**
   * 创建指定元素类型的二维 CLR 数组 `T[,]`
   * @param type 元素 HostType
   * @param length1 第一维长度
   * @param length2 第二维长度
   * @since 0.58.0
   */
  newArr<T>(type: HostType<T>, length1: number, length2: number): ClrArray2D<T>;
  /**
   * 创建指定元素类型的多维 CLR 数组
   * @param type 元素 HostType
   * @param lengths 各维度长度
   * @since 0.58.0
   */
  newArr<T>(type: HostType<T>, ...lengths: number[]): ClrArray<T>;
  /**
   * 按维度长度数组创建指定元素类型的 CLR 数组
   * @param type 元素 HostType
   * @param lengths 各维度长度数组
   * @since 0.58.0
   */
  newArr<T>(type: HostType<T>, lengths: ClrArray<number>): ClrArray<T>;

  /**
   * 创建动态属性包（`PropertyBag`）
   * @since 0.58.0
   */
  newObj(): Record<string, unknown>;
  /**
   * 按构造器创建宿主对象实例
   * @param type 宿主构造函数
   * @param args 构造实参
   * @since 0.58.0
   */
  newObj<T, Args extends readonly unknown[]>(type: new (...args: Args) => T, ...args: Args): T;
  /**
   * 按 HostType 创建实例
   * @param type 目标 HostType
   * @param args 构造实参
   * @since 0.58.0
   */
  newObj<T>(type: HostType<T>, ...args: unknown[]): T;
  /**
   * 按 HostType 与实参数组创建实例
   * @param type 目标 HostType
   * @param args 构造实参数组
   * @since 0.58.0
   */
  newObj<T>(type: HostType<T>, args: ClrArray<unknown>): T;
  /**
   * 通过动态对象创建实例
   * @param target 动态目标对象
   * @param args 构造实参
   * @since 0.58.0
   */
  newObj(target: object, ...args: unknown[]): unknown;

  /**
   * 将 JS 函数包装为指定类型的 CLR 委托
   * @param delegateType CLR 委托 HostType
   * @param scriptFunc JS 回调函数
   * @since 0.58.0
   */
  del<T>(
    delegateType: HostType<T>,
    scriptFunc: T extends ClrDelegate<infer Args, infer Ret>
      ? (...args: Args) => Ret
      : (...args: any[]) => any
  ): T;

  /**
   * 包装无参无返回值 JS 函数为 CLR `Action`
   * @param argCount 参数个数（`0`）
   * @param scriptFunc JS 回调函数
   * @since 0.58.0
   */
  proc(argCount: 0, scriptFunc: () => void): ClrAction<readonly []>;
  /**
   * 包装 1 参 JS 函数为 `Action<object>`（仅可逆变绑定引用类型参数，不可绑定值类型）
   * @param argCount 参数个数（`1`）
   * @param scriptFunc JS 回调函数
   * @since 0.58.0
   */
  proc(argCount: 1, scriptFunc: (a1: unknown) => void): ClrAction<readonly [ClrRefArg]>;
  /**
   * 包装 2 参 JS 函数为 `Action<object, object>`（仅可逆变绑定引用类型参数）
   * @param argCount 参数个数（`2`）
   * @param scriptFunc JS 回调函数
   * @since 0.58.0
   */
  proc(
    argCount: 2,
    scriptFunc: (a1: unknown, a2: unknown) => void
  ): ClrAction<readonly [ClrRefArg, ClrRefArg]>;
  /**
   * 包装 3 参 JS 函数为 `Action<object, ...>`（仅可逆变绑定引用类型参数）
   * @param argCount 参数个数（`3`）
   * @param scriptFunc JS 回调函数
   * @since 0.58.0
   */
  proc(
    argCount: 3,
    scriptFunc: (a1: unknown, a2: unknown, a3: unknown) => void
  ): ClrAction<readonly [ClrRefArg, ClrRefArg, ClrRefArg]>;
  /**
   * 包装 4 参 JS 函数为 `Action<object, ...>`（仅可逆变绑定引用类型参数）
   * @param argCount 参数个数（`4`）
   * @param scriptFunc JS 回调函数
   * @since 0.58.0
   */
  proc(
    argCount: 4,
    scriptFunc: (a1: unknown, a2: unknown, a3: unknown, a4: unknown) => void
  ): ClrAction<readonly [ClrRefArg, ClrRefArg, ClrRefArg, ClrRefArg]>;
  /**
   * 包装多参 JS 函数为 `Action<object, ...>`（仅可逆变绑定引用类型参数）
   * @param argCount 参数个数（0–16）
   * @param scriptFunc JS 回调函数
   * @since 0.58.0
   */
  proc(argCount: number, scriptFunc: (...args: unknown[]) => void): ClrAction<readonly ClrRefArg[]>;

  /**
   * 包装无参 JS 函数为 CLR `Func<object>`
   * @param argCount 参数个数（`0`）
   * @param scriptFunc JS 回调函数
   * @since 0.58.0
   */
  func(argCount: 0, scriptFunc: () => unknown): ClrFunc<readonly [], unknown>;
  /**
   * 包装无参 JS 函数为 CLR `Func<Ret>`
   * @param returnType 返回值 HostType
   * @param argCount 参数个数（`0`）
   * @param scriptFunc JS 回调函数
   * @since 0.58.0
   */
  func<Ret>(
    returnType: HostType<Ret>,
    argCount: 0,
    scriptFunc: () => Ret
  ): ClrFunc<readonly [], Ret>;
  /**
   * 包装 1 参 JS 函数为 `Func<object, Ret>`（仅可逆变绑定引用类型参数，不可绑定值类型）
   * @param returnType 返回值 HostType
   * @param argCount 参数个数（`1`）
   * @param scriptFunc JS 回调函数
   * @since 0.58.0
   */
  func<Ret>(
    returnType: HostType<Ret>,
    argCount: 1,
    scriptFunc: (a1: unknown) => Ret
  ): ClrFunc<readonly [ClrRefArg], Ret>;
  /**
   * 包装 2 参 JS 函数为 `Func<object, object, Ret>`（仅可逆变绑定引用类型参数）
   * @param returnType 返回值 HostType
   * @param argCount 参数个数（`2`）
   * @param scriptFunc JS 回调函数
   * @since 0.58.0
   */
  func<Ret>(
    returnType: HostType<Ret>,
    argCount: 2,
    scriptFunc: (a1: unknown, a2: unknown) => Ret
  ): ClrFunc<readonly [ClrRefArg, ClrRefArg], Ret>;
  /**
   * 包装 3 参 JS 函数为 `Func<object, ..., Ret>`（仅可逆变绑定引用类型参数）
   * @param returnType 返回值 HostType
   * @param argCount 参数个数（`3`）
   * @param scriptFunc JS 回调函数
   * @since 0.58.0
   */
  func<Ret>(
    returnType: HostType<Ret>,
    argCount: 3,
    scriptFunc: (a1: unknown, a2: unknown, a3: unknown) => Ret
  ): ClrFunc<readonly [ClrRefArg, ClrRefArg, ClrRefArg], Ret>;
  /**
   * 包装 4 参 JS 函数为 `Func<object, ..., Ret>`（仅可逆变绑定引用类型参数）
   * @param returnType 返回值 HostType
   * @param argCount 参数个数（`4`）
   * @param scriptFunc JS 回调函数
   * @since 0.58.0
   */
  func<Ret>(
    returnType: HostType<Ret>,
    argCount: 4,
    scriptFunc: (a1: unknown, a2: unknown, a3: unknown, a4: unknown) => Ret
  ): ClrFunc<readonly [ClrRefArg, ClrRefArg, ClrRefArg, ClrRefArg], Ret>;
  /**
   * 包装多参 JS 函数为 `Func<object, ..., object>`（仅可逆变绑定引用类型参数）
   * @param argCount 参数个数（0–16）
   * @param scriptFunc JS 回调函数
   * @since 0.58.0
   */
  func(
    argCount: number,
    scriptFunc: (...args: unknown[]) => unknown
  ): ClrFunc<readonly ClrRefArg[], unknown>;
  /**
   * 包装多参 JS 函数为 `Func<object, ..., Ret>`（仅可逆变绑定引用类型参数）
   * @param returnType 返回值 HostType
   * @param argCount 参数个数（0–16）
   * @param scriptFunc JS 回调函数
   * @since 0.58.0
   */
  func<Ret>(
    returnType: HostType<Ret>,
    argCount: number,
    scriptFunc: (...args: unknown[]) => Ret
  ): ClrFunc<readonly ClrRefArg[], Ret>;

  /**
   * 组合同一 `[Flags]` 枚举的多个值（替代 JS `|`）
   * @param args 枚举标志位列表
   * @since 0.58.0
   */
  flags<T extends ClrEnum>(...args: T[]): T;
  /**
   * 按显式枚举 HostType 组合 `[Flags]` 枚举值
   * @param type 枚举 HostType
   * @param args 枚举标志位列表
   * @since 0.58.0
   */
  flags<T extends ClrEnum>(type: HostType<T>, ...args: T[]): T;
  /**
   * 按枚举 HostType 与标志位数组组合 `[Flags]` 枚举值
   * @param type 枚举 HostType
   * @param args 枚举标志位数组
   * @since 0.58.0
   */
  flags<T extends ClrEnum>(type: HostType<T>, args: ClrArray<T>): T;

  /**
   * 检查对象是否为指定 CLR 类型实例（替代不可用的 `instanceof`）
   * @param type 目标 HostType
   * @param value 待检测对象
   * @since 0.58.0
   */
  isType<T>(type: HostType<T>, value: unknown): value is T;

  /**
   * 尝试将对象转为指定 CLR 类型，不兼容时返回 `null`
   * @param type 目标 HostType
   * @param value 待转换对象
   * @since 0.58.0
   */
  asType<T>(type: HostType<T>, value: unknown): T | null;

  /**
   * 将对象强制转换为指定 CLR 类型（可用于访问显式接口成员）
   * @param type 目标 HostType
   * @param value 待转换对象
   * @since 0.58.0
   */
  cast<T>(type: HostType<T>, value: unknown): T;

  /**
   * 判断值是否为 ClearScript HostType 对象
   * @param value 待检测值
   * @since 0.58.0
   */
  isTypeObj(value: unknown): boolean;

  /**
   * 判断值是否为 `null`、`undefined` 或 CLR 空引用
   * @param value 待检测值
   * @since 0.58.0
   */
  isNull(value: unknown): boolean;

  /**
   * 转为装箱 CLR `SByte`（重载消歧）
   * @param value 输入值
   */
  toSByte(value: HostConvertibleValue): ClrBoxedNumber;
  /**
   * 转为装箱 CLR `Byte`（重载消歧）
   * @param value 输入值
   */
  toByte(value: HostConvertibleValue): ClrBoxedNumber;
  /**
   * 转为装箱 CLR `Int16`（重载消歧）
   * @param value 输入值
   */
  toInt16(value: HostConvertibleValue): ClrBoxedNumber;
  /**
   * 转为装箱 CLR `UInt16`（重载消歧）
   * @param value 输入值
   */
  toUInt16(value: HostConvertibleValue): ClrBoxedNumber;
  /**
   * 转为装箱 CLR `Char`（传递 C# `char` 参数必需）
   * @param value 输入值
   */
  toChar(value: HostConvertibleValue): ClrChar;
  /**
   * 转为装箱 CLR `Int32`（可用于提取枚举整数值）
   * @param value 输入值
   */
  toInt32(value: HostConvertibleValue): ClrBoxedNumber;
  /**
   * 转为装箱 CLR `UInt32`（重载消歧）
   * @param value 输入值
   */
  toUInt32(value: HostConvertibleValue): ClrBoxedNumber;
  /**
   * 转为装箱 CLR `Int64`（重载消歧）
   * @param value 输入值
   */
  toInt64(value: HostConvertibleValue): ClrBoxedNumber;
  /**
   * 转为装箱 CLR `UInt64`（重载消歧）
   * @param value 输入值
   */
  toUInt64(value: HostConvertibleValue): ClrBoxedNumber;
  /**
   * 转为装箱 CLR `Single`（重载消歧）
   * @param value 输入值
   */
  toSingle(value: HostConvertibleValue): ClrBoxedNumber;
  /**
   * 转为装箱 CLR `Double`（重载消歧）
   * @param value 输入值
   */
  toDouble(value: HostConvertibleValue): ClrBoxedNumber;
  /**
   * 转为装箱 CLR `Decimal`（传递小数 `decimal` 参数必需）
   * @param value 输入值
   */
  toDecimal(value: HostConvertibleValue): ClrDecimal;

  /**
   * 读取动态宿主对象或属性包的指定属性
   * @param target 目标对象
   * @param name 属性名
   */
  getProperty(target: object, name: string): unknown;
  /**
   * 设置动态宿主对象或属性包的指定属性
   * @param target 目标对象
   * @param name 属性名
   * @param value 属性值
   */
  setProperty(target: object, name: string, value: unknown): unknown;
  /**
   * 移除动态宿主对象或属性包的指定属性
   * @param target 目标对象
   * @param name 属性名
   */
  removeProperty(target: object, name: string): boolean;

  /**
   * 读取动态宿主对象的索引元素
   * @param target 目标对象
   * @param indices 索引列表
   */
  getElement(target: object, ...indices: unknown[]): unknown;
  /**
   * 设置动态宿主对象的索引元素
   * @param target 目标对象
   * @param value 要写入的值
   * @param indices 索引列表
   */
  setElement(target: object, value: unknown, ...indices: unknown[]): unknown;
  /**
   * 移除动态宿主对象的索引元素
   * @param target 目标对象
   * @param indices 索引列表
   */
  removeElement(target: object, ...indices: unknown[]): boolean;

  /**
   * 禁用动态分发，以静态 CLR 类型视图访问对象
   * @param value 目标对象
   * @since 0.58.0
   */
  toStaticType<T>(value: T): T;

  /**
   * 执行带宿主异常捕获的 `try / catch / finally`，异常被捕获处理时返回 `true`
   * @param tryFunc 主体函数
   * @param catchFunc 异常处理函数
   * @param finallyFunc 清理函数
   * @since 0.58.0
   */
  tryCatch(
    tryFunc: () => void,
    catchFunc: (exception: Error) => boolean | void,
    finallyFunc?: () => void
  ): boolean;
}
