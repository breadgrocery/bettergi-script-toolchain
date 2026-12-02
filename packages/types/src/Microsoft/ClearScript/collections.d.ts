import type {
  ClrAction,
  ClrComparison,
  ClrDisposable,
  ClrObject,
  ClrPredicate,
  HostOut
} from "./primitives";

/** ClearScript 只读索引器（支持 `x.item(key)` 与 `x.item.get(key)`） */
export interface ClrReadOnlyIndexer<K, V> {
  /**
   * 按键读取元素
   * @param key 索引键
   */
  (key: K): V;
  /**
   * 按键读取元素
   * @param key 索引键
   */
  get(key: K): V;
}

/** ClearScript 可读写索引器（支持 `x.item(key)` / `get(key)` / `set(key, value)`） */
export interface ClrIndexer<K, V> {
  /**
   * 按键读取元素
   * @param key 索引键
   */
  (key: K): V;
  /**
   * 按键读取元素
   * @param key 索引键
   */
  get(key: K): V;
  /**
   * 按键写入元素
   * @param key 索引键
   * @param value 要写入的值
   */
  set(key: K, value: V): void;
}

/** CLR `IEnumerator<T>` */
export interface ClrEnumerator<T> extends ClrDisposable {
  readonly current: T;
  moveNext(): boolean;
  reset(): void;
}

/** CLR `IEnumerable<T>`（支持 `for..of` 与 `[...x]`，不接受普通 JS 数组传入） */
export interface ClrEnumerable<T> extends Iterable<T> {
  getEnumerator(): ClrEnumerator<T>;
}

/** CLR `IAsyncEnumerable<T>`（支持 `for await..of`） */
export interface ClrAsyncEnumerable<T> extends AsyncIterable<T> {}

/** CLR 一维数组 `T[]`（支持 `[i]`、`length`、`for..of`，`Array.isArray` 为 `false`） */
export interface ClrArray<T> extends Iterable<T>, ClrObject {
  [index: number]: T;
  readonly length: number;
  readonly longLength: number;
  readonly rank: number;
  /**
   * 获取指定维度的长度
   * @param dimension 维度索引
   */
  getLength(dimension: number): number;
  /**
   * 获取指定维度的下界
   * @param dimension 维度索引
   */
  getLowerBound(dimension: number): number;
  /**
   * 获取指定维度的上界
   * @param dimension 维度索引
   */
  getUpperBound(dimension: number): number;
  /**
   * 读取指定下标的元素
   * @param index 元素下标
   */
  getValue(index: number): T;
  /**
   * 设置指定下标的元素
   * @param value 要写入的值
   * @param index 元素下标
   */
  setValue(value: T, index: number): void;
  /**
   * 复制到目标 CLR 数组
   * @param array 目标数组
   * @param index 目标起始下标
   */
  copyTo(array: ClrArray<T>, index: number): void;
  clone(): ClrArray<T>;
}

/** CLR 二维数组 `T[,]`（不支持 `[i][j]`，须用 `getValue(i, j)` / `setValue(v, i, j)`） */
export interface ClrArray2D<T> extends Iterable<T>, ClrObject {
  readonly length: number;
  readonly longLength: number;
  readonly rank: 2;
  /**
   * 获取指定维度的长度
   * @param dimension 维度索引
   */
  getLength(dimension: number): number;
  /**
   * 获取指定维度的下界
   * @param dimension 维度索引
   */
  getLowerBound(dimension: number): number;
  /**
   * 获取指定维度的上界
   * @param dimension 维度索引
   */
  getUpperBound(dimension: number): number;
  /**
   * 读取指定二维下标的元素
   * @param index1 第一维下标
   * @param index2 第二维下标
   */
  getValue(index1: number, index2: number): T;
  /**
   * 设置指定二维下标的元素
   * @param value 要写入的值
   * @param index1 第一维下标
   * @param index2 第二维下标
   */
  setValue(value: T, index1: number, index2: number): void;
}

/** CLR `IReadOnlyCollection<T>` */
export interface ClrReadOnlyCollection<T> extends ClrEnumerable<T> {
  readonly count: number;
}

