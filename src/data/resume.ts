export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Full-Stack' | 'Cloud & DevOps' | 'AI / ML' | 'IoT & Embedded';
  stack: string[];
  summary: string;
  highlights: string[];
  architecture: string[];
  badge: string;
  accentFrom: string;
  accentTo: string;
  githubUrl: string;
  liveUrl?: string;
  articleUrl?: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export interface TimelineItem {
  id: string;
  type: 'Education' | 'Leadership' | 'Internship';
  title: string;
  organization: string;
  period: string;
  location?: string;
  metric?: string;
  details: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  expires?: string;
  credentialId?: string;
  scoreBadge?: string;
  verifyUrl?: string;
  category: 'Cloud & AI' | 'Backend & DB' | 'Web & Git' | 'Security & Data' | 'Achievements';
  tag: string;
}

export interface VisualBadgeItem {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  imagePath?: string;
  emblem?: 'aws' | 'mongodb' | 'cisco-ai' | 'cisco-cyber' | 'cisco-data';
  verifyUrl?: string;
  subtitle: string;
}

export const PROFILE = {
  name: 'Deepak Kumar',
  shortName: 'Deepak',
  initials: 'DK',
  roleHeadline: 'Bachelor of Technology in Computer Science and Engineering',
  rotatingRoles: [
    'Full-Stack Developer',
    'AWS Certified Cloud Practitioner (981/1000)',
    'Java, Spring Boot & React Builder',
    'Cloud, DevOps & AI Systems Explorer',
  ],
  location: 'K L University, Vaddeswaram, AP',
  phone: '+91-9229603191',
  email: '2400031114@kluniversity.in',
  githubHandle: 'github.com/Deepak-yd',
  githubUrl: 'https://github.com/Deepak-yd',
  linkedinHandle: 'linkedin.com/in/deepak-kumar-707a07339',
  linkedinUrl: 'https://www.linkedin.com/in/deepak-kumar-707a07339',
  credlyUrl: 'https://www.credly.com/users/deepak-kumar.31114',
  portraitPath: '/images/deepak-portrait.jpg',
  availability: 'AWS Cloud Certified (981/1000) · Seeking SWE Internships & New Grad Roles',
  summary:
    'Computer Science undergraduate at K L University (CGPA 7.89) and AWS Certified Cloud Practitioner (981/1000) building full-stack platforms with Java, Spring Boot, React.js, Next.js, Node.js, PostgreSQL, MySQL, and MongoDB—alongside cloud governance, cybersecurity, and AI workflows.',
};

export const HIGHLIGHTS = [
  { label: 'AWS Certified', value: 'CLF-C02 · Score 981/1000' },
  { label: 'B.Tech CSE', value: 'K L University · 7.89 CGPA' },
  { label: 'Core Stack', value: 'Java · Spring · React · SQL/NoSQL' },
  { label: 'GitHub & Live', value: '6 Public Repos · 3 Live Demos' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    label: 'Languages',
    items: ['Java', 'Python', 'C', 'C++', 'JavaScript'],
  },
  {
    id: 'frontend',
    label: 'Frontend & Design',
    items: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite', 'React Router', 'Figma'],
  },
  {
    id: 'backend',
    label: 'Backend & Databases',
    items: [
      'Spring Boot 3',
      'Spring Security',
      'Spring Data JPA',
      'REST APIs',
      'JWT Authentication',
      'Node.js',
      'Express',
      'Socket.io',
      'PostgreSQL',
      'MySQL',
      'MongoDB',
    ],
  },
  {
    id: 'cloud-tools',
    label: 'Cloud, DevOps & Tools',
    items: [
      'Amazon Web Services (AWS)',
      'Microsoft Azure',
      'Azure Policy & Automanage',
      'Docker',
      'Kubernetes',
      'Terraform',
      'Linux',
      'Git',
      'GitHub',
      'VS Code',
      'Jupyter',
      'Maven',
      'Postman',
      'IntelliJ IDEA',
      'Arduino IDE',
    ],
  },
  {
    id: 'data-ai',
    label: 'AI, Security & Data',
    items: [
      'AI / ML',
      'Computer Vision',
      'Data Analysis',
      'Big Data',
      'Data Modeling',
      'Cybersecurity',
      'Microsoft Power BI',
      'Microsoft Excel',
    ],
  },
  {
    id: 'core-cs',
    label: 'Core CS & Leadership',
    items: [
      'Data Structures',
      'Advanced Data Structures',
      'Algorithms',
      'Object-Oriented Programming',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
      'System Design',
      'LaTeX',
      'Team Management',
      'Strategy',
    ],
  },
];

