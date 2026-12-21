import { Component, inject } from '@angular/core';
import { ProjectCard } from '../../shared/components/project-card/project-card';
import { ProjectService } from '../../core/services/project.service';

@Component({
  selector: 'app-challenges',
  imports: [ProjectCard],
  templateUrl: './challenges.html',
  styleUrl: './challenges.css',
})
export class Challenges {
  private projectService = inject(ProjectService);
  projects = this.projectService.challengeProjects;
}
