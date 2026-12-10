export interface CodingProfileItem {
  id: string;
  name: string;
  handle: string;
  url: string;
  accent: string;
  focus: string;
  codeTag: string;
}

export interface RoleCapability {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'IoT & Hardware' | 'Full-Stack' | 'AI & RAG' | 'Recruitment' | 'Quick-Commerce';
  stack: string[];
  problem: string;
  solution: string;
  summary: string;
  highlights: string[];
  architecture: string[];
  badge: string;
  isFlagship?: boolean;
  accentFrom: string;
  accentTo: string;
  githubUrl: string;
  liveUrl?: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  summary: string;
  items: string[];
}

export interface EducationItem {
  id: string;
  type: 'Education';
  title: string;
  institution: string;
  duration: string;
  fields: {
    university?: string;
    school?: string;
    department?: string;
    stream?: string;
    location: string;
    year: string;
  };
  hoverHint: string;
}

export interface LeadershipItem {
  id: string;
  type: 'Leadership';
  title: string;
  institution: string;
  duration: string;
  fields: {
    organization: string;
    role: string;
    location: string;
    duration: string;
    responsibilities: string;
  };
  hoverHint: string;
}

export type CareerEntry = EducationItem | LeadershipItem;

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  badgeKey: string;
  tag: string;
  verified: boolean;
  isPlaceholder?: boolean;
  imagePath?: string;
  verifyUrl?: string;
  hoverHint: string;
  summary: string;
  skills: string[];
}

export const PROFILE = {
  name: 'Deepak Kumar',
  shortName: 'Deepak',
  initials: 'DK',
  specialization: 'Computer Science & Engineering (Cloud Engineering)',
  degree: 'B.Tech in Computer Science & Engineering (Cloud Engineering)',
  university: 'KL University',
  location: 'KL University, Vaddeswaram, Andhra Pradesh',
  degreePeriod: '2024–2028',
  phone: '+91-9229603191',
  email: '2400031114@kluniversity.in',
  githubHandle: 'github.com/Deepak-yd',
  githubUrl: 'https://github.com/Deepak-yd',
  linkedinHandle: 'linkedin.com/in/deepak-kumar-707a07339',
  linkedinUrl: 'https://www.linkedin.com/in/deepak-kumar-707a07339',
  credlyUrl: 'https://www.linkedin.com/in/deepak-kumar-707a07339',
  availability: 'Seeking Software Engineering Internship & New Graduate Opportunities',
  summary:
    'Computer Science & Engineering undergraduate specializing in Cloud Engineering at KL University, Vaddeswaram, Andhra Pradesh (2024–2028). Passionate about full-stack engineering, distributed backend architecture, cloud infrastructure, and AI-powered software systems using Java, Spring Boot, Python, React.js, and PostgreSQL.',
  schoolSummary:
    'Completed CBSE Class XII at Delhi Public School, Dhanbad (2024) and CBSE Class X at Kids Garden Secondary School, Dhanbad (2022).',
};

export const CODING_PROFILES: CodingProfileItem[] = [
  {
    id: 'leetcode',
    name: 'LeetCode',
    handle: 'klu2400031114',
    url: 'https://leetcode.com/u/klu2400031114/',
    accent: '#FFA116',
    focus: 'DSA & Algorithms',
    codeTag: 'NODE-01',
  },
  {
    id: 'codechef',
    name: 'CodeChef',
    handle: 'kl2400031114',
    url: 'https://www.codechef.com/users/kl2400031114',
    accent: '#E2B07E',
    focus: 'Competitive Coding',
    codeTag: 'NODE-02',
  },
  {
    id: 'codeforces',
    name: 'Codeforces',
    handle: '_Deepak_kr_yadav',
    url: 'https://codeforces.com/profile/_Deepak_kr_yadav',
    accent: '#38BDF8',
    focus: 'Contests & Speed',
    codeTag: 'NODE-03',
  },
  {
    id: 'hackerrank',
    name: 'HackerRank',
    handle: 'h2400031114',
    url: 'https://www.hackerrank.com/profile/h2400031114',
    accent: '#00EA64',
    focus: 'Problem Solving',
    codeTag: 'NODE-04',
  },
];

