import { groupByYear } from './group-by-year';

describe('groupByYear', () => {
  it('groups by year, newest first, keeping the order within each year', () => {
    const groups = groupByYear([
      { id: 'a', date: 'May 2024' },
      { id: 'b', date: 'December 2026' },
      { id: 'c', date: 'April 2024' },
    ]);

    expect(groups.map((g) => [g.year, g.items.map((i) => i.id)])).toEqual([
      ['2026', ['b']],
      ['2024', ['a', 'c']],
    ]);
  });
});
