import type { ClrEvent, ClrObject } from "../../../Microsoft/ClearScript/primitives";
import type {
  ClickChatOption,
  HangoutCharacter,
  PictureInPictureSourceType
} from "../../../domains/tasks";

/**
 * 自动跳过剧情配置
 * @since 0.55.0
 */
export interface AutoSkipConfig extends ClrObject {
  /**
   * 属性变更后事件（继承自 `ObservableObject`）
   * @since 0.55.0
   */
  readonly propertyChanged: ClrEvent<
    (sender: unknown, e: { readonly propertyName: string | null }) => void
  >;
  /**
   * 属性变更前事件（继承自 `ObservableObject`）
   * @since 0.55.0
   */
  readonly propertyChanging: ClrEvent<
    (sender: unknown, e: { readonly propertyName: string | null }) => void
  >;
  /**
   * 判断当前是否优先选择第一个对话选项
   * @since 0.55.0
   */
  isClickFirstChatOption(): boolean;
  /**
   * 判断当前是否随机选择对话选项
   * @since 0.55.0
   */
  isClickRandomChatOption(): boolean;
  /**
   * 判断当前是否不选择对话选项
   * @since 0.55.0
   */
  isClickNoneChatOption(): boolean;
  /**
   * 是否启用自动跳过实时任务（自动跳过对话、选项与黑屏），默认 `true`
   * @since 0.55.0
   */
  enabled: boolean;
  /**
   * 是否快速跳过对话，默认 `true`
   * @since 0.55.0
   */
  quicklySkipConversationsEnabled: boolean;
  /**
   * 选择选项前的延迟（毫秒），默认 `0`
   * @since 0.55.0
   */
  afterChooseOptionSleepDelay: number;
  /**
   * 选择剧情选项前是否通过人声检测等待语音结束，默认 `false`
   * @since 0.55.0
   */
  autoWaitDialogueOptionVoiceEnabled: boolean;
  /**
   * 人声检测等待语音结束的最大时长（秒），默认 `30`
   * @since 0.55.0
   */
  dialogueOptionVoiceMaxWaitSeconds: number;
  /**
   * 是否持续检测音频并在设置页显示 Silero VAD 诊断数据，默认 `false`
   * @since 0.66.0
   */
  dialogueOptionVoiceVadDiagnosticEnabled: boolean;
  /**
   * 点击对话框确认前的延迟（毫秒），默认 `0`
   * @since 0.55.0
   */
  beforeClickConfirmDelay: number;
  /**
   * 是否自动领取每日委托奖励，默认 `true`
   * @since 0.55.0
   */
  autoGetDailyRewardsEnabled: boolean;
  /**
   * 是否自动重新派遣，默认 `true`
   * @since 0.55.0
   */
  autoReExploreEnabled: boolean;
  /**
   * 自动重新派遣使用角色配置（逗号分隔），默认 `""`
   * @deprecated 已过时
   * @since 0.55.0
   */
  autoReExploreCharacter: string;
  /**
   * 对话选项选择策略，默认 `"优先选择第一个选项"`
   * @since 0.55.0
   */
  clickChatOption: ClickChatOption;
  /**
   * 是否启用自定义优先选项，默认 `false`
   * @since 0.55.0
   */
  customPriorityOptionsEnabled: boolean;
  /**
   * 自定义优先选项文本（每行一个或分号分隔），默认 `""`
   * @since 0.55.0
   */
  customPriorityOptions: string;
  /**
   * 是否启用自动邀约，默认 `false`
   * @since 0.55.0
   */
  autoHangoutEventEnabled: boolean;
  /**
   * 自动邀约分支角色，默认 `""`（未指定）
   * @since unreleased
   */
  autoHangoutCharacterChoose: HangoutCharacter;
  /**
   * 自动邀约分支选择目标，默认 `""`
   * @since 0.55.0
   */
  autoHangoutEndChoose: string;
  /**
   * 自动邀约选择选项前的延迟（毫秒），默认 `0`
   * @since 0.55.0
   */
  autoHangoutChooseOptionSleepDelay: number;
  /**
   * 自动邀约是否自动点击跳过按钮，默认 `true`
   * @since 0.55.0
   */
  autoHangoutPressSkipEnabled: boolean;
  /**
   * 是否后台运行，默认 `false`
   * @since 0.55.0
   */
  runBackgroundEnabled: boolean;
  /**
   * 后台剧情结束后是否切回游戏前台，默认 `false`
   * @since 0.55.0
   */
  bringGameToFrontAfterBackgroundDialogEnabled: boolean;
  /**
   * 是否自动提交物品，默认 `true`
   * @since 0.55.0
   */
  submitGoodsEnabled: boolean;
  /**
   * 游戏失焦时是否显示画中画，默认 `false`
   * @since 0.55.0
   */
  pictureInPictureEnabled: boolean;
  /**
   * 画中画源图像类型，默认 `"CaptureLoop"`
   * @since 0.55.0
   */
  pictureInPictureSourceType: PictureInPictureSourceType;
  /**
   * 是否自动关闭弹出层，默认 `true`
   * @since 0.55.0
   */
  closePopupPagedEnabled: boolean;
  /**
   * JS 调用时是否跳过内置默认点击选项，默认 `false`
   * @since 0.55.0
   */
  skipBuiltInClickOptions: boolean;
}

/**
 * 自动跳过剧情配置 HostType
 * @since 0.55.0
 */
export interface AutoSkipConfigHost {
  /**
   * 构造自动跳过剧情配置实例
   * @since 0.55.0
   */
  new (): AutoSkipConfig;
}
