import { Project } from '../models/project.model';
import { sortProjects } from './sort-projects';

const project = (id: string, status: string, date?: string): Project => ({
  id,
  title: id,
  type: 'Project',
  status,
  summary: '',
  tags: [],
  date,
});

describe('sortProjects', () => {
  it('puts Active first, then sorts by end date and start date, newest first', () => {
    const sorted = sortProjects([
      project('undated', 'Completed'),
      project('older', 'On-hold', 'April 2024 - May 2025'),
      project('newer', 'Completed', 'January 2026'),
      project('same-end-early-start', 'Completed', 'April 2026 - October 2026'),
      project('same-end-late-start', 'Winner', 'June 2026 - October 2026'),
      project('active-early-start', 'Active', 'October 2026 - Present'),
      project('active-late-start', 'Active', 'November 2026 - Present'),
    ]);

    expect(sorted.map((p) => p.id)).toEqual([
      'active-late-start',
      'active-early-start',
      'same-end-late-start',
      'same-end-early-start',
      'newer',
      'older',
      'undated',
    ]);
  });
});
