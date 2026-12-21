export type ProjectType = 'R&D' | 'Project' | 'Challenge' | 'Lecture';
export type Placement = '1st place' | '2nd place' | '3rd place';

export interface ProjectLink {
  text: string;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  type: ProjectType;
  status: 'Active' | 'Completed' | 'Planned' | 'Winner' | string;
  summary: string;
  tags: string[];
  date?: string;
  placement?: Placement;
  details?: string;
  link?: ProjectLink;
}
