import type { ClrEnum } from "../Microsoft/ClearScript/primitives";

/** CLR `System.DayOfWeek` 枚举值 */
export type ClrDayOfWeek = ClrEnum<"System.DayOfWeek">;

/** CLR `System.DateTimeKind` 枚举值 */
export type ClrDateTimeKind = ClrEnum<"System.DateTimeKind">;

/** CLR `System.TimeSpan`（与 JS `Date` 不互通） */
export declare class ClrTimeSpan {
  private readonly _clrType: "System.TimeSpan";
  readonly days: number;
  readonly hours: number;
  readonly minutes: number;
  readonly seconds: number;
  readonly milliseconds: number;
  readonly microseconds: number;
  readonly nanoseconds: number;
  readonly ticks: number;
  readonly totalDays: number;
  readonly totalHours: number;
  readonly totalMinutes: number;
  readonly totalSeconds: number;
  readonly totalMilliseconds: number;
  readonly totalMicroseconds: number;
  readonly totalNanoseconds: number;
  /**
   * 加上时间间隔
   * @param ts 时间间隔
   */
  add(ts: ClrTimeSpan): ClrTimeSpan;
  /**
   * 减去时间间隔
   * @param ts 时间间隔
   */
  subtract(ts: ClrTimeSpan): ClrTimeSpan;
  /**
   * 按倍率缩放时间间隔
   * @param factor 乘数倍率
   */
  multiply(factor: number): ClrTimeSpan;
  /**
   * 按除数缩放时间间隔
   * @param divisor 除数
   */
  divide(divisor: number): ClrTimeSpan;
  /**
   * 计算与另一时间间隔的比值
   * @param ts 除数时间间隔
   */
  divide(ts: ClrTimeSpan): number;
  duration(): ClrTimeSpan;
  negate(): ClrTimeSpan;
  /**
   * 比较时间间隔大小
   * @param value 待比较对象
   */
  compareTo(value: ClrTimeSpan | unknown): number;
  /**
   * 比较值相等
   * @param other 待比较对象
   */
  equals(other: unknown): boolean;
  getHashCode(): number;
  /**
   * 格式化为字符串
   * @param format 格式字符串
   */
  toString(format?: string | null): string;
}

/** CLR `System.DateTime`（与 JS `Date` 不互通） */
export declare class ClrDateTime {
  private readonly _clrType: "System.DateTime";
  readonly year: number;
  readonly month: number;
  readonly day: number;
  readonly hour: number;
  readonly minute: number;
  readonly second: number;
  readonly millisecond: number;
  readonly microsecond: number;
  readonly nanosecond: number;
  readonly ticks: number;
  readonly date: ClrDateTime;
  readonly timeOfDay: ClrTimeSpan;
  readonly dayOfWeek: ClrDayOfWeek;
  readonly dayOfYear: number;
  readonly kind: ClrDateTimeKind;
  /**
   * 加上时间间隔
   * @param value 时间间隔
   */
  add(value: ClrTimeSpan): ClrDateTime;
  /**
   * 加上指定年数
   * @param value 年数增量
   */
  addYears(value: number): ClrDateTime;
  /**
   * 加上指定月数
   * @param months 月数增量
   */
  addMonths(months: number): ClrDateTime;
  /**
   * 加上指定天数
   * @param value 天数增量
   */
  addDays(value: number): ClrDateTime;
  /**
   * 加上指定小时数
   * @param value 小时数增量
   */
  addHours(value: number): ClrDateTime;
  /**
   * 加上指定分钟数
   * @param value 分钟数增量
   */
  addMinutes(value: number): ClrDateTime;
  /**
   * 加上指定秒数
   * @param value 秒数增量
   */
  addSeconds(value: number): ClrDateTime;
  /**
   * 加上指定毫秒数
   * @param value 毫秒数增量
   */
  addMilliseconds(value: number): ClrDateTime;
  /**
   * 加上指定微秒数
   * @param value 微秒数增量
   */
  addMicroseconds(value: number): ClrDateTime;
  /**
   * 加上指定刻度数（100 纳秒为单位）
   * @param value 刻度数增量
   */
  addTicks(value: number): ClrDateTime;
  /**
   * 减去另一日期时间得到时间间隔
   * @param value 被减日期时间
   */
  subtract(value: ClrDateTime): ClrTimeSpan;
  /**
   * 减去指定时间间隔
   * @param value 时间间隔
   */
  subtract(value: ClrTimeSpan): ClrDateTime;
  /**
   * 比较日期时间先后
   * @param value 待比较对象
   */
  compareTo(value: ClrDateTime | unknown): number;
  isDaylightSavingTime(): boolean;
  toBinary(): number;
  toFileTime(): number;
  toFileTimeUtc(): number;
  toLocalTime(): ClrDateTime;
  toUniversalTime(): ClrDateTime;
  toLongDateString(): string;
  toLongTimeString(): string;
  toShortDateString(): string;
  toShortTimeString(): string;
  toOADate(): number;
  /**
   * 比较值相等
   * @param other 待比较对象
   */
  equals(other: unknown): boolean;
  getHashCode(): number;
  /**
   * 格式化为字符串
   * @param format 格式字符串
   */
  toString(format?: string | null): string;
}