export const WHAT_I_DO_ROLES: RoleCapability[] = [
  {
    id: 'fullstack',
    title: 'Full-Stack Web Engineering',
    shortTitle: 'FULL-STACK',
    summary:
      'Building responsive, scalable web applications using React.js, TypeScript/JavaScript, Spring Boot, and REST APIs.',
    tags: ['React.js', 'TypeScript', 'JavaScript', 'Spring Boot', 'REST APIs'],
  },
  {
    id: 'backend',
    title: 'Backend & Microservices Architecture',
    shortTitle: 'BACKEND',
    summary:
      'Designing secure, high-throughput backend services with Java, Spring Security, JWT authentication, and relational databases (PostgreSQL, MySQL).',
    tags: ['Java', 'Spring Security', 'JWT', 'PostgreSQL', 'MySQL'],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps Engineering',
    shortTitle: 'CLOUD & DEVOPS',
    summary:
      'Containerizing applications with Docker, managing Linux environments, and deploying cloud-native workloads on AWS.',
    tags: ['AWS', 'Docker', 'Linux', 'Git', 'Maven'],
  },
  {
    id: 'ai',
    title: 'AI & Intelligent Systems Integration',
    shortTitle: 'AI & RAG',
    summary:
      'Developing Retrieval-Augmented Generation (RAG) pipelines, document intelligence workflows, and ML-backed applications in Python.',
    tags: ['Python', 'FastAPI', 'pgvector', 'Hybrid Search', 'AI/ML'],
  },
];

export const HIGHLIGHTS = [
  {
    label: 'University · 2024–2028',
    value: 'KL University · CSE Cloud Engineering',
    hint: 'Vaddeswaram, Andhra Pradesh',
  },
  {
    label: 'Primary Engineering Stack',
    value: 'Java · Spring Boot · Python · React · PostgreSQL',
    hint: 'Distributed Backends, Cloud & AI Systems',
  },
  {
    label: 'Schooling Foundation',
    value: 'DPS Dhanbad (XII, 2024) · Kids Garden (X, 2022)',
    hint: 'CBSE Science & Mathematics Track',
  },
  {
    label: 'Role Focus',
    value: 'SWE Internships & New Graduate Roles',
    hint: 'Click to inspect full Web Resume & Contact',
  },
];

