import type {
  ClrArray,
  ClrAsyncDisposable,
  ClrDisposable,
  ClrEnum,
  ClrObject
} from "../../Microsoft/ClearScript";
import type { CancellationToken } from "../Threading/CancellationToken";

/** CLR `System.IO.SeekOrigin` 枚举值 */
export type ClrSeekOrigin = ClrEnum<"System.IO.SeekOrigin">;

/** CLR `System.Guid` 轻量接口 */
export interface ClrGuid extends ClrObject {
  toByteArray(): ClrArray<number>;
  /**
   * 格式化为 GUID 字符串
   * @param format 格式说明符（如 `"N"` / `"D"` / `"B"` / `"P"`）
   */
  toString(format?: string | null): string;
}

/** CLR `System.IO.Stream` 轻量接口 */
export interface ClrStream extends ClrObject, ClrDisposable, ClrAsyncDisposable {
  readonly canRead: boolean;
  readonly canSeek: boolean;
  readonly canTimeout: boolean;
  readonly canWrite: boolean;
  readonly length: number;
  position: number;
  readTimeout: number;
  writeTimeout: number;
  close(): void;
  /**
   * 复制当前流数据到目标流
   * @param destination 目标流
   * @param bufferSize 缓冲区字节大小
   */
  copyTo(destination: ClrStream, bufferSize?: number): void;
  /**
   * 异步复制当前流数据到目标流
   * @param destination 目标流
   * @param cancellationToken 取消令牌
   */
  copyToAsync(destination: ClrStream, cancellationToken?: CancellationToken): Promise<void>;
  /**
   * 按指定缓冲区大小异步复制流数据
   * @param destination 目标流
   * @param bufferSize 缓冲区字节大小
   * @param cancellationToken 取消令牌
   */
  copyToAsync(
    destination: ClrStream,
    bufferSize: number,
    cancellationToken?: CancellationToken
  ): Promise<void>;
  flush(): void;
  /**
   * 异步刷新流缓冲区
   * @param cancellationToken 取消令牌
   */
  flushAsync(cancellationToken?: CancellationToken): Promise<void>;
  /**
   * 从流读取字节到缓冲区
   * @param buffer 目标字节数组
   * @param offset 缓冲区起始偏移
   * @param count 最大读取字节数
   */
  read(buffer: ClrArray<number>, offset: number, count: number): number;
  /**
   * 异步从流读取字节到缓冲区
   * @param buffer 目标字节数组
   * @param offset 缓冲区起始偏移
   * @param count 最大读取字节数
   * @param cancellationToken 取消令牌
   */
  readAsync(
    buffer: ClrArray<number>,
    offset: number,
    count: number,
    cancellationToken?: CancellationToken
  ): Promise<number>;
  readByte(): number;
  /**
   * 移动流当前位置
   * @param offset 相对基准点的字节偏移
   * @param origin 定位基准点
   */
  seek(offset: number, origin: ClrSeekOrigin): number;
  /**
   * 设置流长度
   * @param value 目标字节长度
   */
  setLength(value: number): void;
  /**
   * 将字节写入流
   * @param buffer 源字节数组
   * @param offset 缓冲区起始偏移
   * @param count 写入字节数
   */
  write(buffer: ClrArray<number>, offset: number, count: number): void;
  /**
   * 异步将字节写入流
   * @param buffer 源字节数组
   * @param offset 缓冲区起始偏移
   * @param count 写入字节数
   * @param cancellationToken 取消令牌
   */
  writeAsync(
    buffer: ClrArray<number>,
    offset: number,
    count: number,
    cancellationToken?: CancellationToken
  ): Promise<void>;
  /**
   * 写入单个字节
   * @param value 字节值（0–255）
   */
  writeByte(value: number): void;
}

/** CLR `System.IO.MemoryStream` 轻量接口（常由 `Mat.toMemoryStream` 返回） */
export interface ClrMemoryStream extends ClrStream {
  capacity: number;
  getBuffer(): ClrArray<number>;
  toArray(): ClrArray<number>;
  /**
   * 将整个内存流内容写入另一流
   * @param stream 目标流
   */
  writeTo(stream: ClrStream): void;
}

/** CLR `System.Text.Encoding` 轻量接口 */
export interface ClrEncoding extends ClrObject {
  readonly bodyName: string;
  readonly codePage: number;
  readonly encodingName: string;
  readonly headerName: string;
  readonly isBrowserDisplay: boolean;
  readonly isBrowserSave: boolean;
  readonly isMailNewsDisplay: boolean;
  readonly isMailNewsSave: boolean;
  readonly isReadOnly: boolean;
  readonly isSingleByte: boolean;
  readonly webName: string;
  readonly windowsCodePage: number;
  clone(): unknown;
  /**
   * 计算字符串编码后的字节数
   * @param s 输入字符串
   */
  getByteCount(s: string): number;
  /**
   * 将字符串编码为字节数组
   * @param s 输入字符串
   */
  getBytes(s: string): ClrArray<number>;
  /**
   * 计算字节序列解码后的字符数
   * @param bytes 字节数组
   * @param index 起始下标
   * @param count 解码字节数
   */
  getCharCount(bytes: ClrArray<number>, index?: number, count?: number): number;
  /**
   * 计算指定字符数编码所需的最大字节数
   * @param charCount 字符数量
   */
  getMaxByteCount(charCount: number): number;
  /**
   * 计算指定字节数解码后的最大字符数
   * @param byteCount 字节数量
   */
  getMaxCharCount(byteCount: number): number;
  getPreamble(): ClrArray<number>;
  /**
   * 将字节数组解码为字符串
   * @param bytes 字节数组
   * @param index 起始下标
   * @param count 解码字节数
   */
  getString(bytes: ClrArray<number>, index?: number, count?: number): string;
}
