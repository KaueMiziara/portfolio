import { Project } from '../models/project.model';

export const COMPETITIONS_DATA: Project[] = [
  {
    id: 'quantum-quipu-mining',
    title: 'Mining Logistics - Quantum Quipu',
    type: 'Competition',
    status: 'Winner',
    date: 'December 2025',
    tags: ['Qiskit', 'VQE', 'Optimization', 'QUBO', 'Logistics'],
    summary:
      '3rd place. Fleet routing for an open-pit mine, formulated as a TSP/QUBO and solved with VQE in Qiskit on a 4-location example (16 qubits), for the Quantum Quipu hackathon.',
    details: `
      <p><strong>Challenge:</strong> Route a mining fleet to minimize fuel consumption in a realistic open-pit environment, governed by Euclidean geometry and changing road conditions.</p>

      <p class="mt-2"><strong>Modeling & Formulation:</strong></p>
      <ul class="list-disc list-inside mt-1 ml-1 space-y-1 opacity-90">
        <li>The challenge gave no coordinate data, so I generated <i>N</i> random nodes on a 2D plane and used Euclidean distances. Random edge weights would often violate the <em>triangle inequality</em>, which no physical road network does.</li>
        <li>Simulated blocked roads (landslides, maintenance) with infinite-distance penalty weights (<i>d<sub>ij</sub> = &infin;</i>), coded as a very large finite value.</li>
        <li>Encoded the <strong>Traveling Salesperson Problem (TSP)</strong> as a QUBO with binary variables <i>x<sub>i,t</sub></i> (location <i>i</i> visited at step <i>t</i>): <i>N</i><sup>2</sup> qubits, constraints for one location per step and one visit per location, a cyclic distance cost, and a penalty weight computed from the distance matrix.</li>
      </ul>

      <p class="mt-2"><strong>Quantum Execution:</strong></p>
      <ul class="list-disc list-inside mt-1 ml-1 space-y-1 opacity-90">
        <li>Example instance: 4 locations, 2 blocked roads, 16 qubits.</li>
        <li>Ran <strong>VQE</strong> with Qiskit's <code>StatevectorEstimator</code> (noiseless simulation) and the <strong>RealAmplitudes</strong> ansatz, a low-depth, hardware-efficient choice with 32 parameters.</li>
        <li>Optimized the parameters with <strong>COBYLA</strong> (500 evaluations), and the most probable bitstring (52% of the probability) decoded to the optimal cyclic route.</li>
      </ul>
    `,
    link: {
      text: 'View Notebook (Spanish)',
      url: 'https://github.com/KaueMiziara/SEPCC25hackathon/blob/main/cepcc25.ipynb',
    },
  },

  {
    id: 'ufabc-qff-hackathon',
    title: 'BB84 Protocol - Qiskit Fall Fest',
    type: 'Competition',
    status: 'Winner',
    date: 'November 2025',
    tags: ['Qiskit', 'BB84', 'QKD', 'Cryptography', 'Education'],
    summary:
      '1st place. A didactic Qiskit demonstration of the BB84 quantum key distribution protocol, built for the Qiskit Fall Fest hackathon at UFABC.',
    details: `
      <p><strong>Challenge:</strong> At the Qiskit Fall Fest hackathon (UFABC edition), teams had to explain a quantum computing concept in a didactic and accessible way.</p>

      <p class="mt-2"><strong>Approach:</strong> Since quantum mechanics underpins modern key-distribution security, the team chose the <strong>BB84 Quantum Key Distribution</strong> protocol.</p>

      <p class="mt-2"><strong>Implementation:</strong> A notebook, written by the team members, that:</p>
      <ul class="list-disc list-inside mt-1 ml-1 space-y-1 opacity-90">
        <li>Introduces fundamental concepts such as <em>superposition</em>.</li>
        <li>Explains why symmetric cryptography needs a secure way to share keys.</li>
        <li>Simulates the full protocol step by step in <strong>Qiskit</strong>, showing how measurement disturbance reveals an eavesdropper.</li>
      </ul>
    `,
    link: {
      text: 'View Notebook (Portuguese)',
      url: 'https://github.com/KaueMiziara/gjk-fallfest-ufabc-2025/blob/main/bb84.ipynb',
    },
  },

  {
    id: 'qgss-2025',
    title: 'Qiskit Global Summer School 2025',
    type: 'Project',
    status: 'Completed',
    date: 'July 2025',
    tags: ['Qiskit', 'QAOA', 'SQD', 'Error Correction'],
    summary:
      "Completed the 2025 school, 'The Past, Present, and Future of Quantum Computing', including all four labs, and earned the Quantum Excellence badge.",
    details: `
      <p><strong>Curriculum Overview:</strong> Two weeks of lectures and labs, held in honor of the International Year of Quantum Science and Technology, from foundational experiments to error correction, with hands-on practice using Qiskit primitives.</p>

      <p class="mt-2"><strong>Labs:</strong></p>
      <ul class="list-disc list-inside mt-1 ml-1 space-y-1 opacity-90">
        <li><strong>Lab 1:</strong> <em>Recreating famous experiments:</em> Simulated classic quantum mechanics experiments in Qiskit.</li>
        <li><strong>Lab 2:</strong> <em>Cutting through the noise:</em> Solved a noisy Max-Cut problem using QAOA and error mitigation.</li>
        <li><strong>Lab 3:</strong> <em>Chemistry Hamiltonian with SQD:</em> Used sample-based quantum diagonalization (SQD) with error mitigation on noisy quantum chemistry simulations.</li>
        <li><strong>Lab 4:</strong> <em>Quantum Error Correction:</em> Explored error-correcting codes, from the 3-qubit bit-flip code to toric codes.</li>
      </ul>
    `,
    link: {
      text: 'View Badge',
      url: 'https://www.credly.com/badges/39f59d10-443d-4a1e-b7e6-61ee93d6d35b/public_url',
    },
  },

  {
    id: 'qgss-2024',
    title: 'Qiskit Global Summer School 2024',
    type: 'Project',
    status: 'Completed',
    date: 'July 2024',
    tags: ['Qiskit 1.0', 'Error Mitigation', 'Quantum Utility', 'Transpilation'],
    summary:
      "Completed the 2024 school, 'The Path to Utility', including all four labs, and earned the Quantum Excellence badge.",
    details: `
      <p><strong>Curriculum Overview:</strong> Two weeks of lectures and labs on getting reliable expectation values from noisy hardware (100+ qubits) without full error correction, using Qiskit 1.0.</p>

      <p class="mt-2"><strong>Labs:</strong></p>
      <ul class="list-disc list-inside mt-1 ml-1 space-y-1 opacity-90">
        <li><strong>Lab 1:</strong> <em>Transpilation & Optimization:</em> Applied transpilation techniques to optimize a quantum circuit.</li>
        <li><strong>Lab 2:</strong> <em>Utility-Scale Layer Fidelity:</em> Used layer-fidelity metrics to analyse error rates.</li>
        <li><strong>Lab 3:</strong> <em>Error Mitigation (ZNE):</em> Worked through error suppression and mitigation methods, including zero-noise extrapolation.</li>
        <li><strong>Lab 4:</strong> <em>Simulating Nature:</em> Applied error mitigation and optimization techniques to simulate the dynamics of a Heisenberg spin chain.</li>
      </ul>
    `,
    link: {
      text: 'View Badge',
      url: 'https://www.credly.com/badges/49db5943-e4ac-4203-8c0a-528be1d300a3/public_url',
    },
  },

  {
    id: 'ibm-quantum-challenge-2024',
    title: 'IBM Quantum Challenge 2024',
    type: 'Project',
    status: 'Completed',
    date: 'June 2024',
    tags: ['Qiskit', 'VQE', 'Transpilation', 'Circuit Knitting'],
    summary:
      'Completed all labs and earned the Achievement badge. Hands-on Qiskit 1.0 work on VQE, transpilation, circuit knitting, Qiskit Serverless and the AI transpiler.',
    details: `
      <p><strong>The Challenge:</strong> IBM's annual online coding challenge. The 2024 edition focused on the Qiskit 1.0 SDK and on working toward utility-scale experiments, without requiring hardware.</p>

      <p class="mt-2"><strong>Labs:</strong></p>
      <ul class="list-disc list-inside mt-1 ml-1 space-y-1 opacity-90">
        <li><strong>Lab 0:</strong> <em>First Steps:</em> Set up Qiskit 1.0 and ran a first circuit.</li>
        <li><strong>Lab 1:</strong> <em>Introduction to Qiskit 1.0:</em> Worked with quantum states and the new primitives, including a VQE example.</li>
        <li><strong>Lab 2:</strong> <em>The Transpiler:</em> Optimized circuits for hardware with the Qiskit transpiler.</li>
        <li><strong>Lab 3.1:</strong> <em>Circuit Knitting:</em> Split large circuits into smaller fragments that fit limited hardware connectivity.</li>
        <li><strong>Lab 3.2:</strong> <em>Qiskit Serverless:</em> Revisited the VQE example with transpilation, with optional hardware execution.</li>
        <li><strong>Lab 3.3:</strong> <em>AI Transpiler:</em> Tried IBM's AI-powered transpilation passes.</li>
      </ul>
    `,
    link: {
      text: 'View Badge',
      url: 'https://www.credly.com/badges/c55ba84a-dd51-4814-921d-5b42bd6b6451/public_url',
    },
  },
];
