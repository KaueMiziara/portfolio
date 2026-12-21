import { Component, computed, inject } from '@angular/core';
import {
  ExpandableEntry,
  ExpandableItem,
} from '../../shared/components/expandable-item/expandable-item';
import { YearSection } from '../../shared/components/year-section/year-section';
import { Publication } from '../../core/models/community.model';
import { CommunityService } from '../../core/services/community.service';
import { ProjectService } from '../../core/services/project.service';
import { groupByYear } from '../../core/utils/group-by-year';

function toEntry(publication: Publication): ExpandableEntry {
  const { title, authors, venue, year, status, summary, abstract, keywords, doi } = publication;
  const url = publication.url ?? (doi && `https://doi.org/${doi}`);

  return {
    title,
    status,
    summary,
    venue,
    authors: authors.join(', '),
    date: String(year),
    tags: keywords,
    details: abstract,
    link: url ? { text: 'View Paper', url } : undefined,
  };
}

@Component({
  selector: 'app-community',
  imports: [ExpandableItem, YearSection],
  templateUrl: './community.html',
  styleUrl: './community.css',
})
export class Community {
  private projectService = inject(ProjectService);
  private communityService = inject(CommunityService);

  publicationYears = computed(() =>
    groupByYear(this.communityService.publications().map(toEntry)),
  );
  lectureYears = computed(() => groupByYear(this.projectService.lectureProjects()));
  eventYears = computed(() => groupByYear(this.communityService.events()));
  articleYears = computed(() => groupByYear(this.communityService.articles()));
}
