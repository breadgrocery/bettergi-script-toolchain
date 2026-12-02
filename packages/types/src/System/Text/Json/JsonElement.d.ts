import type {
  ClrArray,
  ClrEnum,
  ClrEnumerable,
  ClrObject,
  ClrReadOnlyIndexer,
  HostOut
} from "../../../Microsoft/ClearScript";
import type { ClrDateTime, ClrDateTimeOffset } from "../../DateTime";
import type { ClrGuid } from "../../IO/Stream";

/** CLR `System.Text.Json.JsonValueKind` 枚举值 */
export type ClrJsonValueKind = ClrEnum<"System.Text.Json.JsonValueKind">;

/** CLR `System.Text.Json.JsonProperty` */
export interface ClrJsonProperty extends ClrObject {
  readonly name: string;
  readonly value: ClrJsonElement;
  /**
   * 比较属性名是否与文本相等
   * @param text 待比较文本
   */
  nameEquals(text: string | null): boolean;
}

/** CLR `System.Text.Json.JsonElement` 轻量接口 */
export interface ClrJsonElement extends ClrObject {
  readonly valueKind: ClrJsonValueKind;
  readonly item: ClrReadOnlyIndexer<number, ClrJsonElement>;
  clone(): ClrJsonElement;
  enumerateArray(): ClrEnumerable<ClrJsonElement>;
  enumerateObject(): ClrEnumerable<ClrJsonProperty>;
  getArrayLength(): number;
  getBoolean(): boolean;
  getByte(): number;
  getBytesFromBase64(): ClrArray<number>;
  getDateTime(): ClrDateTime;
  getDateTimeOffset(): ClrDateTimeOffset;
  getDecimal(): number;
  getDouble(): number;
  getGuid(): ClrGuid;
  getInt16(): number;
  getInt32(): number;
  getInt64(): number;
  /**
   * 按属性名获取子元素
   * @param propertyName JSON 属性名
   */
  getProperty(propertyName: string): ClrJsonElement;
  getPropertyCount(): number;
  getRawText(): string;
  getSByte(): number;
  getSingle(): number;
  getString(): string | null;
  getUInt16(): number;
  getUInt32(): number;
  getUInt64(): number;
  /**
   * 尝试读取为 `Byte`
   * @param value 输出值句柄
   */
  tryGetByte(value: HostOut<number>): boolean;
  /**
   * 尝试从 Base64 解码为字节数组
   * @param value 输出字节数组句柄
   */
  tryGetBytesFromBase64(value: HostOut<ClrArray<number>>): boolean;
  /**
   * 尝试读取为 `DateTime`
   * @param value 输出值句柄
   */
  tryGetDateTime(value: HostOut<ClrDateTime>): boolean;
  /**
   * 尝试读取为 `DateTimeOffset`
   * @param value 输出值句柄
   */
  tryGetDateTimeOffset(value: HostOut<ClrDateTimeOffset>): boolean;
  /**
   * 尝试读取为 `Decimal`
   * @param value 输出值句柄
   */
  tryGetDecimal(value: HostOut<number>): boolean;
  /**
   * 尝试读取为 `Double`
   * @param value 输出值句柄
   */
  tryGetDouble(value: HostOut<number>): boolean;
  /**
   * 尝试读取为 `Guid`
   * @param value 输出值句柄
   */
  tryGetGuid(value: HostOut<ClrGuid>): boolean;
  /**
   * 尝试读取为 `Int16`
   * @param value 输出值句柄
   */
  tryGetInt16(value: HostOut<number>): boolean;
  /**
   * 尝试读取为 `Int32`
   * @param value 输出值句柄
   */
  tryGetInt32(value: HostOut<number>): boolean;
  /**
   * 尝试读取为 `Int64`
   * @param value 输出值句柄
   */
  tryGetInt64(value: HostOut<number>): boolean;
  /**
   * 尝试按属性名读取子元素
   * @param propertyName JSON 属性名
   * @param value 输出元素句柄
   */
  tryGetProperty(propertyName: string, value: HostOut<ClrJsonElement>): boolean;
  /**
   * 尝试读取为 `SByte`
   * @param value 输出值句柄
   */
  tryGetSByte(value: HostOut<number>): boolean;
  /**
   * 尝试读取为 `Single`
   * @param value 输出值句柄
   */
  tryGetSingle(value: HostOut<number>): boolean;
  /**
   * 尝试读取为 `UInt16`
   * @param value 输出值句柄
   */
  tryGetUInt16(value: HostOut<number>): boolean;
  /**
   * 尝试读取为 `UInt32`
   * @param value 输出值句柄
   */
  tryGetUInt32(value: HostOut<number>): boolean;
  /**
   * 尝试读取为 `UInt64`
   * @param value 输出值句柄
   */
  tryGetUInt64(value: HostOut<number>): boolean;
  /**
   * 比较字符串元素值是否与文本相等
   * @param text 待比较文本
   */
  valueEquals(text: string | null): boolean;
}
