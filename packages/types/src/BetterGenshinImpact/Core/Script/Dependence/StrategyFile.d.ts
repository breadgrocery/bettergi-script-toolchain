import type { ClrArray } from "../../../../Microsoft/ClearScript/collections";
import type { ClrObject } from "../../../../Microsoft/ClearScript/primitives";

/**
 * 战斗策略文件访问（只读访问 `User\AutoFight`）
 * @since 0.61.0
 */
export interface StrategyFile extends ClrObject {
  /**
   * 判断 `User\AutoFight` 下路径是否为文件夹
   * @param subPath 相对 `User\AutoFight` 的路径
   * @since 0.61.0
   */
  isFolder(subPath: string): boolean;
  /**
   * 判断 `User\AutoFight` 下路径是否为文件
   * @param subPath 相对 `User\AutoFight` 的路径
   * @since 0.61.0
   */
  isFile(subPath: string): boolean;
  /**
   * 判断 `User\AutoFight` 下路径是否存在
   * @param subPath 相对 `User\AutoFight` 的路径
   * @since 0.61.0
   */
  isExists(subPath: string): boolean;
  /**
   * 非递归读取 `User\AutoFight` 下目录条目
   * @param subPath 相对 `User\AutoFight` 的目录路径，默认 `"./"`
   * @returns 相对路径数组，目录不存在或出错时为空数组
   * @since 0.61.0
   */
  readPathSync(subPath?: string): ClrArray<string>;
}
