import type { ClrEnumerable, ClrList } from "../../../Microsoft/ClearScript/collections";
import type { ClrObject } from "../../../Microsoft/ClearScript/primitives";
import type { AvatarName, CharacterElementType } from "../../../domains/genshin";
import type { CharacterDevelopmentCategories } from "../../../domains/tasks";

/**
 * 单个角色的养成信息识别结果；未请求或未识别字段为 `null`
 * @since 0.63.0
 */
export interface CharacterDevelopmentResult extends ClrObject {
  /**
   * 调用方传入并规范化后的角色名称
   * @since 0.63.0
   */
  characterName: AvatarName;
  /**
   * 角色元素类型；旅行者和奇偶由模型识别，其余来自头像原型表
   * @since 0.63.0
   */
  elementType: CharacterElementType | null;
  /**
   * 角色当前等级
   * @since 0.63.0
   */
  level: number | null;
  /**
   * 角色当前等级上限
   * @since 0.63.0
   */
  levelLimit: number | null;
  /**
   * 经编辑距离纠错后的标准武器名称
   * @since 0.63.0
   */
  weaponName: string | null;
  /**
   * 武器当前等级
   * @since 0.63.0
   */
  weaponLevel: number | null;
  /**
   * 武器当前等级上限
   * @since 0.63.0
   */
  weaponLevelLimit: number | null;
  /**
   * 普通攻击界面显示等级
   * @since 0.63.0
   */
  attackLevel: number | null;
  /**
   * 普通攻击是否显示命座固定等级加成
   * @since 0.63.0
   */
  attackHasBonus: boolean | null;
  /**
   * 元素战技界面显示等级
   * @since 0.63.0
   */
  skillLevel: number | null;
  /**
   * 元素战技是否显示 `天赋等级+3`
   * @since 0.63.0
   */
  skillHasBonus: boolean | null;
  /**
   * 元素爆发界面显示等级
   * @since 0.63.0
   */
  burstLevel: number | null;
  /**
   * 元素爆发是否显示 `天赋等级+3`
   * @since 0.63.0
   */
  burstHasBonus: boolean | null;
}

/**
 * 角色养成信息识别任务入口
 * @since 0.63.0
 */
export interface CharacterDevelopmentTask extends ClrObject {
  /**
   * 获取单个角色的养成信息
   * @param characterName 目标角色名称或已有别名
   * @param categories 分号分隔的分类（`属性`、`武器`、`天赋`），默认 `null`（全部）
   * @since 0.63.0
   */
  getCharacter(
    characterName: AvatarName,
    categories?: CharacterDevelopmentCategories | null
  ): Promise<CharacterDevelopmentResult>;
  /**
   * 获取多个角色的养成信息
   * @param characterNames 目标角色名称集合（JS 数组或 CLR 集合，不可为空或单字符串）
   * @param categories 分号分隔的分类（`属性`、`武器`、`天赋`），默认 `null`（全部）
   * @since 0.63.0
   */
  getMultiCharacters(
    characterNames: readonly AvatarName[] | ClrEnumerable<AvatarName>,
    categories?: CharacterDevelopmentCategories | null
  ): Promise<ClrList<CharacterDevelopmentResult>>;
}
