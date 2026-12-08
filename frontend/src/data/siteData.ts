export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  tags: string[];
  timeline: string;
  deliverables: string[];
  relatedCaseStudySlug: string;
  iconName: string;
}

export interface CaseStudyItem {
  id: number;
  slug: string;
  title: string;
  client: string;
  industry: string;
  service: string;
  summary: string;
  context: string;
  challenge: string;
  approach: string;
  solution: string;
  metrics: { label: string; value: string }[];
  techUsed: string[];
  liveUrl?: string;
  postUrl?: string;
  gallery: string[];
  published: boolean;
}

export interface TestimonialItem {
  id: number;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface TeamMemberItem {
  id: number;
  name: string;
  role: string;
  bio: string;
  avatarUrl: string;
}

export const TRUST_COUNTERS = [
  { label: 'Projects Delivered', value: 24, suffix: '+' }, // [PROJECTS_DELIVERED_COUNT]
  { label: 'Active Clients', value: 14, suffix: '+' }, // [ACTIVE_CLIENTS_COUNT]
  { label: 'Years Active', value: 3, suffix: '+' }, // [YEARS_ACTIVE]
  { label: 'Core Technologies', value: 18, suffix: '+' }, // [TECH_COUNT]
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'web-mobile',
    slug: 'web-and-mobile-development',
    title: 'Web and Mobile Development',
    shortDesc: 'Fast, accessible React web apps and responsive mobile experiences built for real users.',
    tags: ['React', 'TypeScript', 'Next/Vite', 'PWA'],
    timeline: '4 – 10 weeks',
    deliverables: [
      'Responsive component library & design tokens',
      'REST/GraphQL API integration & state management',
      'Core Web Vitals & SEO optimization',
      'Automated end-to-end & unit test suite',
    ],
    relatedCaseStudySlug: 'wit-solapur-official-website',
    iconName: 'Code2',
  },
  {
    id: 'custom-erp',
    slug: 'custom-software-and-erp',
    title: 'Custom Software and ERP',
    shortDesc: 'Tailored internal tools, academic portals, and workflow automation that replace spreadsheets.',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'RBAC'],
    timeline: '6 – 14 weeks',
    deliverables: [
      'Domain data modeling & Alembic migrations',
      'Role-based access control & audit logs',
      'CSV/PDF reporting & bulk import pipelines',
      'Zero-downtime deployment scripts',
    ],
    relatedCaseStudySlug: 'wit-solapur-official-website',
    iconName: 'Layers',
  },
  {
    id: 'ai-data',
    slug: 'ai-and-data-solutions',
    title: 'AI and Data Solutions',
    shortDesc: 'Practical analytics pipelines, forecasting dashboards, and LLM-assisted workflows.',
    tags: ['Python', 'Data Pipelines', 'Analytics', 'APIs'],
    timeline: '4 – 8 weeks',
    deliverables: [
      'Automated ETL & clean data warehouse schemas',
      'Interactive KPI & telemetry dashboards',
      'Document extraction & search indexing',
      'Evaluation benchmarks & cost guardrails',
    ],
    relatedCaseStudySlug: 'wit-solapur-official-website',
    iconName: 'Cpu',
  },
  {
    id: 'cloud-devops',
    slug: 'cloud-and-devops',
    title: 'Cloud and DevOps',
    shortDesc: 'Containerized deployments, CI/CD pipelines, and reliable monitoring on cloud infrastructure.',
    tags: ['Docker', 'AWS', 'CI/CD', 'Nginx'],
    timeline: '2 – 6 weeks',
    deliverables: [
      'Docker & Docker Compose production stacks',
      'Automated CI/CD build, test & release workflows',
      'SSL/TLS, rate limiting & backup automation',
      'Uptime alerting & structured log aggregation',
    ],
    relatedCaseStudySlug: 'wit-solapur-official-website',
    iconName: 'Cloud',
  },
  {
    id: 'ui-ux',
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    shortDesc: 'Clear information architecture, interactive prototypes, and WCAG 2.2 AA design systems.',
    tags: ['Design Systems', 'Figma', 'Accessibility', 'Prototyping'],
    timeline: '2 – 5 weeks',
    deliverables: [
      'User journey mapping & wireframes',
      'Light & dark mode token system',
      'Interactive clickable prototypes',
      'Developer-ready component specs',
    ],
    relatedCaseStudySlug: 'wit-solapur-official-website',
    iconName: 'Sparkles',
  },
  {
    id: 'maintenance',
    slug: 'maintenance-and-support',
    title: 'Maintenance and Support',
    shortDesc: 'Long-term SLAs, security patching, content updates, and performance tuning after launch.',
    tags: ['SLA', 'Security', 'Monitoring', '24/7 Support'],
    timeline: 'Ongoing Retainer',
    deliverables: [
      'Monthly dependency & security updates',
      'Performance & Lighthouse regression checks',
      'Priority bug fixes & feature iterations',
      'Quarterly architecture & scale reviews',
    ],
    relatedCaseStudySlug: 'wit-solapur-official-website',
    iconName: 'ShieldCheck',
  },
];

