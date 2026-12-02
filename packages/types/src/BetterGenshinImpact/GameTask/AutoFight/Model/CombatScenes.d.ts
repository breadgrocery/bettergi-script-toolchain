import type {
  ClrArray,
  ClrDisposable,
  ClrEnum,
  ClrHostType,
  ClrList,
  ClrReadOnlyDictionary,
  ClrReadOnlyList,
  ValueTuple2
} from "../../../../Microsoft/ClearScript";
import type { Rect } from "../../../../OpenCvSharp/Geometry";
import type { ImageSharpImage } from "../../../../SixLabors/ImageSharp/Image";
import type { DrawingSize } from "../../../../System/Drawing/Pen";
import type { CancellationToken } from "../../../../System/Threading/CancellationToken";
import type { VanaraRect } from "../../../../Vanara/PInvoke/User32";
import type { AvatarName } from "../../../../domains/genshin";
import type { BgiYoloPredictor } from "../../../Core/Recognition/ONNX/BgiYoloPredictor";
import type { RecognitionObject } from "../../../Core/Recognition/RecognitionObject";
import type { DesktopRegion } from "../../Model/Area/DesktopRegion";
import type { ImageRegion } from "../../Model/Area/ImageRegion";
import type { AutoFightConfig } from "../AutoFightConfig";
import type { Avatar } from "./Avatar";

/**
 * 游戏界面类别枚举
 * @since 0.48.0
 */
export type GameUiCategory =
  ClrEnum<"BetterGenshinImpact.GameTask.Common.BgiVision.GameUiCategory">;

/**
 * 联机状态信息
 * @since 0.52.0
 */
export interface MultiGameStatus {
  /**
   * 是否处于联机状态，默认 `false`
   * @since 0.52.0
   */
  isInMultiGame: boolean;
  /**
   * 是否为房主，默认 `false`
   * @since 0.52.0
   */
  isHost: boolean;
  /**
   * 玩家数量（最少 1 人），默认 `1`
   * @since 0.52.0
   */
  playerCount: number;
  /**
   * 当前玩家能控制的最大角色数量（1–4）
   * @since 0.52.0
   */
  readonly maxControlAvatarCount: number;
}

/**
 * 多次识别出战角色结果上下文
 * @since 0.52.0
 */
export interface AvatarActiveCheckContext {
  /**
   * 出战标识识别次数统计（长度 4 的整型数组）
   * @since 0.52.0
   */
  activeIndexByArrowCount: ClrArray<number>;
  /**
   * 累计识别失败次数，默认 `0`
   * @since 0.52.0
   */
  totalCheckFailedCount: number;
}

/**
 * 自动战斗识别资源（供 `CombatScenes` 构造参数使用）
 * @since 0.53.0
 */
export interface AutoFightAssets {
  /**
   * 不含编号块的右侧队伍区域
   * @since 0.53.0
   */
  readonly teamRectNoIndex: Rect;
  /**
   * 含编号块的右侧队伍区域
   * @since 0.53.0
   */
  readonly teamRect: Rect;
  /**
   * 单机模式下侧边栏角色头像矩形列表
   * @since 0.53.0
   */
  readonly avatarSideIconRectList: ClrReadOnlyList<Rect>;
  /**
   * 单机模式下侧边栏角色编号白块矩形列表
   * @since 0.53.0
   */
  readonly avatarIndexRectList: ClrReadOnlyList<Rect>;
  /**
   * 侧边栏角色元素爆发图标矩形列表
   * @since 0.53.0
   */
  readonly avatarQRectListMap: ClrReadOnlyList<Rect>;
  /**
   * 元素战技图标矩形
   * @since 0.53.0
   */
  readonly eRect: Rect;
  /**
   * 元素战技冷却数字矩形
   * @since 0.53.0
   */
  readonly eCooldownRect: Rect;
  /**
   * 元素战技分类识别矩形
   * @since 0.66.0
   */
  readonly eRectForClassify: Rect;
  /**
   * 元素爆发图标矩形
   * @since 0.53.0
   */
  readonly qRect: Rect;
  /**
   * 元素爆发分类识别矩形
   * @since 0.66.0
   */
  readonly qRectForClassify: Rect;
  /**
   * 小道具冷却数字矩形
   * @since 0.53.0
   */
  readonly zCooldownRect: Rect;
  /**
   * 上方挑战达成提示矩形
   * @since 0.53.0
   */
  readonly endTipsUpperRect: Rect;
  /**
   * 下方挑战结束提示矩形
   * @since 0.53.0
   */
  readonly endTipsRect: Rect;
  /**
   * 角色衣装英文标识到中文名映射表
   * @since 0.53.0
   */
  readonly avatarCostumeMap: ClrReadOnlyDictionary<string, string>;
  /**
   * 联机模式下各人数的角色头像矩形映射
   * @since 0.53.0
   */
  readonly avatarSideIconRectListMap: ClrReadOnlyDictionary<string, ClrList<Rect>>;
  /**
   * 联机模式下各人数的角色编号白块矩形映射
   * @since 0.53.0
   */
  readonly avatarIndexRectListMap: ClrReadOnlyDictionary<string, ClrList<Rect>>;
  /**
   * 小道具图标矩形
   * @since 0.53.0
   */
  readonly gadgetRect: Rect;
  /**
   * 怪物死亡掉落经验值数字的模板识别对象列表
   * @since 0.61.0
   */
  readonly experienceRecognitionObjects: ClrReadOnlyList<RecognitionObject>;
}

