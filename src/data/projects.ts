export interface Project {
  id: string;
  title: string;
  year: string;
  role: string;
  /** Short status shown in safelight, e.g. "In progress". */
  status?: string;
  summary: string;
  tags: string[];
  links: { label: string; href: string }[];
  /** Passed to DitherImage. Prefer a real screenshot in /public/projects/ as `src`; `scene` is a placeholder. */
  image: {
    src?: string;
    scene?: 'sun' | 'sphere' | 'rings' | 'board' | 'grid';
    mode?: 'bayer' | 'halftone';
    alt?: string;
  };
  featured?: boolean;
}

const gh = (repo: string) => `https://github.com/Minimaruva/${repo}`;
const raw = (repo: string, branch: string, path: string) => `https://raw.githubusercontent.com/Minimaruva/${repo}/${branch}/${path}`;

/** Newest and most relevant first. `featured` ones appear on Home (keep it to three). */
export const projects: Project[] = [
  {
    id: 'chess-trainer',
    title: 'Chess trainer',
    year: '2026',
    role: 'Solo',
    status: 'In progress',
    summary:
      'A chess coach that runs entirely in the browser: play Stockfish at eight levels, get a move-by-move review of every game, and drill my own mistakes as spaced-repetition puzzles. No server, no accounts.',
    tags: ['TypeScript', 'React', 'Stockfish / WASM', 'Vitest'],
    links: [],
    image: { scene: 'board', mode: 'halftone', alt: 'Placeholder: a chessboard' },
    featured: true,
  },
  {
    id: 'agentic-erp',
    title: 'Agentic ERP dashboard',
    year: '2026',
    role: 'HackEurope · Team',
    summary:
      'A supply-chain dashboard where deterministic Python pipelines choose the deals and an LLM only explains them. Every agent action waits for human approval before a Stripe invoice goes out, and Paid.ai tracks what each run costs against what it saves.',
    tags: ['Python', 'LangGraph', 'TypeScript', 'Gemini', 'Stripe'],
    links: [
      { label: 'Source', href: gh('HackEurope2026-Agentic-ERP-Dashboard') },
      { label: 'Devpost', href: 'https://devpost.com/software/erp-business-optimisation' },
    ],
    image: { scene: 'grid', mode: 'bayer', alt: 'Placeholder: a graph of connected nodes' },
    featured: true,
  },
  {
    id: 'nn-from-scratch',
    title: 'Neural network from scratch',
    year: '2025',
    role: 'Solo',
    summary:
      'Feedforward, backpropagation and SGD in plain NumPy, with the maths derived by hand, plus a Tkinter app that loads any CSV, preprocesses it and animates training live.',
    tags: ['Python', 'NumPy', 'Tkinter'],
    links: [{ label: 'Source', href: gh('Neural-Net-from-Scratch') }],
    image: { src: raw('Neural-Net-from-Scratch', 'main', 'assets/graphui.png'), mode: 'bayer', alt: 'The network graph visualiser' },
    featured: true,
  },
  {
    id: 'kakhovka-abm',
    title: 'Kakhovka flood simulation',
    year: '2026',
    role: 'Solo',
    status: 'Work in progress',
    summary:
      'An agent-based model of the 2023 Kakhovka dam flood, testing how neighbours passing on warnings make up for late or missed alerts, and how evacuation capacity and hesitation change who gets out.',
    tags: ['Python', 'Mesa', 'Agent-based modelling'],
    links: [{ label: 'Source', href: gh('WIP-Kakhovka-dam-Mesa-simulation') }],
    image: { scene: 'rings', mode: 'halftone', alt: 'Placeholder: ripples spreading across water' },
  },
  {
    id: 'student-early-warning',
    title: 'Student early-warning system',
    year: '2026',
    role: 'Solo',
    summary: 'Flags students at risk of dropping out from their academic records, using an XGBoost classifier on a published attrition dataset.',
    tags: ['Python', 'XGBoost', 'Jupyter'],
    links: [{ label: 'Source', href: gh('Student-Early-Warning-System-for-Academic-Attrition') }],
    image: { scene: 'grid', mode: 'halftone', alt: 'Placeholder: a graph of connected nodes' },
  },
  {
    id: 'fake-news',
    title: 'Fake news detection',
    year: '2026',
    role: 'Solo',
    summary:
      'A passive-aggressive text classifier, written entirely without AI assistance to keep my fundamentals sharp. The tutorial dataset had disappeared, so I assembled a labelled one myself.',
    tags: ['Python', 'scikit-learn', 'NLP'],
    links: [{ label: 'Source', href: gh('Fake-News-Detection') }],
    image: { scene: 'sun', mode: 'bayer', alt: 'Placeholder: a dithered landscape' },
  },
  {
    id: 'video-codec-filters',
    title: 'Video codec filters',
    year: '2025',
    role: 'Tech Arena 2025 entry',
    summary:
      'Pre- and post-processing filters wrapped around a fixed video codec, aiming to shrink the stream or raise the decoded quality without changing the codec itself.',
    tags: ['Python', 'Video compression'],
    links: [{ label: 'Source', href: gh('mta-2025-video-compression') }],
    image: { scene: 'sun', mode: 'halftone', alt: 'Placeholder: a halftone landscape' },
  },
  {
    id: 'handwritten-digits',
    title: 'Handwritten digit recogniser',
    year: '2025',
    role: 'Solo',
    summary:
      'Draw a digit and a model trained on MNIST guesses it. Most of the work was making canvas drawings look like MNIST input, with Pillow filters for centring and anti-aliasing.',
    tags: ['Python', 'Deep learning', 'Tkinter', 'Pillow'],
    links: [{ label: 'Source', href: gh('HandWrittenDigit') }],
    image: { src: raw('HandWrittenDigit', 'master', 'assets/demonstration.gif'), mode: 'bayer', alt: 'The drawing app guessing a digit' },
  },
  {
    id: 'cv-playground',
    title: 'Computer vision playground',
    year: '2026',
    role: 'Solo',
    summary: 'Bite-sized computer-vision exercises and guided mini-projects in Python, with my own solutions, for anyone learning the basics.',
    tags: ['Python', 'Computer vision'],
    links: [{ label: 'Source', href: gh('Computer-Vision-Playground') }],
    image: { scene: 'sphere', mode: 'halftone', alt: 'Placeholder: a lit sphere' },
  },
];
