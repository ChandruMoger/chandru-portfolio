import type {
  EmploymentEntry,
  ExecutiveHighlight,
  Profile,
  Project,
  RecognitionAndEducation,
  SkillCategory,
} from '../types/portfolio';

export const profile: Profile = {
  name: 'Chandrashekhar M',
  initials: 'CM',
  role: 'Senior Software Engineer',
  headline: 'Engineering scalable web, mobile & full-stack systems.',
  subheadline:
    'Senior Software Engineer at BT with 7+ years of experience crafting high-traffic enterprise applications across ReactJS, NextJS, Node.js, Flutter, Angular, and TypeScript.',
  yearsExperience: '7+',
  currentCompany: 'BT (British Telecom)',
  currentPeriod: 'June 2023 – Present',
  locationNote: 'Selected Onshore Key Resource · BT UK Collaboration',
  contact: {
    phone: '+91 87489 28536',
    phoneRaw: '+918748928536',
    email: 'mgrchandra04@gmail.com',
    linkedin: 'https://www.linkedin.com/in/chandrashekharmoger/',
    linkedinDisplay: 'linkedin.com/in/chandrashekharmoger',
  },
  stats: [
    { value: '7+ Yrs', label: 'Production Engineering' },
    { value: '5', label: 'Enterprise Products Delivered' },
    { value: 'Web + Mobile', label: 'React, Next.js, Flutter & Node' },
    { value: 'STAR 2021', label: 'Performer of the Quarter' },
  ],
  architectureLayers: [
    {
      layer: 'Web & UI Architecture',
      stack: 'ReactJS · NextJS · Angular 2+ · TypeScript · StencilJS · PWA',
      highlight: 'Reusable NPM component libraries & responsive multi-country UI',
    },
    {
      layer: 'Cross-Platform Mobile',
      stack: 'Flutter · Bloc · React Native',
      highlight: 'Consumer SIM, Broadband & mobile customer journeys',
    },
    {
      layer: 'Backend & Data Layer',
      stack: 'Node.js · Express · PostgreSQL · MongoDB · Sequelize ORM',
      highlight: 'REST APIs, JWT access/refresh auth & scheduled Cron jobs',
    },
    {
      layer: 'Cloud & Observability',
      stack: 'AWS · Dynatrace · JIRA · Figma',
      highlight: 'Production error tracing, log diagnostics & cloud deployments',
    },
  ],
};

export const executiveHighlights: ExecutiveHighlight[] = [
  {
    title: 'Full-Stack & Cross-Platform Depth',
    description:
      '7 years of hands-on expertise spanning ReactJS, NextJS, Angular 2+, TypeScript, JavaScript, Node.js, Express, MongoDB, PostgreSQL, Flutter (Bloc), and React Native.',
  },
  {
    title: 'Onshore Client Collaboration (BT UK)',
    description:
      'Selected as a key engineering resource to travel onshore and work directly with Client BT UK—bridging business requirements with technical execution.',
  },
  {
    title: 'Design Systems & NPM Packages',
    description:
      'Experienced in authoring dynamic, configuration-driven UI systems and publishing reusable StencilJS component libraries to NPM for multi-app adoption.',
  },
  {
    title: 'Rich Integrations & Observability',
    description:
      'Implemented JWT authentication, Axios interceptors, YouTube integration, Google Maps, MSG91 OTP flows, AWS cloud deployments, and Dynatrace telemetry.',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend & Web',
    summary: 'Modern component architectures, SSR, PWAs, and strict TypeScript frontends.',
    skills: [
      'ReactJS',
      'NextJS',
      'Angular 2+',
      'TypeScript',
      'JavaScript',
      'HTML5',
      'CSS3',
      'VueJS',
      'Svelte',
      'StencilJS',
      'Responsive Web Design',
      'PWA',
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile Apps',
    summary: 'Cross-platform mobile customer journeys with clean state architecture.',
    skills: ['Flutter', 'Bloc', 'React Native', 'Flutter Widgets'],
  },
  {
    id: 'backend',
    label: 'Backend & Databases',
    summary: 'Scalable REST services, token security, ORM modeling, and batch jobs.',
    skills: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'MongoDB',
      'PostgreSQL',
      'Sequelize ORM',
      'JWT Auth (Access & Refresh)',
      'Node.js Cron Jobs',
      'Basic Python',
    ],
  },
  {
    id: 'state-ui',
    label: 'State & UI Libraries',
    summary: 'Predictable application state and enterprise component suites.',
    skills: [
      'React Redux Thunk',
      'Angular NgRX',
      'PrimeNG',
      'KendoUI',
      'ReactStrap',
      'Bootstrap',
      'NPM Component Libraries',
      'Figma',
    ],
  },
  {
    id: 'cloud-tools',
    label: 'Cloud, Ops & Integrations',
    summary: 'Production monitoring, cloud hosting, third-party APIs, and agile delivery.',
    skills: [
      'AWS',
      'Dynatrace',
      'JIRA',
      'Axios Interceptors',
      'YouTube Integration',
      'Google Maps',
      'MSG91 OTP',
    ],
  },
];

