import raw from './data.json';

// Contenu du site : ancien site de conseil + portfolio (ROCS STUDIO, réalisations)

export type Project = {
  id: string;
  title: string;
  summary: string;
  img: string;
  tags: string;
  details: [string, string][];
};
export type CodraftKey = 'context' | 'objective' | 'destination' | 'role' | 'action' | 'format' | 'tone';

export const projects = (raw.projects as Project[]).map((p) => ({...p, img: '/' + p.img}));
// Projets montrés en images, dans cet ordre ; les autres passent en liste
export const FEATURED_IDS = ['zoglu', 'ping', 'pms', 'ero', '42sh'];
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
    title: 'Cofondateur et CTO',
    org: 'ROCS STUDIO, Paris',
    text: 'Studio de production photo et vidéo cofondé à cinq. Je choisis et déploie nos outils numériques, du site web à l’IA générative intégrée dans la chaîne de production.',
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
    title: 'Product Manager Salesforce',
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
];

// Les quatre volets du profil, au même niveau
export const FIELDS = [
  {
    title: 'IA générative',
    text: 'Déploiement de Microsoft 365 Copilot à grande échelle, formation des équipes, prompt engineering, gouvernance et suivi de l’adoption.',
  },
  {
    title: 'Réseaux, télécoms et sécurité',
    text: 'Architecture réseau, analyse de risques EBIOS RM, politique de sécurité (PSSI), homologation. Certifications Cisco CCNA 1, 2 et 3.',
  },
  {
    title: 'Produit et développement',
    text: 'Spécifications, priorisation du backlog et recette chez un éditeur SaaS. Projets en C, C++, Java, Python et JavaScript.',
  },
  {
    title: 'Pilotage et entrepreneuriat',
    text: 'Coordination d’équipes projet, comités de pilotage, conduite du changement. Cofondateur et CTO d’un studio de production.',
  },
] as const;

export const CERTS = [
  ['CCNA 1', 'Réseaux', 'https://www.credly.com/badges/642d79d5-5fc1-4b8b-9429-f02ad479b5db'],
  ['CCNA 2', 'Routage', 'https://www.credly.com/badges/a67e4d8b-a920-4ff4-9cd8-b7f8f8821a82'],
  ['CCNA 3', 'Réseaux d’entreprise et sécurité', 'https://www.credly.com/badges/92406dc4-2ab3-41dc-a926-23779228c003'],
] as const;

export const SKILL_ROWS = [
  ['Réseaux et télécoms', 'TCP/IP, OSPF, MPLS, VPN, Cisco, Wireshark, GNS3'],
  ['Sécurité', 'EBIOS RM, PSSI, homologation, pare-feu, contrôle d’accès'],
  ['Développement', 'Python, Java, C, C++, JavaScript, SQL, Bash'],
  ['Systèmes et cloud', 'Linux, Docker, Git, Azure, AWS, PostgreSQL, MongoDB'],
  ['IA générative', 'Microsoft 365 Copilot, ChatGPT, Claude, Gemini, Mistral, LangChain, n8n, Make'],
  ['Data', 'Power BI, Excel et VBA, Viva Insights, définition d’indicateurs'],
  ['Projet', 'Cadrage MOA et MOE, backlog, Salesforce, conduite du changement'],
  ['Langues', 'Français natif, anglais C1, espagnol B2'],
] as const;

export const LINKEDIN = 'https://www.linkedin.com/in/samy-bengriche-63324a268/';

export const EMAIL = 'msbengriche@gmail.com';
export const PHONE = '+33 6 15 21 03 00';
export const SITE_URL = 'https://samybengriche.vercel.app';

export const ROCS = {
  url: 'https://www.rocs-studio.fr/',
  role: 'Cofondateur et CTO',
  since: '2026',
  pitch: 'Studio de production photo et vidéo à Paris, « de l’écriture à l’image finale ». Cofondé à cinq et mené en parallèle de mon activité.',
  points: [
    ['Lancement', 'Une dizaine de shootings réalisés pour des événements, des créateurs de contenu et des restaurants.'],
    ['Rôle de CTO', 'Choix et déploiement des outils numériques de production, site web du studio et intégration de l’IA générative dans la chaîne de production.'],
    ['En marque blanche', 'Renfort des agences événementielles et de communication, avec une sélection livrée sous 24 à 48 h.'],
  ],
  offer: ['Film', 'Documentaire et branded', 'Événement', 'Photographie'],
};

export const CHKOBA = {
  url: 'https://chkoba-online.vercel.app/',
  kicker: 'Jeu multijoueur en ligne',
  title: 'Chkoba en ligne',
  text: 'La chkoba, jeu de cartes traditionnel, jouable entre amis depuis le navigateur : on crée une partie, on partage un numéro à cinq chiffres, et la partie commence.',
  points: [
    ['Parties en 1 contre 1 ou 2 contre 2', 'en 11 ou 21 points, avec mode spectateur quand la table est complète.'],
    ['Moteur de règles complet', 'prises par valeur ou par somme, prise obligatoire, chkoba, et décompte de la manche (karta, dinari, haya, bermila).'],
    ['Dimension sociale', 'chat avec messages rapides et salon vocal intégré (LiveKit) pour jouer comme autour d’une vraie table.'],
    ['Architecture légère', 'front-end en JavaScript sans framework, API serverless sur Vercel pour la gestion des salles et la synchronisation des joueurs.'],
  ],
  tags: ['JavaScript', 'Serverless', 'Vercel', 'LiveKit', 'Temps réel', 'UX'],
};

export const GUILLEMIN = {
  kicker: 'Deep learning et synthèse vocale',
  title: 'Text-to-speech Henri Guillemin',
  text: 'Fine-tuning du modèle XTTS v2 sur plus de 10 heures de conférences d’Henri Guillemin, pour lui faire lire n’importe quel texte avec sa voix et sa diction. L’extrait audio est l’incipit de Voyage au bout de la nuit, entièrement généré par le modèle.',
  audio: '/audio/guillemin-tts.mp3',
  pipeline: [
    ['Archives audio', '10 h et plus de conférences'],
    ['Séparation voix et bruit', 'isolement de la voix'],
    ['Whisper', 'transcription horodatée'],
    ['Fine-tuning XTTS v2', 'entraînement sur GPU'],
    ['Inférence', 'du texte à la voix'],
  ],
  points: [
    ['Préparation des données', 'enregistrements anciens nettoyés par séparation de sources pour isoler la voix du bruit et de la salle, puis transcrits avec Whisper pour obtenir des paires audio et texte alignées.'],
    ['Entraînement', 'fine-tuning de XTTS v2 (Coqui) sur GPU, à partir du corpus constitué, pour capter le timbre et le phrasé oratoire de l’historien.'],
    ['Résultat', 'une voix capable de lire un texte littéraire long qu’il n’a jamais prononcé, comme l’ouverture du roman de Céline.'],
  ],
  tags: ['Python', 'PyTorch', 'XTTS v2', 'Whisper', 'Traitement du signal', 'GPU'],
};

// Outils du bandeau défilant
export const tools = (raw.tools as {name: string; icon: string | null}[])
  .filter((t) => t.icon)
  .map((t) => ({name: t.name, icon: '/' + t.icon}));