export const GAME_LANGUAGE_TOKENS = [
  { id: 'java', label: 'Java', accent: '#F89820' },
  { id: 'python', label: 'Python', accent: '#FFD43B' },
  { id: 'c', label: 'C', accent: '#659AD2' },
  { id: 'cpp', label: 'C++', accent: '#38BDF8' },
  { id: 'js', label: 'JavaScript', accent: '#F7DF1E' },
  { id: 'ts', label: 'TypeScript', accent: '#60A5FA' },
  { id: 'sql', label: 'SQL', accent: '#38BDF8' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    label: 'Programming Languages',
    summary: 'Core systems, object-oriented, scripting, and query languages.',
    items: ['Java', 'Python', 'C', 'C++', 'JavaScript', 'SQL'],
  },
  {
    id: 'frameworks',
    label: 'Frameworks & Web',
    summary: 'Responsive frontends, secure REST API backends, and stateless JWT auth.',
    items: [
      'React.js',
      'Spring Boot',
      'Spring Security',
      'JWT',
      'Tailwind CSS',
      'HTML5',
      'CSS3',
      'REST APIs',
    ],
  },
  {
    id: 'db-cloud',
    label: 'Databases & Cloud',
    summary: 'Relational persistence, containerization, Linux administration, and AWS cloud workloads.',
    items: ['PostgreSQL', 'MySQL', 'AWS', 'Docker', 'Linux'],
  },
  {
    id: 'tools',
    label: 'Developer Platforms & Tools Used',
    summary: 'Version control, IDEs, API testing suites, and automated dependency builds.',
    items: ['Git', 'GitHub', 'VS Code', 'IntelliJ IDEA', 'Postman', 'Maven'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'iot-robotic-hand',
    title: 'IoT-Based Robotic Hand',
    subtitle: 'Sensor-Driven Actuation & Embedded Hardware Prototype',
    category: 'IoT & Hardware',
    badge: 'Meritorious Certificate',
    stack: ['IoT', 'Embedded Systems', 'Hardware-Software Integration'],
    problem:
      'Translate human hand/sensor motion into low-latency, repeatable multi-finger mechanical actuation.',
    solution:
      'Engineered a sensor-driven microcontroller firmware pipeline driving servo actuation in real time.',
    summary:
      'Gesture-controlled / sensor-driven robotic hand prototype engineered for precision finger actuation and real-time microcontroller response. Showcased at the KL University IoT Tech Expo, earning a Meritorious Certificate for hardware-software integration.',
    highlights: [
      'Gesture-controlled / sensor-driven robotic hand prototype engineered for precision finger actuation.',
      'Real-time microcontroller signal sampling and low-latency servo synchronization.',
      'Showcased at the KL University IoT Tech Expo, earning a Meritorious Certificate for hardware-software integration.',
    ],
    architecture: [
      'Flex/motion input sensor array capturing real-time finger joint telemetry',
      'Embedded microcontroller PWM control loop translating signals to calibrated angles',
      'Multi-channel servo actuation harness demonstrated live at KL University IoT Tech Expo',
    ],
    accentFrom: 'from-emerald-500/25',
    accentTo: 'to-teal-500/20',
    githubUrl: 'https://github.com/Deepak-yd',
  },
  {
    id: 'college-erp',
    title: 'College ERP Management System',
    subtitle: 'Role-Based Institutional ERP & Academic Operations Platform',
    category: 'Full-Stack',
    badge: 'Flagship Project',
    isFlagship: true,
    stack: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'React.js', 'PostgreSQL'],
    problem:
      'Unify fragmented student profiles, faculty workflows, attendance, and academic records behind strict RBAC.',
    solution:
      'Built a stateless JWT-secured Spring Boot REST backend paired with PostgreSQL and a responsive React SPA.',
    summary:
      'Full-stack university ERP platform managing student records, faculty workflows, attendance, and academic operations. Built secure REST APIs with Spring Boot, role-based access control (RBAC) with JWT authentication, PostgreSQL data persistence, and a responsive React.js interface.',
    highlights: [
      'Managed end-to-end student records, faculty workflows, attendance tracking, and academic operations.',
      'Engineered secure Spring Boot REST APIs backed by Spring Security and JWT role-based access control (RBAC).',
      'Designed normalized PostgreSQL persistence paired with a responsive React.js client.',
    ],
    architecture: [
      'React.js multi-role SPA client (Student, Faculty, and Admin dashboards)',
      'Spring Boot + Spring Security REST tier enforcing JWT RBAC claims',
      'PostgreSQL relational schema managing enrollments, faculty schedules, and attendance CRUD',
    ],
    accentFrom: 'from-violet-500/25',
    accentTo: 'to-cyan-500/20',
    githubUrl: 'https://github.com/Deepak-yd',
  },
  {
    id: 'docuvault-ai',
    title: 'DocuVault AI',
    subtitle: 'Role-Aware Enterprise RAG & Document Intelligence Platform',
    category: 'AI & RAG',
    badge: 'Enterprise RAG',
    stack: ['Python', 'FastAPI', 'Spring Boot', 'PostgreSQL (pgvector)', 'React.js', 'Docker'],
    problem:
      'Enterprise Q&A bots leak unauthorized documents across roles and hallucinate unsupported answers without citations.',
    solution:
      'Combined Spring Boot JWT RBAC pre-filtering with FastAPI hybrid search (vector + keyword) and page-cited RAG.',
    summary:
      'Enterprise document intelligence and Q&A platform enabling users to upload multi-page PDFs and query them in natural language with page-level source citations. Combines Spring Boot JWT role-based access filtering with a Python FastAPI hybrid search (vector + keyword) and reranking pipeline to prevent AI hallucinations.',
    highlights: [
      'Multi-page PDF ingestion and natural-language Q&A returning verifiable page-level source citations.',
      'Integrated Spring Boot JWT role-based access filtering ahead of retrieval so users query only authorized docs.',
      'Built Python FastAPI hybrid retrieval (pgvector semantic + keyword search) with reranking to curb hallucinations.',
    ],
    architecture: [
      'React.js upload & citation-highlighted chat workspace containerized via Docker',
      'Spring Boot Auth & RBAC Gateway issuing scoped document access permissions',
      'Python FastAPI RAG microservice querying PostgreSQL (pgvector) via hybrid search + reranking',
    ],
    accentFrom: 'from-cyan-500/25',
    accentTo: 'to-indigo-500/20',
    githubUrl: 'https://github.com/Deepak-yd',
  },
  {
    id: 'prohire',
    title: 'ProHire',
    subtitle: 'End-to-End Recruitment & Talent-Hiring Platform',
    category: 'Recruitment',
    badge: 'Live Web App',
    stack: ['Full-Stack', 'React.js', 'Spring Boot', 'PostgreSQL', 'REST APIs'],
    problem:
      'Recruiters and candidates lose visibility across scattered job boards, resume screening spreadsheets, and status threads.',
    solution:
      'Unified job postings, candidate tracking, resume screening, and role-based dashboards into one full-stack portal.',
    summary:
      'End-to-end recruitment and talent-hiring platform streamlining job postings, candidate application tracking, resume screening workflows, and role-based dashboards for recruiters and applicants.',
    highlights: [
      'Streamlined job postings, candidate application tracking, and structured resume screening workflows.',
      'Built role-based dashboards tailored for both recruiters and job applicants.',
      'Integrated Spring Boot REST APIs with PostgreSQL persistence and live React.js deployment.',
    ],
    architecture: [
      'React.js dual-persona frontend dashboards for recruiters and applicants',
      'Spring Boot REST API layer coordinating listings, screenings, and application states',
      'PostgreSQL database persisting job openings, candidate profiles, and hiring pipelines',
    ],
    accentFrom: 'from-sky-500/25',
    accentTo: 'to-cyan-500/20',
    githubUrl: 'https://github.com/Deepak-yd/Prohire',
    liveUrl: 'https://prohire-eight.vercel.app/',
  },
  {
    id: 'zippy',
    title: 'Zippy',
    subtitle: 'Fast Delivery & Utility Web Platform',
    category: 'Quick-Commerce',
    badge: 'Live Web App',
    stack: ['Full-Stack', 'JavaScript', 'React.js', 'Backend APIs', 'Database'],
    problem:
      'Deliver instant product discovery, smooth onboarding, and live order tracking without sluggish mobile page loads.',
    solution:
      'Built a lightweight responsive React UI synced with real-time backend order APIs and persistent storage.',
    summary:
      'Fast, lightweight delivery/utility web platform designed for seamless user onboarding, real-time order/request tracking, and clean responsive performance.',
    highlights: [
      'Engineered seamless user onboarding and lightweight responsive UI components in React.js.',
      'Integrated real-time order/request tracking backed by scalable backend APIs and persistent database state.',
    ],
    architecture: [
      'Responsive JavaScript & React.js storefront optimized for low-latency mobile interactions',
      'Backend REST & real-time status APIs managing requests and fulfillment lifecycle',
      'Persistent database backing orders, user sessions, and fulfillment logs',
    ],
    accentFrom: 'from-amber-500/25',
    accentTo: 'to-rose-500/20',
    githubUrl: 'https://github.com/Deepak-yd/zippy',
    liveUrl: 'https://zippy-frontend-main.vercel.app',
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'klu-btech',
    type: 'Education',
    title: 'B.Tech in Computer Science & Engineering',
    institution: 'KL University (Koneru Lakshmaiah Education Foundation)',
    duration: '2024 – 2028',
    fields: {
      university: 'KL University (Koneru Lakshmaiah Education Foundation)',
      department: 'Computer Science & Engineering (Cloud Engineering Specialization)',
      location: 'Vaddeswaram, Andhra Pradesh',
      year: '2024 – 2028',
    },
    hoverHint: 'Cloud Engineering Specialization · Vaddeswaram, AP',
  },
  {
    id: 'dps-xii',
    type: 'Education',
    title: 'CBSE Class XII (Senior Secondary)',
    institution: 'Delhi Public School',
    duration: '2024',
    fields: {
      school: 'Delhi Public School',
      stream: 'Science & Mathematics',
      location: 'Dhanbad, Jharkhand',
      year: '2024',
    },
    hoverHint: 'Science & Mathematics · Dhanbad, Jharkhand',
  },
  {
    id: 'kids-garden-x',
    type: 'Education',
    title: 'CBSE Class X (Secondary)',
    institution: 'Kids Garden Secondary School',
    duration: '2022',
    fields: {
      school: 'Kids Garden Secondary School',
      location: 'Dhanbad, Jharkhand',
      year: '2022',
    },
    hoverHint: 'Dhanbad, Jharkhand · Secondary Board',
  },
];

