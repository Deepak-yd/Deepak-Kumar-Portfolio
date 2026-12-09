export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Full-Stack' | 'AI / ML' | 'IoT & Embedded';
  stack: string[];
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

export interface TimelineItem {
  id: string;
  type: 'Education' | 'Leadership';
  title: string;
  organization: string;
  period: string;
  location?: string;
  badge?: string;
  hoverHint: string;
  details: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  tag: string;
  hoverHint: string;
  summary: string;
  skills: string[];
}

export const PROFILE = {
  name: 'Deepak Kumar',
  shortName: 'Deepak',
  initials: 'DK',
  degree: 'Bachelor of Technology in Computer Science and Engineering',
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
    'Computer Science undergraduate with hands-on experience developing full-stack applications using Java, Spring Boot, React.js, and PostgreSQL. Strong foundation in Data Structures, Algorithms, Database Management Systems, Operating Systems, and Computer Networks. Interested in backend engineering, cloud technologies, and AI-powered software systems. Seeking Software Engineering Internship and New Graduate opportunities.',
};

export const HIGHLIGHTS = [
  {
    label: 'Education',
    value: 'B.Tech CSE · KL University (2024–2028)',
    hint: 'Vaddeswaram, Andhra Pradesh',
  },
  {
    label: 'Full-Stack Core',
    value: 'Java · Spring Boot · React.js · PostgreSQL',
    hint: 'REST APIs, Spring Security & JWT Auth',
  },
  {
    label: 'Focus Areas',
    value: 'Backend Engineering · Cloud · AI Systems',
    hint: 'AWS, Docker, Linux & AI/ML pipelines',
  },
  {
    label: 'Availability',
    value: 'SWE Internships & New Graduate Roles',
    hint: 'Ready to contribute across backend & full-stack teams',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    label: 'Programming Languages',
    summary: 'Systems, backend, scripting, and interactive frontend languages.',
    items: ['Java', 'Python', 'C', 'C++', 'JavaScript'],
  },
  {
    id: 'frontend',
    label: 'Frontend Development',
    summary: 'Component-driven responsive web interfaces and utility-first styling.',
    items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    label: 'Backend Development',
    summary: 'Secure REST API architecture, role-based access control, and stateless auth.',
    items: ['Spring Boot', 'REST APIs', 'Spring Security', 'JWT Authentication'],
  },
  {
    id: 'databases',
    label: 'Databases',
    summary: 'Relational schema design, querying, and transactional integrity.',
    items: ['PostgreSQL', 'MySQL'],
  },
  {
    id: 'cloud',
    label: 'Cloud & Systems',
    summary: 'Cloud deployment primitives, containerization, and Linux environments.',
    items: ['AWS', 'Docker', 'Linux'],
  },
  {
    id: 'tools',
    label: 'Developer Tools',
    summary: 'Version control, build automation, IDE workflows, and API testing.',
    items: ['Git', 'GitHub', 'VS Code', 'Maven', 'Postman', 'IntelliJ IDEA'],
  },
  {
    id: 'coursework',
    label: 'Core CS & Coursework',
    summary: 'Foundational computer science theory, mathematics, and hardware systems.',
    items: [
      'Data Structures',
      'Design & Analysis of Algorithms',
      'OOP',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
      'AI & ML',
      'Cloud Infrastructure & Services',
      'Full Stack Application Development',
      'Front-End Development Frameworks',
      'Discrete Mathematics',
      'Linear Algebra',
      'Probability & Statistics',
      'Digital Design',
      'Computer Architecture',
    ],
  },
];

export const MARQUEE_ROW_ONE = [
  'Java',
  'Spring Boot',
  'React.js',
  'PostgreSQL',
  'Spring Security',
  'JWT Authentication',
  'REST APIs',
  'Tailwind CSS',
];

