// BetterGI 脚本运行时全局绑定（顺序对齐 EngineExtend.cs）
import type {
  BvImageHost,
  BvImage as BvImageType
} from "./BetterGenshinImpact/Core/BgiVision/BvImage";
import type {
  BvLocatorHost,
  BvLocator as BvLocatorType
} from "./BetterGenshinImpact/Core/BgiVision/BvLocator";
import type { BvPageHost, BvPage as BvPageType } from "./BetterGenshinImpact/Core/BgiVision/BvPage";
import type {
  RecognitionObjectHost,
  RecognitionObject as RecognitionObjectType
} from "./BetterGenshinImpact/Core/Recognition/RecognitionObject";
import type { AutoPathingScript } from "./BetterGenshinImpact/Core/Script/Dependence/AutoPathingScript";
import type { Dispatcher } from "./BetterGenshinImpact/Core/Script/Dependence/Dispatcher";
import type { Genshin } from "./BetterGenshinImpact/Core/Script/Dependence/Genshin";
import type { Http } from "./BetterGenshinImpact/Core/Script/Dependence/Http";
import type {
  KeyMouseHookHost,
  KeyMouseHook as KeyMouseHookType
} from "./BetterGenshinImpact/Core/Script/Dependence/KeyMouseHook";
import type { KeyMouseScript } from "./BetterGenshinImpact/Core/Script/Dependence/KeyMouseScript";
import type { LimitedFile } from "./BetterGenshinImpact/Core/Script/Dependence/LimitedFile";
import type { Log } from "./BetterGenshinImpact/Core/Script/Dependence/Log";
import type {
  RealtimeTimerHost,
  RealtimeTimer as RealtimeTimerType
} from "./BetterGenshinImpact/Core/Script/Dependence/Model/RealtimeTimer";
import type {
  SoloTaskHost,
  SoloTask as SoloTaskType
} from "./BetterGenshinImpact/Core/Script/Dependence/Model/SoloTask";
import type { Notification } from "./BetterGenshinImpact/Core/Script/Dependence/Notification";
import type {
  ServerTimeHost,
  ServerTime as ServerTimeType
} from "./BetterGenshinImpact/Core/Script/Dependence/ServerTime";
import type {
  PostMessageHost,
  PostMessage as PostMessageType
} from "./BetterGenshinImpact/Core/Script/Dependence/Simulator/PostMessage";
import type { StrategyFile } from "./BetterGenshinImpact/Core/Script/Dependence/StrategyFile";
import type { YoloPredictorFactory } from "./BetterGenshinImpact/Core/Script/Dependence/YoloPredictorFactory";
import type {
  AutoBossParamHost,
  AutoBossParam as AutoBossParamType
} from "./BetterGenshinImpact/GameTask/AutoBoss/AutoBossParam";
import type {
  AutoDomainParamHost,
  AutoDomainParam as AutoDomainParamType
} from "./BetterGenshinImpact/GameTask/AutoDomain/AutoDomainParam";
import type {
  AutoFightParamHost,
  AutoFightParam as AutoFightParamType
} from "./BetterGenshinImpact/GameTask/AutoFight/AutoFightParam";
import type {
  AvatarHost,
  Avatar as AvatarType
} from "./BetterGenshinImpact/GameTask/AutoFight/Model/Avatar";
import type {
  CombatScenesHost,
  CombatScenes as CombatScenesType
} from "./BetterGenshinImpact/GameTask/AutoFight/Model/CombatScenes";
import type {
  AutoLeyLineOutcropParamHost,
  AutoLeyLineOutcropParam as AutoLeyLineOutcropParamType
} from "./BetterGenshinImpact/GameTask/AutoLeyLineOutcrop/AutoLeyLineOutcropParam";
import type {
  AutoSkipConfigHost,
  AutoSkipConfig as AutoSkipConfigType
} from "./BetterGenshinImpact/GameTask/AutoSkip/AutoSkipConfig";
import type {
  AutoStygianOnslaughtParamHost,
  AutoStygianOnslaughtParam as AutoStygianOnslaughtParamType
} from "./BetterGenshinImpact/GameTask/AutoStygianOnslaught/AutoStygianOnslaughtParam";
import type { CharacterDevelopmentTask } from "./BetterGenshinImpact/GameTask/CharacterDevelopment/CharacterDevelopmentTask";
import type {
  CountInventoryItemParamHost,
  CountInventoryItemParam as CountInventoryItemParamType
} from "./BetterGenshinImpact/GameTask/Common/Job/CountInventoryItemParam";
import type {
  ItemIconRecognitionModeHost,
  ItemIconRecognitionMode as ItemIconRecognitionModeType
} from "./BetterGenshinImpact/GameTask/Common/Job/ItemIconRecognitionMode";
import type {
  DesktopRegionHost,
  DesktopRegion as DesktopRegionType
} from "./BetterGenshinImpact/GameTask/Model/Area/DesktopRegion";
import type {
  GameCaptureRegionHost,
  GameCaptureRegion as GameCaptureRegionType
} from "./BetterGenshinImpact/GameTask/Model/Area/GameCaptureRegion";
import type {
  ImageRegionHost,
  ImageRegion as ImageRegionType
} from "./BetterGenshinImpact/GameTask/Model/Area/ImageRegion";
import type {
  RegionHost,
  Region as RegionType
} from "./BetterGenshinImpact/GameTask/Model/Area/Region";
import type {
  GridScreenNameHost,
  GridScreenName as GridScreenNameType
} from "./BetterGenshinImpact/GameTask/Model/GameUI/GridScreenName";
import type { ClrArray, ClrException, HostFunctions } from "./Microsoft/ClearScript";
import type {
  MatHost,
  Mat as MatType,
  OpenCvSharpCollection,
  Point2fHost,
  Point2f as Point2fType
} from "./OpenCvSharp";
import type { ColorStatic, Color as ColorType } from "./System/Drawing/Color";
import type { PenConstructor, Pen as PenType } from "./System/Drawing/Pen";
import type {
  CancellationTokenConstructor,
  CancellationTokenSourceConstructor,
  CancellationTokenSource as CancellationTokenSourceType,
  CancellationToken as CancellationTokenType
} from "./System/Threading/CancellationToken";
import type { TaskStatic } from "./System/Threading/Tasks/Task";
import type { AvatarName } from "./domains/genshin";
import type { KeyCode } from "./domains/input";

