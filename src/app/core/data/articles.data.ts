import { Article } from '../models/community.model';

export const ARTICLES_DATA: Article[] = [
  {
    title: 'Bloch Sphere: Qubit Visualization',
    platform: 'Dev.to',
    readTime: '3 min read',
    date: 'March 2025',
    summary:
      'Visualizing the state of a qubit on the Bloch sphere. English version of an article first published in Portuguese on Medium in April 2024.',
    url: 'https://dev.to/kauemiziara/bloch-sphere-qubit-visualization-4869',
  },
  {
    title: 'Eight Trees Problem (2)',
    platform: 'Medium',
    readTime: '13 min read',
    date: 'May 2024',
    summary: 'Part 2: the same quantum computing course challenge, solved using Qiskit.',
    url: 'https://medium.com/@kauemiziara/eight-trees-problem-2-c74764013cc6',
  },
  {
    title: 'Eight Trees Problem (1)',
    platform: 'Medium',
    readTime: '4 min read',
    date: 'April 2024',
    summary:
      'Part 1: a challenge set by my quantum computing professor, presenting the problem and a solution in Haskell.',
    url: 'https://medium.com/@kauemiziara/eight-trees-problem-1-46a74c27b81a',
  },
];
