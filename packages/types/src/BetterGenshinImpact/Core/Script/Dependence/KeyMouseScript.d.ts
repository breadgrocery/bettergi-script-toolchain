import type { ClrObject } from "../../../../Microsoft/ClearScript/primitives";

/**
 * 键鼠录制回放
 * @since 0.43.1
 */
export interface KeyMouseScript extends ClrObject {
  /**
   * 运行键鼠录制 JSON
   * @param json 录制 JSON 文本
   * @since 0.43.1
   */
  run(json: string): Promise<void>;
  /**
   * 运行工作区键鼠录制文件
   * @param path 相对脚本工作区的录制文件路径
   * @since 0.43.1
   */
  runFile(path: string): Promise<void>;
}
