/** reduce ile generic groupBy. Sonuç, yerleşik Object.groupBy ile karşılaştırılabilir. */
export function groupBy<T, K extends PropertyKey>(items: readonly T[], getKey: (item: T) => K): Partial<Record<K, T[]>> {
  throw new Error('TODO: groupBy');
}
