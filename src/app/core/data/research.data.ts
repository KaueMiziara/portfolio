import { Project } from '../models/project.model';

export const RESEARCH_DATA: Project<'R&D'>[] = [
  {
    id: 'qml-dementia-detection',
    title: 'Quantum Transfer Learning for Dementia Detection',
    type: 'R&D',
    status: 'Active',
    date: 'January 2026 - Present',
    tags: ['Qiskit', 'PyTorch', 'Hybrid QNN', 'Feature Maps', 'Medical Imaging'],
    summary:
      'Undergraduate research on how quantum feature maps affect hybrid quantum-classical models for dementia detection in MRI scans (OASIS-2), starting from a published model and using a statistical protocol built to tell real effects from seed noise.',
    details: `
      <p><strong>Scope:</strong> This undergraduate research project at UNESP, supervised by Dr. Felipe Mahlow (started in January 2026, officially registered in June 2026), studies how feature maps affect the performance and noise resilience of hybrid Quantum Transfer Learning models, starting from <em>"Quantum Transfer Learning to Boost Dementia Detection" (Bhowmik et al., 2025)</em>.</p>

      <p class="mt-2"><strong>Methodology:</strong> The model is a <strong>"Dressed Quantum Network"</strong>: a frozen classical CNN (LeNet) extracts features, a classical pre-net feeds them to a variational quantum circuit, and a classical post-net classifies. Because differences between configurations are of the order of the noise across seeds, configurations are selected on validation data only, with five patient-grouped cross-validation folds and a fixed 41-patient test cohort. Differences are judged with paired Wilcoxon tests (Holm-corrected) and patient-level bootstrap intervals. The paper's protocol does not describe a validation set separate from the test set. A classical control head with the same 6-dimensional bottleneck separates the effect of classical compression from the effect of the circuit.</p>

      <p class="mt-2"><strong>Findings so far:</strong></p>
      <ul class="list-disc list-inside mt-1">
        <li>The embedding as described in the paper does not depend on its inputs (it only changes global phases), so I fixed the embedding with a Hadamard layer and added tests that require a varying output and non-zero gradients from every circuit.</li>
        <li>The published gains have not been reproduced so far.</li>
        <li>A diagnostic at initialization showed the ZZ feature map is about 20 times more sensitive to its inputs than the angle embedding, while the scale of the weight gradients is the same, which rules out a barren plateau as the main explanation.</li>
        <li>PennyLane was used at first and then removed: its exact adjoint gradients do not exist on hardware, and Qiskit is needed anyway to run on IBM QPUs. With a stochastic gradient, Qiskit matched its accuracy.</li>
      </ul>

      <p class="mt-2"><strong>Roadmap:</strong> Six planned activities.</p>
      <ul class="list-disc list-inside mt-1">
        <li><strong>A1. Baseline reproduction (done):</strong> Data pipeline, the hybrid classical-quantum architecture with angle embedding, and first trainings on classical simulators to set reference metrics.</li>
        <li><strong>A2. Alternative feature maps (done):</strong> Angle, RX and ZZ feature maps, five variational blocks (with and without data re-uploading) and a trainability analysis from 4 to 10 qubits.</li>
        <li><strong>A3. Classical encoding optimization (in progress):</strong> Classical pre-processing of the order and weighting of the features fed to the circuit, alongside the revised evaluation protocol: a cross-validation pilot is running to measure the variance across seeds and folds, followed by a parameter study.</li>
        <li><strong>A4. Hardware execution (planned):</strong> Transpilation to the constraints of IBM hardware and execution of the variational models on real QPUs.</li>
        <li><strong>A5. Noise analysis and benchmarking (planned):</strong> Simulated noise models (depolarization, relaxation), error mitigation, and a statistical comparison between the baseline, the simulated models and the hardware runs.</li>
        <li><strong>A6. Scientific writing (planned):</strong> Final report and a paper for a conference or journal.</li>
      </ul>
    `,
    link: {
      text: 'View Repository',
      url: 'https://github.com/IC-QML-QTL-Dementia-Detection/dementia-boost',
    },
  },

  {
    id: 'hpc-galaxy-dynamics',
    title: 'HPC for Galaxy Dynamics Simulations',
    type: 'R&D',
    status: 'Completed',
    date: 'April 2022 - December 2022',
    tags: ['HPC', 'Linux', 'RAID', 'Python', 'Monte Carlo'],
    summary:
      'Undergraduate research at UNIVAP on the computing infrastructure of an astrophysics group focused on galaxy dynamics: administration of a Linux research cluster and its storage, plus a Monte Carlo training project.',
    details: `
      <p><strong>Context:</strong> My first undergraduate research position, in a group studying galaxy dynamics through simulations. The group depended on a reliable computing environment, so my part was the infrastructure that supported its research.</p>

      <p class="mt-2"><strong>What I did:</strong></p>
      <ul class="list-disc list-inside mt-1">
        <li><strong>Cluster administration:</strong> Administered a Linux (RHEL) research cluster with 1 TB of total RAM, used by PhD students, postdocs and professors.</li>
        <li><strong>Storage:</strong> Set up and maintained RAID storage and managed datasets in the terabyte range, with individual files above 10 TB.</li>
        <li><strong>Training project:</strong> Generated random particle distributions in Python (uniform in a cube, uniform in a sphere, and following a Plummer density profile) by Monte Carlo sampling, based on a published paper, visualized them in 3D, and compared the radial distribution against the analytic result derived by hand.</li>
      </ul>
    `,
  },
];
