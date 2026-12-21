import { Article } from '../models/community.model';

export const ARTICLES_DATA: Article[] = [
  {
    title: 'State Estimation for Machine Proximity Alerts',
    platform: 'LinkedIn',
    readTime: '2 min read',
    date: 'December 2026',
    summary:
      'Post on a simulated proximity alert for two forestry machines built around an extended Kalman filter, and on the audit that found the filter overconfident under canopy.',
    url: 'https://www.linkedin.com/posts/kauemiziara_kalmanfilter-stateestimation-simulation-ugcPost-7540526565382627329-fi7s/',
  },
  {
    title: 'Building a framework-agnostic simulation for the Hubbard Dimer',
    platform: 'LinkedIn',
    readTime: '2 min read',
    date: 'July 2026',
    summary:
      'First phase of a study comparing exact diagonalization, lattice DFT and VQE on the Hubbard dimer, structured so the physics code stays separate from the numerical backends.',
    url: 'https://www.linkedin.com/posts/kauemiziara_quantumcomputing-softwarearchitecture-computationalphysics-ugcPost-7485468394318712834-n9Sb/',
  },
  {
    title: 'Benchmarking Quantum Machine Learning',
    platform: 'LinkedIn',
    readTime: '2 min read',
    date: 'January 2026',
    summary:
      'An early, unoptimized benchmark of a hybrid classical-quantum network on a two-class MNIST subset, with classical, PennyLane and Qiskit backbones compared on accuracy and training cost.',
    url: 'https://www.linkedin.com/posts/kauemiziara_quantumcomputing-quantummachinelearning-qiskit-ugcPost-7422309486952046593-jMbB/',
  },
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