export const MARQUEE_ROW_ONE = [
  'AWS Certified (981/1000)',
  'Java 17',
  'Spring Boot 3',
  'React.js',
  'Next.js',
  'Node.js',
  'MongoDB',
  'PostgreSQL',
  'MySQL',
  'Tailwind CSS',
];

export const MARQUEE_ROW_TWO = [
  'Microsoft Azure',
  'Docker',
  'Kubernetes',
  'Terraform',
  'Socket.io',
  'Data Analytics',
  'Cybersecurity',
  'Power BI',
  'GitHub Foundations',
  'Arduino IDE',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'nexus-hub',
    title: 'Nexus Hub – Student Info & LMS Portal',
    subtitle: 'Role-Based ERP + LMS · React 18 & Spring Boot 3',
    category: 'Full-Stack',
    stack: ['React 18', 'Vite', 'Tailwind CSS', 'Java 17', 'Spring Boot 3', 'Spring Security', 'JWT', 'MySQL 8'],
    summary:
      'A role-based Student Information and Learning Management Portal featuring dedicated student, faculty, administrator, and LMS workspaces.',
    highlights: [
      'Built React 18 + Vite + React Router + Tailwind CSS frontend with student, faculty, admin, and LMS pages.',
      'Engineered Java 17 + Spring Boot 3 REST API with Spring Security, JWT authentication, and Spring Data JPA.',
      'Modeled MySQL 8 entities covering users, enrollments, assignments, attendance, marks, audit logs, and system topology.',
    ],
    architecture: [
      'React 18 + Tailwind SPA routing across /api/auth, /api/dashboard, /api/lms, and /api/admin',
      'Spring Boot 3 + Spring Security + JWT stateless RBAC backend',
      'MySQL 8 relational schema managed via Hibernate / JPA',
    ],
    badge: 'GitHub · Java + React',
    accentFrom: 'from-cyan-500/25',
    accentTo: 'to-indigo-500/20',
    githubUrl: 'https://github.com/Deepak-yd/Nexus-Hub',
  },
  {
    id: 'zippy-ecommerce',
    title: 'Zippy – Quick-Commerce Platform',
    subtitle: 'Live Multi-Vendor E-Commerce & Real-Time Tracking',
    category: 'Full-Stack',
    stack: ['React.js', 'Vite', 'Tailwind CSS', 'Express', 'Socket.io', 'MongoDB', 'Razorpay', 'Cloudinary'],
    summary:
      'Full-stack quick-commerce platform supporting live product browsing, multi-vendor ordering, Razorpay payments, and real-time WebSocket order tracking.',
    highlights: [
      'Built responsive React + Vite + Tailwind CSS storefront deployed on Vercel.',
      'Developed Express + Socket.io + Mongoose backend deployed on Render for real-time order updates.',
      'Integrated Razorpay payment gateway and Cloudinary media management.',
    ],
    architecture: [
      'Vercel-hosted React + Vite client with live WebSocket order tracking UI',
      'Express + Socket.io API server handling multi-vendor orders and Razorpay checkout',
      'MongoDB Atlas / Mongoose persistence paired with Cloudinary media CDN',
    ],
    badge: 'Live on Vercel',
    accentFrom: 'from-emerald-500/25',
    accentTo: 'to-cyan-500/20',
    githubUrl: 'https://github.com/Deepak-yd/zippy',
    liveUrl: 'https://zippy-frontend-main.vercel.app',
  },
  {
    id: 'prohire-platform',
    title: 'ProHire – Professional Hiring Platform',
    subtitle: 'Full-Stack Talent Discovery, Chat & Project Tracking',
    category: 'Full-Stack',
    stack: ['React.js', 'Vite', 'Spring Boot', 'PostgreSQL', 'REST APIs'],
    summary:
      'A full-stack hiring marketplace connecting clients with professionals—featuring discovery, direct chat, hiring workflows, and a project tracking dashboard.',
    highlights: [
      'Built a full-stack Professional Hiring Platform using React + Vite on the frontend and Spring Boot + PostgreSQL on the backend.',
      'Enabled users to discover professionals, hire talent, communicate via integrated chat, and track ongoing projects through a dashboard.',
      'Deployed live on Vercel with a published technical case write-up on LinkedIn.',
    ],
    architecture: [
      'React + Vite responsive frontend deployed on Vercel',
      'Spring Boot REST API layer handling talent matching, hiring states, and chat',
      'PostgreSQL database managing user profiles, conversations, and project milestones',
    ],
    badge: 'Live on Vercel',
    accentFrom: 'from-sky-500/25',
    accentTo: 'to-cyan-500/20',
    githubUrl: 'https://github.com/Deepak-yd/Prohire',
    liveUrl: 'https://prohire-eight.vercel.app/',
    articleUrl: 'https://www.linkedin.com/pulse/prohire-professional-hiring-platform-deepak-kumar-dx1hc/',
  },
  {
    id: 'madhur-sweets',
    title: 'Madhur Sweets – Next.js Web Storefront',
    subtitle: 'Modern E-Commerce Brand Experience on Vercel',
    category: 'Full-Stack',
    stack: ['Next.js', 'React', 'JavaScript', 'Vercel'],
    summary:
      'A Next.js web application crafted for Madhur Sweets with fast client routing, modern typography, and live production deployment on Vercel.',
    highlights: [
      'Built with Next.js App Router and Geist font optimization.',
      'Deployed to production on Vercel with responsive mobile-first layouts.',
    ],
    architecture: [
      'Next.js App Router storefront optimized for fast page transitions',
      'Production hosting on Vercel edge network',
    ],
    badge: 'Live on Vercel',
    accentFrom: 'from-amber-500/20',
    accentTo: 'to-rose-500/20',
    githubUrl: 'https://github.com/Deepak-yd/Madhur-Sweets',
    liveUrl: 'https://madhur-sweets.vercel.app',
  },
  {
    id: 'azure-vm-automanage',
    title: 'Azure Automanage VM Best Practice Enforcement',
    subtitle: 'Cloud Governance & Azure Policy Automation',
    category: 'Cloud & DevOps',
    stack: ['Microsoft Azure', 'Azure Automanage', 'Azure Policy', 'Cloud Governance'],
    summary:
      'Cloud operations repository demonstrating automated Azure VM best-practice enforcement using Azure Automanage and Azure Policy.',
    highlights: [
      'Configured Azure Automanage and Azure Policy to enforce virtual machine security and operational baselines.',
      'Documented cloud governance automation practices on GitHub.',
    ],
    architecture: [
      'Azure Policy compliance definitions evaluating VM configuration posture',
      'Azure Automanage profile applying automated best-practice onboarding',
    ],
    badge: 'Azure Governance',
    accentFrom: 'from-blue-500/25',
    accentTo: 'to-cyan-500/20',
    githubUrl: 'https://github.com/Deepak-yd/Azure-Automanages-VM-Best-Practice-Enforcement',
  },
  {
    id: 'college-erp',
    title: 'College ERP Management System',
    subtitle: 'Full-Stack Academic & Institutional Platform (2025)',
    category: 'Full-Stack',
    stack: ['React.js', 'Spring Boot', 'PostgreSQL', 'REST APIs', 'Role-Based Auth'],
    summary:
      'A full-stack ERP platform built to unify student, faculty, and academic record workflows with secure role-based access and responsive UI.',
    highlights: [
      'Developed a full-stack ERP platform for managing students, faculty, and academic records.',
      'Built REST APIs with Spring Boot and integrated PostgreSQL for secure data management.',
      'Implemented authentication, role-based authorization, and CRUD operations.',
    ],
    architecture: [
      'React.js SPA client communicating over typed REST endpoints',
      'Spring Boot service layer enforcing role-based authorization',
      'PostgreSQL relational schema for student, faculty, and academic records',
    ],
    badge: 'Role-Based Auth',
    accentFrom: 'from-emerald-500/25',
    accentTo: 'to-teal-500/20',
    githubUrl: 'https://github.com/Deepak-yd',
  },
  {
    id: 'damage-claim-ai',
    title: 'AI-Powered Multi-Modal Damage Claim Verification System',
    subtitle: 'Automated Vehicle Damage Assessment Pipeline (2025)',
    category: 'AI / ML',
    stack: ['Python', 'AI/ML', 'Computer Vision', 'Image Analysis'],
    summary:
      'An AI-powered verification engine that cross-checks vehicle damage imagery with claim details through an extensible automated analysis pipeline.',
    highlights: [
      'Built an AI-powered application to verify vehicle damage claims using images and claim details.',
      'Integrated Computer Vision image-analysis workflow to support automated claim validation.',
      'Designed a modular architecture suitable for future machine learning model enhancements.',
    ],
    architecture: [
      'Multi-modal ingestion pairing vehicle damage photos with structured claim fields',
      'Automated Computer Vision image-analysis workflow for damage verification',
      'Modular ML pipeline interface ready for pluggable model upgrades',
    ],
    badge: 'AI & Computer Vision',
    accentFrom: 'from-indigo-500/25',
    accentTo: 'to-cyan-500/20',
    githubUrl: 'https://github.com/Deepak-yd',
  },
  {
    id: 'hackerrank-ai-agent',
    title: 'HackerRank Orchestrate AI Agent',
    subtitle: 'Deployed Autonomous Agent · Rank #1286 / 1,773',
    category: 'AI / ML',
    stack: ['AI Agents', 'Orchestration', 'Python', 'Deployment'],
    summary:
      'Built and deployed an AI Agent for the HackerRank Orchestrate June 2026 Edition challenge, securing Rank #1286 among 1,773 global participants.',
    highlights: [
      'Built and deployed a live AI Agent during HackerRank Orchestrate – June 2026 Edition.',
      'Achieved Rank #1286 out of 1,773 participants in competitive agent orchestration.',
    ],
    architecture: [
      'Prompted & tool-orchestrated AI agent pipeline evaluated under timed challenge constraints',
      'End-to-end deployment tested against multi-step automated tasks',
    ],
    badge: 'Rank #1286 / 1773',
    accentFrom: 'from-violet-500/25',
    accentTo: 'to-emerald-500/20',
    githubUrl: 'https://github.com/Deepak-yd',
  },
  {
    id: 'iot-smart-solution',
    title: 'IoT Smart Solution Project',
    subtitle: 'Hardware-Integrated Smart System · IoT Tech Expo 2024',
    category: 'IoT & Embedded',
    stack: ['IoT', 'Embedded Systems', 'Arduino IDE', 'Sensors'],
    summary:
      'An IoT-based smart solution engineered and demonstrated live at the K L University IoT Tech Expo 2024, earning a Meritorious Certificate.',
    highlights: [
      'Developed an IoT-based solution showcased at the K L University IoT Tech Expo 2024.',
      'Awarded the Meritorious Certificate for outstanding contribution and performance.',
    ],
    architecture: [
      'Embedded sensor & Arduino controller integration for real-world telemetry',
      'Live hardware demonstration validated at K L University IoT Tech Expo 2024',
    ],
    badge: 'Meritorious Certificate',
    accentFrom: 'from-emerald-500/25',
    accentTo: 'to-teal-500/20',
    githubUrl: 'https://github.com/Deepak-yd',
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    id: 'ds-internship',
    type: 'Internship',
    title: 'Data Science Master Virtual Internship',
    organization: 'EduSkills Academy',
    period: 'Oct 2026',
    details: [
      'Applied Data Analysis, Big Data, Data Modeling, and structured data workflows.',
      'Earned Internship Completion Certificate (Credential ID: 4c7e8aed3e8d9537e7b4).',
    ],
  },
  {
    id: 'klu-btech',
    type: 'Education',
    title: 'Bachelor of Technology, Computer Science and Engineering',
    organization: 'K L University',
    location: 'Vaddeswaram, Andhra Pradesh',
    period: '2024 – 2028',
    metric: 'CGPA: 7.89',
    details: [
      'Core focus on Full-Stack Development, Cloud Computing (AWS & Azure), Backend Engineering, and AI/ML.',
      'Awarded Meritorious Certificate at IoT Tech Expo 2024 and ranked #1286/1773 in HackerRank Orchestrate.',
    ],
  },
  {
    id: 'kutumb',
    type: 'Leadership',
    title: 'Coordinator',
    organization: 'Kutumb Society, K L University',
    period: 'Jan 2025 – Present',
    details: [
      'Coordinated cultural events for North Indian students and student engagement activities across campus.',
    ],
  },
  {
    id: 'codm-club',
    type: 'Leadership',
    title: 'Team Leader – CODM',
    organization: 'KL eSports Club',
    period: 'Dec 2024 – Present',
    details: [
      'Led the CODM eSports team in university tournaments, strategy, and practice sessions.',
    ],
  },
  {
    id: 'apsche-eh-internship',
    type: 'Internship',
    title: 'Ethical Hacking Short-Term & Virtual Internships (120-hr + 10-week)',
    organization: 'APSCHE, AICTE & EduSkills Academy',
    period: 'Jul – Sep 2025',
    details: [
      'Completed 120-hour APSCHE Short-Term Internship and 10-week AICTE Virtual Internship in Ethical Hacking.',
      'Gained hands-on exposure to penetration testing, network security, and vulnerability assessment.',
    ],
  },
  {
    id: 'dps-xii',
    type: 'Education',
    title: 'CBSE Class XII',
    organization: 'Delhi Public School, Dhanbad',
    period: '2024',
    metric: '59.4%',
    details: ['Completed Senior Secondary education under CBSE board.'],
  },
  {
    id: 'kids-garden-x',
    type: 'Education',
    title: 'CBSE Class X',
    organization: 'Kids Garden Secondary School, Dhanbad',
    period: '2022',
    metric: '58.2%',
    details: ['Completed Secondary education under CBSE board.'],
  },
];