/**
 * 系统窗口与分辨率缩放信息（供 `CombatScenes` 构造参数使用）
 * @since 0.53.0
 */
export interface ISystemInfo {
  /**
   * 显示器分辨率（无缩放）
   * @since 0.53.0
   */
  readonly displaySize: DrawingSize;
  /**
   * 游戏窗口内分辨率
   * @since 0.53.0
   */
  readonly gameScreenSize: VanaraRect;
  /**
   * 以 1080P 为标准的素材缩放比例（不大于 `1`）
   * @since 0.53.0
   */
  readonly assetScale: number;
  /**
   * 游戏区域相对 1080P 的缩小比例（最大为 `1`）
   * @since 0.53.0
   */
  readonly zoomOutMax1080PRatio: number;
  /**
   * 游戏截图区域缩放至 1080P 的比例
   * @since 0.53.0
   */
  readonly scaleTo1080PRatio: number;
  /**
   * 游戏截图区域矩形（与实际游戏画面一致）
   * @since 0.53.0
   */
  captureAreaRect: VanaraRect;
  /**
   * 游戏截图区域矩形（大于 1080P 时归一化为 1920×1080）
   * @since 0.53.0
   */
  scaleMax1080PCaptureRect: Rect;
  /**
   * 桌面根区域
   * @since 0.53.0
   */
  readonly desktopRectArea: DesktopRegion;
}

/**
 * `Microsoft.Extensions.Logging.ILogger` 轻量视图
 * @since 0.53.0
 */
export interface ClrLogger {
  /**
   * 返回日志记录器的字符串表示
   * @since 0.53.0
   */
  toString(): string;
}

/**
 * 捕获帧内容（供已弃用的 `initializeTeamOldOcr` 使用）
 * @since 0.48.0
 */
export interface CaptureContent extends ClrDisposable {
  /**
   * 当前帧索引
   * @since 0.48.0
   */
  readonly frameIndex: number;
  /**
   * 采样定时器间隔（毫秒）
   * @since 0.48.0
   */
  readonly timerInterval: number;
  /**
   * 估算帧率（FPS）
   * @since 0.48.0
   */
  readonly frameRate: number;
  /**
   * 已缩放至不高于 1080P 的游戏画面图像区域
   * @since 0.48.0
   */
  readonly captureRectArea: ImageRegion;
  /**
   * 当前识别到的游戏界面类别
   * @since 0.48.0
   */
  currentGameUiCategory: GameUiCategory;
  /**
   * 释放当前帧持有的图像区域资源
   * @since 0.48.0
   */
  dispose(): void;
}

/**
 * 战斗场景，持有当前队伍角色识别结果与出战状态
 * @since 0.48.0
 */
