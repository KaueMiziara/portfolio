import { Component, input, linkedSignal } from '@angular/core';

let nextId = 0;

@Component({
  selector: 'app-year-section',
  templateUrl: './year-section.html',
})
export class YearSection {
  year = input.required<string>();
  count = input.required<number>();
  startOpen = input(false);

  readonly panelId = `year-section-${nextId++}`;
  isOpen = linkedSignal(() => this.startOpen());

  toggle() {
    this.isOpen.update((v) => !v);
  }
}
