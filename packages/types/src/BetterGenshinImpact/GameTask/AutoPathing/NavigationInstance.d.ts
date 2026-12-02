import type { ClrObject } from "../../../Microsoft/ClearScript/primitives";
import type { Point2f } from "../../../OpenCvSharp/Geometry";
import type { MapMatchMethod, MapName } from "../../../domains/genshin";
import type { ImageRegion } from "../Model/Area/ImageRegion";

/**
 * 导航实例，根据小地图截图定位当前位置
 * @since 0.48.0
 */
export interface NavigationInstance extends ClrObject {
  /**
   * 重置上一帧位置缓存
   * @since 0.48.0
   */
  reset(): void;
  /**
   * 设置上一帧位置坐标
   * @param x 地图横坐标
   * @param y 地图纵坐标
   * @since 0.48.0
   */
  setPrevPosition(x: number, y: number): void;
  /**
   * 获取当前位置坐标
   * @param imageRegion 含小地图的图像区域
   * @param mapName 地图名称
   * @param mapMatchMethod 地图匹配方式
   * @since 0.48.0
   */
  getPosition(imageRegion: ImageRegion, mapName: MapName, mapMatchMethod: MapMatchMethod): Point2f;
  /**
   * 稳定获取当前位置坐标（先局部匹配，失败或位移大于 `150` 时回退全地图匹配）
   * @param imageRegion 含小地图的图像区域
   * @param mapName 地图名称
   * @param mapMatchMethod 地图匹配方式
   * @since 0.48.0
   */
  getPositionStable(
    imageRegion: ImageRegion,
    mapName: MapName,
    mapMatchMethod: MapMatchMethod
  ): Point2f;
  /**
   * 在缓存有效期内复用上一稳定定位结果
   * @param imageRegion 含小地图的图像区域
   * @param mapName 地图名称
   * @param mapMatchingMethod 地图匹配方式
   * @param cacheTimeMs 缓存有效期（毫秒），默认 `900`
   * @since 0.48.0
   */
  getPositionStableByCache(
    imageRegion: ImageRegion,
    mapName: MapName,
    mapMatchingMethod: MapMatchMethod,
    cacheTimeMs?: number
  ): Point2f;
}
