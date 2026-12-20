import { Project } from '../models/project.model';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'qamp-qiskit-jl-observables',
    title: 'Observables for Qiskit.jl',
    type: 'Project',
    status: 'Active',
    date: 'Nov 2026 - Present',
    tags: ['Julia', 'Qiskit.jl', 'Open Source', 'Observables', 'QAMP'],
    summary:
      'Open-source work to bring observables and expectation values to Qiskit.jl, the Julia interface to Qiskit, as a mentee of the Qiskit Advocate Mentorship Program (QAMP) 2026.',
    details: `
    <p><strong>The gap:</strong> In Julia, <a href="https://github.com/Qiskit/Qiskit.jl" target="_blank" rel="noopener noreferrer" class="underline">Qiskit.jl</a> can already build and transpile circuits, and sampling on IBM hardware works through QiskitIBMRuntime.jl. There is no interface for writing a Hamiltonian as an observable, so expectation values require processing bitstrings by hand. Without them, variational algorithms and energy estimates are out of reach.</p>

    <p class="mt-2"><strong>Approach:</strong> Observables already exist in Qiskit's C API, but using them from Julia means calling C directly and managing raw pointers. The goal is an idiomatic interface, one that plugs into the functions Julia users already know through multiple dispatch. Every stage starts with a design sketch in a GitHub issue, which is discussed and agreed with the mentors before it lands as a small pull request.</p>

    <p class="mt-2"><strong>Plan:</strong></p>
    <ul class="list-disc list-inside mt-1">
      <li><strong>Observables (first milestone):</strong> Construct from Pauli labels, inspect and display, then arithmetic (<a href="https://github.com/Qiskit/Qiskit.jl/issues/7" target="_blank" rel="noopener noreferrer" class="underline">Qiskit.jl #7</a>).</li>
      <li><strong>Layouts:</strong> Apply a transpiled circuit's layout to an observable (Qiskit.jl #69).</li>
      <li><strong>Estimator:</strong> Estimator primitive support for IBM hardware, in QiskitIBMRuntime.jl (#15).</li>
      <li><strong>Tutorial:</strong> Expectation values of a Hamiltonian, run on IBM hardware.</li>
    </ul>

    <p class="mt-2"><strong>Progress so far:</strong> A prototype was reviewed and the design for adding terms to an observable is agreed: one function with two methods. The core method takes bit terms, validates and sorts the indices, converts them to 0-based and calls the C API. A convenience method takes a Pauli string, converts it and calls the core. Next is opening the pull request for it, then inspection of observables. I work on this with another mentee.</p>
    `,
    link: { text: 'View Design Issue', url: 'https://github.com/Qiskit/Qiskit.jl/issues/7' },
  },

  {
    id: 'confectionery-planning-system',
    title: 'Purchasing and Production Planner for a Confectionery',
    type: 'Project',
    status: 'Active',
    date: 'October 2026 - Present',
    tags: ['MILP', 'Constraint Programming', 'Optimization', 'OR-Tools CP-SAT', 'HiGHS', 'Python'],
    summary:
      'Decision-support system for a fine-confectionery business that proposes what to buy and what to produce, when and by whom, from orders, recipes and stock. A MILP plans the purchases and a CP-SAT model schedules the production, with an independent plan verifier. Freelance project, in the design and formulation phase.',
    details: `
    <p><strong>Problem:</strong> A made-to-order confectionery has to match what was sold with what is in stock and in production in the week of each event. Buying too much wastes perishable ingredients, and buying too little or too late breaks deadlines, while the same few people are needed for production, deliveries, tastings and shopping trips. The first version of this project was a registry (recipes, stock, sales). It was reframed as a decision system that proposes plans, with the registry as its data source.</p>

    <p class="mt-2"><strong>Approach:</strong></p>
    <ul class="list-disc list-inside mt-1 ml-1 space-y-1 opacity-90">
      <li><strong>Purchasing:</strong> A mixed-integer program (HiGHS) for multi-item lot sizing, with shelf life per stock lot and after opening, a choice between suppliers' offers and package sizes, shared fixed costs per shopping trip or online order, storage capacity and safety stock.</li>
      <li><strong>Production:</strong> A constraint programming schedule (OR-Tools CP-SAT) with optional batches, people and locations, active and passive step phases, minimum and maximum lags between steps, fixed commitments, and a choice between refrigerating and freezing intermediates.</li>
      <li><strong>Integration:</strong> The two models run in sequence with feedback, and a single combined model is kept as a comparison to measure what the decomposition costs.</li>
      <li><strong>Objectives:</strong> Lexicographic in three levels (rule violations, cost in currency, working-day quality) with tolerances between levels. There is always a plan: rules that may be broken at a cost become penalties and the violations are shown explicitly.</li>
      <li><strong>Human in the loop:</strong> The planner proposes, a person accepts. Manual edits are kept fixed, changes against the current plan are penalized more the closer they are to the present, and 2 to 3 alternative plans can be compared.</li>
    </ul>

    <p class="mt-2"><strong>Design principles:</strong> Fixed model, instance as data: hiring someone, a vacation, a new product or a new supplier is a data edit, with nothing specific to one business in the code. Every plan goes through a verifier written independently of the model, and quality is measured in a simulator of the rolling plan-execute-recalibrate cycle, against baseline policies. Durations and yields are meant to be estimated from usage with Bayesian models.</p>

    <p class="mt-2"><strong>Current state:</strong> Requirements, domain model and both formulations are written, and are being adapted to the client's operation. The next steps are the verifier and a synthetic instance generator, so the models can be built and tested before real data. No solver results yet.</p>
    `,
    // link: private client project.
  },

  {
    id: 'vqe-portfolio-optimization',
    title: 'Quantum Portfolio Optimization',
    type: 'Project',
    status: 'On-hold',
    date: 'Apr 2024 - Dec 2026',
    tags: ['Qiskit', 'VQE', 'QUBO', 'Dimod', 'Finance'],
    summary:
      'Portfolio selection on ten stocks from the Brazilian stock exchange (B3), formulated as a QUBO and solved with VQE, to be benchmarked against a brute-force classical baseline.',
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
    id: 'state-estimation-proximity-alerts',
    title: 'State Estimation for Machine Proximity Alerts',
    type: 'Project',
    status: 'Completed',
    date: 'April 2026 - October 2026',
    tags: [
      'Kalman Filtering',
      'State Estimation',
      'Simulation',
      'Uncertainty Quantification',
      'Monte Carlo',
      'Python',
    ],
    summary:
      "Simulator and extended Kalman filter that estimate where two forestry machines are when tree canopy degrades satellite positioning, and raise a graded alarm when they come within 100 m. Built around a forestry machinery manufacturer's operational-safety challenge, entirely in simulation, with a statistical audit of where the filter's own uncertainty can and cannot be trusted.",
    details: `
    <p><strong>Problem:</strong> Warn the operators of two heavy forestry machines when they are less than 100 m apart, even though the satellite signal that gives their positions is degraded by the canopy, with errors of tens of meters. A fixed threshold on raw positions either misses real approaches or raises false alarms in a band as wide as the sensor error. The project came from a forestry machinery manufacturer's challenge, and there was no affiliation with the company nor any review of the work by it.</p>

    <p class="mt-2"><strong>Approach:</strong> Rather than call for better, costlier sensors, the work gets more out of the ones the machines already carry, by modeling how the signal degrades and how uncertain each estimate is. It followed a theory-first order: state the model and its assumptions, derive the results, write tests from them, and only then write the code and run experiments.</p>

    <p class="mt-2"><strong>Implementation:</strong></p>
    <ul class="list-disc list-inside mt-1 ml-1 space-y-1 opacity-90">
      <li><strong>Model:</strong> Each machine is a unicycle with state (x, y, heading, speed), integrated at 50 Hz. Observability was proved (position alone loses heading when the machine stops) and then checked numerically.</li>
      <li><strong>Filter:</strong> A four-state extended Kalman filter per machine, with analytic Jacobians checked against finite differences, angle wrapping and the Joseph-form covariance update.</li>
      <li><strong>Canopy:</strong> Georeferenced canopy polygons inflate the declared measurement covariance, so the filter distrusts the satellite fix without any switching logic, plus time-correlated multipath modeled as a Gauss-Markov process.</li>
      <li><strong>Decision:</strong> The uncertainty of the estimated distance is propagated with the delta method, a conservative bound (distance minus 2 sigma) is tested against the threshold, and a three-level alarm with hysteresis reacts to it.</li>
      <li><strong>Code and simulation:</strong> Fixed-step simulator with a human-operated machine, telemetry pipeline (ring buffer, streaming metrics, JSON Lines) and live dashboard. The test suite has 390 tests (more test code than domain code), with static typing and linting enforced before every commit.</li>
    </ul>

    <p class="mt-2"><strong>Results (200 seeded runs, 600,000 steps):</strong></p>
    <ul class="list-disc list-inside mt-1 ml-1 space-y-1 opacity-90">
      <li>No step with the machines closer than 100 m went without a critical alarm, against 40% missed when the same threshold is applied to raw satellite positions.</li>
      <li>Error in the estimated distance fell from 20 m to 1.6 m, and the filter's gain under canopy decayed as predicted by theory, at a fitted rate between the two analytical limits.</li>
      <li>Hysteresis only matters on a noisy signal: the alarm toggled about 400 times per minute on raw positions, against exactly 4 transitions per run on the filter's output.</li>
    </ul>

    <p class="mt-2"><strong>What the audit found:</strong></p>
    <ul class="list-disc list-inside mt-1 ml-1 space-y-1 opacity-90">
      <li>The filter is statistically consistent in open sky but overconfident under canopy, and most of all in the first seconds after leaving it, because the time-correlated error is not in its noise model. The conservative bound was violated in about 11% of steps under canopy, against a 2.3% theoretical ceiling, and the alarm still held because of the geometry of the scenario.</li>
      <li>A causal test confirmed the explanation: declaring the residual bias variance to the filter cut the error-consistency statistic (NEES) by a factor of 15. The full fix, estimating the bias as a state, is left as future work.</li>
      <li>Comparing theory against code found several defects the tests had missed. Process and measurement noise shared one random seed in the 1D baseline, which inflated its error reduction from 96% to 98%. A Jacobian term was missing, and a built-in consistency indicator was measuring the wrong quantity.</li>
    </ul>

    <p class="mt-2"><strong>Limits:</strong> All sensors are synthetic, with a single two-machine scenario, rectangular canopy regions and parameters chosen by inspection, so the results describe the method and are no prediction for real hardware. A simulated LoRa signal-strength channel was modeled and characterized, but not fused into the filter; the Cramér-Rao bound shows that fusing it would help by at most a factor of 1.4.</p>
    `,
    // link: private repository for now.
  },

  {
    id: 'qml-mnist-benchmark',
    title: 'Hybrid QML Framework Benchmark',
    type: 'Project',
    status: 'On-hold',
    date: 'January 2026',
    tags: ['PyTorch', 'PennyLane', 'Qiskit', 'Hybrid QNN', 'Benchmarking'],
    summary:
      'Benchmark of PennyLane and Qiskit as backbones of the same hybrid quantum-classical PyTorch classifier, against a classical baseline. Simulation phase finished; hardware execution on hold.',
    details: `
    <p><strong>Goal:</strong> Compare how two QML frameworks integrate with PyTorch, looking at the computational cost of simulating quantum circuits on classical hardware as well as accuracy.</p>

    <p class="mt-2"><strong>Implementation:</strong></p>
    <ul class="list-disc list-inside mt-1">
      <li><strong>Task:</strong> Binary classification of MNIST digits 0 and 1, resized to 4x4 pixels.</li>
      <li><strong>Architecture:</strong> A classical pre-net compresses the 16 pixels into 4 features, a swappable backbone processes them, and a classical post-net outputs the class probability. The backbone is injected, so the data pipeline stays the same across models.</li>
      <li><strong>Backbones:</strong> A linear layer as classical baseline; PennyLane (angle embedding with strongly entangling layers); Qiskit (RX encoding with an EfficientSU2 ansatz and circular entanglement, using the Estimator).</li>
    </ul>

    <p class="mt-2"><strong>Results (simulation, CPU):</strong></p>
    <ul class="list-disc list-inside mt-1">
      <li>All three models reached about 99% accuracy. This task is easy, so it validates that gradients flow through the quantum layers, not that quantum models perform better.</li>
      <li>Training time differed by orders of magnitude: about 30 seconds for the baseline, 5 minutes for PennyLane and 4.4 hours for Qiskit.</li>
      <li>The gap comes from the gradient method. PennyLane used adjoint differentiation, which only works on a simulator, while Qiskit used the parameter-shift rule, which also works on real hardware but needs two circuit evaluations per parameter at every step.</li>
    </ul>

    <p class="mt-2"><strong>Status:</strong> The next phase is deploying the trained models on IBM quantum hardware to measure noise resilience and real runtime.</p>
    `,
    link: { text: 'View Repository', url: 'https://github.com/KaueMiziara/qml-qtl-pytorch-mnist' },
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
