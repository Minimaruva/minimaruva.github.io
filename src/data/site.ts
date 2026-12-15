export const site = {
  name: 'Vladyslav Yahnon',
  shortName: 'Vlad Yahnon',
  description:
    'Vladyslav Yahnon: MEng Computer Science with AI student at the University of Southampton. Projects, CV, writing and photographs.',
  url: 'https://minimaruva.github.io',
  links: {
    github: 'https://github.com/Minimaruva',
    linkedin: 'https://www.linkedin.com/in/vladyslav-yahnon-270828350/',
  },
  /** Path to a public CV PDF in /public, e.g. '/cv.pdf'. Leave null until there is a version without a phone number. */
  cvPdf: null as string | null,
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/work/', label: 'Work' },
  { href: '/cv/', label: 'CV' },
  { href: '/writing/', label: 'Writing' },
  { href: '/darkroom/', label: 'Darkroom' },
];
