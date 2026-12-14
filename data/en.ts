// English version of the site (default)
import raw from './data.json';
import type {Content, Project, Realisation} from './types';

const CHKOBA: Realisation = {
  id: 'chkoba',
  summary: 'The traditional card game, playable with friends straight from the browser, with chat and a voice room.',
  cta: 'Play a game',
  image: '/img/projets/chkoba-game.webp',
  alt: 'A game of Chkoba in progress: green felt, cards on the table and the player’s hand',
  url: 'https://chkoba-online.vercel.app/',
  kicker: 'Online multiplayer game',
  title: 'Chkoba Online',
  text: 'Chkoba, a traditional card game, playable with friends from the browser: create a game, share a five-digit number, and the game begins.',
  points: [
    ['1v1 or 2v2 games', 'to 11 or 21 points, with a spectator mode when the table is full.'],
    ['Complete rules engine', 'captures by value or by sum, mandatory capture, chkoba, and end-of-round scoring (karta, dinari, haya, bermila).'],
    ['Social by design', 'chat with quick messages and a built-in voice room (LiveKit), to play as if around a real table.'],
    ['Lightweight architecture', 'framework-free JavaScript front end, serverless API on Vercel to manage rooms and keep players in sync.'],
  ],
  tags: ['JavaScript', 'Serverless', 'Vercel', 'LiveKit', 'Real time', 'UX'],
};

const PARIS: Realisation = {
  id: 'paris',
  summary: 'A personal guide to Paris on an interactive map, to find a good place to eat fast.',
  cta: 'Explore the map',
  image: '/img/projets/samy-in-paris-clair.webp',
  alt: 'Light map of Paris with places marked by pins and filters by cuisine',
  url: 'https://samyinparis.vercel.app/',
  kicker: 'Map application',
  title: 'Samy in Paris',
  text: 'A personal guide to Paris on an interactive map. The starting point: quickly finding somewhere to eat, depending on location, mood and budget, with personal reviews and every branch of each place.',
  points: [
    ['Search by criteria', 'type of place, cuisine, budget and halal certification.'],
    ['Three ways to explore', 'the list of places, the districts, or “Near me”, from your GPS position or any point on the map.'],
    ['Personal notebook', 'an account with just a username, no email: favourites, places tried or to try, ratings out of 10 and reviews, available on all your devices.'],
    ['Ranked by users', 'total likes are public, and places can be sorted by popularity.'],
    ['Built for mobile', 'light and dark themes, and a “Surprise” button that picks a place at random.'],
  ],
  tags: ['React', 'TypeScript', 'Mapbox', 'Redis', 'Serverless API', 'Geolocation'],
};

const INVESTMENT: Realisation = {
  id: 'investment-case',
  url: 'https://investment-case-analyzer.vercel.app/',
  code: 'https://github.com/mohsamy9/investment-case-analyzer',
  cta: 'Test the assumptions',
  image: '/img/projets/investment-case.webp',
  alt: 'Investment dashboard: assumption sliders, NPV, IRR and a chart of cash flows over ten years',
  kicker: 'Simulation and decision support',
  title: 'Investment Case Analyzer',
  summary: 'An Excel model turned into a web app: every assumption can be tested live, with 10,000 simulated scenarios.',
  text: 'A business case I built in Excel during my studies, a telecom operator investing in a switch abroad, turned into a calculation engine and a dashboard. The starting question: how much does the decision to invest depend on the assumptions?',
  points: [
    ['Reliable model', 'the results of the original workbook are reproduced to the cent and checked by automated tests. Porting it to code revealed two errors in the Excel file.'],
    ['Risk analysis', 'sensitivity, breakeven points, scenarios and a Monte Carlo simulation with 10,000 draws.'],
    ['A clear answer for decision-makers', 'price is the main risk: 6% below plan is enough to wipe out the NPV, against about 21% for traffic.'],
    ['No server', 'the C# engine runs directly in the browser thanks to WebAssembly.'],
  ],
  tags: ['C#', '.NET 8', 'WebAssembly', 'Simulation', 'Monte Carlo', 'xUnit'],
};