declare global {
  interface Error {
    /** ClearScript 包装的底层 .NET 异常（宿主抛异常时存在） */
    hostException?: ClrException;
  }

  namespace BetterGI {
    /**
     * BetterGI 扩展的 ClearScript 宿主函数类型
     * @since 0.58.0
     */
    export type Host = HostFunctions;
  }

  /**
   * 键鼠录制回放
   * @since 0.43.1
   */
  const keyMouseScript: KeyMouseScript;

  /**
   * 地图追踪路径脚本
   * @since 0.43.1
   */
  const pathingScript: AutoPathingScript;

  /**
   * 原神游戏状态与地图操作
   * @since 0.43.1
   */
  const genshin: Genshin;

  /**
   * 角色养成信息识别任务
   * @since 0.63.0
   */
  const characterDevelopmentTask: CharacterDevelopmentTask;

  /**
   * 日志输出（支持命名与位置占位符）
   * @since 0.43.1
   */
  const log: Log;

  /**
   * 受限工作区文件访问
   * @since 0.43.1
   */
  const file: LimitedFile;

  /**
   * 受限 HTTP 请求客户端
   * @since 0.52.0
   */
  const http: Http;

  /**
   * YOLO ONNX 预测器工厂
   * @since 0.67.0
   */
  const yolo: YoloPredictorFactory;

  /**
   * 脚本通知推送
   * @since 0.44.3
   */
  const notification: Notification;

  /**
   * 独立任务与实时任务调度器
   * @since 0.43.1
   */
  const dispatcher: Dispatcher;

  /**
   * 实时任务触发器 HostType
   * @since 0.43.1
   */
  const RealtimeTimer: RealtimeTimerHost;
  type RealtimeTimer = RealtimeTimerType;

  /**
   * 独立任务 HostType
   * @since 0.43.1
   */
  const SoloTask: SoloTaskHost;
  type SoloTask = SoloTaskType;

  /**
   * 自动跳过剧情配置 HostType
   * @since 0.55.0
   */
  const AutoSkipConfig: AutoSkipConfigHost;
  type AutoSkipConfig = AutoSkipConfigType;

  /**
   * 取消令牌源 HostType
   * @since 0.45.1
   */
  const CancellationTokenSource: CancellationTokenSourceConstructor;
  type CancellationTokenSource = CancellationTokenSourceType;

  /**
   * 取消令牌 HostType
   * @since 0.45.1
   */
  const CancellationToken: CancellationTokenConstructor;
  type CancellationToken = CancellationTokenType;

  /**
   * 后台输入模拟 HostType
   * @since 0.43.1
   */
  const PostMessage: PostMessageHost;
  type PostMessage = PostMessageType;

  /**
   * 异步等待指定时长
   * @param millisecondsTimeout 等待时长（毫秒）
   * @since 0.43.1
   */
  function sleep(millisecondsTimeout: number): Promise<void>;

  /**
   * 获取 BetterGI 版本号
   * @since 0.56.2
   */
  function getVersion(): string;

  /**
   * 按下键盘或鼠标按键（应用键位映射）
   * @param key 按键编码
   * @since 0.43.1
   */
  function keyDown(key: KeyCode): void;

  /**
   * 抬起键盘或鼠标按键（应用键位映射）
   * @param key 按键编码
   * @since 0.43.1
   */
  function keyUp(key: KeyCode): void;

  /**
   * 单击键盘或鼠标按键（应用键位映射）
   * @param key 按键编码
   * @since 0.43.1
   */
  function keyPress(key: KeyCode): void;

  /**
   * 设置游戏窗口度量基准（须为 16:9，未调用前初始为 1920×1080）
   * @param width 基准游戏窗口宽度
   * @param height 基准游戏窗口高度
   * @param dpi 基准 DPI 缩放比例，默认 `1`
   * @since 0.43.1
   */
  function setGameMetrics(width: number, height: number, dpi?: number): void;

  /**
   * 获取当前游戏窗口度量基准
   * @returns `[width, height, dpi]` 数组
   * @since 0.53.0
   */
  function getGameMetrics(): ClrArray<number>;

  /**
   * 相对移动鼠标（按 DPI 比例换算）
   * @param x 水平相对位移（像素）
   * @param y 垂直相对位移（像素）
   * @since 0.43.1
   */
  function moveMouseBy(x: number, y: number): void;

  /**
   * 移动鼠标到游戏窗口绝对坐标
   * @param x 目标 X 坐标
   * @param y 目标 Y 坐标
   * @since 0.43.1
   */
  function moveMouseTo(x: number, y: number): void;

  /**
   * 移动鼠标到指定坐标并单击左键
   * @param x 目标 X 坐标
   * @param y 目标 Y 坐标
   * @since 0.43.1
   */
  function click(x: number, y: number): void;

  /**
   * 单击鼠标左键（按下保持 60ms）
   * @since 0.43.1
   */
  function leftButtonClick(): void;

  /**
   * 按下鼠标左键
   * @since 0.43.1
   */
  function leftButtonDown(): void;

  /**
   * 抬起鼠标左键
   * @since 0.43.1
   */
  function leftButtonUp(): void;

  /**
   * 单击鼠标右键（按下保持 60ms）
   * @since 0.43.1
   */
  function rightButtonClick(): void;

  /**
   * 按下鼠标右键
   * @since 0.43.1
   */
  function rightButtonDown(): void;

  /**
   * 抬起鼠标右键
   * @since 0.43.1
   */
  function rightButtonUp(): void;

  /**
   * 单击鼠标中键
   * @since 0.43.1
   */
  function middleButtonClick(): void;

  /**
   * 按下鼠标中键
   * @since 0.43.1
   */
  function middleButtonDown(): void;

  /**
   * 抬起鼠标中键
   * @since 0.43.1
   */
  function middleButtonUp(): void;

  /**
   * 垂直滚动鼠标滚轮
   * @param scrollAmountInClicks 滚动格数，正值向上、负值向下
   * @since 0.45.1
   */
  function verticalScroll(scrollAmountInClicks: number): void;

  /**
   * 捕获当前游戏画面为图像区域（用后建议 `dispose()`）
   * @since 0.43.1
   */
  function captureGameRegion(): ImageRegionType;

  /**
   * 识别当前队伍角色名称列表
   * @returns 角色名称数组，未识别到时为空数组
   * @since 0.48.0
   */
  function getAvatars(): ClrArray<AvatarName>;

  /**
   * 通过剪贴板粘贴向游戏输入文本
   * @param text 要输入的文本
   * @since 0.45.1
   */
  function inputText(text: string): void;

  /**
   * OpenCvSharp 矩阵 HostType
   * @since 0.44.3
   */
  const Mat: MatHost;
  type Mat = MatType;

  /**
   * OpenCvSharp 二维浮点坐标 HostType
   * @since 0.44.3
   */
  const Point2f: Point2fHost;
  type Point2f = Point2fType;

  /**
   * 识别对象 HostType
   * @since 0.43.1
   */
  const RecognitionObject: RecognitionObjectHost;
  type RecognitionObject = RecognitionObjectType;

  /**
   * 桌面区域 HostType
   * @since 0.43.1
   */
  const DesktopRegion: DesktopRegionHost;
  type DesktopRegion = DesktopRegionType;

  /**
   * 游戏截图区域 HostType
   * @since 0.43.1
   */
  const GameCaptureRegion: GameCaptureRegionHost;
  type GameCaptureRegion = GameCaptureRegionType;

  /**
   * 图像区域 HostType
   * @since 0.43.1
   */
  const ImageRegion: ImageRegionHost;
  type ImageRegion = ImageRegionType;

  /**
   * 区域 HostType
   * @since 0.43.1
   */
  const Region: RegionHost;
  type Region = RegionType;

  /**
   * `System.Drawing.Pen` HostType
   * @since 0.63.0
   */
  const Pen: PenConstructor;
  type Pen = PenType;

  /**
   * `System.Drawing.Color` HostType
   * @since 0.63.0
   */
  const Color: ColorStatic;
  type Color = ColorType;

  /**
   * 战斗场景 HostType
   * @since 0.48.0
   */
  const CombatScenes: CombatScenesHost;
  type CombatScenes = CombatScenesType;

  /**
   * 战斗角色 HostType
   * @since 0.48.0
   */
  const Avatar: AvatarHost;
  type Avatar = AvatarType;

  /**
   * OpenCvSharp 命名空间集合（经 `OpenCvSharp.OpenCvSharp.*` 访问）
   * @since 0.48.0
   */
  const OpenCvSharp: OpenCvSharpCollection;

  /**
   * 服务器时间 HostType
   * @since 0.52.0
   */
  const ServerTime: ServerTimeHost;
  type ServerTime = ServerTimeType;

  /**
   * 自动秘境参数 HostType
   * @since 0.52.0
   */
  const AutoDomainParam: AutoDomainParamHost;
  type AutoDomainParam = AutoDomainParamType;

  /**
   * 自动首领讨伐参数 HostType
   * @since 0.62.0
   */
  const AutoBossParam: AutoBossParamHost;
  type AutoBossParam = AutoBossParamType;

  /**
   * 背包物品计数参数 HostType
   * @since 0.62.0
   */
  const CountInventoryItemParam: CountInventoryItemParamHost;
  type CountInventoryItemParam = CountInventoryItemParamType;

  /**
   * 网格界面名称枚举 HostType
   * @since 0.62.0
   */
  const GridScreenName: GridScreenNameHost;
  type GridScreenName = GridScreenNameType;

  /**
   * 物品图标识别模式枚举 HostType
   * @since 0.62.0
   */
  const ItemIconRecognitionMode: ItemIconRecognitionModeHost;
  type ItemIconRecognitionMode = ItemIconRecognitionModeType;

  /**
   * 自动战斗参数 HostType
   * @since 0.52.0
   */
  const AutoFightParam: AutoFightParamHost;
  type AutoFightParam = AutoFightParamType;

  /**
   * 自动地脉花参数 HostType
   * @since 0.58.0
   */
  const AutoLeyLineOutcropParam: AutoLeyLineOutcropParamHost;
  type AutoLeyLineOutcropParam = AutoLeyLineOutcropParamType;

  /**
   * 自动幽境危战参数 HostType
   * @since 0.58.0
   */
  const AutoStygianOnslaughtParam: AutoStygianOnslaughtParamHost;
  type AutoStygianOnslaughtParam = AutoStygianOnslaughtParamType;

  /**
   * 战斗策略文件访问
   * @since 0.61.0
   */
  const strategyFile: StrategyFile;

  /**
   * 全局键鼠钩子 HostType
   * @since 0.55.0
   */
  const KeyMouseHook: KeyMouseHookHost;
  type KeyMouseHook = KeyMouseHookType;

  /**
   * `System.Threading.Tasks.Task` 静态 HostType
   * @since 0.43.1
   */
  const Task: TaskStatic;

  /**
   * BgiVision 页面 HostType
   * @since 0.57.0
   */
  const BvPage: BvPageHost;
  type BvPage = BvPageType;

  /**
   * BgiVision 定位器 HostType
   * @since 0.57.0
   */
  const BvLocator: BvLocatorHost;
  type BvLocator = BvLocatorType;

  /**
   * BgiVision 模板图像 HostType
   * @since 0.57.0
   */
  const BvImage: BvImageHost;
  type BvImage = BvImageType;

  /**
   * ClearScript 宿主函数对象（`CustomHostFunctions`）
   * @since 0.58.0
   */
  const host: HostFunctions;
}

export {};
