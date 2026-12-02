/**
 * `System.Globalization.CultureInfo` 轻量视图
 * @since 0.52.0
 */
export interface ClrCultureInfo {
  /**
   * 区域性名称（如 `"zh-Hans"`、`"en"`）
   * @since 0.52.0
   */
  readonly name: string;
  /**
   * 本地化完整显示名称
   * @since 0.52.0
   */
  readonly displayName: string;
  /**
   * 英文显示名称
   * @since 0.52.0
   */
  readonly englishName: string;
  /**
   * 原生语言显示名称
   * @since 0.52.0
   */
  readonly nativeName: string;
  /**
   * ISO 639-1 双字母语言代码
   * @since 0.52.0
   */
  readonly twoLetterISOLanguageName: string;
  /**
   * 返回区域性名称字符串
   * @since 0.52.0
   */
  toString(): string;
}

/**
 * 独立任务参数基类
 * @since 0.52.0
 */
export interface BaseTaskParam {
  /**
   * 游戏语言 `CultureInfo`；游戏内识别文本按 `gameCultureInfo.name` 获取
   * @since 0.52.0
   */
  readonly gameCultureInfo: ClrCultureInfo;
}