const GUILLEMIN: Realisation = {
  id: 'guillemin',
  summary: 'A historian’s voice recreated through fine-tuning, able to read any text.',
  kicker: 'Deep learning and speech synthesis',
  title: 'Henri Guillemin Text-to-Speech',
  text: 'Fine-tuning of the XTTS v2 model on more than 10 hours of lectures by the French historian Henri Guillemin, so it can read any text with his voice and delivery. The audio clip, in French, is taken from the opening pages of Journey to the End of the Night and was generated entirely by the model.',
  audio: '/audio/guillemin-tts.mp3',
  pipeline: [
    ['Audio archives', '10+ hours of lectures'],
    ['Voice isolation', 'voice separated from noise'],
    ['Whisper', 'timestamped transcription'],
    ['XTTS v2 fine-tuning', 'GPU training'],
    ['Inference', 'from text to voice'],
  ],
  points: [
    ['Data preparation', 'old recordings cleaned with source separation to isolate the voice from background noise, then transcribed with Whisper to obtain aligned audio and text pairs.'],
    ['Training', 'fine-tuning of XTTS v2 (Coqui) on GPU, on the resulting corpus, to capture the historian’s timbre and oratorical phrasing.'],
    ['Result', 'a voice able to read a long literary text he never spoke, such as the opening of Céline’s novel.'],
  ],
  tags: ['Python', 'PyTorch', 'XTTS v2', 'Whisper', 'Signal processing', 'GPU'],
};

const VEILLE: Realisation = {
  id: 'veille-japon',
  image: '/img/projets/japan-job-bot.webp',
  alt: 'Job browsing page with sample postings: filters, geographic areas and a score out of 10',
  kicker: 'Automation and data collection',
  title: 'Japan Job-Hunting Bot',
  summary: 'A bot that reads career sites every two hours, scores each job out of 10 and sends the best ones to Telegram.',
  text: 'Looking for a job on the other side of the world means watching hundreds of pages in French, English and Japanese. I built a bot that does it for me: every two hours, it goes through more than 130 sources, reads the new postings, rules out the ones that don’t fit and only tells me about the best.',
  pipeline: [
    ['Collect', '130+ sources'],
    ['Read', 'language, visa, experience'],
    ['Filter', '1 posting kept out of 80'],
    ['Score', 'out of 10, on my criteria'],
    ['Alert', 'straight to my phone'],
  ],
  points: [
    ['It actually reads the postings', 'required Japanese level, visa, years of experience: the information is extracted from the text, even when the title says nothing.'],
    ['It adapts to each site', 'some fifteen connectors for the recruitment software used by large groups, plus job boards and email alerts.'],
    ['It never sleeps and never forgets', 'it runs on its own in the cloud, remembers every posting and never sends the same one twice.'],
    ['It survives failures', 'one site going down doesn’t stop the others, and a failed alert goes out again on the next run.'],
    ['It keeps my data private', 'results can be browsed online, on an encrypted page with search and filters.'],
  ],
  tags: ['Python', 'SQLite', 'GitHub Actions', 'Web scraping', 'REST API', 'AES encryption', 'pytest'],
};

