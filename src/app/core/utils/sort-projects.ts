import { Project } from '../models/project.model';

function toTime(date = ''): number {
  if (date === 'Present') return Number.MAX_SAFE_INTEGER;
  return Date.parse(date.replace(' ', ' 1, ')) || 0;
}

export function sortProjects(projects: Project[]): Project[] {
  const key = ({ status, date }: Project) => {
    const [start, end = start] = (date ?? '').split(' - ');
    return [status === 'Active' ? 1 : 0, toTime(end), toTime(start)];
  };

  return [...projects].sort((a, b) => {
    const [activeA, endA, startA] = key(a);
    const [activeB, endB, startB] = key(b);
    return activeB - activeA || endB - endA || startB - startA;
  });
}
