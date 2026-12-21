import { Project } from '../models/project.model';

export const LECTURES_DATA: Project<'Lecture'>[] = [
  {
    id: 'capstone-defense-panel',
    title: 'Capstone Defense Panel',
    type: 'Lecture',
    status: 'Panel',
    date: 'December 2026',
    tags: ['Evaluation', 'High School', 'Capstone'],
    summary:
      'External evaluator on the capstone project defense panel at the Nancy de Oliveira Fidalgo State School, a technical high school.',
    details: `<p>Invited as a subject-matter expert to evaluate and grade the final capstone projects of technical high school students.</p>`,
  },
  {
    id: 'qamp-checkpoint',
    title: 'QAMP 2026 Checkpoint Presentation',
    type: 'Lecture',
    status: 'Presentation',
    date: 'December 2026',
    tags: ['QAMP', 'Qiskit.jl', 'Julia', 'Open Source'],
    summary:
      'First checkpoint presentation of my 2026 Qiskit Advocate Mentorship Program project: observables and expectation values for Qiskit.jl.',
    details: `<p>The project adds Julia support for observables and expectation values to Qiskit.jl: a Julia interface to Qiskit's <code>SparseObservable</code>, then Estimator support in QiskitIBMRuntime.jl.</p>`,
    link: { text: 'View Slides', url: '/slides/qamp-2026-checkpoint-1.pdf' },
  },
  {
    id: 'qff-albania-core-algorithms',
    title: 'Core Quantum Algorithms and a Path to Cryptography',
    type: 'Lecture',
    status: 'Lecture',
    date: 'November 2026',
    tags: ['Teaching', 'Qiskit', 'Algorithms', 'Cryptography'],
    summary:
      'Lecture and hands-on lab session on core quantum algorithms and their link to cryptography, given for the Qiskit Fall Fest organized by AI Albania.',
    details: `<p>A lecture followed by a guided Qiskit lab session, given as part of the Qiskit Fall Fest organized by AI Albania.</p>`,
    link: {
      text: 'Slides',
      url: 'https://www.linkedin.com/posts/kauemiziara_core-quantum-algorithms-and-a-path-to-cryptography-ugcPost-7531946095170514945-_cR6/',
    },
  },
  {
    id: 'cplf-poster-2026',
    title: 'Poster: Quantum Transfer Learning for Dementia Detection',
    type: 'Lecture',
    status: 'Poster',
    date: 'October 2026',
    tags: ['QML', 'Poster', 'Medical Imaging', 'Qiskit'],
    summary:
      'Poster presented at the XLIX Congresso Paulo Leal Ferreira (IFT-UNESP and ICTP-SAIFR): feature map optimization for quantum transfer learning on MRI. Preliminary results; the protocol has since been revised.',
    details: `<p>Presented the state of the undergraduate research project at the time: a frozen classical backbone feeding a variational quantum circuit, comparing quantum feature maps on a patient-grouped split of OASIS-2 MRI data. The poster states its own limits (one split, one backbone, small cohorts), and the evaluation protocol has been revised since.</p>`,
    link: { text: 'View Poster', url: '/posters/cplf-2026-poster.pdf' },
  },
  {
    id: 'estathon-mentorship',
    title: 'EstaThon Mentorship',
    type: 'Lecture',
    status: 'Mentorship',
    date: 'May 2026',
    tags: ['Mentorship', 'High School', 'Hackathon'],
    summary:
      'Mentored student teams at a technical high school hackathon: followed their initial project presentations and advised on how to improve them.',
    details: `<p>Followed the teams' early project presentations and pointed out how each project could improve.</p>
      <p class="mt-2"><strong>Posts about the projects I mentored:</strong> (Portuguese)</p>
      <ul class="list-disc list-inside mt-1 ml-1 space-y-1 opacity-90">
        <li><a class="text-rune-blue hover:underline" href="https://www.linkedin.com/posts/kauemiziara_estathon-engenhariadesoftware-arquiteturadesistemas-share-7462102502591782912-pceb/" target="_blank" rel="noopener">CiviLar</a></li>
        <li><a class="text-rune-blue hover:underline" href="https://www.linkedin.com/posts/kauemiziara_estathon-iot-inteligenciaartificial-ugcPost-7462102392935829504-zJ3C/" target="_blank" rel="noopener">EcoCiclo</a></li>
        <li><a class="text-rune-blue hover:underline" href="https://www.linkedin.com/posts/kauemiziara_estathon-iot-sistemasembarcados-share-7462102439689838592-XhHF/" target="_blank" rel="noopener">Energia Limpa</a></li>
      </ul>`,
    link: { text: 'Event Website', url: 'https://estathon.vercel.app/' },
  },
  {
    id: 'rajesh-podcast',
    title: 'Kotlin to Qiskit: Quantum skills redefining future jobs',
    type: 'Lecture',
    status: 'Podcast',
    date: 'November 2025',
    summary: 'A podcast episode about the intersection between classical and quantum computing.',
    tags: ['Outreach', 'NISQ', 'Hybrid-Computing'],
    details: `<p>A discussion about the similarities and differences between classical backend development and quantum computing, focusing on near-term applications and hybrid models of computation leveraging cloud ecosystems.</p>`,
    link: { text: 'Watch the Episode', url: 'https://www.youtube.com/watch?v=jpgjGqmNDno' },
  },
  {
    id: 'intro-vqe',
    title: 'Quantum Machine Learning in Practice',
    type: 'Lecture',
    status: 'Lecture',
    date: 'September 2025',
    summary:
      'Two sessions on solving an optimization problem with the Variational Quantum Eigensolver, for an undergraduate AI (technologist) class and for Computer Engineering undergraduates.',
    tags: ['Teaching', 'QML', 'Optimization', 'VQE', 'Qiskit'],
    details: `<p><strong>Full title:</strong> <em>Quantum Machine Learning in Practice: Solving an Optimization Problem with the Variational Quantum Eigensolver</em>.</p>

    <p class="mt-2">Covered the mathematical foundations of the variational principle and guided students through implementing a VQE for a toy optimization problem.</p>`,
    link: { text: 'Lecture Notes', url: 'https://github.com/KaueMiziara/250919_VQE-lecture-notes' },
  },
  {
    id: 'quantum-basis',
    title: 'Quantum Computing: Far Beyond Web Dev',
    type: 'Lecture',
    status: 'Lecture',
    date: 'September 2025',
    summary:
      'Introduction to quantum computing concepts for Technical High School students in the Systems Development track.',
    tags: ['Outreach', 'High School', 'QML', 'Cryptography'],
    details: `<p>A conceptual overview of quantum mechanics without heavy math, focusing on interference and the potential of quantum computing for machine learning and cryptography.</p>`,
    link: { text: 'View Slides (Portuguese)', url: '/slides/far-beyond-web-dev.pdf' },
  },
  {
    id: 'espiando-a-lua',
    title: 'Espiando a Lua na Luneta',
    type: 'Lecture',
    status: 'Outreach',
    date: 'September 2022',
    tags: ['Outreach', 'Astronomy', 'Volunteering'],
    summary:
      "Volunteer monitor at 'Espiando a Lua na Luneta' (Peeking at the Moon through the Telescope), a public astronomy outreach event in São José dos Campos, where I explained physics concepts and research projects to visitors.",
    details: `<p>Public outreach event where visitors observed the sky. As a monitor, I explained research projects and physics concepts to the public, including the augmented reality sandbox, computational fluid dynamics, general relativity and redshift and blueshift.</p>`,
  },
];