const MATCHER: Realisation = {
  id: 'trade-matcher',
  url: 'https://trade-matcher-demo.vercel.app/',
  cta: 'Try the demo',
  image: '/img/projets/trade-matcher.webp',
  alt: 'Result of a matching run on sample data: 31 trades matched out of 40, exceptions by counterparty and by field',
  kicker: 'Business analysis and development',
  title: 'Trade Confirmation Matcher',
  summary: 'A tool that compares two files of transactions, spots the differences and explains them, from needs analysis to release.',
  text: 'After every foreign exchange trade, the counterparty sends a confirmation that must be checked against what the bank recorded. I first mapped this process and wrote the user stories, then built the tool myself, to understand how Operations teams work.',
  pipeline: [
    ['Analysis', 'current and target process'],
    ['Specification', '7 user stories with criteria'],
    ['Build', 'C# engine, web API'],
    ['Testing', 'rules, tolerances, exports'],
    ['Release', 'application and public demo'],
  ],
  points: [
    ['Automatic matching', 'counterparty, side, currency, amount, rate and value date are compared for every trade.'],
    ['Adjustable tolerances', 'on amount, rate and date, so simple rounding is not flagged.'],
    ['Explained differences', 'the field at fault, our value and theirs, with a report to download as CSV.'],
    ['Follow-up', 'match rate, exceptions by counterparty and a history of runs for audit.'],
  ],
  tags: ['C#', '.NET 10', 'ASP.NET Core', 'PostgreSQL', 'WebAssembly', 'Docker', 'xUnit', 'User stories'],
};

type Translation = [summary: string, tags: string, goal: string, role: string, work: string];
const PROJECTS: Record<string, Translation> = {
  '42sh': ['POSIX-compliant shell built by a team of four', 'C, POSIX, Testing', 'Build a shell that complies with the POSIX standard, with a full test suite', 'Coordinator', 'Coordinated a team of four: task allocation, planning and progress tracking. Implemented parsing, command execution, redirections and pipelines.'],
  tiger: ['Complete compiler for the Tiger language', 'C++, Flex, Bison, LLVM', 'Design and implement a compiler for the Tiger language', 'Team lead', 'Led the team on a project demanding in language theory: lexical and syntax analysis, semantic analysis, intermediate representation and code generation with LLVM'],
  ero: ['Optimising snow-clearing routes in Montreal', 'Python, Graphs, Optimisation', 'Propose a software solution to optimise snow clearing in the city of Montreal', 'Project manager', 'Modelled the road network as a graph, searched for optimal routes and estimated the related costs. Led research and development.'],
  zoglu: ['Redesign of a company’s network infrastructure', 'Network architecture, Project management', 'Organise the redesign of a company’s network', 'Project manager', 'Analysed the existing setup, designed the new architecture and led the infrastructure redesign project'],
  pms: ['Information system master plan for a port across four sites', 'Needs analysis, EBIOS RM, Governance, Strategy', 'Bring the information systems of four port sites together', 'Analyst', 'Analysed the existing setup, mapped applications and data flows, benchmarked the ports of Rotterdam, Singapore and Le Havre, ran an EBIOS RM risk analysis, then defined the roadmap and governance'],
  httpd: ['HTTP server handling concurrent clients', 'C, Sockets, Networking', 'Build an HTTP server in C', 'Lead developer', 'Low-level network programming, handling of simultaneous connections and compliance with the HTTP protocol'],
  ping: ['Integrated development environment', 'Java, JavaScript, HTML / CSS', 'Build an IDE with syntax highlighting and code completion', 'Full-stack developer', 'Contributed to the Java back end and the JavaScript web interface'],
  chess: ['Chess engine with move simulation', 'C++, Python', 'Build a chess engine able to simulate moves', 'Lead developer', 'Designed and implemented a complete engine: board representation, legal move generation and an automatic opponent'],
  malloc: ['Custom memory allocator', 'C, Memory', 'Reimplement a memory allocator in C', 'Developer', 'Rewrote malloc, free, calloc and realloc with a custom memory management system'],
  libbistro: ['Arbitrary-precision arithmetic, in any base', 'C++, Templates', 'Create a library to compute on integers of any size, in any base', 'Developer', 'Generic C++ library built on templates'],
  librubik: ['Rubik’s Cube manipulation', 'C++', 'Create a C++ library to manipulate a Rubik’s Cube', 'Developer', 'Cube representation, rotations and manipulation algorithms'],
  vorace: ['E-commerce data extraction', 'JavaScript, Web scraping', 'Build a tool to extract data from an e-commerce site', 'Developer', 'Designed a scraper that collects and structures product data'],
  eplace: ['Collaborative pixel canvas in real time', 'JavaScript, Socket.IO, OpenID Connect, Vite', 'Build the interface of a shared pixel canvas where everyone draws at the same time', 'Front-end developer', 'Sign-in with OpenID Connect, canvas rendering and live pixel updates over WebSocket'],
  yakamon: ['REST API for a creature-catching game', 'Java, Quarkus, REST API, PostgreSQL', 'Build the back end of a creature-catching game', 'Back-end developer', 'Layered REST API in Java with Quarkus: moving on the map, catching, team, inventory and evolution'],
  jws: ['Back end of a Bomberman game', 'Java, API', 'Build the back end of a Bomberman-style game', 'Back-end developer', 'Designed the web services and the server-side game logic'],
  myfind: ['Reimplementation of the find command', 'C, Unix', 'Implement the find command in C, with its main options', 'Developer', 'Recursive directory traversal, expression evaluation and option handling'],
  printf: ['Reimplementation of the printf function', 'C, Variadic functions', 'Reimplement printf from the C standard library', 'Developer', 'Variadic argument handling, format string parsing and support for the main conversion specifiers'],
  bootcamps: ['Intensive programming training', 'JavaScript, SQL, Java, C / C++', 'Learn several languages and technologies through immersion', 'Participant', 'Series of intensive bootcamps covering systems, object-oriented, web and database programming'],
};

