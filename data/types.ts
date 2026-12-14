// Forme du contenu, identique dans les deux langues (data/en.ts et data/fr.ts)
export type Lang = 'en' | 'fr';

export type Project = {id: string; title: string; summary: string; img: string; tags: string; details: [string, string][]};
export type CodraftKey = 'context' | 'objective' | 'destination' | 'role' | 'action' | 'format' | 'tone';
export type Domain = 'finance' | 'rh' | 'it';
export type Stage = {title: string; text: string; out: string};
export type Job = {date: string; title: string; org: string; text: string; items: string[]};

export type Realisation = {
  id: string;
  kicker: string;
  title: string;
  summary: string; // une phrase, sur la carte
  text: string; // présentation complète, dans la fenêtre de détail
  points: [string, string][];
  tags: string[];
  url?: string;
  cta?: string;
  code?: string;
  image?: string;
  alt?: string;
  audio?: string;
  pipeline?: [string, string][];
};

export type CodraftText = {
  order: {key: CodraftKey; letter: string; label: string}[];
  domains: [Domain, string][];
  examples: Record<Domain, Record<CodraftKey, string>>;
  // Amorces ajoutées devant certains blocs dans le prompt assemblé
  lead: {objective: string; destination: string; format: string; tone: string};
  group: string;
  whole: string;
  blocks: string;
  copy: string;
  copied: string;
};
export type VoiceText = {play: string; pause: string; position: string; of: string};
export type WorksText = {open: string; details: string; detailsOf: string; steps: string; code: string; close: string; caption: string; book: string; colon: string};
export type ProjectsText = {more: string; less: string; tech: string; visual: string; close: string};
export type NavText = {
  links: [string, string][];
  cta: string;
  sections: string;
  top: string;
  openMenu: string;
  closeMenu: string;
  theme: string;
  other: {lang: Lang; href: string; short: string; label: string};
};
export type ContactText = {
  name: string;
  email: string;
  company: string;
  message: string;
  consent: string;
  privacy: string;
  send: string;
  sending: string;
  ok: string;
  check: string;
  fallback: string;
  errors: {name: string; email: string; message: string; consent: string};
  api: Record<string, string>;
};

export type Content = {
  lang: Lang;
  home: string;
  meta: {title: string; description: string; ogDescription: string; locale: string};
  skip: string;
  nav: NavText;
  hero: {lines: [string, string, string]; text: string; contact: string; work: string};
  marquee: string;
  profile: {title: string; fields: {title: string; text: string}[]};
  renault: {title: string; text: string; figures: [string, string, string]; percent: string; stepsTitle: string; stages: Stage[]; deliverables: string};
  codraft: {title: string; text: string} & CodraftText;
  career: {
    title: string;
    photo: string;
    jobs: Job[];
    degree: {date: string; title: string; org: string; text: string};
    certs: [string, string, string][];
    prep: {date: string; title: string; org: string};
  };
  rocs: {role: string; pitch: string; points: [string, string][]; cta: string; alt: string};
  works: {title: string; text: string; list: Realisation[]; ui: WorksText; voice: VoiceText};
  school: {title: string; projects: Project[]; ui: ProjectsText};
  skills: {title: string; rows: [string, string][]; tools: string};
  contact: {title: string; text: string; form: ContactText};
  footer: {privacy: string; privacyHref: string; terms: string; termsHref: string};
  plain: {back: string};
  notFound: {title: string; text: string; back: string};
  thanks: {title: string; text: string; back: string};
  legal: {privacyTitle: string; termsTitle: string; privacy: string; terms: string};
};