/** CLR `ICollection<T>` */
export interface ClrCollection<T> extends ClrEnumerable<T> {
  readonly count: number;
  readonly isReadOnly: boolean;
  /**
   * 添加元素
   * @param item 待添加元素
   */
  add(item: T): void;
  clear(): void;
  /**
   * 判断是否包含元素
   * @param item 待查找元素
   */
  contains(item: T): boolean;
  /**
   * 复制到目标 CLR 数组
   * @param array 目标数组
   * @param arrayIndex 目标起始下标
   */
  copyTo(array: ClrArray<T>, arrayIndex: number): void;
  /**
   * 移除首个匹配元素
   * @param item 待移除元素
   */
  remove(item: T): boolean;
}

/** CLR `IReadOnlyList<T>`（支持 `[i]`、`count`、`item`、`for..of`） */
export interface ClrReadOnlyList<T> extends ClrReadOnlyCollection<T> {
  readonly [index: number]: T;
  readonly item: ClrReadOnlyIndexer<number, T>;
}

/** CLR `List<T>`（支持 `[i]`、`count`、`item`、`for..of`） */
export interface ClrList<T> extends ClrCollection<T>, ClrObject {
  [index: number]: T;
  capacity: number;
  readonly item: ClrIndexer<number, T>;
  /**
   * 追加集合元素
   * @param collection 源集合
   */
  addRange(collection: ClrEnumerable<T>): void;
  asReadOnly(): ClrReadOnlyList<T>;
  /**
   * 在已排序列表中二分查找元素
   * @param item 待查找元素
   */
  binarySearch(item: T): number;
  /**
   * 复制全部元素到目标数组
   * @param array 目标数组
   */
  copyTo(array: ClrArray<T>): void;
  /**
   * 复制全部元素到目标数组指定偏移
   * @param array 目标数组
   * @param arrayIndex 目标起始下标
   */
  copyTo(array: ClrArray<T>, arrayIndex: number): void;
  /**
   * 复制指定范围元素到目标数组
   * @param index 源起始下标
   * @param array 目标数组
   * @param arrayIndex 目标起始下标
   * @param count 复制元素个数
   */
  copyTo(index: number, array: ClrArray<T>, arrayIndex: number, count: number): void;
  /**
   * 确保内部容量不小于指定值
   * @param capacity 最小容量
   */
  ensureCapacity(capacity: number): number;
  /**
   * @deprecated 宿主未暴露 `Predicate<T>`，改用 `[...list].some(...)`
   * @param match 匹配谓词委托
   */
  exists(match: ClrPredicate<T>): boolean;
  /**
   * @deprecated 宿主未暴露 `Predicate<T>`，改用 `[...list].find(...)`
   * @param match 匹配谓词委托
   */
  find(match: ClrPredicate<T>): T | null;
  /**
   * @deprecated 宿主未暴露 `Predicate<T>`，改用 `[...list].filter(...)`
   * @param match 匹配谓词委托
   */
  findAll(match: ClrPredicate<T>): ClrList<T>;
  /**
   * @deprecated 宿主未暴露 `Predicate<T>`，改用 `[...list].findIndex(...)`
   * @param match 匹配谓词委托
   */
  findIndex(match: ClrPredicate<T>): number;
  /**
   * @deprecated 宿主未暴露 `Predicate<T>`，改用 `[...list].findIndex(...)`
   * @param startIndex 起始下标
   * @param match 匹配谓词委托
   */
  findIndex(startIndex: number, match: ClrPredicate<T>): number;
  /**
   * @deprecated 宿主未暴露 `Predicate<T>`，改用 `[...list].findIndex(...)`
   * @param startIndex 起始下标
   * @param count 搜索元素个数
   * @param match 匹配谓词委托
   */
  findIndex(startIndex: number, count: number, match: ClrPredicate<T>): number;
  /**
   * @deprecated 宿主未暴露 `Predicate<T>`，改用 `[...list].findLast(...)`
   * @param match 匹配谓词委托
   */
  findLast(match: ClrPredicate<T>): T | null;
  /**
   * @deprecated 宿主未暴露 `Predicate<T>`，改用 `[...list].findLastIndex(...)`
   * @param match 匹配谓词委托
   */
  findLastIndex(match: ClrPredicate<T>): number;
  /**
   * @deprecated 宿主未暴露 `Predicate<T>`，改用 `[...list].findLastIndex(...)`
   * @param startIndex 起始下标
   * @param match 匹配谓词委托
   */
  findLastIndex(startIndex: number, match: ClrPredicate<T>): number;
  /**
   * @deprecated 宿主未暴露 `Predicate<T>`，改用 `[...list].findLastIndex(...)`
   * @param startIndex 起始下标
   * @param count 搜索元素个数
   * @param match 匹配谓词委托
   */
  findLastIndex(startIndex: number, count: number, match: ClrPredicate<T>): number;
  /**
   * 对每个元素执行 CLR `Action<T>`
   * @param action 元素处理委托
   */
  forEach(action: ClrAction<readonly [T]>): void;
  /**
   * 浅拷贝子区间为新列表
   * @param index 起始下标
   * @param count 元素个数
   */
  getRange(index: number, count: number): ClrList<T>;
  /**
   * 查找元素首次出现的下标
   * @param item 待查找元素
   * @param index 起始下标，默认 `0`
   * @param count 搜索元素个数
   */
  indexOf(item: T, index?: number, count?: number): number;
  /**
   * 在指定位置插入元素
   * @param index 插入下标
   * @param item 待插入元素
   */
  insert(index: number, item: T): void;
  /**
   * 在指定位置批量插入元素
   * @param index 插入下标
   * @param collection 源集合
   */
  insertRange(index: number, collection: ClrEnumerable<T>): void;
  /**
   * 查找元素最后一次出现的下标
   * @param item 待查找元素
   * @param index 起始下标
   * @param count 搜索元素个数
   */
  lastIndexOf(item: T, index?: number, count?: number): number;
  /**
   * @deprecated 宿主未暴露 `Predicate<T>`，改用 `[...list].filter(...)`
   * @param match 匹配谓词委托
   */
  removeAll(match: ClrPredicate<T>): number;
  /**
   * 移除指定下标的元素
   * @param index 元素下标
   */
  removeAt(index: number): void;
  /**
   * 移除指定区间的元素
   * @param index 起始下标
   * @param count 移除个数
   */
  removeRange(index: number, count: number): void;
  /**
   * 反转全部或指定区间的元素顺序
   * @param index 起始下标
   * @param count 反转元素个数
   */
  reverse(index?: number, count?: number): void;
  sort(): void;
  /**
   * @deprecated 宿主未暴露 `Comparison<T>`，改用 `[...list].sort(...)`
   * @param comparison 比较委托
   */
  sort(comparison: ClrComparison<T>): void;
  toArray(): ClrArray<T>;
  trimExcess(): void;
  /**
   * @deprecated 宿主未暴露 `Predicate<T>`，改用 `[...list].every(...)`
   * @param match 匹配谓词委托
   */
  trueForAll(match: ClrPredicate<T>): boolean;
}