export const MARQUEE_ROW_TWO = [
  'Python',
  'AWS',
  'Docker',
  'Linux',
  'MySQL',
  'Git & GitHub',
  'Maven',
  'Postman',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'college-erp',
    title: 'College ERP Management System',
    subtitle: 'Role-Based Academic & Institutional ERP Platform',
    category: 'Full-Stack',
    badge: 'Flagship Project',
    isFlagship: true,
    stack: ['React.js', 'Spring Boot', 'Spring Security', 'JWT', 'PostgreSQL'],
    summary:
      'Full-stack ERP platform unifying student, faculty, and academic record workflows with Spring Boot REST APIs and JWT security.',
    highlights: [
      'Developed a full-stack ERP platform for managing students, faculty, and academic records.',
      'Built REST APIs with Spring Boot and integrated PostgreSQL for secure data management.',
      'Implemented authentication, role-based authorization, and CRUD operations alongside a responsive React.js frontend.',
    ],
    architecture: [
      'Responsive React.js SPA with role-aware dashboards (Student, Faculty, Admin)',
      'Spring Boot REST API tier secured via Spring Security & stateless JWT tokens',
      'PostgreSQL relational database handling enrollments, faculty modules, and academic records',
    ],
    accentFrom: 'from-violet-500/25',
    accentTo: 'to-cyan-500/20',
    githubUrl: 'https://github.com/Deepak-yd',
  },
  {
    id: 'damage-claim-ai',
    title: 'AI-Powered Multi-Modal Damage Claim Verification System',
    subtitle: 'Automated Vehicle Damage Image & Claim Analysis Pipeline',
    category: 'AI / ML',
    badge: 'AI / ML Project',
    stack: ['Python', 'AI/ML'],
    summary:
      'AI-powered verification application analyzing vehicle damage imagery alongside structured claim records.',
    highlights: [
      'Built an AI-powered application to verify vehicle damage claims using images and claim details.',
      'Developed an image-analysis workflow to support automated claim validation.',
      'Designed a modular architecture suitable for future machine learning model enhancements.',
    ],
    architecture: [
      'Multi-modal ingestion pipeline combining claim metadata with vehicle damage imagery',
      'Automated image-analysis engine for structured claim consistency checks',
      'Extensible modular Python ML pipeline designed for future model upgrades',
    ],
    accentFrom: 'from-cyan-500/25',
    accentTo: 'to-indigo-500/20',
    githubUrl: 'https://github.com/Deepak-yd',
  },
  {
    id: 'iot-smart-solution',
    title: 'IoT Smart Solution Project',
    subtitle: 'KL University IoT Tech Expo Showcase',
    category: 'IoT & Embedded',
    badge: 'Meritorious Certificate',
    stack: ['IoT', 'Embedded Systems'],
    summary:
      'Hardware-integrated IoT solution built and demonstrated at the KL University IoT Tech Expo.',
    highlights: [
      'Developed an IoT-based solution showcased at the KL University IoT Tech Expo.',
      'Awarded a Meritorious Certificate for outstanding contribution.',
    ],
    architecture: [
      'Sensor acquisition and embedded microcontroller logic layer',
      'Live system prototype showcased and recognized at KL University IoT Tech Expo',
    ],
    accentFrom: 'from-emerald-500/25',
    accentTo: 'to-teal-500/20',
    githubUrl: 'https://github.com/Deepak-yd',
  },
];

export const LEADERSHIP_ITEMS: TimelineItem[] = [
  {
    id: 'codm-club',
    type: 'Leadership',
    title: 'Team Leader',
    organization: 'CODM eSports Club',
    period: 'Dec 2024 – Present',
    badge: 'Leadership',
    hoverHint: 'Team coordination, practice sessions & tournaments',
    details: ['Led team coordination, practice sessions, and tournament participation.'],
  },
  {
    id: 'kutumb-society',
    type: 'Leadership',
    title: 'Coordinator',
    organization: 'Kutumb Society, KL University',
    period: 'Jan 2025 – Present',
    badge: 'Leadership',
    hoverHint: 'Cultural events & student engagement initiatives',
    details: ['Coordinated cultural events and student engagement activities.'],
  },
];