export const employmentHistory: EmploymentEntry[] = [
  {
    id: 'bt',
    company: 'BT (British Telecom)',
    role: 'Senior Software Engineer',
    period: 'June 2023 – Present',
    current: true,
    location: 'Onshore & Offshore Collaboration · BT UK',
    projects: ['EE (Web & Mobile App)'],
    summary:
      'Leading frontend, backend data-flow, and Flutter mobile journey development for EE—UK’s No. 1 5G/4G telecom and fibre broadband platform—alongside Dynatrace observability.',
    tech: ['ReactJS', 'NextJS', 'Flutter', 'Node.js', 'Dynatrace'],
  },
  {
    id: 'assetone',
    company: 'AssetOne',
    role: 'Full Stack Developer',
    period: 'Nov 2020 – June 2023',
    current: false,
    location: 'Enterprise Consulting · PwC & Condé Nast',
    projects: ['Data Governance Portal (PwC)', 'Verso Platform (Condé Nast)'],
    summary:
      'Built full-stack enterprise governance workflows with React, TypeScript, Node.js, and PostgreSQL, and engineered reusable StencilJS NPM component libraries for Condé Nast’s global news platform.',
    tech: ['ReactJS', 'TypeScript', 'Node.js', 'PostgreSQL', 'StencilJS'],
  },
  {
    id: 'virtusa',
    company: 'Virtusa Corporation',
    role: 'Associate Consultant',
    period: 'Jul 2018 – Nov 2020',
    current: false,
    location: 'Telecom Engineering · BT Group plc',
    projects: ['MyBT', 'NG AutoFix'],
    summary:
      'Delivered customer account & billing portals and enterprise IT ticketing tools for BT Group plc using ReactJS, Angular 8, TypeScript, PrimeNG, and responsive UI patterns.',
    tech: ['ReactJS', 'Angular 8', 'TypeScript', 'JavaScript', 'PrimeNG', 'Bootstrap'],
  },
];