export const LEADERSHIP_ITEMS: LeadershipItem[] = [
  {
    id: 'codm-club',
    type: 'Leadership',
    title: 'Team Leader — CODM eSports Club',
    institution: 'KL University Mobile eSports Club',
    duration: 'Dec 2024 – Present',
    fields: {
      organization: 'KL University Mobile eSports Club',
      role: 'Team Leader',
      location: 'Vaddeswaram, Andhra Pradesh',
      duration: 'Dec 2024 – Present',
      responsibilities:
        'Led team coordination, practice sessions, strategy planning, and inter-college tournament participation.',
    },
    hoverHint: 'Team coordination, strategy planning & inter-college tournaments',
  },
  {
    id: 'kutumb-society',
    type: 'Leadership',
    title: 'Coordinator — Kutumb Society',
    institution: 'Kutumb Society, KL University',
    duration: 'Jan 2025 – Present',
    fields: {
      organization: 'Kutumb Society, KL University',
      role: 'Event & Student Coordinator',
      location: 'Vaddeswaram, Andhra Pradesh',
      duration: 'Jan 2025 – Present',
      responsibilities:
        'Coordinated cultural events, logistics, and campus-wide student engagement activities.',
    },
    hoverHint: 'Cultural event logistics & campus-wide student engagement',
  },
];

