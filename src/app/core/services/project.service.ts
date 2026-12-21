import { Injectable, signal } from '@angular/core';
import { Project } from '../models/project.model';
import { RESEARCH_DATA } from '../data/research.data';
import { PROJECTS_DATA } from '../data/projects.data';
import { CHALLENGES_DATA } from '../data/challenges.data';
import { LECTURES_DATA } from '../data/lectures.data';
import { sortProjects } from '../utils/sort-projects';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  private research = signal<Project[]>(RESEARCH_DATA);
  readonly researchProjects = this.research.asReadonly();

  private projects = signal<Project[]>(sortProjects(PROJECTS_DATA));
  readonly codingProjects = this.projects.asReadonly();

  private challenges = signal<Project[]>(CHALLENGES_DATA);
  readonly challengeProjects = this.challenges.asReadonly();

  private lectures = signal<Project[]>(LECTURES_DATA);
  readonly lectureProjects = this.lectures.asReadonly();
}
