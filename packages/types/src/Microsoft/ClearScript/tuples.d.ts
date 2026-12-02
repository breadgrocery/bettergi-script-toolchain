/** CLR `ValueTuple<T1, T2>`（可变值元组，仅支持 `{ item1, item2 }` 对象解构，不支持数组解构） */
export interface ValueTuple2<T1, T2> {
  item1: T1;
  item2: T2;
}

/** CLR `ValueTuple<T1, T2, T3>` */
export interface ValueTuple3<T1, T2, T3> {
  item1: T1;
  item2: T2;
  item3: T3;
}

/** CLR `ValueTuple<T1, T2, T3, T4>` */
export interface ValueTuple4<T1, T2, T3, T4> {
  item1: T1;
  item2: T2;
  item3: T3;
  item4: T4;
}

/** CLR `ValueTuple<T1, T2, T3, T4, T5>` */
export interface ValueTuple5<T1, T2, T3, T4, T5> {
  item1: T1;
  item2: T2;
  item3: T3;
  item4: T4;
  item5: T5;
}

/** CLR `ValueTuple<T1, T2, T3, T4, T5, T6>` */
export interface ValueTuple6<T1, T2, T3, T4, T5, T6> {
  item1: T1;
  item2: T2;
  item3: T3;
  item4: T4;
  item5: T5;
  item6: T6;
}

/** CLR `ValueTuple<T1, T2, T3, T4, T5, T6, T7>` */
export interface ValueTuple7<T1, T2, T3, T4, T5, T6, T7> {
  item1: T1;
  item2: T2;
  item3: T3;
  item4: T4;
  item5: T5;
  item6: T6;
  item7: T7;
}

/** CLR `ValueTuple<T1..T7, TRest>`（超 7 项通过 `rest` 嵌套） */
export interface ValueTuple8<T1, T2, T3, T4, T5, T6, T7, TRest> {
  item1: T1;
  item2: T2;
  item3: T3;
  item4: T4;
  item5: T5;
  item6: T6;
  item7: T7;
  rest: TRest;
}

/** CLR `System.Tuple<T1, T2>`（只读引用元组） */
export interface ReadonlyTuple2<T1, T2> {
  readonly item1: T1;
  readonly item2: T2;
}

/** CLR `System.Tuple<T1, T2, T3>` */
export interface ReadonlyTuple3<T1, T2, T3> {
  readonly item1: T1;
  readonly item2: T2;
  readonly item3: T3;
}

/** CLR `System.Tuple<T1, T2, T3, T4>` */
export interface ReadonlyTuple4<T1, T2, T3, T4> {
  readonly item1: T1;
  readonly item2: T2;
  readonly item3: T3;
  readonly item4: T4;
}

/** CLR `System.Tuple<T1, T2, T3, T4, T5>` */
export interface ReadonlyTuple5<T1, T2, T3, T4, T5> {
  readonly item1: T1;
  readonly item2: T2;
  readonly item3: T3;
  readonly item4: T4;
  readonly item5: T5;
}

/** CLR `System.Tuple<T1, T2, T3, T4, T5, T6>` */
export interface ReadonlyTuple6<T1, T2, T3, T4, T5, T6> {
  readonly item1: T1;
  readonly item2: T2;
  readonly item3: T3;
  readonly item4: T4;
  readonly item5: T5;
  readonly item6: T6;
}

/** CLR `System.Tuple<T1, T2, T3, T4, T5, T6, T7>` */
export interface ReadonlyTuple7<T1, T2, T3, T4, T5, T6, T7> {
  readonly item1: T1;
  readonly item2: T2;
  readonly item3: T3;
  readonly item4: T4;
  readonly item5: T5;
  readonly item6: T6;
  readonly item7: T7;
}
