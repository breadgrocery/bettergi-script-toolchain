import type {
  ClrEnum,
  ClrException,
  ClrHostType,
  ValueTuple2
} from "../../../../Microsoft/ClearScript";
import type { Rect } from "../../../../OpenCvSharp/Geometry";
import type { ClrDateTime } from "../../../../System/DateTime";
import type { CancellationToken } from "../../../../System/Threading/CancellationToken";
import type { AvatarName } from "../../../../domains/genshin";
import type { KeyCode, MouseButtonName, WalkKey } from "../../../../domains/input";
import type { ImageRegion } from "../../Model/Area/ImageRegion";
import type { CombatAvatar } from "../Config/CombatAvatar";
import type { CombatScenes } from "./CombatScenes";

/**
 * 元素战技冷却三态枚举
 * @since 0.66.0
 */
export type SkillCdState = ClrEnum<"BetterGenshinImpact.GameTask.AutoFight.Model.SkillCdState">;

/**
 * 元素战技冷却状态枚举 HostType
 * @since 0.66.0
 */
export interface SkillCdStateHost extends ClrHostType<SkillCdState> {
  /**
   * 就绪：从未使用，或冷却记录与保守窗口已过
   * @since 0.66.0
   */
  readonly ready: SkillCdState;
  /**
   * 冷却中：OCR 冷却记录或手动配置冷却尚未结束
   * @since 0.66.0
   */
  readonly cooldown: SkillCdState;
  /**
   * 未知：冷却记录已过期或无法确认
   * @since 0.66.0
   */
  readonly unknown: SkillCdState;
}

/**
 * 元素爆发就绪三态枚举
 * @since 0.66.0
 */
export type BurstReadyState =
  ClrEnum<"BetterGenshinImpact.GameTask.AutoFight.Model.BurstReadyState">;

/**
 * 任务重试异常（供 `Avatar.tpForRecover` 使用）
 * @since 0.50.0
 */
export interface RetryException extends ClrException {}

/**
 * 队伍内的角色
 * @since 0.50.0
 */
