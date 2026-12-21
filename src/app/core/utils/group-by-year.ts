export interface YearGroup<T> {
  year: string;
  items: T[];
}

export function groupByYear<T extends { date?: string }>(items: T[]): YearGroup<T>[] {
  const groups = new Map<string, T[]>();

  for (const item of items) {
    const year = item.date?.slice(-4) ?? '';
    groups.set(year, [...(groups.get(year) ?? []), item]);
  }

  return [...groups]
    .map(([year, items]) => ({ year, items }))
    .sort((a, b) => b.year.localeCompare(a.year));
}
