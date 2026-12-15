export interface CvItem {
  role: string;
  org?: string;
  place?: string;
  start: string;
  end?: string;
  points?: string[];
  tags?: string[];
}

export const cvSummary = {
  headline: 'MEng Computer Science with Artificial Intelligence, University of Southampton',
  facts: ['Weighted average 82.5% (First Class)', 'Graduating June 2028', 'Available June to September 2027'],
};

export const experience: CvItem[] = [
  {
    role: 'AI & Data Analyst Intern',
    org: 'Carnival UK, Digital & Technology Office',
    place: 'Southampton, UK',
    start: 'Jun 2026',
    end: 'Sep 2026',
    points: [
      'Built a retrieval Copilot Q&A agent over 15 SharePoint lists and internal guides for a 19-person team, grounded to an approved source set and routing to a named owner rather than answering beyond it.',
      'Replaced a manual process of hunting scattered guides and booking one-to-one calls that cost roughly an hour per question, making report ownership self-serve for staff outside the team and shortening onboarding.',
      'Automated the weekly people-data pipeline (Outlook to SharePoint to Power Query) in Power Automate, saving 20 hours of data downtime per month and removing a single-person dependency.',
    ],
    tags: ['Microsoft Copilot', 'Power Automate', 'Power Query', 'SharePoint'],
  },
  {
    role: 'Web & SEO Volunteer',
    org: 'Svitlo Education',
    place: 'Remote',
    start: 'Mar 2024',
    end: 'present',
    points: [
      'Implemented an SEO strategy with a remote marketing team for a charity supporting over 2,500 Ukrainian students, restructuring the site’s information architecture and outreach.',
      'Built over 10 pages (three donation campaigns, three event pages and a new school site) and maintain the wider site in the team’s versioned Webflow workflow.',
    ],
    tags: ['Webflow', 'SEO'],
  },
  {
    role: 'Online Course Author, Mathematics (Contract)',
    org: 'Highgrove Education',
    place: 'Remote',
    start: 'Jun 2024',
    end: 'Apr 2026',
    points: [
      'Authored five complete Further Maths modules, over 150 lessons with exercise sets and assessments, in advanced LaTeX for a UK independent online school.',
    ],
    tags: ['LaTeX'],
  },
];

export const education: CvItem[] = [
  {
    role: 'MEng Computer Science with Artificial Intelligence',
    org: 'University of Southampton',
    place: 'Southampton, UK',
    start: 'Sep 2024',
    end: 'Jun 2028',
    points: [
      'Netcraft Prize in Years 1 and 2 for placing in the top 10 of a 300-student cohort; Year 2 average 77% (First Class).',
      'Selected modules: Data Management 95%, Artificial Intelligence 91%, Programming Language Concepts 86%, Mathematics I 86%, Programming III 83%.',
    ],
  },
  {
    role: 'International A Levels',
    org: 'Harrow School Online',
    place: 'Remote',
    start: 'Oct 2022',
    end: 'May 2024',
    points: ['A*A*A* in Mathematics, Further Mathematics and Physics.'],
  },
];

export const hackathons: CvItem[] = [
  {
    role: 'HackEurope, Agentic Track',
    org: 'Unaite, CentraleSupélec',
    place: 'Paris, France · 1,000 participants across three European sites',
    start: 'Feb 2026',
    points: [
      'Designed a modular agent-driven ERP dashboard with a deterministic Python backend, isolating LLMs strictly to semantic reporting to prevent hallucinations.',
      'Integrated the Paid.ai API to track agent execution costs against financial value generated in real time, with Stripe invoicing gated behind human-in-the-loop checkpoints.',
    ],
  },
  {
    role: 'Robohack, 2nd place',
    org: 'Southampton Robotics Outreach',
    place: 'Southampton, UK',
    start: 'Mar 2025',
    points: [
      'Programmed an autonomous robot in Python to find territory boundaries and push blocks into the opponent’s territory, scoring more the further it advanced.',
      'Dropped a computer-vision approach mid-competition when hardware faults made it unreliable, and rebuilt the control logic around simpler sensors to take 2nd place.',
    ],
  },
];

export const skills = {
  Languages: ['Python', 'Java', 'C', 'SQL', 'JavaScript', 'HTML/CSS'],
  'ML & data': ['PyTorch', 'NumPy', 'pandas', 'Matplotlib', 'Power BI'],
  Tools: ['Git', 'Docker', 'Power Automate', 'Power Apps', 'Webflow', 'LaTeX'],
};

export const spokenLanguages = ['English (fluent, IELTS C1)', 'Ukrainian (native)', 'Russian (native)'];
export const interests = ['Photography', 'Art', 'Philosophy of consciousness', 'AI in education'];