export interface Avatar {
  /**
   * 配置文件中的角色静态信息
   * @since 0.50.0
   */
  readonly combatAvatar: CombatAvatar;
  /**
   * 角色名称（中文）
   * @since 0.50.0
   */
  name: AvatarName;
  /**
   * 队伍内序号（从 1 开始）
   * @since 0.50.0
   */
  index: number;
  /**
   * 手动配置的元素战技冷却时长（秒），默认 `-1`（自动识别；`> 0` 时跳过 OCR）
   * @since 0.50.0
   */
  manualSkillCd: number;
  /**
   * 是否启用元素战技 ONNX 分类识别，默认 `false`
   * @since 0.66.0
   */
  enableESkillClassify: boolean;
  /**
   * 最近一次使用元素战技的时间
   * @since 0.50.0
   */
  lastSkillTime: ClrDateTime;
  /**
   * 元素爆发是否就绪
   * @since 0.50.0
   */
  isBurstReady: boolean;
  /**
   * 角色名称所在矩形位置
   * @since 0.50.0
   */
  nameRect: Rect;
  /**
   * 角色编号所在矩形位置
   * @since 0.50.0
   */
  indexRect: Rect;
  /**
   * 任务取消令牌
   * @since 0.50.0
   */
  ct: CancellationToken;
  /**
   * 所属战斗场景
   * @since 0.50.0
   */
  combatScenes: CombatScenes;
  /**
   * 切换到本角色（失败自动重试，战斗中卡住触发脱困）
   * @since 0.50.0
   */
  switch(): void;
  /**
   * 尝试切换到本角色
   * @param tryTimes 最大尝试次数，默认 `4`
   * @since 0.59.0
   */
  trySwitch(tryTimes?: number): boolean;
  /**
   * 切换到本角色且不受取消令牌中断
   * @since 0.50.0
   */
  switchWithoutCts(): void;
  /**
   * 判断本角色是否处于出战状态
   * @param region 完整游戏画面的图像区域
   * @since 0.50.0
   */
  isActive(region: ImageRegion): boolean;
  /**
   * 判断本角色是否处于出战状态（不依赖编号矩形）
   * @param region 完整游戏画面的图像区域
   * @deprecated 已过时，请使用 `isActive`
   * @since 0.50.0
   */
  isActiveNoIndexRect(region: ImageRegion): boolean;
  /**
   * 普通攻击
   * @param ms 攻击时长（毫秒），建议为 `200` 的倍数，默认 `0`
   * @since 0.50.0
   */
  attack(ms?: number): void;
  /**
   * 使用元素战技
   * @param hold 是否长按，默认 `false`
   * @since 0.50.0
   */
  useSkill(hold?: boolean): void;
  /**
   * 使用元素战技后的冷却更新回调；未通过 `useSkill` 释放时应手动调用
   * @param givenRegion 已有图像区域，默认 `null`（重新截屏）
   * @returns 剩余冷却秒数；未读到有效数字时返回 `0`
   * @since 0.50.0
   */
  afterUseSkill(givenRegion?: ImageRegion | null): number;
  /**
   * 使用元素爆发
   * @since 0.50.0
   */
  useBurst(): void;
  /**
   * 通过 ONNX 分类器判断当前场上角色元素战技是否就绪
   * @param imageRegion 完整游戏画面的图像区域
   * @param onlyCode01Ready 是否仅编号 `"01"` 视为就绪，默认 `true`
   * @returns `(state, code)` 元组（通过 `item1`/`item2` 访问）
   * @since 0.66.0
   */
  isESkillReadyByClassify(
    imageRegion: ImageRegion,
    onlyCode01Ready?: boolean
  ): ValueTuple2<SkillCdState, string | null>;
  /**
   * 冲刺
   * @param ms 冲刺时长（毫秒），默认 `0`（内部转为 `200`）
   * @since 0.50.0
   */
  dash(ms?: number): void;
  /**
   * 沿指定方向行走
   * @param key 方向键（`"w"` / `"s"` / `"a"` / `"d"`）
   * @param ms 行走时长（毫秒）
   * @since 0.50.0
   */
  walk(key: WalkKey, ms: number): void;
  /**
   * 移动摄像机
   * @param pixelDeltaX 水平像素偏移（负左正右）
   * @param pixelDeltaY 垂直像素偏移（负上正下）
   * @since 0.50.0
   */
  moveCamera(pixelDeltaX: number, pixelDeltaY: number): void;
  /**
   * 等待指定时长（不受取消令牌中断）
   * @param ms 等待时长（毫秒）
   * @since 0.50.0
   */
  wait(ms: number): void;
  /**
   * 等待角色编号块出现（动作序列就绪）
   * @since 0.55.0
   */
  ready(): void;
  /**
   * 根据冷却推算元素战技是否就绪
   * @param printLog 冷却未结束时是否输出日志，默认 `false`
   * @since 0.50.0
   */
  isSkillReady(printLog?: boolean): boolean;
  /**
   * 获取元素战技综合三态冷却状态（手动配置 → 视觉分类 → OCR 推算）
   * @param onlyCode01Ready 是否仅编号 `"01"` 视为就绪，默认 `true`
   * @since 0.66.0
   */
  getSkillCdState(onlyCode01Ready?: boolean): SkillCdState;
  /**
   * 复位元素战技冷却与最近使用时间记录
   * @since 0.67.0
   */
  resetSkillCdRecord(): void;
  /**
   * 计算元素战技剩余冷却时长（秒）
   * @since 0.50.0
   */
  getSkillCdSeconds(): number;
  /**
   * 计算可信的元素战技剩余冷却时长（仅依据手动配置与 OCR 记录）
   * @returns `> 0` 为剩余秒数，`0` 为确定就绪，`null` 为未知
   * @since 0.67.0
   */
  getSkillCdSecondsV2(): number | null;
  /**
   * 等待元素战技冷却完成
   * @param ct 可选取消令牌
   * @since 0.50.0
   */
  waitSkillCd(ct?: CancellationToken): Promise<void>;
  /**
   * 跳跃
   * @since 0.50.0
   */
  jump(): void;
  /**
   * 重击
   * @param ms 蓄力时长（毫秒），默认 `0`（内部转为 `1000`）
   * @since 0.50.0
   */
  charge(ms?: number): void;
  /**
   * 按下鼠标按键
   * @param key 鼠标按键标识，默认 `"left"`
   * @since 0.50.0
   */
  mouseDown(key?: MouseButtonName): void;
  /**
   * 抬起鼠标按键
   * @param key 鼠标按键标识，默认 `"left"`
   * @since 0.50.0
   */
  mouseUp(key?: MouseButtonName): void;
  /**
   * 单击鼠标按键
   * @param key 鼠标按键标识，默认 `"left"`
   * @since 0.50.0
   */
  click(key?: MouseButtonName): void;
  /**
   * 相对移动鼠标
   * @param x 水平像素偏移
   * @param y 垂直像素偏移
   * @since 0.50.0
   */
  moveBy(x: number, y: number): void;
  /**
   * 滚动鼠标滚轮
   * @param scrollAmountInClicks 滚动格数（正负表示方向）
   * @since 0.56.2
   */
  scroll(scrollAmountInClicks: number): void;
  /**
   * 按下键盘按键（支持映射键位）
   * @param key 按键编码
   * @since 0.50.0
   */
  keyDown(key: KeyCode): void;
  /**
   * 抬起键盘按键（支持映射键位）
   * @param key 按键编码
   * @since 0.50.0
   */
  keyUp(key: KeyCode): void;
  /**
   * 单击键盘按键（支持映射键位）
   * @param key 按键编码
   * @since 0.50.0
   */
  keyPress(key: KeyCode): void;
}

/**
 * 队伍角色 HostType
 * @since 0.50.0
 */
export interface AvatarHost extends ClrHostType<Avatar> {
  /**
   * 创建队伍内角色实例
   * @param combatScenes 所属战斗场景
   * @param name 角色名称（中文）
   * @param index 队伍内序号（从 1 开始）
   * @param nameRect 角色名称在截图中的矩形位置
   * @param manualSkillCd 手动配置的元素战技冷却时长（秒），默认 `-1`（自动识别）
   * @since 0.50.0
   */
  new (
    combatScenes: CombatScenes,
    name: AvatarName,
    index: number,
    nameRect: Rect,
    manualSkillCd?: number
  ): Avatar;
  /**
   * 检测角色被击败或战斗中游泳，触发时传送七天神像恢复并抛异常
   * @param region 完整游戏画面的图像区域
   * @param ct 取消令牌
   * @since 0.50.0
   */
  throwWhenDefeated(region: ImageRegion, ct: CancellationToken): void;
  /**
   * 传送七天神像恢复状态，完成后抛出重试异常
   * @param ct 取消令牌
   * @param retryException 恢复后抛出的重试异常
   * @since 0.50.0
   */
  tpForRecover(ct: CancellationToken, retryException: RetryException): void;
  /**
   * 从配置字符串中解析角色手动设置的冷却时长（秒）
   * @param avatarName 角色名称（中文）
   * @param input 冷却配置字符串
   * @returns 仅有角色名称返回 `-1`，未找到返回 `null`，否则返回冷却秒数
   * @since 0.50.0
   */
  parseActionSchedulerByCd(avatarName: AvatarName, input: string): number | null;
}
