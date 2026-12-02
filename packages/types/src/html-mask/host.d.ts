// 脚本侧 HTML 遮罩全局（@bettergi/types/htmlMask/host）
import type {
  HtmlMask,
  HtmlMaskMessage
} from "../BetterGenshinImpact/Core/Script/Dependence/HtmlMask";

export type { HtmlMask, HtmlMaskMessage };

declare global {
  /**
   * HTML 遮罩
   * @since 0.61.0
   */
  const htmlMask: HtmlMask;
}

export {};
