import type { ClrArray } from "../../../../Microsoft/ClearScript/collections";
import type { ClrObject } from "../../../../Microsoft/ClearScript/primitives";

/**
 * 地图追踪路径脚本
 * @since 0.43.1
 */
export interface AutoPathingScript extends ClrObject {
  /**
   * 运行路径追踪 JSON
   * @param json 路径任务 JSON 文本
   * @since 0.43.1
   */
  run(json: string): Promise<void>;
  /**
   * 运行工作区路径追踪文件
   * @param path 相对脚本工作区的文件路径
   * @since 0.43.1
   */
  runFile(path: string): Promise<void>;
  /**
   * 运行 `User\AutoPathing` 下的路径追踪文件
   * @param path 相对 `User\AutoPathing` 的文件路径
   * @since 0.43.1
   */
  runFileFromUser(path: string): Promise<void>;
  /**
   * 判断 `User\AutoPathing` 下路径是否存在
   * @param subPath 相对 `User\AutoPathing` 的路径
   * @since 0.58.0
   */
  isExists(subPath: string): boolean;
  /**
   * 判断 `User\AutoPathing` 下路径是否为文件
   * @param subPath 相对 `User\AutoPathing` 的路径
   * @since 0.58.0
   */
  isFile(subPath: string): boolean;
  /**
   * 判断 `User\AutoPathing` 下路径是否为文件夹
   * @param subPath 相对 `User\AutoPathing` 的路径
   * @since 0.58.0
   */
  isFolder(subPath: string): boolean;
  /**
   * 非递归读取 `User\AutoPathing` 下目录条目
   * @param subPath 相对 `User\AutoPathing` 的目录路径，默认 `"./"`
   * @returns 相对路径数组，目录不存在或出错时为空数组
   * @since 0.58.0
   */
  readPathSync(subPath?: string): ClrArray<string>;
  /**
   * 读取 `User\AutoPathing` 下文件文本内容
   * @param subPath 相对 `User\AutoPathing` 的文件路径
   * @returns 文件文本，读取失败时为空字符串
   * @since 0.63.0
   */
  readTextSync(subPath: string): string;
}
