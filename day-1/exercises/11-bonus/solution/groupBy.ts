/** reduce ile generic groupBy. Sonuç, yerleşik Object.groupBy ile karşılaştırılabilir. */
export function groupBy<T, K extends PropertyKey>(items: readonly T[], getKey: (item: T) => K): Partial<Record<K, T[]>> {
  return items.reduce<Partial<Record<K, T[]>>>((groups, item) => {
    const key = getKey(item);
    return { ...groups, [key]: [...(groups[key] ?? []), item] };
  }, {});
}