const en: Content = {
  lang: 'en',
  home: '/',
  meta: {
    title: 'Samy Bengriche, Engineer and Business Analyst',
    description:
      'Engineer (EPITA, Paris) and Business Analyst. Development, networks, security, automation, requirements gathering and project management. Rolled out generative AI to 15,000 users at Renault, co-founder of ROCS STUDIO.',
    ogDescription: 'Development, networks, security, generative AI and business analysis: experience, featured work and projects.',
    locale: 'en_US',
  },
  skip: 'Skip to content',
  nav: {
    links: [['#profile', 'Profile'], ['#ai', 'AI at Renault'], ['#career', 'Experience'], ['#rocs', 'ROCS STUDIO'], ['#work', 'Work'], ['#projects', 'Projects']],
    cta: 'Contact me',
    sections: 'Sections',
    top: 'Samy Bengriche, back to top',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    theme: 'Switch between light and dark theme',
    other: {lang: 'fr', href: '/fr', short: 'FR', label: 'Voir ce site en français'},
  },
  hero: {
    lines: ['Engineer', 'and Business', 'Analyst'],
    text: 'Samy Bengriche, engineering graduate from EPITA. I turn business needs into working solutions: generative AI rolled out at Renault, HR processes automated on Salesforce at Crosstalent, digital tools for ROCS STUDIO.',
    contact: 'Contact me',
    work: 'See my work',
  },
  marquee: 'My background',
  profile: {
    title: 'Technical and hands-on',
    fields: [
      {title: 'Business analysis', text: 'Gathering requirements from business teams, process analysis, functional specifications, backlog prioritisation and acceptance testing.'},
      {title: 'AI and automation', text: 'AI use cases identified with business departments, large-scale rollout of Microsoft 365 Copilot, processes automated with Flow Builder and VBA.'},
      {title: 'Project management', text: 'Phased rollout to 15,000 users, steering committees, KPI tracking, team training and change management.'},
      {title: 'Development and data', text: 'Python, Java, C, C++, C#, JavaScript and SQL. Applications designed, tested and released end to end.'},
      {title: 'Networks, telecoms and security', text: 'Network architecture, EBIOS RM risk analysis, information security policy, security accreditation. Cisco CCNA 1, 2 and 3 certifications.'},
    ],
  },
  renault: {
    title: 'Generative AI rolled out at Renault',
    text: 'With Wavestone, I brought AI tools into the daily work of business departments: a phased rollout, training in French and English, and progress reported to the steering committee.',
    figures: ['users involved', 'adoption rate', 'training sessions delivered'],
    percent: '%',
    stepsTitle: 'My approach in six steps',
    stages: [
      {title: 'Assessment and strategy', text: 'Organisational maturity, needs of business departments, use cases prioritised by value and feasibility.', out: 'Use case map, roadmap'},
      {title: 'Scoping and governance', text: 'Choice of solutions, integration into the information system, data protection, GDPR and AI Act compliance, usage policy.', out: 'Scoping document, policy, governance model'},
      {title: 'Pilots and rollout', text: 'Pilots with target groups, feedback, then a gradual rollout at scale with the IT department.', out: 'Rollout plan, pilot review'},
      {title: 'Team training', text: 'Programmes by audience (management, finance, engineering, IT), prompt engineering, practical guides, internal champions.', out: 'Training programme, guides in French and English'},
      {title: 'Driving adoption', text: 'Usage indicators, automated data collection, dashboards presented to the steering committee.', out: 'Adoption KPIs, steering committee reports'},
      {title: 'Scaling up', text: 'AI built into business processes, automation of repetitive tasks, skills transferred to internal teams.', out: 'Automated processes, documentation'},
    ],
    deliverables: 'Deliverables:',
  },
  codraft: {
    title: 'The CODRAFT method',
    text: 'Seven blocks to write a reliable, reusable prompt. It is the method I teach in training sessions: pick a field and watch the prompt take shape.',
    order: [
      {key: 'context', letter: 'C', label: 'Context'},
      {key: 'objective', letter: 'O', label: 'Objective'},
      {key: 'destination', letter: 'D', label: 'Destination'},
      {key: 'role', letter: 'R', label: 'Role'},
      {key: 'action', letter: 'A', label: 'Action'},
      {key: 'format', letter: 'F', label: 'Format'},
      {key: 'tone', letter: 'T', label: 'Tone'},
    ],
    domains: [['finance', 'Finance'], ['rh', 'HR'], ['it', 'IT']],
    examples: {
      finance: {
        context: 'The group is closing its monthly accounts. The production cost report by site is attached.',
        objective: 'Identify the three largest variances from budget and their likely causes.',
        destination: 'The executive committee, who will read the summary in two minutes before their meeting.',
        role: 'You are a senior financial controller in an industrial group.',
        action: 'Analyse the variances site by site, rank them by impact, then suggest an explanation for each.',
        format: 'A table of the three variances, followed by a five-line summary.',
        tone: 'Factual and concise, without accounting jargon.',
      },
      rh: {
        context: 'Three candidates have had a first interview for an IT project manager position. The job description and notes are attached.',
        objective: 'Prepare the decision on which candidates to invite to a second interview.',
        destination: 'The head of recruitment and the hiring manager.',
        role: 'You are a recruiter for a technical department.',
        action: 'Compare the candidates on the skills in the job description only, without any personal criteria.',
        format: 'A comparison grid, then three questions to ask each shortlisted candidate.',
        tone: 'Neutral and considerate.',
      },
      it: {
        context: 'The export of this week’s 240 incident tickets from the tracking tool is attached.',
        objective: 'Spot recurring causes and what can be automated.',
        destination: 'The support manager, who decides on the action plan for the month.',
        role: 'You are a level 2 support engineer.',
        action: 'Group the tickets by likely cause, count them and suggest an action for each group.',
        format: 'A list by cause, with the number of tickets and the recommended action.',
        tone: 'Technical and direct.',
      },
    },
    lead: {objective: 'Your objective: ', destination: 'Audience: ', format: 'Expected format: ', tone: 'Tone: '},
    group: 'Example by field',
    whole: 'See the full prompt',
    blocks: 'See the seven blocks',
    copy: 'Copy',
    copied: 'Copied',
  },
  career: {
    title: 'Experience',
    photo: 'Samy hiking, seen from behind with arms outstretched, facing a mountain valley',
    jobs: [
      {
        date: 'Since 2026',
        title: 'Co-founder and CTO',
        org: 'ROCS STUDIO, Paris',
        text: 'Photo and video production studio founded by five partners. I choose and deploy our digital tools, from the website to generative AI in the production workflow.',
        items: [],
      },
      {
        date: '2025 to 2026',
        title: 'AI Consultant',
        org: 'Wavestone, on assignment at Renault',
        text: '',
        items: [
          'Led the rollout of enterprise AI tools to 15,000 Renault users, in six waves, with an 89% adoption rate',
          'More than 50 generative AI training sessions for finance, engineering, IT and management, with up to 100 participants, in French and English',
          'Internal prompt engineering guides and adoption tracking through dashboards',
          'Automated processing in VBA of more than 10,000 rows of Viva Insights exports, previously done by hand, with indicators presented to steering and executive committees',
          'Alongside this, a strategic study on private 5G networks for road infrastructure',
        ],
      },
      {
        date: '2025',
        title: 'Salesforce Business Analyst',
        org: 'Saas.group, Crosstalent',
        text: '',
        items: [
          'Process analysis, user stories and backlog prioritisation, as the link between business teams and developers',
          'New Salesforce demo org, which became the official reference for sales presentations and client integrations',
          'Around 30 HR processes automated with Flow Builder and Apex components: onboarding, status management, access rights',
          'Acceptance testing: test cases, sandbox validation and issue tracking through to production',
          'Functional documentation and a tracking board to maintain deliverables',
        ],
      },
      {
        date: '2022 to 2024',
        title: 'IT Support Technician',
        org: 'Groupe IONIS',
        text: '',
        items: [
          'IT support for staff and students, equipment management and maintenance',
          'Configuration of the local network infrastructure: Wi-Fi, workstations, access control',
        ],
      },
    ],
    degree: {
      date: 'Graduated in 2025',
      title: 'Engineering degree (Master’s level)',
      org: 'EPITA, major in networks, telecoms and security',
      text: 'Network architecture, risk analysis (EBIOS RM), information security policy and security accreditation.',
    },
    certs: [
      ['CCNA 1', 'Networks', 'https://www.credly.com/badges/642d79d5-5fc1-4b8b-9429-f02ad479b5db'],
      ['CCNA 2', 'Routing', 'https://www.credly.com/badges/a67e4d8b-a920-4ff4-9cd8-b7f8f8821a82'],
      ['CCNA 3', 'Enterprise networking and security', 'https://www.credly.com/badges/92406dc4-2ab3-41dc-a926-23779228c003'],
    ],
    prep: {date: '2020 to 2022', title: 'Preparatory classes for engineering schools', org: 'Lycée Langevin-Wallon, physics, technology and engineering track (PTSI/PT)'},
  },
  rocs: {
    role: 'Co-founder and CTO since 2026',
    pitch: 'Photo and video production studio in Paris, “from script to final image”. Founded by five partners and run alongside my main work.',
    points: [
      ['Launch', 'Around ten shoots for events, content creators and restaurants.'],
      ['CTO role', 'Choice and deployment of digital production tools, the studio’s website and generative AI in the production workflow.'],
      ['White label', 'Support for event and communication agencies, with a selection delivered within 24 to 48 hours.'],
    ],
    cta: 'Visit rocs-studio.fr',
    alt: 'Homepage of the ROCS STUDIO website, in French: “L’image qui vous ressemble”',
  },
  works: {
    title: 'Featured work',
    text: 'Six personal projects designed and delivered end to end, from idea to release.',
    list: [PARIS, VEILLE, GUILLEMIN, MATCHER, CHKOBA, INVESTMENT],
    ui: {open: 'Open', details: 'Details', detailsOf: 'Details of', steps: 'Project steps', code: 'Code on GitHub', close: 'Close', caption: 'Generated clip, in French: the opening pages of', book: 'Journey to the End of the Night', colon: ':'},
    voice: {play: 'Play the clip', pause: 'Pause', position: 'Position in the clip', of: 'of'},
  },
  school: {
    title: 'EPITA projects',
    projects: (raw.projects as Project[]).map((p) => {
      const [summary, tags, goal, role, work] = PROJECTS[p.id];
      return {id: p.id, title: p.title, img: '/' + p.img, summary, tags, details: [['Goal', goal], ['Role', role], ['What I did', work]]};
    }),
    ui: {more: 'See the {n} other projects', less: 'Show fewer', tech: 'Technologies', visual: 'Image for the project', close: 'Close'},
  },
  skills: {
    title: 'Skills',
    rows: [
      ['Development', 'Python, Java, C, C++, C# and .NET, JavaScript, SQL, Bash'],
      ['Systems and cloud', 'Linux, Docker, Git, Azure, AWS, PostgreSQL, MongoDB'],
      ['Networks and telecoms', 'TCP/IP, OSPF, MPLS, VPN, Cisco, Wireshark, GNS3'],
      ['Security', 'EBIOS RM, security policies, accreditation, firewalls, access control'],
      ['Generative AI', 'Microsoft 365 Copilot, ChatGPT, Claude, Gemini, Mistral, LangChain, n8n, Make'],
      ['Data', 'Excel and VBA, Viva Insights, KPI definition, Power BI (basics)'],
      ['Business analysis', 'Requirements gathering, process analysis, specifications, backlog, acceptance testing, documentation, Salesforce'],
      ['Project', 'Business and technical scoping, steering committees, change management'],
      ['Languages', 'French (native), English (C1), Spanish (B2)'],
    ],
    tools: 'Tools',
  },
  contact: {
    title: 'A job, an assignment, a project?',
    text: 'Write to me, I reply within 48 hours.',
    form: {
      name: 'Name',
      email: 'Email',
      company: 'Company (optional)',
      message: 'Message',
      consent: 'I agree that my details may be used to contact me back',
      privacy: 'privacy',
      send: 'Send message',
      sending: 'Sending…',
      ok: 'Message received. I will reply within 48 hours.',
      check: 'Please check the highlighted fields',
      fallback: 'Write to me directly at',
      errors: {
        name: 'Please enter your name',
        email: 'Invalid email address',
        message: 'A few more words, please',
        consent: 'Your consent is needed so I can reply',
      },
      api: {
        invalid: 'Invalid request',
        limited: 'Too many messages, please try again in a few minutes',
        incomplete: 'Some fields are missing',
        unavailable: 'The email service is not responding',
        unknown: 'The message could not be sent',
      },
    },
  },
  footer: {privacy: 'Privacy', privacyHref: '/privacy', terms: 'Terms', termsHref: '/terms'},
  plain: {back: 'Back to the site'},
  notFound: {title: 'This page cannot be found', text: 'It may have been moved or deleted.', back: 'Back to the homepage'},
  thanks: {title: 'Message sent', text: 'Thank you, I will reply within 48 hours.', back: 'Back to the homepage'},
  legal: {
    privacyTitle: 'Privacy policy',
    termsTitle: 'Terms of use',
    privacy: `<h1>Privacy policy</h1>
<p class="legal-update">Last updated: December 2026</p>
<h2>1. Data controller</h2>
<p>Samy Bengriche, Paris, France<br />Contact: <a href="mailto:msbengriche@gmail.com">msbengriche@gmail.com</a></p>
<h2>2. Data collected</h2>
<p>This site only collects personal data through the contact form:</p>
<ul><li><strong>Name</strong> (required)</li><li><strong>Email address</strong> (required)</li><li><strong>Company</strong> (optional)</li><li><strong>Message</strong> (required)</li></ul>
<p>No sensitive data is collected. No profiling is carried out.</p>
<h2>3. Purpose and legal basis</h2>
<p>The data is used <strong>only to reply to your request</strong>. The legal basis is your <strong>explicit consent</strong> (a checkbox that must be ticked before sending), in accordance with Article 6(1)(a) of the GDPR.</p>
<h2>4. Recipients and processors</h2>
<p>Form messages are sent through <strong>Formspree</strong> (Formspree, Inc., USA), which acts as a processor to deliver the emails. Formspree is GDPR-compliant and covers transfers outside the EU with the European Commission’s standard contractual clauses (SCCs).</p>
<p>Emails are then received in the <strong>msbengriche@gmail.com</strong> mailbox hosted by Google (Google LLC, USA), which is also GDPR-compliant.</p>
<p>Your data is <strong>never sold, rented or shared</strong> with third parties for commercial purposes.</p>
<h2>5. Retention period</h2>
<p>Messages are kept for as long as needed to handle your request, then deleted after <strong>3 years at most</strong> from the last exchange.</p>
<h2>6. Cookies and analytics</h2>
<p>This site <strong>does not set any cookies</strong> and uses no analytics or advertising tracking tools. Only your theme preference (light or dark) is saved locally in your browser, and it is not sent to anyone.</p>
<h2>7. Your rights (GDPR)</h2>
<p>In accordance with Articles 15 to 22 of the GDPR, you have the following rights:</p>
<ul><li><strong>Right of access</strong>: obtain a copy of your data</li><li><strong>Right to rectification</strong>: correct inaccurate data</li><li><strong>Right to erasure</strong> (right to be forgotten)</li><li><strong>Right to restriction</strong> of processing</li><li><strong>Right to data portability</strong>: receive your data in a structured format</li><li><strong>Right to object</strong> to processing</li><li><strong>Right to withdraw your consent</strong> at any time</li></ul>
<p>To exercise these rights, write to <a href="mailto:msbengriche@gmail.com">msbengriche@gmail.com</a>. You will receive a reply within 30 days at most.</p>
<h2>8. Complaints</h2>
<p>If you believe your rights are not being respected, you can lodge a complaint with the <strong>CNIL</strong>, the French data protection authority: <a href="https://www.cnil.fr/en" target="_blank" rel="noopener">www.cnil.fr</a></p>
<h2>9. Security</h2>
<p>The site is served over <strong>HTTPS</strong>. Exchanges with Formspree and Google are encrypted (TLS). No data is stored in a local database.</p>
<h2>10. Hosting</h2>
<p>This site is hosted by <strong>Vercel</strong> (Vercel Inc., USA). Vercel may collect technical logs (IP address, user agent) for the security and proper operation of the service, in accordance with its own privacy policy. Form messages go through a function of the site hosted by Vercel, which forwards them to Formspree without storing them. Fonts are served by the site itself: no request is sent to Google Fonts.</p>`,
    terms: `<h1>Terms of use</h1>
<p class="legal-update">Last updated: December 2026</p>
<h2>1. Purpose</h2>
<p>These terms set out the conditions for using the website of Samy Bengriche, independent consultant, available at samybengriche.vercel.app.</p>
<h2>2. Access to the site</h2>
<p>The site is available free of charge to any user with internet access. All costs related to access (equipment, connection) are borne by the user.</p>
<h2>3. Intellectual property</h2>
<p>All content on this site (text, images, code, logo) is the exclusive property of Samy Bengriche, unless stated otherwise. Any reproduction without permission is prohibited.</p>
<h2>4. Liability</h2>
<p>Samy Bengriche strives to ensure that the information published is accurate, but cannot guarantee that it is free of errors. The site cannot be held liable for indirect damage related to its use.</p>
<h2>5. External links</h2>
<p>The site may contain links to third-party websites. Samy Bengriche has no control over these sites and accepts no responsibility for their content.</p>
<h2>6. Applicable law</h2>
<p>These terms are governed by French law. In the event of a dispute, the French courts have sole jurisdiction.</p>`,
  },
};

export default en;
