import { Routes } from '@angular/router';
import { About } from './features/about/about';

export const routes: Routes = [
  { path: '', component: About },
  {
    path: 'research',
    async loadComponent() {
      return import('./features/research/research').then((m) => m.Research);
    },
  },
  {
    path: 'projects',
    async loadComponent() {
      return import('./features/projects/projects').then((m) => m.Projects);
    },
  },
  {
    path: 'challenges',
    async loadComponent() {
      return import('./features/challenges/challenges').then((m) => m.Challenges);
    },
  },
  { path: 'competitions', redirectTo: 'challenges' },
  {
    path: 'community',
    async loadComponent() {
      return import('./features/community/community').then((m) => m.Community);
    },
  },
  {
    path: '404',
    async loadComponent() {
      return import('./features/not-found/not-found').then((m) => m.NotFound);
    },
  },
  {
    path: '**',
    async loadComponent() {
      return import('./features/not-found/not-found').then((m) => m.NotFound);
    },
  },
];
