// Version française du site
import raw from './data.json';
import {LEGAL} from './legal';
import type {Content, Job, Project, Realisation, Stage} from './types';

const codraft = raw.codraft as Content['codraft']['examples'];

const CODRAFT_ORDER: Content['codraft']['order'] = [
  {key: 'context', letter: 'C', label: 'Contexte'},
  {key: 'objective', letter: 'O', label: 'Objectif'},
  {key: 'destination', letter: 'D', label: 'Destination'},
  {key: 'role', letter: 'R', label: 'Rôle'},
  {key: 'action', letter: 'A', label: 'Action'},
  {key: 'format', letter: 'F', label: 'Format'},
  {key: 'tone', letter: 'T', label: 'Tonalité'},
];

const STAGES: Stage[] = [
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

const JOBS: Job[] = [
  {
    date: 'Depuis 2026',
    title: 'Cofondateur et CTO',
    org: 'ROCS STUDIO, Paris',
    text: 'Studio de production photo et vidéo cofondé à cinq. Je choisis et déploie nos outils numériques, du site web à l’IA générative intégrée dans la chaîne de production.',
    items: [],
  },
  {
    date: '2025 à 2026',
    title: 'Consultant IA',
    org: 'Wavestone, en mission chez Renault',
    text: '',
    items: [
      'Pilotage du déploiement d’outils d’IA d’entreprise auprès de 15 000 utilisateurs de Renault, en six vagues, avec un taux d’adoption de 89 %',
      'Plus de 50 sessions de formation à l’IA générative pour la finance, l’ingénierie, l’IT et le management, jusqu’à 100 participants, en français et en anglais',
      'Guides internes de prompt engineering et suivi de l’adoption par tableaux de bord',
      'Traitement automatisé en VBA de plus de 10 000 lignes d’exports Viva Insights, jusque-là fait à la main, et indicateurs présentés en comités de pilotage et de direction',
      'En parallèle, étude stratégique sur les réseaux 5G privés pour les infrastructures routières',
    ],
  },
  {
    date: '2025',
    title: 'Business Analyst Salesforce',
    org: 'Saas.group, Crosstalent',
    text: '',
    items: [
      'Analyse des processus, user stories et priorisation du backlog, à l’interface entre les métiers et les développeurs',
      'Nouvelle org Salesforce de démonstration, devenue la référence officielle pour les présentations commerciales et les intégrations client',
      'Environ 30 processus RH automatisés avec Flow Builder et des composants Apex : onboarding, gestion des statuts, attribution des accès',
      'Recette : cas de test, validation en sandbox et suivi des anomalies jusqu’à la mise en production',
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

// Les cinq volets du profil, dans l'ordre d'affichage
const FIELDS = [
  {
    title: 'Business analysis',
    text: 'Recueil des besoins auprès des métiers, analyse des processus, spécifications fonctionnelles, priorisation du backlog et recette.',
  },
  {
    title: 'IA et automatisation',
    text: 'Cas d’usage IA identifiés avec les directions métiers, déploiement de Microsoft 365 Copilot à grande échelle, processus automatisés avec Flow Builder et VBA.',
  },
  {
    title: 'Gestion de projet',
    text: 'Déploiement par vagues auprès de 15 000 utilisateurs, comités de pilotage, suivi d’indicateurs, formation des équipes et conduite du changement.',
  },
  {
    title: 'Développement et données',
    text: 'Python, Java, C, C++, C#, JavaScript et SQL. Des applications conçues, testées et mises en ligne de bout en bout.',
  },
  {
    title: 'Réseaux, télécoms et sécurité',
    text: 'Architecture réseau, analyse de risques EBIOS RM, politique de sécurité (PSSI), homologation. Certifications Cisco CCNA 1, 2 et 3.',
  },
];

const CERTS: [string, string, string][] = [
  ['CCNA 1', 'Réseaux', 'https://www.credly.com/badges/642d79d5-5fc1-4b8b-9429-f02ad479b5db'],
  ['CCNA 2', 'Routage', 'https://www.credly.com/badges/a67e4d8b-a920-4ff4-9cd8-b7f8f8821a82'],
  ['CCNA 3', 'Réseaux d’entreprise et sécurité', 'https://www.credly.com/badges/92406dc4-2ab3-41dc-a926-23779228c003'],
];

const SKILL_ROWS: [string, string][] = [
  ['Développement', 'Python, Java, C, C++, C# et .NET, JavaScript, SQL, Bash'],
  ['Systèmes et cloud', 'Linux, Docker, Git, Azure, AWS, PostgreSQL, MongoDB'],
  ['Réseaux et télécoms', 'TCP/IP, OSPF, MPLS, VPN, Cisco, Wireshark, GNS3'],
  ['Sécurité', 'EBIOS RM, PSSI, homologation, pare-feu, contrôle d’accès'],
  ['IA générative', 'Microsoft 365 Copilot, ChatGPT, Claude, Gemini, Mistral, LangChain, n8n, Make'],
  ['Data', 'Excel et VBA, Viva Insights, définition d’indicateurs, Power BI (bases)'],
  ['Business analysis', 'Recueil des besoins, analyse de processus, spécifications, backlog, recette, documentation, Salesforce'],
  ['Projet', 'Cadrage MOA et MOE, comités de pilotage, conduite du changement'],
  ['Langues', 'Français natif, anglais C1, espagnol B2'],
];

const ROCS: Pick<Content['rocs'], 'role' | 'pitch' | 'points'> = {
  role: 'Cofondateur et CTO depuis 2026',
  pitch: 'Studio de production photo et vidéo à Paris, « de l’écriture à l’image finale ». Cofondé à cinq et mené en parallèle de mon activité.',
  points: [
    ['Lancement', 'Une dizaine de shootings réalisés pour des événements, des créateurs de contenu et des restaurants.'],
    ['Rôle de CTO', 'Choix et déploiement des outils numériques de production, site web du studio et intégration de l’IA générative dans la chaîne de production.'],
    ['En marque blanche', 'Renfort des agences événementielles et de communication, avec une sélection livrée sous 24 à 48 h.'],
  ],
};

// Réalisations : une entrée par carte, dans l'ordre d'affichage (REALISATIONS, plus bas)
const CHKOBA: Realisation = {
  id: 'chkoba',
  summary: 'Le jeu de cartes traditionnel, jouable entre amis depuis le navigateur, avec chat et salon vocal.',
  cta: 'Jouer une partie',
  image: '/img/projets/chkoba-game.webp',
  alt: 'Partie de Chkoba en cours : tapis vert, cartes sur la table et main du joueur',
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

const PARIS: Realisation = {
  id: 'paris',
  summary: 'Un carnet d’adresses parisiennes sur une carte interactive, pour trouver vite où manger.',
  cta: 'Explorer la carte',
  image: '/img/projets/samy-in-paris-clair.webp',
  alt: 'Carte claire de Paris avec les adresses repérées par des pastilles et les filtres par cuisine',
  url: 'https://samyinparis.vercel.app/',
  kicker: 'Application cartographique',
  title: 'Samy in Paris',
  text: 'Un carnet d’adresses parisiennes sur une carte interactive. Le besoin de départ : trouver vite où manger, selon l’endroit, l’envie et le budget, avec des avis personnels et toutes les boutiques d’une même enseigne.',
  points: [
    ['Recherche par critères', 'type d’adresse, cuisine, budget et certification halal.'],
    ['Trois façons d’explorer', 'la liste des adresses, les arrondissements, ou « Près de moi » à partir de la position GPS ou d’un point de la carte.'],
    ['Carnet personnel', 'un compte par pseudo, sans email : favoris, adresses testées ou à tester, note sur 10 et avis, retrouvés sur tous ses appareils.'],
    ['Classement par les utilisateurs', 'le total des likes est public, et les adresses peuvent être triées par popularité.'],
    ['Pensé pour le mobile', 'thèmes clair et sombre, tirage au sort d’une adresse avec « Surprise ».'],
  ],
  tags: ['React', 'TypeScript', 'Mapbox', 'Redis', 'API serverless', 'Géolocalisation'],
};

const INVESTMENT: Realisation = {
  id: 'investment-case',
  url: 'https://investment-case-analyzer.vercel.app/',
  code: 'https://github.com/mohsamy9/investment-case-analyzer',
  cta: 'Tester les hypothèses',
  image: '/img/projets/investment-case.webp',
  alt: 'Tableau de bord d’un investissement : curseurs d’hypothèses, VAN, TRI et graphique des flux de trésorerie sur dix ans',
  kicker: 'Simulation et aide à la décision',
  title: 'Investment Case Analyzer',
  summary: 'Un modèle Excel transformé en application web : chaque hypothèse se teste en direct, avec 10 000 scénarios simulés.',
  text: 'Un business case construit sous Excel pendant mes études, un opérateur télécom qui investit dans un commutateur à l’étranger, transformé en moteur de calcul et en tableau de bord. La question de départ : à quel point la décision d’investir dépend-elle des hypothèses ?',
  points: [
    ['Modèle fiable', 'les résultats du classeur d’origine sont reproduits au centime près et vérifiés par des tests automatisés. Le passage au code a révélé deux erreurs dans le fichier Excel.'],
    ['Analyse de risque', 'sensibilité, seuils de rentabilité, scénarios et simulation de Monte Carlo sur 10 000 tirages.'],
    ['Conclusion pour le décideur', 'le prix est le risque principal : 6 % sous le plan suffisent à annuler la VAN, contre environ 21 % pour le trafic.'],
    ['Sans serveur', 'le moteur en C# s’exécute directement dans le navigateur grâce à WebAssembly.'],
  ],
  tags: ['C#', '.NET 8', 'WebAssembly', 'Simulation', 'Monte Carlo', 'xUnit'],
};

const GUILLEMIN: Realisation = {
  id: 'guillemin',
  summary: 'La voix d’un historien recréée par fine-tuning, capable de lire n’importe quel texte.',
  kicker: 'Deep learning et synthèse vocale',
  title: 'Text-to-speech Henri Guillemin',
  text: 'Fine-tuning du modèle XTTS v2 sur plus de 10 heures de conférences d’Henri Guillemin, pour lui faire lire n’importe quel texte avec sa voix et sa diction. L’extrait audio est tiré des premières pages de Voyage au bout de la nuit, entièrement généré par le modèle.',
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

const VEILLE: Realisation = {
  id: 'veille-japon',
  image: '/img/projets/veille-japon.webp',
  alt: 'Page de consultation des offres, avec des annonces d’exemple : filtres, zones géographiques et note sur 10',
  kicker: 'Automatisation et collecte de données',
  title: 'Bot de veille d’offres au Japon',
  summary: 'Un bot qui lit les sites carrières toutes les deux heures, note chaque offre sur 10 et envoie les meilleures sur Telegram.',
  text: 'Chercher un poste à l’autre bout du monde, c’est surveiller des centaines de pages, en français, en anglais et en japonais. J’ai construit un bot qui le fait à ma place : toutes les deux heures, il parcourt plus de 130 sources, lit les nouvelles annonces, élimine celles qui ne me correspondent pas et ne me signale que les meilleures.',
  pipeline: [
    ['Collecte', 'plus de 130 sources'],
    ['Lecture', 'langue, visa, expérience'],
    ['Filtrage', '1 annonce gardée sur 80'],
    ['Notation', 'sur 10, selon mes critères'],
    ['Alerte', 'directement sur mon téléphone'],
  ],
  points: [
    ['Il lit vraiment les annonces', 'niveau de japonais exigé, visa, années d’expérience : l’information est extraite du texte, même quand le titre ne dit rien.'],
    ['Il s’adapte à chaque site', 'une quinzaine de connecteurs pour les logiciels de recrutement des grands groupes, plus les job boards et les alertes par email.'],
    ['Il ne dort jamais et n’oublie rien', 'il tourne seul dans le cloud, se souvient de chaque annonce et n’envoie jamais deux fois la même.'],
    ['Il encaisse les pannes', 'un site qui tombe n’arrête pas les autres, et une alerte qui échoue repart au passage suivant.'],
    ['Il garde mes données pour moi', 'les résultats sont consultables en ligne, sur une page chiffrée avec recherche et filtres.'],
  ],
  tags: ['Python', 'SQLite', 'GitHub Actions', 'Web scraping', 'API REST', 'Chiffrement AES', 'pytest'],
};

const MATCHER: Realisation = {
  id: 'trade-matcher',
  url: 'https://trade-matcher-demo.vercel.app/',
  cta: 'Essayer la démo',
  image: '/img/projets/trade-matcher.webp',
  alt: 'Résultat d’un rapprochement sur des données d’exemple : 31 opérations rapprochées sur 40, écarts par contrepartie et par champ',
  kicker: 'Business analysis et développement',
  title: 'Trade Confirmation Matcher',
  summary: 'Un outil qui compare deux fichiers d’opérations, repère les écarts et les explique, de l’analyse du besoin à la mise en ligne.',
  text: 'Après chaque opération de change, la contrepartie envoie une confirmation qu’il faut comparer à ce que la banque a enregistré. J’ai d’abord cartographié ce processus et rédigé les user stories, puis construit l’outil moi-même, pour comprendre le métier des Operations.',
  pipeline: [
    ['Analyse', 'processus actuel et cible'],
    ['Spécifications', '7 user stories et leurs critères'],
    ['Réalisation', 'moteur en C#, API web'],
    ['Tests', 'règles, tolérances, exports'],
    ['Mise en ligne', 'application et démo publique'],
  ],
  points: [
    ['Rapprochement automatique', 'contrepartie, sens, devise, montant, taux et date de valeur sont comparés pour chaque opération.'],
    ['Tolérances réglables', 'sur le montant, le taux et la date, pour ne pas signaler de simples arrondis.'],
    ['Écarts expliqués', 'champ en cause, notre valeur et la leur, avec un rapport à télécharger en CSV.'],
    ['Suivi', 'taux de rapprochement, écarts par contrepartie et historique des analyses pour l’audit.'],
  ],
  tags: ['C#', '.NET 10', 'ASP.NET Core', 'PostgreSQL', 'WebAssembly', 'Docker', 'xUnit', 'User stories'],
};

const REALISATIONS = [PARIS, GUILLEMIN, VEILLE, CHKOBA, MATCHER, INVESTMENT];

const fr: Content = {
  lang: 'fr',
  home: '/fr',
  meta: {
    title: 'Samy Bengriche, ingénieur et Business Analyst',
    description:
      'Ingénieur diplômé de l’EPITA et Business Analyst. Développement, réseaux, sécurité, automatisation, recueil des besoins et gestion de projet. Déploiement de l’IA générative auprès de 15 000 utilisateurs de Renault, cofondateur de ROCS STUDIO.',
    ogDescription: 'Développement, réseaux, sécurité, IA générative et business analysis : parcours, réalisations et projets.',
    locale: 'fr_FR',
  },
  skip: 'Aller au contenu',
  nav: {
    links: [['#profile', 'Profil'], ['#ai', 'IA chez Renault'], ['#career', 'Parcours'], ['#rocs', 'ROCS STUDIO'], ['#work', 'Réalisations'], ['#projects', 'Projets']],
    cta: 'Me contacter',
    sections: 'Sections',
    top: 'Samy Bengriche, retour en haut',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    theme: 'Changer de thème, clair ou sombre',
    other: {lang: 'en', href: '/', short: 'EN', label: 'View this site in English'},
  },
  hero: {
    lines: ['Ingénieur', 'et Business', 'Analyst'],
    text: 'Samy Bengriche, ingénieur diplômé de l’EPITA. Je traduis les besoins des métiers en solutions concrètes : IA générative déployée chez Renault, processus RH automatisés sur Salesforce chez Crosstalent, outils numériques de ROCS STUDIO.',
    contact: 'Me contacter',
    work: 'Voir les réalisations',
  },
  marquee: 'Mon parcours',
  profile: {title: 'Technique et opérationnel', fields: FIELDS},
  renault: {
    title: 'L’IA générative déployée chez Renault',
    text: 'Avec Wavestone, j’ai fait entrer les outils d’IA dans le quotidien des directions métiers : déploiement par vagues, formations en français et en anglais, suivi présenté en comité de pilotage.',
    figures: ['utilisateurs concernés', 'taux d’adoption', 'sessions de formation animées'],
    percent: ' %',
    stepsTitle: 'Ma démarche en six étapes',
    stages: STAGES,
    deliverables: 'Livrables :',
  },
  codraft: {
    title: 'La méthode CODRAFT',
    text: 'Sept blocs pour écrire un prompt fiable et réutilisable. C’est la méthode que j’enseigne en formation : choisissez un métier et regardez le prompt se construire.',
    order: CODRAFT_ORDER,
    domains: [['finance', 'Finance'], ['rh', 'RH'], ['it', 'IT']],
    examples: codraft,
    lead: {objective: 'Ton objectif : ', destination: 'Destinataire : ', format: 'Format attendu : ', tone: 'Ton : '},
    group: 'Exemple par métier',
    whole: 'Voir le prompt assemblé',
    blocks: 'Voir les sept blocs',
    copy: 'Copier',
    copied: 'Copié',
  },
  career: {
    title: 'Parcours',
    photo: 'Samy en randonnée, de dos, bras ouverts face à une vallée de montagne',
    jobs: JOBS,
    degree: {
      date: 'Diplômé en 2025',
      title: 'Diplôme d’ingénieur',
      org: 'EPITA, majeure réseaux, télécoms et sécurité',
      text: 'Architecture réseau, analyse de risques (EBIOS RM), PSSI et homologation de sécurité.',
    },
    certs: CERTS,
    prep: {date: '2020 à 2022', title: 'Classe préparatoire PTSI/PT', org: 'Lycée Langevin-Wallon'},
  },
  rocs: {...ROCS, cta: 'Visiter rocs-studio.fr', alt: 'Page d’accueil du site de ROCS STUDIO : « L’image qui vous ressemble »'},
  works: {
    title: 'Réalisations à la une',
    text: 'Six projets personnels conçus et menés de bout en bout, de l’idée à la mise en service.',
    list: REALISATIONS,
    ui: {open: 'Ouvrir', details: 'Détails', detailsOf: 'Détails de', steps: 'Étapes du projet', code: 'Code sur GitHub', close: 'Fermer', caption: 'Extrait généré : les premières pages de', book: 'Voyage au bout de la nuit', colon: ' :'},
    voice: {play: 'Écouter l’extrait', pause: 'Mettre en pause', position: 'Position dans l’extrait', of: 'sur'},
  },
  school: {
    title: 'Projets EPITA',
    projects: (raw.projects as Project[]).map((p) => ({...p, img: '/' + p.img})),
    ui: {more: 'Voir les {n} autres projets', less: 'Réduire la liste', tech: 'Technologies', visual: 'Visuel du projet', close: 'Fermer'},
  },
  skills: {title: 'Compétences', rows: SKILL_ROWS, tools: 'Outils'},
  contact: {
    title: 'Un poste, une mission, un projet ?',
    text: 'Écrivez-moi, je réponds sous 48 heures.',
    form: {
      name: 'Nom',
      email: 'E-mail',
      company: 'Entreprise (facultatif)',
      message: 'Message',
      consent: 'J’accepte que mes informations servent à me recontacter',
      privacy: 'confidentialité',
      send: 'Envoyer le message',
      sending: 'Envoi…',
      ok: 'Message reçu. Je vous réponds sous 48 heures.',
      check: 'Vérifiez les champs signalés',
      fallback: 'Écrivez-moi directement à',
      errors: {
        name: 'Indiquez votre nom',
        email: 'Adresse e-mail invalide',
        message: 'Quelques mots de plus, s’il vous plaît',
        consent: 'Votre accord est nécessaire pour vous répondre',
      },
      api: {
        invalid: 'Requête invalide',
        limited: 'Trop de messages, réessayez dans quelques minutes',
        incomplete: 'Champs incomplets',
        unavailable: 'Le service d’envoi ne répond pas',
        unknown: 'Envoi impossible',
      },
    },
  },
  footer: {privacy: 'Confidentialité', privacyHref: '/fr/confidentialite', terms: 'CGU', termsHref: '/fr/cgu'},
  plain: {back: 'Retour au site'},
  notFound: {title: 'Cette page est introuvable', text: 'Elle a peut-être été déplacée ou supprimée.', back: 'Retour à l’accueil'},
  thanks: {title: 'Message envoyé', text: 'Merci, je vous réponds sous 48 heures.', back: 'Retour à l’accueil'},
  legal: {privacyTitle: 'Politique de confidentialité', termsTitle: 'Conditions générales d’utilisation', ...LEGAL},
};

export default fr;
