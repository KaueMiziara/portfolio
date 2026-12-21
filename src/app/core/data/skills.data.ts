import { SkillGroup } from '../models/skill.model';

export const HIGHLIGHTED_SKILLS: string[] = ['Python', 'PyTorch', 'Qiskit', 'PennyLane', 'Julia'];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    name: 'Quantum Computing',
    skills: ['Qiskit', 'PennyLane', 'Yao.jl', 'Dimod', 'VQE', 'QAOA'],
  },
  {
    name: 'Machine Learning & Data',
    skills: [
      'Python',
      'R',
      'SQL',
      'PyTorch',
      'NumPy',
      'Pandas',
      'PostgreSQL',
      'Statistical Testing',
    ],
  },
  {
    name: 'Optimization',
    skills: ['JuMP', 'HiGHS', 'OR-Tools (CP-SAT)', 'QUBO', 'MILP', 'Simulated Annealing'],
  },
  {
    name: 'Scientific Computing',
    skills: ['Julia', 'C/C++', 'Linux', 'HPC', 'Monte Carlo Methods', 'Numerical Simulation'],
  },
  {
    name: 'Software',
    skills: ['Go', 'Rust', 'Java', 'Kotlin', 'C#', 'Docker', 'AWS / Azure'],
  },
];
