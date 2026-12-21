import { Status } from './status';

export type ProjectType = 'R&D' | 'Project' | 'Challenge' | 'Lecture';
export type Placement = '1st place' | '2nd place' | '3rd place';

export interface ProjectLink {
  text: string;
  url: string;
}

export interface Project<T extends ProjectType = ProjectType> {
  id: string;
  title: string;
  type: T;
  status: Status | string;
  summary: string;
  tags: string[];
  date?: string;
  placement?: Placement;
  details?: string;
  link?: ProjectLink;
}
