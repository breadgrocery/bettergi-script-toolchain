/** CLR `System.Threading.Tasks.ValueTask<T>`（直接 `await` 不会等待完成，须调用 `await vt.asTask()`） */
export declare class ValueTask<T = void> {
  private readonly _valueTask: T;
  readonly isCompleted: boolean;
  readonly isCompletedSuccessfully: boolean;
  readonly isFaulted: boolean;
  readonly isCanceled: boolean;
  asTask(): Promise<T>;
  /**
   * 比较值相等
   * @param other 待比较对象
   */
  equals(other: unknown): boolean;
  getHashCode(): number;
  toString(): string;
}