export const TIMELINE: CareerEntry[] = [...LEADERSHIP_ITEMS, ...EDUCATION_ITEMS];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'aicte-eh-internship',
    title: 'Ethical Hacking Virtual Internship',
    issuer: 'AICTE & EduSkills Academy',
    badgeKey: 'aicte',
    tag: 'Verified',
    verified: true,
    hoverHint: 'Virtual Internship · Penetration Testing & Network Security',
    summary:
      'Completed hands-on virtual internship structured around ethical hacking workflows, network security concepts, and vulnerability assessment.',
    skills: ['Ethical Hacking', 'Network Security', 'Vulnerability Assessment'],
  },
  {
    id: 'eduskills-eh-cert',
    title: 'Ethical Hacking Certification',
    issuer: 'EduSkills Academy',
    badgeKey: 'eduskills',
    tag: 'Verified',
    verified: true,
    hoverHint: 'Security Testing, Defensive Analysis & Hardening Concepts',
    summary:
      'Earned verified completion certification demonstrating foundational cybersecurity, threat discovery, and ethical defense practices.',
    skills: ['Cybersecurity', 'System Hardening', 'Security Analysis'],
  },
  {
    id: 'ibm-skillsbuild-fe',
    title: 'Getting Started with Front-End and Web Development',
    issuer: 'IBM SkillsBuild',
    badgeKey: 'ibm',
    tag: 'Verified',
    verified: true,
    imagePath: '/badges/ibm-frontend.png',
    hoverHint: 'IBM Digital Credential · Responsive UI & Web Standards',
    summary:
      'Completed IBM SkillsBuild curriculum covering semantic HTML5, modern CSS layouts, JavaScript basics, and accessible web design principles.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design'],
  },
  {
    id: 'cambridge-linguaskill',
    title: 'Linguaskill General Test (CEFR B1)',
    issuer: 'Cambridge English',
    badgeKey: 'cambridge',
    tag: 'Verified',
    verified: true,
    hoverHint: 'CEFR Level B1 · Reading, Listening, Writing & Speaking',
    summary:
      'Assessed by Cambridge English Linguaskill across workplace & technical communication domains, achieving certified CEFR B1 proficiency.',
    skills: ['Technical Communication', 'CEFR B1 Certified', 'Documentation'],
  },
];

export const CERT_PLACEHOLDERS: CertificationItem[] = [
  {
    id: 'slot-add-1',
    title: 'Add Certificate / Badge',
    issuer: 'Drop image in public/certificates/',
    badgeKey: 'aws',
    tag: 'Slot 01',
    verified: false,
    isPlaceholder: true,
    hoverHint: 'Ready for uploaded badge/certificate image & verify URL',
    summary:
      'Modular placeholder slot ready to link an uploaded certificate file (e.g. /certificates/your-cert.png) and official verification URL.',
    skills: ['Upload Image', 'Add Credential URL'],
  },
  {
    id: 'slot-add-2',
    title: 'Add Certificate / Badge',
    issuer: 'Drop image in public/certificates/',
    badgeKey: 'docker',
    tag: 'Slot 02',
    verified: false,
    isPlaceholder: true,
    hoverHint: 'Modular certificate card template for cloud or backend credentials',
    summary:
      'Drop your badge or PDF snapshot into public/certificates/ and register its filename inside src/data/resume.ts to display it here.',
    skills: ['Cloud / DevOps', 'Backend Credential'],
  },
];

export const COURSEWORK = [
  'Data Structures',
  'Design & Analysis of Algorithms',
  'Object-Oriented Programming',
  'DBMS',
  'Operating Systems',
  'Computer Networks',
  'AI & Machine Learning',
  'Cloud Infrastructure & Services',
  'Full-Stack Application Development',
  'Front-End Development Frameworks',
  'Discrete Mathematics',
  'Linear Algebra',
  'Probability & Statistics',
  'Digital Design',
  'Computer Architecture',
];
