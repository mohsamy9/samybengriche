import raw from './data.json';

export type Project = {
  id: string;
  title: string;
  summary: string;
  img: string;
  tags: string;
  details: [string, string][];
};
export type EcoItem = {cat: string; name: string; meta: string; icon: string | null};
export type Tool = {name: string; icon: string | null};
export type CodraftKey = 'context' | 'objective' | 'destination' | 'role' | 'action' | 'format' | 'tone';

export const projects = raw.projects as Project[];
export const eco = raw.eco as EcoItem[];
export const tools = raw.tools as Tool[];
export const codraft = raw.codraft as Record<'finance' | 'rh' | 'it', Record<CodraftKey, string>>;

export const CODRAFT_ORDER: {key: CodraftKey; letter: string; label: string}[] = [
  {key: 'context', letter: 'C', label: 'Contexte'},
  {key: 'objective', letter: 'O', label: 'Objectif'},
  {key: 'destination', letter: 'D', label: 'Destination'},
  {key: 'role', letter: 'R', label: 'Rôle'},
  {key: 'action', letter: 'A', label: 'Action'},
  {key: 'format', letter: 'F', label: 'Format'},
  {key: 'tone', letter: 'T', label: 'Tonalité'},
];

export const SKILLS = [
  ['Assistants et copilotes', 'Choix, configuration et adoption de Microsoft 365 Copilot, ChatGPT Enterprise, Claude ou Gemini.'],
  ['Prompt engineering', 'Guides par métier construits avec la méthode CODRAFT, bibliothèques de prompts, formations en français et en anglais.'],
  ['Agents et automatisation', 'Des workflows qui relient un modèle à vos outils métier, avec n8n, Make ou LangChain.'],
  ['Modèles ouverts et souveraineté', 'Mistral, Llama ou un déploiement local quand les données sont sensibles.'],
  ['Gouvernance et conformité', 'Charte d’usage, protection des données, RGPD et AI Act.'],
  ['Mesure de la valeur', 'Indicateurs d’adoption et de temps gagné, présentés aux décideurs.'],
] as const;

export const STAGES = [
  {
    title: 'Diagnostic et stratégie',
    text: 'Maturité de l’organisation, besoins des directions métier, cas d’usage priorisés selon leur valeur et leur faisabilité.',
    out: 'Cartographie des cas d’usage, feuille de route',
  },
  {
    title: 'Cadrage et gouvernance',
    text: 'Choix des solutions, intégration au système d’information, protection des données, conformité RGPD et AI Act, charte d’usage.',
    out: 'Note de cadrage, charte, modèle de gouvernance',
  },
  {
    title: 'Pilotes et déploiement',
    text: 'Pilotes sur des populations cibles, retours d’expérience, puis déploiement progressif à l’échelle, avec la DSI.',
    out: 'Plan de déploiement, bilan des pilotes',
  },
  {
    title: 'Formation des équipes',
    text: 'Parcours par population (direction, finance, ingénierie, IT), prompt engineering, guides pratiques, ambassadeurs internes.',
    out: 'Programme de formation, guides FR et EN',
  },
  {
    title: 'Pilotage de l’adoption',
    text: 'Indicateurs d’usage, collecte automatisée des données, tableaux de bord présentés en comité de pilotage.',
    out: 'KPI d’adoption, reporting de COPIL',
  },
  {
    title: 'Industrialisation',
    text: 'L’IA intégrée aux processus métier, automatisation des tâches répétitives, transfert de compétences aux équipes internes.',
    out: 'Processus automatisés, documentation',
  },
];

export const JOBS = [
  {
    date: 'Depuis 2026',
    title: 'Consultant IT et IA générative',
    org: 'Indépendant, Paris et à distance',
    text: 'Accompagnement d’entreprises dans le déploiement de l’IA générative : stratégie et cas d’usage, gouvernance, formation des équipes, pilotage de l’adoption et automatisation des processus.',
    items: [] as string[],
  },
  {
    date: '2025 à 2026',
    title: 'Consultant IA',
    org: 'Wavestone, en mission chez Renault',
    text: '',
    items: [
      'Pilotage du déploiement d’outils d’IA d’entreprise auprès de 15 000 utilisateurs de Renault, avec un taux d’adoption de 89 %',
      'Plus de 50 sessions de formation à l’IA générative pour la finance, l’ingénierie, l’IT et le management, souvent devant plus de 100 participants, parfois en anglais',
      'Guides internes de prompt engineering et suivi de l’adoption par tableaux de bord',
      'Pipelines de traitement automatisés en VBA et reporting mensuel Viva Insights présenté en comité de pilotage',
    ],
  },
  {
    date: '2025',
    title: 'Ingénieur logiciel, product management',
    org: 'Saas.group, Crosstalent',
    text: '',
    items: [
      'Nouvelle org Salesforce de démonstration, devenue la référence officielle pour les présentations commerciales et les intégrations client',
      'Automatisation des processus RH avec Flow Builder : onboarding, gestion des statuts, attribution des accès',
      'Documentation fonctionnelle et tableau de suivi pour la maintenance des livrables',
    ],
  },
  {
    date: '2022 à 2024',
    title: 'Technicien support informatique',
    org: 'Groupe IONIS',
    text: '',
    items: [
      'Support informatique des équipes et des étudiants, gestion et maintenance du parc',
      'Configuration de l’infrastructure réseau locale : Wi-Fi, postes de travail, contrôle d’accès',
    ],
  },
  {
    date: 'Formation',
    title: 'Diplôme d’ingénieur',
    org: 'EPITA, majeure réseaux, sécurité et télécommunications',
    text: 'Certifications Cisco CCNA 1, 2 et 3',
    items: [] as string[],
  },
];

export const SKILL_ROWS = [
  ['Conduite du changement', 'Gouvernance, communication, réseaux d’ambassadeurs, comités de pilotage'],
  ['Data et pilotage', 'Power BI, Excel et VBA, SQL, Viva Insights, définition d’indicateurs'],
  ['Environnement Microsoft', 'Microsoft 365, Azure, Viva Insights'],
  ['Réseaux et sécurité', 'TCP/IP, OSPF, MPLS, VPN, pare-feu, GNS3'],
  ['Développement', 'Python, Java, C et C++, JavaScript, SQL'],
  ['Langues', 'Français natif, anglais C1, espagnol B2'],
] as const;

export const LINKEDIN = 'https://www.linkedin.com/in/samy-bengriche-63324a268/';