export const projects: Project[] = [
  {
    id: 'ee-bt',
    title: 'EE — Digital Commerce & Mobile App',
    shortTitle: 'EE',
    client: 'British Telecom',
    role: 'Senior Software Engineer',
    duration: 'June 2023 – Present',
    current: true,
    domains: ['react', 'mobile', 'backend'],
    domainLabels: ['Web & Next.js', 'Flutter Mobile', 'Observability'],
    techStack: ['ReactJS', 'NextJS', 'Flutter', 'Node.js', 'Dynatrace'],
    overview:
      'EE is a leading UK mobile network operator and internet service provider within BT Group. The platform enables customers to discover and purchase mobile phones, SIMs, and superfast 5G/4G and fibre home broadband deals seamlessly across web and mobile.',
    impact:
      'Delivered unified web & Flutter mobile journeys with production Dynatrace log and error tracing.',
    responsibilities: [
      'Designed user interfaces and implemented end-to-end data flow between UI and backend services to enhance user experience.',
      'Contributed across both the Web Application (ReactJS / NextJS) and Mobile Application (Flutter).',
      'Developed multiple customer-facing journeys in Flutter using custom and standard Flutter widgets.',
      'Monitored production reliability by tracing errors and analyzing application logs in Dynatrace.',
    ],
  },
  {
    id: 'data-governance-pwc',
    title: 'Data Governance Portal',
    shortTitle: 'Data Governance Portal',
    client: 'PwC',
    role: 'Full Stack Developer',
    duration: 'June 2022 – June 2023',
    domains: ['react', 'backend'],
    domainLabels: ['React & TypeScript', 'Node.js & PostgreSQL'],
    techStack: ['ReactJS', 'HTML5', 'CSS3', 'TypeScript', 'Node.js', 'PostgreSQL'],
    overview:
      'An enterprise web application for maintaining organizational data compliance, enabling employees to raise Privacy Impact Assessments (PIA) and execute lifecycle actions including escalate, extend, approve, reject, and complete tasks.',
    impact:
      'End-to-end JWT security, Axios error handling, PostgreSQL APIs, and automated Node.js Cron pre-processing.',
    responsibilities: [
      'Designed the user interface and engineered bi-directional data flow between React frontend and Node.js backend.',
      'Implemented JWT Authentication with access token and refresh token rotation on both client and server.',
      'Built centralized AXIOS Interceptors for consistent API error handling and token refresh manipulation.',
      'Developed Node.js REST APIs to query and persist governance records in PostgreSQL.',
      'Created scheduled Node.js Cron Jobs to pre-process organizational datasets reliably.',
    ],
  },
  {
    id: 'verso-condenast',
    title: 'Verso Platform',
    shortTitle: 'Verso Platform',
    client: 'Condé Nast',
    role: 'Consultant',
    duration: 'Nov 2020 – June 2022',
    domains: ['react', 'systems'],
    domainLabels: ['React & TypeScript', 'StencilJS Design System'],
    techStack: ['ReactJS', 'StencilJS', 'TypeScript', 'HTML5', 'CSS3'],
    overview:
      'A global multi-country news publishing web platform where UI components are completely dynamic—automatically selecting and rendering country-specific layouts and designs driven by configuration files.',
    impact:
      'Published reusable StencilJS component libraries to NPM consumed across multiple web applications.',
    responsibilities: [
      'Designed dynamic, configuration-driven user interfaces and implemented smooth UI-to-backend data flows.',
      'Engineered reusable web components using StencilJS and published them to NPM for shared use across multiple applications.',
    ],
  },
  {
    id: 'mybt',
    title: 'MyBT Account & Billing Portal',
    shortTitle: 'MyBT',
    client: 'BT Group plc',
    role: 'Senior Developer',
    duration: 'Feb 2020 – Nov 2020',
    domains: ['react'],
    domainLabels: ['ReactJS', 'State Management'],
    techStack: ['ReactJS', 'HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'TypeScript'],
    overview:
      'Customer self-service web application where BT showcases products and tailored offers, allowing customers to log in, manage their accounts, review purchased products and active plans, and inspect billing statements.',
    impact:
      'Architected clean React state management for seamless customer account and billing workflows.',
    responsibilities: [
      'Designed user interfaces and built responsive UI-to-backend data flows to ensure a smooth customer experience.',
      'Managed complex client-side application state in React across account, product, and billing modules.',
    ],
  },
  {
    id: 'ng-autofix',
    title: 'NG AutoFix Ticketing Suite',
    shortTitle: 'NG AutoFix',
    client: 'BT Group plc',
    role: 'Senior Developer',
    duration: 'Aug 2018 – Feb 2020',
    domains: ['react', 'systems'],
    domainLabels: ['Angular 8 & ReactJS', 'PrimeNG UI'],
    techStack: ['Angular 8', 'ReactJS', 'HTML5', 'Bootstrap', 'JavaScript', 'TypeScript', 'PrimeNG'],
    overview:
      'An enterprise software ticketing system engineered to streamline new user requests and resolve technical issues, delivering an intuitive workflow for both request submitters and support engineers.',
    impact:
      'Delivered responsive enterprise ticketing workflows powered by PrimeNG, Angular 8, and ReactJS.',
    responsibilities: [
      'Designed user interfaces and implemented reliable UI-to-backend data flows for ticket creation and resolution.',
      'Built responsive, accessible UI screens using enterprise component suites including PrimeNG and Bootstrap.',
    ],
  },
];

export const recognitionAndEducation: RecognitionAndEducation = {
  education: {
    degree: 'B.E. in Computer Science',
    institution: 'NMAM Institute of Technology, Nitte (VTU)',
    period: '2010 – 2014',
  },
  awards: [
    {
      title: 'STAR Performer of the Quarter',
      year: '2021',
      detail: 'Recognized for outstanding engineering delivery, ownership, and technical excellence.',
    },
    {
      title: 'Onshore Key Resource — BT UK',
      year: 'Client Recognition',
      detail:
        'Selected as one of the key resources to travel onshore and collaborate closely with Client BT UK.',
    },
  ],
};