export const EDUCATION_ITEMS: TimelineItem[] = [
  {
    id: 'klu-btech',
    type: 'Education',
    title: 'Bachelor of Technology in Computer Science and Engineering',
    organization: 'KL University',
    location: 'Vaddeswaram, Andhra Pradesh',
    period: '2024 – 2028',
    badge: 'B.Tech CSE',
    hoverHint: 'Undergraduate degree focused on Backend, Cloud & AI Systems',
    details: [
      'Coursework spans Data Structures, Algorithms, DBMS, Operating Systems, Computer Networks, Cloud Infrastructure, and AI & ML.',
      'Applied engineering skills across full-stack ERP development, multi-modal AI pipelines, and IoT systems.',
    ],
  },
  {
    id: 'dps-xii',
    type: 'Education',
    title: 'CBSE Class XII',
    organization: 'Delhi Public School, Dhanbad',
    period: '2024',
    badge: 'Senior Secondary',
    hoverHint: 'Completed Senior Secondary Education (CBSE)',
    details: ['Completed CBSE Class XII Senior Secondary education at Delhi Public School, Dhanbad.'],
  },
  {
    id: 'kids-garden-x',
    type: 'Education',
    title: 'CBSE Class X',
    organization: 'Kids Garden Secondary School, Dhanbad',
    period: '2022',
    badge: 'Secondary',
    hoverHint: 'Completed Secondary Education (CBSE)',
    details: ['Completed CBSE Class X Secondary education at Kids Garden Secondary School, Dhanbad.'],
  },
];

export const TIMELINE: TimelineItem[] = [...LEADERSHIP_ITEMS, ...EDUCATION_ITEMS];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'aicte-eh-internship',
    title: 'Ethical Hacking Virtual Internship',
    issuer: 'AICTE and EduSkills Academy',
    category: 'Security',
    tag: 'Virtual Internship',
    hoverHint: 'Applied cybersecurity & vulnerability assessment workflows',
    summary:
      'Completed virtual internship focused on ethical hacking fundamentals, threat identification, and network security assessment.',
    skills: ['Network Security', 'Ethical Hacking', 'Vulnerability Assessment'],
  },
  {
    id: 'eduskills-eh-cert',
    title: 'Ethical Hacking Certification',
    issuer: 'EduSkills Academy',
    category: 'Security',
    tag: 'Certification',
    hoverHint: 'Core security concepts, defensive testing & analysis',
    summary:
      'Earned formal certification validating ethical hacking methodology, system hardening concepts, and security testing practices.',
    skills: ['Cybersecurity', 'System Hardening', 'Security Analysis'],
  },
  {
    id: 'ibm-skillsbuild-frontend',
    title: 'IBM SkillsBuild: Getting Started with Front-End and Web Development',
    issuer: 'IBM SkillsBuild',
    category: 'Frontend',
    tag: 'Web Development',
    hoverHint: 'HTML5, CSS3, JavaScript & responsive web UI basics',
    summary:
      'Completed IBM SkillsBuild curriculum covering foundational front-end engineering, semantic HTML5, CSS styling, and responsive design.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Front-End Web'],
  },
  {
    id: 'cambridge-linguaskill',
    title: 'Cambridge English Linguaskill General Test',
    issuer: 'Cambridge English',
    category: 'Communication',
    tag: 'CEFR B1',
    hoverHint: 'Certified English proficiency at CEFR B1 level',
    summary:
      'Achieved CEFR Level B1 in the Cambridge English Linguaskill General Test across reading, listening, writing, and speaking communication.',
    skills: ['Technical Communication', 'CEFR B1 Certified'],
  },
];

export const COURSEWORK: string[] =
  SKILL_GROUPS.find((g) => g.id === 'coursework')?.items ?? [];
