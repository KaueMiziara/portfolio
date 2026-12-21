import { Component, computed, inject } from '@angular/core';
import { TalkItem } from '../../shared/components/talk-item/talk-item';
import { YearSection } from '../../shared/components/year-section/year-section';
import { CommunityService } from '../../core/services/community.service';
import { ProjectService } from '../../core/services/project.service';
import { groupByYear } from '../../core/utils/group-by-year';

@Component({
  selector: 'app-community',
  imports: [TalkItem, YearSection],
  templateUrl: './community.html',
  styleUrl: './community.css',
})
export class Community {
  private projectService = inject(ProjectService);
  private communityService = inject(CommunityService);

  lectureYears = computed(() => groupByYear(this.projectService.lectureProjects()));
  eventYears = computed(() => groupByYear(this.communityService.events()));
  articleYears = computed(() => groupByYear(this.communityService.articles()));
}
