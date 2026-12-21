import { Routes } from '@angular/router';
import { PERSON } from './core/data/person.data';
import { About } from './features/about/about';

export const routes: Routes = [
  {
    path: '',
    title: 'Kauê Miziara | Quantum Software Developer',
    data: {
      description:
        'Quantum Software Developer working on variational algorithms and hybrid quantum-classical models. Skills, certifications, languages and education.',
      structuredData: PERSON,
    },
    component: About,
  },
  {
    path: 'research',
    title: 'Research & Development | Kauê Miziara',
    data: {
      description:
        'Undergraduate research on quantum transfer learning for dementia detection in MRI scans, and on HPC for galaxy dynamics simulations.',
    },
    async loadComponent() {
      return import('./features/research/research').then((m) => m.Research);
    },
  },
  {
    path: 'projects',
    title: 'Projects | Kauê Miziara',
    data: {
      description:
        'Projects in quantum software, optimization and state estimation, including observables for Qiskit.jl, a production planner and portfolio selection with VQE.',
    },
    async loadComponent() {
      return import('./features/projects/projects').then((m) => m.Projects);
    },
  },
  {
    path: 'challenges',
    title: 'Challenges | Kauê Miziara',
    data: {
      description:
        'Quantum computing hackathons, labs and competitions, including protein folding with QAOA, mining logistics with VQE and the BB84 protocol.',
    },
    async loadComponent() {
      return import('./features/challenges/challenges').then((m) => m.Challenges);
    },
  },
  { path: 'competitions', redirectTo: 'challenges' },
  {
    path: 'community',
    title: 'Events & Community | Kauê Miziara',
    data: {
      description:
        'Talks, mentorship, articles and events, mostly on quantum computing, with slides and links to the articles.',
    },
    async loadComponent() {
      return import('./features/community/community').then((m) => m.Community);
    },
  },
  {
    path: '404',
    title: 'Page not found | Kauê Miziara',
    async loadComponent() {
      return import('./features/not-found/not-found').then((m) => m.NotFound);
    },
  },
  {
    path: '**',
    title: 'Page not found | Kauê Miziara',
    async loadComponent() {
      return import('./features/not-found/not-found').then((m) => m.NotFound);
    },
  },
];
