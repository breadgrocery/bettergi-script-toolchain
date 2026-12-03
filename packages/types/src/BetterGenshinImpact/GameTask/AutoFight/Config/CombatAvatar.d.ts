import type { ClrEnum, ClrHostType, ClrList } from "../../../../Microsoft/ClearScript";
import type { CombatAvatarNameEn, CombatAvatarWeaponCode } from "../../../../domains/combat";
import type { AvatarName } from "../../../../domains/genshin";

/**
 * 角色元素类型枚举
 * @since 0.67.0
 */
export type ElementalType =
  ClrEnum<"BetterGenshinImpact.GameTask.AutoGeniusInvokation.Model.ElementalType">;

/**
 * 元素类型枚举 HostType
 * @since 0.67.0
 */
export interface ElementalTypeHost extends ClrHostType<ElementalType> {
  /**
   * 万能元素
   * @since 0.67.0
   */
  readonly omni: ElementalType;
  /**
   * 冰元素
   * @since 0.67.0
   */
  readonly cryo: ElementalType;
  /**
   * 水元素
   * @since 0.67.0
   */
  readonly hydro: ElementalType;
  /**
   * 火元素
   * @since 0.67.0
   */
  readonly pyro: ElementalType;
  /**
   * 雷元素
   * @since 0.67.0
   */
  readonly electro: ElementalType;
  /**
   * 草元素
   * @since 0.67.0
   */
  readonly dendro: ElementalType;
  /**
   * 风元素
   * @since 0.67.0
   */
  readonly anemo: ElementalType;
  /**
   * 岩元素
   * @since 0.67.0
   */
  readonly geo: ElementalType;
}

/**
 * 战斗角色静态配置
 * @since 0.50.0
 */
export interface CombatAvatar {
  /**
   * 唯一标识
   * @since 0.50.0
   */
  id: string;
  /**
   * 角色名称（中文）
   * @since 0.50.0
   */
  name: AvatarName;
  /**
   * 角色英文名（配置标准名，非 YOLO 分类名）
   * @since 0.50.0
   */
  nameEn: CombatAvatarNameEn;
  /**
   * 武器类型编码（非中文武器名）
   * @since 0.50.0
   */
  weapon: CombatAvatarWeaponCode;
  /**
   * 角色元素类型；未知角色与未定元素旅行者为 `null`
   * @since 0.67.0
   */
  elementalType: ElementalType | null;
  /**
   * 是否支持通过普通攻击进行元素采集
   * @since 0.67.0
   */
  normalAttack: boolean;
  /**
   * 是否支持通过元素战技进行元素采集
   * @since 0.67.0
   */
  elementalSkill: boolean;
  /**
   * 元素战技冷却时长（秒）
   * @since 0.50.0
   */
  skillCd: number;
  /**
   * 长按元素战技冷却时长（秒）
   * @since 0.50.0
   */
  skillHoldCd: number;
  /**
   * 元素爆发冷却时长（秒）
   * @since 0.50.0
   */
  burstCd: number;
  /**
   * 角色别名列表
   * @since 0.50.0
   */
  alias: ClrList<string>;
}