/** CLR `System.DateTimeOffset`（与 JS `Date` 不互通） */
export declare class ClrDateTimeOffset {
  private readonly _clrType: "System.DateTimeOffset";
  readonly year: number;
  readonly month: number;
  readonly day: number;
  readonly hour: number;
  readonly minute: number;
  readonly second: number;
  readonly millisecond: number;
  readonly microsecond: number;
  readonly nanosecond: number;
  readonly ticks: number;
  readonly utcTicks: number;
  readonly date: ClrDateTime;
  readonly dateTime: ClrDateTime;
  readonly localDateTime: ClrDateTime;
  readonly utcDateTime: ClrDateTime;
  readonly timeOfDay: ClrTimeSpan;
  readonly offset: ClrTimeSpan;
  readonly totalOffsetMinutes: number;
  readonly dayOfWeek: ClrDayOfWeek;
  readonly dayOfYear: number;
  /**
   * 加上时间间隔
   * @param timeSpan 时间间隔
   */
  add(timeSpan: ClrTimeSpan): ClrDateTimeOffset;
  /**
   * 加上指定年数
   * @param years 年数增量
   */
  addYears(years: number): ClrDateTimeOffset;
  /**
   * 加上指定月数
   * @param months 月数增量
   */
  addMonths(months: number): ClrDateTimeOffset;
  /**
   * 加上指定天数
   * @param days 天数增量
   */
  addDays(days: number): ClrDateTimeOffset;
  /**
   * 加上指定小时数
   * @param hours 小时数增量
   */
  addHours(hours: number): ClrDateTimeOffset;
  /**
   * 加上指定分钟数
   * @param minutes 分钟数增量
   */
  addMinutes(minutes: number): ClrDateTimeOffset;
  /**
   * 加上指定秒数
   * @param seconds 秒数增量
   */
  addSeconds(seconds: number): ClrDateTimeOffset;
  /**
   * 加上指定毫秒数
   * @param milliseconds 毫秒数增量
   */
  addMilliseconds(milliseconds: number): ClrDateTimeOffset;
  /**
   * 加上指定微秒数
   * @param microseconds 微秒数增量
   */
  addMicroseconds(microseconds: number): ClrDateTimeOffset;
  /**
   * 加上指定刻度数（100 纳秒为单位）
   * @param ticks 刻度数增量
   */
  addTicks(ticks: number): ClrDateTimeOffset;
  /**
   * 减去另一带时区时间得到时间间隔
   * @param value 被减时间
   */
  subtract(value: ClrDateTimeOffset): ClrTimeSpan;
  /**
   * 减去指定时间间隔
   * @param value 时间间隔
   */
  subtract(value: ClrTimeSpan): ClrDateTimeOffset;
  /**
   * 比较时间先后
   * @param other 待比较时间
   */
  compareTo(other: ClrDateTimeOffset): number;
  /**
   * 精确比较时间点与时区偏移是否同时相等
   * @param other 待比较时间
   */
  equalsExact(other: ClrDateTimeOffset): boolean;
  toFileTime(): number;
  toLocalTime(): ClrDateTimeOffset;
  toUniversalTime(): ClrDateTimeOffset;
  /**
   * 转换为指定时区偏移
   * @param offset 目标时区偏移
   */
  toOffset(offset: ClrTimeSpan): ClrDateTimeOffset;
  toUnixTimeMilliseconds(): number;
  toUnixTimeSeconds(): number;
  /**
   * 比较值相等
   * @param other 待比较对象
   */
  equals(other: unknown): boolean;
  getHashCode(): number;
  /**
   * 格式化为字符串
   * @param format 格式字符串
   */
  toString(format?: string | null): string;
}
