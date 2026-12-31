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
  priorityLabel?: string;
  verified: boolean;
  isPlaceholder?: boolean;
  imagePath?: string;
  previewImage?: string;
  secondaryPreviewImage?: string;
  secondaryPreviewLabel?: string;
  pdfUrl?: string;
  secondaryPdfLabel?: string;
  secondaryPdfUrl?: string;
  verifyUrl?: string;
  secondaryVerifyLabel?: string;
  secondaryVerifyUrl?: string;
  issueDate?: string;
  credentialId?: string;
  scoreOrGrade?: string;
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
  credlyUrl: 'https://www.credly.com/users/deepak-kumar.31114',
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
    title: 'KLU ERP (University ERP System)',
    subtitle: 'Full-Stack Role-Based Campus, Academic & Operations Platform',
    category: 'Full-Stack',
    badge: 'Flagship Project',
    isFlagship: true,
    stack: [
      'React.js',
      'Java',
      'Spring Boot',
      'PostgreSQL',
      'Spring Security',
      'JWT',
      'Tailwind CSS',
      'Spring Cloud Gateway',
      'Netflix Eureka',
    ],
    problem:
      'Fragmented campus workflows across admissions, attendance, proctored exams, hostels, finance, and messaging slow down university operations and complicate role governance.',
    solution:
      'Engineered a cloud-hosted microservices ERP uniting Spring Cloud API Gateway, Netflix Eureka, JWT-secured Spring Boot services, PostgreSQL, and a Liquid Glass React UI.',
    summary:
      'Full-stack, role-based university ERP platform digitizing academic, administrative, financial, and campus workflows across Student, Faculty, Admin, Admissions, and Hostel portals. Features JWT RBAC, proctored online exams, course group chats, financial ledgers, and a responsive dark/light Liquid Glass UI powered by Spring Boot microservices, Spring Cloud Gateway, and Netflix Eureka.',
    highlights: [
      'Role-based access control (RBAC) and stateless JWT authentication spanning Student, Faculty, Admin, Admissions, and Hostel portals.',
      'End-to-end admissions, fee verification, course registration, faculty approval, timetable synchronization, attendance, internal marks, and LMS assignments.',
      'Protected online examinations with scheduled access windows, fullscreen mode, camera/microphone checks, answer autosaving, and violation detection.',
      'Automatic course-based group chats, institutional ID direct messaging with multimedia attachments, plus hostel, library, and financial ledger workflows.',
      'Responsive Liquid Glass UI (React, Vite, Tailwind CSS) with dark/light themes backed by PostgreSQL, Spring Cloud Gateway, and Netflix Eureka on Vercel & Render.',
    ],
    architecture: [
      'React + Vite + Tailwind CSS Liquid Glass SPA (Vercel) with dark/light themes, exam proctoring & live chat UI',
      'Spring Cloud API Gateway + Netflix Eureka discovery routing JWT-authenticated Spring Boot microservices (Render)',
      'PostgreSQL persistence managing admissions, academics, proctored exams, messaging, hostels, library & ledgers',
    ],
    accentFrom: 'from-violet-500/25',
    accentTo: 'to-cyan-500/20',
    githubUrl: 'https://github.com/Deepak-yd/KLU-ERP',
    liveUrl: 'https://klu-erp.vercel.app/',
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
    githubUrl: 'https://github.com/Deepak-yd/DocuVault-AI',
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
    liveUrl: 'https://zippy-frontend-main.vercel.app/',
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
    id: 'aws-cloud-practitioner',
    title: 'AWS Certified Cloud Practitioner (CLF-C02)',
    issuer: 'Amazon Web Services (AWS)',
    badgeKey: 'aws',
    tag: 'Score: 981/1000',
    priorityLabel: 'Top Credential · Industry Cloud Cert',
    verified: true,
    previewImage: '/certificates/previews/aws-cloud-practitioner-cert.png',
    secondaryPreviewImage: '/certificates/previews/aws-cloud-practitioner-score.png',
    secondaryPreviewLabel: 'Score Report',
    pdfUrl: '/certificates/aws-cloud-practitioner-cert.pdf',
    secondaryPdfLabel: 'Score Report PDF',
    secondaryPdfUrl: '/certificates/aws-cloud-practitioner-score.pdf',
    issueDate: 'July 25, 2026 – July 25, 2029',
    credentialId: '1107932495d947ffb1a727b049e3423d · AWS06136266',
    scoreOrGrade: '981 / 1000 (PASS · Cutoff 700)',
    verifyUrl: 'https://aws.amazon.com/verification',
    secondaryVerifyLabel: 'View on Credly',
    secondaryVerifyUrl: 'https://www.credly.com/users/deepak-kumar.31114',
    hoverHint: 'AWS CLF-C02 · Score 981/1000 · Valid till July 2029',
    summary:
      'Passed the AWS Certified Cloud Practitioner (CLF-C02) exam with a scaled score of 981/1000 (Reg: 542329962), meeting competencies across Cloud Concepts (24%), Security & Compliance (30%), Cloud Technology & Services (34%), and Billing, Pricing & Support (12%).',
    skills: ['AWS Cloud', 'IAM & Security', 'Cloud Architecture', 'Pricing & Billing', 'EC2 / S3'],
  },
  {
    id: 'siemens-data-science-2026',
    title: 'Data Science Master Virtual Internship (8 Weeks)',
    issuer: 'Siemens Industry Software · AICTE & EduSkills',
    badgeKey: 'siemens',
    tag: 'Grade: O',
    priorityLabel: 'Enterprise Internship',
    verified: true,
    imagePath: '/certificates/siemens-data-science-2026.webp',
    issueDate: 'August – October 2026',
    credentialId: '4c7e8aed3e8d9537e7b4 · STU687e794e246651753119054',
    scoreOrGrade: 'Grade O · Outstanding (90–100)',
    hoverHint: '8-Week Siemens Virtual Internship · Offer Ref C18Y2026M101590639',
    summary:
      'Completed the 8-week AICTE–EduSkills Virtual Internship supported by Siemens Industry Software (India) Pvt. Ltd., covering AI/ML problem framing, data engineering, machine learning, model deployment, and RapidMiner AI Hub enterprise operations.',
    skills: ['Data Science', 'Data Engineering', 'Machine Learning', 'RapidMiner AI Hub', 'Model Deployment'],
  },
  {
    id: 'codec-ai-internship-2026',
    title: 'Artificial Intelligence Intern (2-Month AICTE & ICAC)',
    issuer: 'Codec Technologies Pvt. Ltd. · Google for Education Partner',
    badgeKey: 'codec',
    tag: 'AI Intern',
    priorityLabel: 'AI Internship',
    verified: true,
    previewImage: '/certificates/previews/codec-ai-internship-2026.png',
    pdfUrl: '/certificates/codec-ai-internship-2026.pdf',
    issueDate: '28 May 2026 – 28 July 2026',
    credentialId: 'CORPORATE6759d549ce59e1733940553',
    hoverHint: '2-Month AICTE & ICAC Approved AI Internship',
    summary:
      'Completed a 2-month AICTE & ICAC approved Artificial Intelligence internship program conducted by Codec Technologies Pvt. Ltd. (Google for Education Partner), under the National Internship Portal.',
    skills: ['Artificial Intelligence', 'Python & ML', 'Applied AI', 'Problem Solving'],
  },
  {
    id: 'ibm-skillsbuild-fe',
    title: 'Getting Started with Front-End and Web Development',
    issuer: 'IBM Skills Network · Coursera',
    badgeKey: 'ibm',
    tag: 'Oct 2025',
    priorityLabel: 'IBM Credential',
    verified: true,
    previewImage: '/certificates/previews/ibm-coursera-frontend-2025.png',
    secondaryPreviewImage: '/certificates/previews/ibm-credly-badge-2025.png',
    secondaryPreviewLabel: 'IBM Badge Cert',
    pdfUrl: '/certificates/ibm-coursera-frontend-2025.pdf',
    secondaryPdfLabel: 'IBM Badge PDF',
    secondaryPdfUrl: '/certificates/ibm-credly-badge-2025.pdf',
    issueDate: 'Oct 30, 2025',
    credentialId: 'VPQYM7AD4MTF',
    verifyUrl: 'https://www.credly.com/badges/ae82c94c-a0d1-4081-9479-0c57f285a105',
    secondaryVerifyLabel: 'Coursera Certificate',
    secondaryVerifyUrl: 'https://coursera.org/verify/VPQYM7AD4MTF',
    hoverHint: 'IBM Digital Credential · Credly & Coursera Verified',
    summary:
      'Authorized by IBM Skills Network and offered through Coursera. Covers semantic HTML5, modern CSS layouts, JavaScript fundamentals, responsive UI engineering, and front-end web standards.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design'],
  },
  {
    id: 'meta-frontend-dev',
    title: 'Introduction to Front-End Development',
    issuer: 'Meta · Coursera',
    badgeKey: 'meta',
    tag: 'Nov 2025',
    priorityLabel: 'Meta Credential',
    verified: true,
    previewImage: '/certificates/previews/meta-coursera-frontend-2025.png',
    pdfUrl: '/certificates/meta-coursera-frontend-2025.pdf',
    issueDate: 'Nov 6, 2025',
    credentialId: 'JM5I3GJX7Q3Y',
    verifyUrl: 'https://coursera.org/verify/JM5I3GJX7Q3Y',
    hoverHint: 'Authorized by Meta · Coursera Verified Certificate',
    summary:
      'Authorized by Meta and offered through Coursera. Covers web architecture, core HTML/CSS/JavaScript building blocks, UI frameworks, and responsive front-end development best practices.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'UI Frameworks', 'Responsive Design'],
  },
  {
    id: 'sih-2025-internal',
    title: 'Smart India Hackathon 2025 — Internal Round',
    issuer: "KL University · MDI&E & CIIE (MoE's Innovation Cell · AICTE)",
    badgeKey: 'sih',
    tag: 'Hackathon',
    priorityLabel: 'National Hackathon',
    verified: true,
    previewImage: '/certificates/previews/sih-2025-internal.png',
    pdfUrl: '/certificates/sih-2025-internal.pdf',
    issueDate: '2025',
    hoverHint: 'Certificate of Appreciation · SIH 2025 Internal Round',
    summary:
      'Awarded Certificate of Appreciation for actively participating in the Internal Round of Smart India Hackathon 2025 at KL University, contributing innovative software solutions.',
    skills: ['Smart India Hackathon', 'Innovation', 'Rapid Prototyping', 'Teamwork'],
  },
  {
    id: 'iot-tech-expo-2024',
    title: 'Meritorious Certificate — IoT Tech Expo 2024',
    issuer: 'KL University · Dept. of Basic Engineering Sciences – II',
    badgeKey: 'kl',
    tag: 'Meritorious',
    priorityLabel: 'Engineering Award',
    verified: true,
    imagePath: '/certificates/iot-tech-expo-2024.jpg',
    issueDate: '2024',
    hoverHint: 'IoT Tech Expo 2024 · Hardware-Software Integration Award',
    summary:
      'Presented in recognition of dedication, commitment, and excellence at the IoT Tech Expo 2024 organized by the Department of Basic Engineering Sciences – II, Freshman Engineering Department, KL University.',
    skills: ['IoT', 'Embedded Systems', 'Hardware-Software Integration'],
  },
  {
    id: 'cambridge-linguaskill',
    title: 'Linguaskill General Test (CEFR B1)',
    issuer: 'Cambridge English · KL University (IA143)',
    badgeKey: 'cambridge',
    tag: 'Avg: 157 · B1',
    priorityLabel: 'Global Assessment',
    verified: true,
    previewImage: '/certificates/previews/cambridge-linguaskill-2025.png',
    pdfUrl: '/certificates/cambridge-linguaskill-2025.pdf',
    issueDate: '20 March 2025',
    credentialId: 'IA143KLV-Y24-B 32-44 · Candidate 2400031114',
    scoreOrGrade: 'Avg 157 (B1) · L:157 (B1) · R:162 (B2) · S:160 (B2) · W:149 (B1)',
    verifyUrl: 'https://results.linguaskill.com',
    hoverHint: 'CEFR B1 Overall · B2 in Reading & Speaking',
    summary:
      'Assessed by Cambridge English Linguaskill General across Listening (157 · B1), Reading (162 · B2), Speaking (160 · B2), and Writing (149 · B1), demonstrating confident workplace and technical English proficiency.',
    skills: ['Reading B2', 'Speaking B2', 'Listening B1', 'Writing B1'],
  },
  {
    id: 'aicte-eh-internship',
    title: 'Ethical Hacking Virtual Internship (10 Weeks / 120 Hours)',
    issuer: 'AICTE · EduSkills Academy & APSCHE',
    badgeKey: 'aicte',
    tag: 'Grade: P · 120h',
    priorityLabel: 'Cybersecurity Internship',
    verified: true,
    previewImage: '/certificates/previews/aicte-eh-internship-2025.png',
    secondaryPreviewImage: '/certificates/previews/eduskills-eh-apsche-2025.png',
    secondaryPreviewLabel: 'APSCHE Cert',
    pdfUrl: '/certificates/aicte-eh-internship-2025.pdf',
    secondaryPdfLabel: 'APSCHE PDF',
    secondaryPdfUrl: '/certificates/eduskills-eh-apsche-2025.pdf',
    issueDate: 'July – September 2025 (Issued 30 Sep 2025)',
    credentialId: '4e7a8c51f4ddb6488670afb719d8deca · 2EBPY3H7HTDV',
    scoreOrGrade: 'Grade P (Pass) · 120 Hours · Student STU687e794e246651753119054',
    hoverHint: '10-Week / 120-Hour AICTE–EduSkills & APSCHE Ethical Hacking Internship',
    summary:
      'Completed the 10-week (120-hour) Ethical Hacking Virtual Internship organized by AICTE–EduSkills Academy in collaboration with the Andhra Pradesh State Council of Higher Education (APSCHE) under B.Tech CSE (Semester 3), KL University — covering ethical hacking workflows, network security concepts, and vulnerability assessment.',
    skills: ['Ethical Hacking', 'Network Security', 'Vulnerability Assessment', 'Cybersecurity', 'System Hardening'],
  },
];

export const CERT_PLACEHOLDERS: CertificationItem[] = [];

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