export const CASE_STUDIES_DATA: CaseStudyItem[] = [
  {
    id: 1,
    slug: 'wit-solapur-official-website',
    title: 'Walchand Institute of Technology, Solapur — Official Website Contribution',
    client: 'Walchand Institute of Technology, Solapur (SAPDJ Pathshala Trust)',
    industry: 'Higher Education',
    service: 'Web and Mobile Development',
    summary:
      'Contributing to the official web presence of an autonomous engineering institute established in 1983, serving seven engineering programs and campus-wide announcements.',
    context:
      'S. A. P. D. Jain Pathshala’s Walchand Institute of Technology, Solapur is an autonomous institute established in 1983 and run by the SAPDJ Pathshala Trust (dating to 1885). The site presents seven engineering programs including the new 2025 AI & Machine Learning program, accreditation highlights, hero slider events, and education news.',
    challenge:
      '[CHALLENGE_DESCRIPTION: Describe the specific layout, performance, or content-discovery challenges addressed during this engagement.]',
    approach:
      '[OUR_ROLE]: Design, development, and/or maintenance — structured around clear navigation for prospective students, faculty, and accreditation reviewers.',
    solution:
      '[WHAT_WE_BUILT]: Modules, pages, or features delivered for the institutional website.',
    metrics: [
      { label: 'Engineering Programs Showcased', value: '7' },
      { label: 'Institution Legacy', value: '1983' },
      { label: '[METRIC_3_LABEL]', value: '[METRIC_3_VAL]' },
    ],
    techUsed: ['[TECH_USED_1]', '[TECH_USED_2]', 'Responsive Web UI', 'SEO Foundations'],
    liveUrl: 'https://witsolapur.org/',
    gallery: ['/assets/wit/preview-1.png'],
    published: true,
  },
  {
    id: 2,
    slug: 'padmashali-matrimony',
    title: 'Padmashali Matrimony — Community Matchmaking Platform',
    client: 'Padmashali Community',
    industry: 'Community & Matrimony',
    service: 'Web and Mobile Development',
    summary:
      'Full-stack community matrimony platform comprising a member portal, an admin verification console, and a secure backend API for privacy-first matchmaking.',
    context:
      'Community matchmaking traditionally relied on informal referrals, PDF biodatas, and fragmented messaging groups. Padmashali Matrimony brings the entire discovery and verification experience into a dedicated, modern web platform.',
    challenge:
      'Balancing ease of profile discovery with strict member privacy, profile authenticity, and straightforward moderation for community administrators.',
    approach:
      'Architected a decoupled three-tier system with a member-facing client app, an isolated admin dashboard for profile approval and oversight, and a centralized backend API.',
    solution:
      'Delivered structured multi-step profile creation, partner preference filtering, interest/shortlist workflows, and role-based admin moderation tools.',
    metrics: [
      { label: 'Platform Architecture', value: '3 Apps' },
      { label: 'Profile Moderation', value: 'Admin Verified' },
      { label: 'Access Control', value: 'Privacy-First' },
    ],
    techUsed: ['React', 'TypeScript', 'Admin Dashboard', 'REST API', 'Responsive Web UI'],
    gallery: [],
    published: true,
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 1,
    quote:
      '[TESTIMONIAL_1_QUOTE: Replace with a verified client quote describing delivery speed, communication, and product quality.]',
    author: '[CLIENT_1_NAME]',
    role: '[CLIENT_1_ROLE]',
    company: '[CLIENT_1_COMPANY]',
  },
  {
    id: 2,
    quote:
      '[TESTIMONIAL_2_QUOTE: Bitnology Solutions translated our complex operational workflow into an intuitive React + Python platform ahead of schedule.]',
    author: '[CLIENT_2_NAME]',
    role: '[CLIENT_2_ROLE]',
    company: '[CLIENT_2_COMPANY]',
  },
  {
    id: 3,
    quote:
      '[TESTIMONIAL_3_QUOTE: Their attention to performance, mobile responsiveness, and clean architecture stood out from day one.]',
    author: '[CLIENT_3_NAME]',
    role: '[CLIENT_3_ROLE]',
    company: '[CLIENT_3_COMPANY]',
  },
];

export const TEAM_DATA: TeamMemberItem[] = [
  {
    id: 1,
    name: '[FOUNDER_NAME]',
    role: 'Founder & Lead Architect',
    bio: '[FOUNDER_BIO: Full-stack engineer specializing in React, Python FastAPI, and scalable web architecture.]',
    avatarUrl: '',
  },
  {
    id: 2,
    name: '[DESIGN_LEAD_NAME]',
    role: 'Product & UI/UX Designer',
    bio: '[DESIGN_LEAD_BIO: Focused on accessible design systems, clean typography, and purposeful interaction.]',
    avatarUrl: '',
  },
  {
    id: 3,
    name: '[BACKEND_ENGINEER_NAME]',
    role: 'Python & Cloud Engineer',
    bio: '[BACKEND_BIO: Builds resilient APIs, PostgreSQL data models, and Dockerized cloud deployments.]',
    avatarUrl: '',
  },
];

export const TECH_STACK = [
  'React',
  'TypeScript',
  'Python',
  'FastAPI',
  'Node.js',
  'PostgreSQL',
  'SQLAlchemy',
  'Docker',
  'AWS',
  'Tailwind CSS',
  'Framer Motion',
  'Vite',
];