export const BADGE_WALLET: VisualBadgeItem[] = [
  {
    id: 'badge-aws-ccp',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    issued: 'Jul 25, 2026',
    emblem: 'aws',
    verifyUrl: 'https://www.credly.com/badges/b8e53326-8c36-4080-9dc7-11cf631c2333/linked_in_profile',
    subtitle: 'Score 981 / 1000',
  },
  {
    id: 'badge-cisco-ai',
    title: 'Apply AI: Analyze Customer Reviews',
    issuer: 'Cisco Networking Academy',
    issued: 'Jul 20, 2026',
    imagePath: '/badges/cisco-apply-ai.png',
    verifyUrl: 'https://www.credly.com/badges/b96d5101-7dd7-43b1-af3c-1186152a7e73/linked_in_profile',
    subtitle: 'Verified Credly Badge',
  },
  {
    id: 'badge-ibm-web',
    title: 'Getting Started with Front-End and Web Development',
    issuer: 'IBM Developer Skills Network',
    issued: 'Oct 30, 2025',
    imagePath: '/badges/ibm-frontend.png',
    verifyUrl: 'https://www.credly.com/badges/ae82c94c-a0d1-4081-9479-0c57f285a105/linked_in_profile',
    subtitle: 'IBM Digital Credential',
  },
  {
    id: 'badge-mongodb-doc',
    title: 'From Relational Model (SQL) to MongoDB Document Model',
    issuer: 'MongoDB',
    issued: 'Oct 13, 2026',
    emblem: 'mongodb',
    verifyUrl: 'https://www.credly.com/users/deepak-kumar.31114',
    subtitle: 'Credly Badge Wallet',
  },
  {
    id: 'badge-cisco-cyber',
    title: 'Junior Cybersecurity Analyst Career Path',
    issuer: 'Cisco Networking Academy',
    issued: 'Aug 17, 2026',
    emblem: 'cisco-cyber',
    verifyUrl: 'https://www.credly.com/users/deepak-kumar.31114',
    subtitle: 'Credly Badge Wallet',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'aws-ccp',
    title: 'AWS Certified Cloud Practitioner (CLF-C02)',
    issuer: 'Amazon Web Services Training & Certification',
    issued: 'Jul 25, 2026',
    expires: 'Jul 25, 2029',
    credentialId: '1107932495d947ffb1a727b049e3423d',
    scoreBadge: 'Score: 981 / 1000',
    verifyUrl: 'https://aws.amazon.com/verification',
    category: 'Cloud & AI',
    tag: 'Score 981/1000',
  },
  {
    id: 'mongodb-java',
    title: 'MongoDB Java Developer Path',
    issuer: 'MongoDB, Inc.',
    issued: 'May 22, 2026',
    credentialId: 'MDBakf4sn7sgs',
    category: 'Backend & DB',
    tag: 'MongoDB Java',
  },
  {
    id: 'mongodb-sql-doc',
    title: 'From Relational Model (SQL) to MongoDB Document Model',
    issuer: 'MongoDB',
    issued: 'Oct 13, 2026',
    category: 'Backend & DB',
    tag: 'NoSQL Modeling',
  },
  {
    id: 'cisco-modern-ai',
    title: 'Introduction to Modern AI',
    issuer: 'Cisco Networking Academy',
    issued: 'Aug 17, 2026',
    category: 'Cloud & AI',
    tag: 'Modern AI',
  },
  {
    id: 'cisco-insights-ai',
    title: 'Find Insights with AI',
    issuer: 'Cisco Networking Academy',
    issued: 'Jul 20, 2026',
    category: 'Cloud & AI',
    tag: 'AI Insights',
  },
  {
    id: 'cisco-apply-ai',
    title: 'Apply AI: Analyze Customer Reviews',
    issuer: 'Cisco Networking Academy · KL University',
    issued: 'Jul 20, 2026',
    credentialId: 'f7c29df5-4a55-4ab8-85d6-f1c8f6efa6b7',
    verifyUrl: 'https://www.credly.com/badges/b96d5101-7dd7-43b1-af3c-1186152a7e73/linked_in_profile',
    category: 'Cloud & AI',
    tag: 'Applied AI',
  },
  {
    id: 'cisco-cyber',
    title: 'Junior Cybersecurity Analyst Career Path',
    issuer: 'Cisco Networking Academy',
    issued: 'Aug 17, 2026',
    category: 'Security & Data',
    tag: 'Cybersecurity',
  },
  {
    id: 'cisco-data',
    title: 'Data Analytics Essentials',
    issuer: 'Cisco Networking Academy',
    issued: 'Aug 17, 2026',
    category: 'Security & Data',
    tag: 'Data Analytics',
  },
  {
    id: 'eduskills-ds',
    title: 'Data Science Master Virtual Internship',
    issuer: 'EduSkills Academy',
    issued: 'Oct 2026',
    credentialId: '4c7e8aed3e8d9537e7b4',
    verifyUrl: 'https://certificate.eduskillsfoundation.org/verify/4c7e8aed3e8d9537e7b4/4c7e8aed3e8d9537e7b4',
    category: 'Security & Data',
    tag: 'Data Science',
  },
  {
    id: 'datacamp-github',
    title: 'GitHub Foundations (9 HR)',
    issuer: 'DataCamp',
    issued: 'Sep 22, 2026',
    credentialId: '#945,850',
    category: 'Web & Git',
    tag: 'GitHub',
  },
  {
    id: 'datacamp-git',
    title: 'Intermediate Git (2 HR)',
    issuer: 'DataCamp',
    issued: 'Sep 22, 2026',
    credentialId: '#49,270,287',
    category: 'Web & Git',
    tag: 'Git',
  },
  {
    id: 'meta-fe',
    title: 'Introduction to Front-End Development',
    issuer: 'Meta · Coursera',
    issued: 'Nov 6, 2025',
    credentialId: 'JM5I3GJX7Q3Y',
    verifyUrl: 'https://coursera.org/verify/JM5I3GJX7Q3Y',
    category: 'Web & Git',
    tag: 'Frontend',
  },
  {
    id: 'ibm-fe',
    title: 'Getting Started with Front-End and Web Development',
    issuer: 'IBM · Coursera',
    issued: 'Oct 30, 2025',
    credentialId: 'VPQYM7AD4MTF',
    verifyUrl: 'https://coursera.org/verify/VPQYM7AD4MTF',
    category: 'Web & Git',
    tag: 'Web Dev',
  },
  {
    id: 'aicte-eh',
    title: 'Ethical Hacking Virtual Internship & Certification',
    issuer: 'AICTE, APSCHE & EduSkills Academy',
    issued: 'Jul – Sep 2025',
    category: 'Security & Data',
    tag: 'Ethical Hacking',
  },
  {
    id: 'scaler-ai',
    title: 'Scaler Masterclass: Cracking AI Roles (OpenAI, Emergent)',
    issuer: 'Scaler',
    issued: 'Sep 24, 2026',
    category: 'Achievements',
    tag: 'Masterclass',
  },
  {
    id: 'cambridge-b1',
    title: 'Cambridge English Linguaskill General Test',
    issuer: 'Cambridge English · CEFR Level B1',
    issued: 'Oct 2024',
    category: 'Achievements',
    tag: 'CEFR B1',
  },
];

export const COURSEWORK = [
  'Data Structures',
  'Advanced Data Structures',
  'Design and Analysis of Algorithms',
  'Object-Oriented Programming',
  'Database Management Systems',
  'Operating Systems',
  'Computer Networks',
  'Artificial Intelligence and Machine Learning',
  'Cloud Infrastructure and Services',
  'Full Stack Application Development',
  'Front End Development Frameworks',
  'Discrete Mathematics',
  'Linear Algebra',
  'Probability and Statistics',
  'Mathematical Optimization',
  'Digital Design',
  'Computer Architecture',
  'Fundamentals of IoT and Sensors',
];
