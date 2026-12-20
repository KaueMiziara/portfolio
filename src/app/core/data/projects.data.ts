import { Project } from '../models/project.model';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'vqe-portfolio-optimization',
    title: 'Quantum Portfolio Optimization',
    type: 'Project',
    status: 'Active',
    date: 'Apr 2024 - Present',
    tags: ['Qiskit', 'VQE', 'QUBO', 'Dimod', 'Finance'],
    summary:
      'Portfolio selection on ten stocks from the Brazilian stock exchange (B3), formulated as a QUBO and solved with VQE, to be benchmarked against a brute-force classical baseline. Started in 2024, paused in 2025 and resumed in November 2026.',
    details: `
    <p><strong>Scope:</strong> This project investigates whether a NISQ-era variational algorithm can be applied to portfolio selection. It uses five years of historical prices for ten assets of the IBOVESPA index.</p>

    <p class="mt-2"><strong>Implementation:</strong></p>
    <ul class="list-disc list-inside mt-1">
      <li><strong>Data pipeline:</strong> Classical pre-processing of asset returns and covariance matrices using Python (pandas and NumPy).</li>
      <li><strong>Classical baseline:</strong> Brute-force search over portfolios using the Markowitz mean-variance and Sharpe criteria.</li>
      <li><strong>Quantum formulation:</strong> A QUBO model built with dimod, using unbalanced penalization for the constraint, then mapped to an Ising Hamiltonian.</li>
      <li><strong>Execution:</strong> VQE implemented in Qiskit.</li>
    </ul>

    <p class="mt-2"><strong>Current state:</strong> The VQE model uses only the expected returns so far, so it is not yet comparable with the Markowitz baseline, and adding the risk term is the next step. No VQE result matches the brute-force optimum yet.</p>
    `,
    // link: private repository.
  },

  {
    id: 'hp-protein-folding',
    title: 'Quantum Optimization for Protein Folding',
    type: 'Project',
    status: 'Completed',
    date: 'October 2026',
    tags: ['QAOA', 'Qiskit', 'Optimization', 'CVaR', 'Protein Folding'],
    summary:
      'QAOA and CVaR-QAOA applied to folding 6-residue protein fragments in the hydrophobic-polar (HP) lattice model, compared with classical baselines and checked against the exact optimum. Developed for the Qollab hackathon, an event sponsored by IonQ.',
    details: `
    <p><strong>Full title:</strong> <em>Quantum Combinatorial Optimization for the Protein Folding Problem using Hydrophobic-Polar Model</em>.</p>

    <p class="mt-2"><strong>Question:</strong> Which QAOA variants find the native fold of a toy protein built from a real fragment, how does success change with circuit depth and objective, and how much of it survives noise?</p>

    <p class="mt-2"><strong>Scope:</strong> Folding in the HP model: a chain of hydrophobic (H) and polar (P) residues placed on a 2D lattice without self-overlap, where each non-bonded H-H contact lowers the energy by 1. Finding the minimum-energy fold is NP-hard. Our instances are two 6-residue fragments of real proteins (ubiquitin and crambin), with 8 qubits each, small enough to simulate exactly. This is a toy model, not a structure predictor.</p>

    <p class="mt-2"><strong>Implementation:</strong></p>
    <ul class="list-disc list-inside mt-1">
      <li><strong>Encoding:</strong> Two bits per bond direction, and the fold energy as a diagonal cost over all bitstrings, with a penalty for overlaps. The cost was expanded into Pauli-Z strings (fast Walsh-Hadamard transform) for Qiskit's <code>QAOAAnsatz</code>.</li>
      <li><strong>Algorithms:</strong> QAOA (depth 1 to 3) and CVaR-QAOA (three tail fractions), trained with COBYLA and random restarts, against random sampling, simulated annealing and an exact brute-force ground truth.</li>
      <li><strong>Noise:</strong> The trained circuits were measured on a depolarizing-noise simulator with gate and readout errors, and run on a backend in a single job.</li>
    </ul>

    <p class="mt-2"><strong>Results:</strong></p>
    <ul class="list-disc list-inside mt-1">
      <li>CVaR-QAOA was the best quantum variant: on the ubiquitin fragment it reached a ground-state probability of 0.25, against 0.045 for random sampling, while plain QAOA stayed near 0.1.</li>
      <li>No quantum variant matched simulated annealing, and we claim no quantum advantage.</li>
      <li>Noise lowered the success rate, and at a 1% two-qubit error the output was close to random sampling.</li>
    </ul>

    <p class="mt-2"><strong>Limits:</strong> Everything was simulated, at toy scale (8 qubits), with two fragments and 5 seeds per row, so small differences are not significant.</p>
    `,
    link: { text: 'View Repository', url: 'https://github.com/JK-Quantum/hp-fold' },
  },

  {
    id: 'ar-topography-sandbox',
    title: 'AR Topographic Sandbox',
    type: 'Project',
    status: 'Completed',
    date: '2022',
    tags: ['Augmented Reality', 'Simulation', 'Kinect', 'Linux'],
    summary:
      'Installation, calibration and configuration of augmented reality sandboxes for a project with Cemaden, Brazil\u2019s national center for natural disaster monitoring: a Kinect depth sensor scans the sand and a projector overlays a live topographic simulation, tuned to run on a low-end GPU.',
    details: `
    <p><strong>Context:</strong> A project alongside Cemaden (National Center for Monitoring and Early Warning of Natural Disasters), built to help visualize environmental risks. It was part of my undergraduate research at UNIVAP. The project produced two sandboxes: one stays at the UNIVAP Astronomical Observatory and the other was donated to a school where Cemaden researchers taught.</p>

    <p class="mt-2"><strong>What I did:</strong></p>
    <ul class="list-disc list-inside mt-1">
      <li><strong>Hardware and software:</strong> Installed the hardware (Xbox Kinect and a GPU) and configured the simulation software that turns the sand's shape into a real-time topographic map.</li>
      <li><strong>Water simulation:</strong> Tuned parameters of the existing virtual water simulation so it ran better.</li>
      <li><strong>Calibration:</strong> Calibrated the alignment between the projector and the depth sensor so the overlay matches the sand, and tuned the software to run on a low-end GPU.</li>
    </ul>
    `,
  },
];
