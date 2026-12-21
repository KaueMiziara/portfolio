import { HIGHLIGHTED_SKILLS, SKILL_GROUPS } from './skills.data';

describe('skills data', () => {
  it('lists every highlighted skill in a group', () => {
    const grouped = SKILL_GROUPS.flatMap((g) => g.skills);
    expect(HIGHLIGHTED_SKILLS.filter((s) => !grouped.includes(s))).toEqual([]);
  });
});
