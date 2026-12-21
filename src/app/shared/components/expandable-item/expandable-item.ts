import { Component, input, signal } from '@angular/core';
import { ProjectLink } from '../../../core/models/project.model';

export interface ExpandableEntry {
  title: string;
  status: string;
  summary: string;
  tags: string[];
  date?: string;
  venue?: string;
  authors?: string;
  details?: string;
  link?: ProjectLink;
}

let nextId = 0;

@Component({
  selector: 'app-expandable-item',
  templateUrl: './expandable-item.html',
  styleUrl: './expandable-item.css',
})
export class ExpandableItem {
  data = input.required<ExpandableEntry>();
  symbol = input.required<string>();

  readonly panelId = `expandable-item-${nextId++}`;
  isOpen = signal(false);

  toggle() {
    this.isOpen.update((v) => !v);
  }
}
