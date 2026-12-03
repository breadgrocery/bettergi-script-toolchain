import type { ClrArray } from "../../../../Microsoft/ClearScript/collections";
import type { ClrObject } from "../../../../Microsoft/ClearScript/primitives";
import type { Mat } from "../../../../OpenCvSharp/Mat";
import type { ImageResizeInterpolation } from "../../../../domains/io";

/**
 * 受限工作区文件访问（路径限脚本根目录，写入受白名单与大小限制）
 * @since 0.43.1
 */
export interface LimitedFile extends ClrObject {
  /**
   * 非递归读取目录内文件与子目录相对路径
   * @param folderPath 相对工作区根目录的目录路径
   * @returns 相对路径数组，目录不存在或出错时为空数组
   * @since 0.45.1
   */
  readPathSync(folderPath: string): ClrArray<string>;
  /**
   * 创建目录，已存在时跳过
   * @param folderPath 相对工作区根目录的目录路径
   * @since 0.61.0
   */
  createDirectory(folderPath: string): boolean;
  /**
   * 判断路径是否为文件夹
   * @param path 相对工作区根目录的路径
   * @since 0.45.1
   */
  isFolder(path: string): boolean;
  /**
   * 判断路径是否为文件
   * @param path 相对工作区根目录的路径
   * @since 0.58.0
   */
  isFile(path: string): boolean;
  /**
   * 判断文件或目录是否存在
   * @param path 相对工作区根目录的路径
   * @since 0.58.0
   */
  isExists(path: string): boolean;
  /**
   * 同步读取文件全部文本
   * @param path 相对工作区根目录的文件路径
   * @returns 文件文本，失败时为空字符串
   * @since 0.43.1
   */
  readTextSync(path: string): string;
  /**
   * 异步读取文件全部文本
   * @param path 相对工作区根目录的文件路径
   * @param callbackFunc 可选回调 `(error, text)`
   * @returns 文件文本，失败时为空字符串
   * @since 0.43.1
   */
  readText(
    path: string,
    callbackFunc?: (error: string | null, text: string | null) => void
  ): Promise<string>;
  /**
   * 同步读取图像文件为彩色 `Mat`
   * @param path 相对工作区根目录的图像路径
   * @returns 彩色 `Mat`，失败时为空 `Mat`
   * @since 0.44.3
   */
  readImageMatSync(path: string): Mat;
  /**
   * 同步读取图像为 `Mat` 并缩放至指定尺寸
   * @param path 相对工作区根目录的图像路径
   * @param width 目标宽度（须大于 `0`）
   * @param height 目标高度（须大于 `0`）
   * @param interpolation 插值算法（`0` 最近邻 / `1` 双线性 / `2` 双三次 / `3` 区域 / `4` Lanczos / `5` 精确双线性），默认 `1`
   * @returns 缩放后的 `Mat`，失败时为空 `Mat`
   * @since 0.54.0
   */
  readImageMatWithResizeSync(
    path: string,
    width: number,
    height: number,
    interpolation?: ImageResizeInterpolation
  ): Mat;
  /**
   * 同步写入文本到文件
   * @param path 相对工作区根目录的文件路径
   * @param content 写入内容
   * @param append 是否追加到末尾，默认 `false`（覆盖）
   * @since 0.44.4
   */
  writeTextSync(path: string, content: string, append?: boolean): boolean;
  /**
   * 异步写入文本到文件
   * @param path 相对工作区根目录的文件路径
   * @param content 写入内容
   * @param append 是否追加到末尾，默认 `false`（覆盖）
   * @since 0.44.4
   */
  writeText(path: string, content: string, append?: boolean): Promise<boolean>;
  /**
   * 异步写入文本到文件并触发回调
   * @param path 相对工作区根目录的文件路径
   * @param content 写入内容
   * @param callbackFunc 回调函数 `(error, success)`
   * @param append 是否追加到末尾，默认 `false`（覆盖）
   * @since 0.44.4
   */
  writeText(
    path: string,
    content: string,
    callbackFunc: (error: string | null, success: boolean | null) => void,
    append?: boolean
  ): Promise<boolean>;
  /**
   * 同步写入图片（缺扩展名时自动追加 `.png`）
   * @param path 相对工作区根目录的文件路径
   * @param mat OpenCV `Mat` 图像
   * @since 0.49.0
   */
  writeImageSync(path: string, mat: Mat): boolean;
  /**
   * 重命名工作区内的文件或文件夹
   * @param oldPath 原路径
   * @param newPath 新路径
   * @since 0.59.1
   */
  renamePathSync(oldPath: string, newPath: string): boolean;
  /**
   * 删除工作区内的文件或文件夹（文件夹递归删除，禁删根目录）
   * @param path 文件或目录路径
   * @since 0.67.0
   */
  deletePathSync(path: string): boolean;
}