/** CLR `HashSet<T>` */
export interface ClrHashSet<T> extends ClrEnumerable<T>, ClrObject {
  readonly count: number;
  /**
   * 添加元素，已存在时返回 `false`
   * @param item 待添加元素
   */
  add(item: T): boolean;
  clear(): void;
  /**
   * 判断是否包含元素
   * @param item 待查找元素
   */
  contains(item: T): boolean;
  /**
   * 复制到目标 CLR 数组
   * @param array 目标数组
   * @param arrayIndex 目标起始下标，默认 `0`
   * @param count 复制元素个数
   */
  copyTo(array: ClrArray<T>, arrayIndex?: number, count?: number): void;
  /**
   * 确保内部容量不小于指定值
   * @param capacity 最小容量
   */
  ensureCapacity(capacity: number): number;
  /**
   * 从当前集合中移除另一集合的所有元素
   * @param other 要排除的集合
   */
  exceptWith(other: ClrEnumerable<T>): void;
  /**
   * 仅保留与另一集合的交集元素
   * @param other 参与交集的集合
   */
  intersectWith(other: ClrEnumerable<T>): void;
  /**
   * 判断是否为另一集合的真子集
   * @param other 目标集合
   */
  isProperSubsetOf(other: ClrEnumerable<T>): boolean;
  /**
   * 判断是否为另一集合的真超集
   * @param other 目标集合
   */
  isProperSupersetOf(other: ClrEnumerable<T>): boolean;
  /**
   * 判断是否为另一集合的子集
   * @param other 目标集合
   */
  isSubsetOf(other: ClrEnumerable<T>): boolean;
  /**
   * 判断是否为另一集合的超集
   * @param other 目标集合
   */
  isSupersetOf(other: ClrEnumerable<T>): boolean;
  /**
   * 判断是否与另一集合存在公共元素
   * @param other 目标集合
   */
  overlaps(other: ClrEnumerable<T>): boolean;
  /**
   * 移除指定元素
   * @param item 待移除元素
   */
  remove(item: T): boolean;
  /**
   * @deprecated 宿主未暴露 `Predicate<T>`，改用 `[...set].filter(...)`
   * @param match 匹配谓词委托
   */
  removeWhere(match: ClrPredicate<T>): number;
  /**
   * 判断是否与另一集合元素完全一致
   * @param other 目标集合
   */
  setEquals(other: ClrEnumerable<T>): boolean;
  /**
   * 保留仅存在于两个集合之一的元素（对称差）
   * @param other 参与运算的集合
   */
  symmetricExceptWith(other: ClrEnumerable<T>): void;
  trimExcess(): void;
  /**
   * 查找与指定值相等的实际元素
   * @param equalValue 查找值
   * @param actualValue 输出实际元素句柄
   */
  tryGetValue(equalValue: T, actualValue: HostOut<T>): boolean;
  /**
   * 合并另一集合的全部元素（并集）
   * @param other 源集合
   */
  unionWith(other: ClrEnumerable<T>): void;
}

