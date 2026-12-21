import { Component, input, signal } from '@angular/core';
import { Project } from '../../../core/models/project.model';

let nextId = 0;

@Component({
  selector: 'app-talk-item',
  templateUrl: './talk-item.html',
  styleUrl: './talk-item.css',
})
export class TalkItem {
  data = input.required<Project>();

  readonly panelId = `talk-item-${nextId++}`;
  isOpen = signal(false);

  toggle() {
    this.isOpen.update((v) => !v);
  }
}