export interface CombatScenes extends ClrDisposable {
  /**
   * 当前识别到的队伍角色数量
   * @since 0.48.0
   */
  readonly avatarCount: number;
  /**
   * 最近一次识别出的出战角色编号（从 1 开始），默认 `-1`（未识别）
   * @since 0.52.0
   */
  lastActiveAvatarIndex: number;
  /**
   * 当前联机状态，未检测前为 `null`
   * @since 0.52.0
   */
  currentMultiGameStatus: MultiGameStatus | null;
  /**
   * 预期队伍角色数量，默认 `4`（联机时可能更少）
   * @since 0.48.0
   */
  readonly expectedTeamAvatarNum: number;
  /**
   * 获取当前队伍角色的只读集合
   * @since 0.48.0
   */
  getAvatars(): ClrReadOnlyList<Avatar>;
  /**
   * 通过 YOLO 分类器识别队伍角色并初始化战斗场景
   * @param imageRegion 完整游戏画面的图像区域
   * @param autoFightConfig 可选自动战斗配置，默认 `null`（使用全局配置）
   * @returns 当前实例
   * @since 0.53.0
   */
  initializeTeam(imageRegion: ImageRegion, autoFightConfig?: AutoFightConfig | null): CombatScenes;
  /**
   * 静默模式下的队伍识别（不输出日志且不抛异常）
   * @param imageRegion 完整游戏画面的图像区域
   * @param autoFightConfig 可选自动战斗配置，默认 `null`
   * @returns 当前实例
   * @since 0.57.0
   */
  initializeTeamSilent(
    imageRegion: ImageRegion,
    autoFightConfig?: AutoFightConfig | null
  ): CombatScenes;
  /**
   * 刷新各角色编号框位置
   * @param imageRegion 完整游戏画面的图像区域
   * @returns 刷新失败时返回 `false`（可能处于地图边缘）
   * @since 0.52.0
   */
  refreshTeamAvatarIndexRectList(imageRegion: ImageRegion): boolean;
  /**
   * 对角色侧面头像图像进行角色名称（中文）与衣装分类
   * @param img 角色侧面头像图像（`Image<Rgb24>`）
   * @param index 队伍内序号（从 1 开始）
   * @returns `(角色名称（中文）, 衣装英文标识)` 元组；无衣装时第二项为 `""`
   * @since 0.48.0
   */
  classifyAvatarCnName(img: ImageSharpImage, index: number): ValueTuple2<AvatarName, string>;
  /**
   * 对角色侧面头像图像进行 YOLO 英文类别分类
   * @param img 角色侧面头像图像（`Image<Rgb24>`）
   * @param index 队伍内序号（从 1 开始）
   * @returns YOLO 英文分类名（可含 `Costume` 后缀）
   * @since 0.48.0
   */
  classifyAvatarName(img: ImageSharpImage, index: number): string;
  /**
   * 检查队伍是否已初始化（识别人数等于 `expectedTeamAvatarNum`）
   * @since 0.48.0
   */
  checkTeamInitialized(): boolean;
  /**
   * 更新角色手动设置的技能冷却
   * @param cdConfig 冷却配置字符串
   * @returns 配置中有效的角色名称（中文）列表
   * @since 0.48.0
   */
  updateActionSchedulerByCd(cdConfig: string): ClrList<AvatarName>;
  /**
   * 在战斗任务开始前为所有角色绑定取消令牌
   * @param ct 取消令牌
   * @since 0.48.0
   */
  beforeTask(ct: CancellationToken): void;
  /**
   * 在战斗任务结束后释放全部按键并清理上下文
   * @since 0.48.0
   */
  afterTask(): void;
  /**
   * 按角色名称（中文）选择队伍内角色
   * @param name 角色名称（中文）
   * @returns 对应角色，未找到时为 `null`
   * @since 0.48.0
   */
  selectAvatar(name: AvatarName): Avatar | null;
  /**
   * 按队伍内编号选择角色（越界时抛异常）
   * @param avatarIndex 队伍内序号（从 1 开始）
   * @since 0.48.0
   */
  selectAvatar(avatarIndex: number): Avatar;
  /**
   * 获取当前出战角色名称（不刷新编号框位置，不推荐）
   * @param force 是否强制重新识别，默认 `false`
   * @param region 可选图像区域，默认 `null`（自动截屏）
   * @param ct 可选取消令牌
   * @returns 出战角色名称（中文），未识别时为 `null`
   * @since 0.48.0
   */
  currentAvatar(
    force?: boolean,
    region?: ImageRegion | null,
    ct?: CancellationToken
  ): AvatarName | null;
  /**
   * 获取当前出战角色编号（多次失败后自动刷新编号框）
   * @param imageRegion 完整游戏画面的图像区域
   * @param context 多次识别结果上下文
   * @returns 出战角色编号（从 1 开始），未识别时为 `-1`
   * @since 0.52.0
   */
  getActiveAvatarIndex(imageRegion: ImageRegion, context: AvatarActiveCheckContext): number;
  /**
   * 通过 OCR 识别队伍内角色
   * @param content 完整游戏画面的捕获帧内容
   * @deprecated 已过时，请使用 `initializeTeam`
   * @since 0.48.0
   */
  initializeTeamOldOcr(content: CaptureContent): CombatScenes;
  /**
   * 对 OCR 识别结果进行角色名称纠错
   * @param name OCR 原始名称
   * @deprecated 已过时
   * @since 0.48.0
   */
  errorOcrCorrection(name: string): AvatarName;
  /**
   * 释放内部持有的 YOLO 预测器资源
   * @since 0.48.0
   */
  dispose(): void;
}

/**
 * 战斗场景 HostType
 * @since 0.48.0
 */
export interface CombatScenesHost extends ClrHostType<CombatScenes> {
  /**
   * 创建战斗场景
   * @param predictor 可选 YOLO 预测器，默认 `null`（由宿主创建）
   * @param autoFightAssets 可选自动战斗识别资源，默认 `null`
   * @param logger 可选日志记录器，默认 `null`
   * @param systemInfo 可选系统信息，默认 `null`
   * @since 0.53.0
   */
  new (
    predictor?: BgiYoloPredictor | null,
    autoFightAssets?: AutoFightAssets | null,
    logger?: ClrLogger | null,
    systemInfo?: ISystemInfo | null
  ): CombatScenes;
  /**
   * 校验当前队伍成员一致后接管并复用已有角色实例
   * @param avatars `Avatar` CLR 数组（需通过 `host.newArr(Avatar, ...)` 构造）
   * @since 0.67.0
   */
  fromAvatars(avatars: ClrArray<Avatar>): CombatScenes;
  /**
   * 截屏识别队伍并初始化战斗场景（最多重试 5 次，间隔 1 秒，失败抛异常）
   * @since 0.65.0
   */
  getCombatScenesWithRetry(): CombatScenes;
}