/** CLR `KeyValuePair<TKey, TValue>` */
export interface ClrKeyValuePair<K, V> {
  readonly key: K;
  readonly value: V;
  /**
   * 解构为键与值
   * @param key 输出键句柄
   * @param value 输出值句柄
   */
  deconstruct(key: HostOut<K>, value: HostOut<V>): void;
  toString(): string;
}

/** CLR `IReadOnlyDictionary<TKey, TValue>`（不支持 `dict[key]`，须用 `dict.item(key)`） */
export interface ClrReadOnlyDictionary<K, V>
  extends ClrEnumerable<ClrKeyValuePair<K, V>>, ClrObject {
  readonly count: number;
  readonly item: ClrReadOnlyIndexer<K, V>;
  readonly keys: ClrEnumerable<K>;
  readonly values: ClrEnumerable<V>;
  /**
   * 判断是否包含指定键
   * @param key 键
   */
  containsKey(key: K): boolean;
  /**
   * 尝试按键取值
   * @param key 键
   * @param value 输出值句柄
   */
  tryGetValue(key: K, value: HostOut<V>): boolean;
}

/** CLR `Dictionary<TKey, TValue>`（不支持 `dict[key]`，须用 `dict.item(key)` / `set(key, value)`） */
export interface ClrDictionary<K, V> extends ClrEnumerable<ClrKeyValuePair<K, V>>, ClrObject {
  readonly count: number;
  readonly item: ClrIndexer<K, V>;
  readonly keys: ClrReadOnlyCollection<K>;
  readonly values: ClrReadOnlyCollection<V>;
  /**
   * 添加键值对
   * @param key 键
   * @param value 值
   */
  add(key: K, value: V): void;
  clear(): void;
  /**
   * 判断是否包含指定键
   * @param key 键
   */
  containsKey(key: K): boolean;
  /**
   * 判断是否包含指定值
   * @param value 值
   */
  containsValue(value: V): boolean;
  /**
   * 确保内部容量不小于指定值
   * @param capacity 最小容量
   */
  ensureCapacity(capacity: number): number;
  /**
   * 移除指定键
   * @param key 键
   */
  remove(key: K): boolean;
  /**
   * 移除指定键并输出原值
   * @param key 键
   * @param value 输出原值句柄
   */
  remove(key: K, value: HostOut<V>): boolean;
  /**
   * 缩减多余容量
   * @param capacity 目标容量
   */
  trimExcess(capacity?: number): void;
  /**
   * 尝试添加键值对，键已存在时返回 `false`
   * @param key 键
   * @param value 值
   */
  tryAdd(key: K, value: V): boolean;
  /**
   * 尝试按键取值
   * @param key 键
   * @param value 输出值句柄
   */
  tryGetValue(key: K, value: HostOut<V>): boolean;
}
