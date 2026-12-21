import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { useLayoutEffect, useRef, useState } from 'react';
import { SKILL_GROUPS, WHAT_I_DO_ROLES } from '../data/resume';
import { BrandIcon, getBrandMeta } from './BrandIcon';
import { useSmoothScroll } from './SmoothScrollContext';
import './styles/WhatIDo.css';

interface EngineerLogoNode {
  id: string;
  label: string;
  slug: string;
  x: number;
  y: number;
  path: string;
  delay: number;
}

const ENGINEER_NODES: EngineerLogoNode[] = [
  { id: 'Java', label: 'Java', slug: 'java', x: 74, y: 118, path: 'M 74 118 C 74 214, 152 146, 194 226', delay: 0.0 },
  { id: 'C', label: 'C', slug: 'c', x: 214, y: 66, path: 'M 214 66 C 214 158, 274 132, 290 222', delay: 0.08 },
  { id: 'C++', label: 'C++', slug: 'cpp', x: 356, y: 100, path: 'M 356 100 C 356 168, 386 154, 398 222', delay: 0.14 },
  { id: 'Python', label: 'Python', slug: 'python', x: 500, y: 58, path: 'M 500 58 C 538 118, 462 152, 500 220', delay: 0.2 },
  { id: 'JavaScript', label: 'JS', slug: 'js', x: 644, y: 100, path: 'M 644 100 C 644 168, 614 154, 602 222', delay: 0.16 },
  { id: 'TypeScript', label: 'TS', slug: 'ts', x: 786, y: 66, path: 'M 786 66 C 786 158, 726 132, 710 222', delay: 0.1 },
  { id: 'AWS', label: 'AWS', slug: 'aws', x: 926, y: 118, path: 'M 926 118 C 926 214, 848 146, 806 226', delay: 0.04 },

  { id: 'React.js', label: 'React', slug: 'react', x: 74, y: 422, path: 'M 74 422 C 74 326, 152 394, 194 314', delay: 0.06 },
  { id: 'Spring Boot', label: 'Spring', slug: 'spring', x: 214, y: 474, path: 'M 214 474 C 214 382, 274 408, 290 318', delay: 0.12 },
  { id: 'PostgreSQL', label: 'PGSQL', slug: 'pgsql', x: 356, y: 440, path: 'M 356 440 C 356 372, 386 386, 398 318', delay: 0.18 },
  { id: 'MySQL', label: 'MySQL', slug: 'mysql', x: 500, y: 482, path: 'M 500 482 C 462 422, 538 388, 500 320', delay: 0.24 },
  { id: 'Docker', label: 'Docker', slug: 'docker', x: 644, y: 440, path: 'M 644 440 C 644 372, 614 386, 602 318', delay: 0.18 },
  { id: 'Linux', label: 'Linux', slug: 'linux', x: 786, y: 474, path: 'M 786 474 C 786 382, 726 408, 710 318', delay: 0.12 },
  { id: 'Git', label: 'Git', slug: 'git', x: 926, y: 422, path: 'M 926 422 C 926 326, 848 394, 806 314', delay: 0.06 },
];

interface RoleDetails {
  whatWeDo: string[];
  components: string[];
  tools: string[];
  projectLink: string;
}

const ROLE_DETAILS: Record<string, RoleDetails> = {
  fullstack: {
    whatWeDo: [
      'Architect end-to-end web apps from responsive UI screens to secure backend APIs.',
      'Wire client state, form validation, pagination, and async error handling cleanly.',
      'Connect role-based dashboards directly to relational databases over REST JSON.',
    ],
    components: [
      'Reusable React UI Components & Layouts',
      'SPA Routing & Auth-Protected Dashboards',
      'REST Controllers, Services & DTO Contracts',
      'Responsive Tables, Modals & Form Workflows',
    ],
    tools: ['React.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Spring Boot', 'HTML5', 'CSS3'],
    projectLink: 'College ERP & ProHire',
  },
  backend: {
    whatWeDo: [
      'Design clean layered REST APIs separating controllers, business logic, and repositories.',
      'Implement stateless JWT authentication, password hashing, and role-based access control.',
      'Model normalized database schemas with indexed queries, constraints, and full CRUD.',
    ],
    components: [
      'Spring Security Filter Chain & JWT Issuer',
      'Entity Models, JPA Repositories & Migrations',
      'Global Exception Handlers & Input Validators',
      'Role-Based Endpoints (Admin / Faculty / User)',
    ],
    tools: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'PostgreSQL', 'MySQL', 'Postman'],
    projectLink: 'College ERP Management System',
  },
  cloud: {
    whatWeDo: [
      'Package frontend and backend apps into reproducible multi-stage Docker containers.',
      'Configure Linux servers, environment secrets, ports, and reliable service startup.',
      'Provision and run cloud-native compute, storage, and networking foundations on AWS.',
    ],
    components: [
      'Dockerfiles & Containerized App Stacks',
      'AWS IAM, EC2 & Cloud Foundations (981/1000)',
      'Linux CLI Process & Environment Scripts',
      'Maven Build Pipelines & Release Packaging',
    ],
    tools: ['AWS', 'Docker', 'Linux', 'Git', 'GitHub', 'Maven'],
    projectLink: 'AWS Cloud Certified · 981/1000',
  },
  ai: {
    whatWeDo: [
      'Build document ingestion pipelines that parse, chunk, and embed unstructured files.',
      'Implement hybrid keyword + vector retrieval for grounded, role-aware answers.',
      'Expose fast async Python API endpoints connecting AI workflows to modern web UIs.',
    ],
    components: [
      'Document Chunking & Embedding Pipeline',
      'pgvector Semantic & Hybrid Search Index',
      'Role-Aware Access Filtering & Citation Layer',
      'FastAPI Async Inference & Retrieval Endpoints',
    ],
    tools: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'React.js', 'REST APIs'],
    projectLink: 'DocuVault AI Platform',
  },
  'db-cloud': {
    whatWeDo: [
      'Design relational tables, foreign keys, indexes, and ACID transaction flows.',
      'Write optimized SQL queries supporting search, filters, reporting, and vector lookup.',
      'Operate persistent databases alongside containerized services on Linux and AWS.',
    ],
    components: [
      'Normalized PostgreSQL & MySQL Schemas',
      'pgvector Similarity Search Extensions',
      'Seed Scripts, Backups & Query Indexes',
      'Dockerized DB & Environment Configs',
    ],
    tools: ['PostgreSQL', 'MySQL', 'SQL', 'AWS', 'Docker', 'Linux'],
    projectLink: 'ERP & DocuVault Data Layer',
  },
  tools: {
    whatWeDo: [
      'Manage feature branches, clean commits, pull requests, and collaborative repos.',
      'Debug API headers, JWT payloads, status codes, and response contracts thoroughly.',
      'Automate dependency resolution, builds, and local testing inside modern IDEs.',
    ],
    components: [
      'Git Branching & GitHub Repository Workflows',
      'Postman API Collections & Auth Test Environments',
      'Maven Dependency & Lifecycle Build Configs',
      'IDE Debug Profiles & Type-Safe Linting',
    ],
    tools: ['Git', 'GitHub', 'VS Code', 'IntelliJ IDEA', 'Postman', 'Maven'],
    projectLink: 'Daily Engineering Workflow',
  },
};

interface AccordionRow {
  id: string;
  index: string;
  title: string;
  summary: string;
  tags: string[];
  details: RoleDetails;
}

const CAPABILITY_ROWS: AccordionRow[] = [
  ...WHAT_I_DO_ROLES.map((r, i) => ({
    id: r.id,
    index: `0${i + 1}`,
    title: r.title,
    summary: r.summary,
    tags: r.tags,
    details: ROLE_DETAILS[r.id],
  })),
  ...SKILL_GROUPS.filter((g) => g.id === 'db-cloud' || g.id === 'tools').map((g, i) => ({
    id: g.id,
    index: `0${WHAT_I_DO_ROLES.length + i + 1}`,
    title: g.id === 'db-cloud' ? 'Data & Cloud Persistence' : 'Tools & Engineering Workflow',
    summary: g.summary,
    tags: g.items,
    details: ROLE_DETAILS[g.id],
  })),
];

const ENGINEER_WORD = 'ENGINEER.';
const ENGINEER_CENTER = (ENGINEER_WORD.length - 1) / 2;

const WhatIDo = () => {
  const [openId, setOpenId] = useState<string | null>(CAPABILITY_ROWS[0].id);
  const shouldReduceMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();
  const bandRef = useRef<HTMLDivElement>(null);
  const swStretchRef = useRef<HTMLDivElement>(null);
  const swTextRef = useRef<HTMLSpanElement>(null);
  const isBandInView = useInView(bandRef, { once: true, amount: 'some' });
  const showBand = isBandInView || Boolean(shouldReduceMotion);

  useLayoutEffect(() => {
    const band = bandRef.current;
    const stretch = swStretchRef.current;
    const text = swTextRef.current;
    if (!band || !stretch || !text) return;

    let active = true;

    const fitSoftware = () => {
      if (!active) return;
      const bandW = band.clientWidth;
      const bandH = band.clientHeight;
      if (!bandW || !bandH) return;

      const refSize = 200;
      text.style.fontSize = `${refSize}px`;
      const rawW = text.offsetWidth;
      if (!rawW) return;
      const inkW = Math.max(1, rawW - 0.14 * refSize);
      const targetW = bandW * 0.9;
      const fitted = Math.max(48, (targetW / inkW) * refSize);
      text.style.fontSize = `${fitted.toFixed(2)}px`;

      const inkH = Math.max(1, fitted * 0.78);
      const targetH = bandH * 0.5;
      const scaleY = Math.min(1.55, Math.max(0.75, targetH / inkH));
      stretch.style.transform = `scaleY(${scaleY.toFixed(3)})`;
    };

    fitSoftware();
    document.fonts?.load('800 200px "Big Shoulders Display"').then(fitSoftware).catch(() => {});
    document.fonts?.ready.then(fitSoftware).catch(() => {});

    const ro = new ResizeObserver(fitSoftware);
    ro.observe(band);
    window.addEventListener('resize', fitSoftware);

    return () => {
      active = false;
      ro.disconnect();
      window.removeEventListener('resize', fitSoftware);
    };
  }, []);

  return (
    <section className="whatIDO" id="what-i-do">
      <div className="engineer-band" ref={bandRef}>
        <div className="engineer-radar" aria-hidden="true">
          <span className="engineer-ring engineer-ring--sm" />
          <span className="engineer-ring engineer-ring--md" />
          <span className="engineer-ring engineer-ring--lg" />
        </div>

        <div className="engineer-bg-software-wrap hidden lg:flex" aria-hidden="true">
          <div className="engineer-bg-software-stretch" ref={swStretchRef}>
            <motion.div
              className="engineer-bg-software-clip"
              initial={
                shouldReduceMotion
                  ? false
                  : { clipPath: 'inset(0% 0% 100% 0%)', y: -22, opacity: 0.1 }
              }
              animate={
                showBand
                  ? { clipPath: 'inset(0% 0% 0% 0%)', y: 0, opacity: 0.38 }
                  : { clipPath: 'inset(0% 0% 100% 0%)', y: -22, opacity: 0.1 }
              }
              transition={{ duration: 0.95, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="engineer-bg-software" ref={swTextRef}>
                SOFTWARE
              </span>
            </motion.div>
          </div>
        </div>

        <div className="engineer-network hidden lg:block" aria-hidden="true">
          <svg
            viewBox="0 0 1000 540"
            preserveAspectRatio="none"
            className="engineer-pointer-svg"
          >
            <defs>
              {ENGINEER_NODES.map((node) => {
                const color = getBrandMeta(node.id).color;
                return (
                  <marker
                    key={`m-${node.slug}`}
                    id={`eng-arrow-${node.slug}`}
                    markerWidth="9"
                    markerHeight="9"
                    refX="7"
                    refY="4.5"
                    orient="auto"
                    markerUnits="strokeWidth"
                  >
                    <path
                      d="M 1 1 L 7.5 4.5 L 1 8"
                      fill="none"
                      stroke={color}
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </marker>
                );
              })}
            </defs>

            {ENGINEER_NODES.map((node) => {
              const color = getBrandMeta(node.id).color;
              const markerId = `url(#eng-arrow-${node.slug})`;
              return (
                <g key={`p-${node.id}`}>
                  <motion.path
                    d={node.path}
                    fill="none"
                    stroke={color}
                    strokeOpacity="0.34"
                    strokeWidth="1.35"
                    strokeLinecap="round"
                    markerEnd={markerId}
                    initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.95, delay: node.delay, ease: [0.16, 1, 0.3, 1] }}
                  />
                  {!shouldReduceMotion && (
                    <path
                      d={node.path}
                      fill="none"
                      stroke={color}
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeDasharray="16 140"
                      className="engineer-flow-pulse"
                      style={{ color, animationDelay: `${node.delay * 2.2}s` }}
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {ENGINEER_NODES.map((node, idx) => {
            const color = getBrandMeta(node.id).color;
            return (
              <div
                key={node.id}
                className="engineer-node-anchor"
                style={{
                  left: `${(node.x / 1000) * 100}%`,
                  top: `${(node.y / 540) * 100}%`,
                }}
              >
                <motion.button
                  type="button"
                  onClick={() => scrollTo('#skills')}
                  data-cursor="disable"
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.7 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  animate={shouldReduceMotion ? undefined : { y: [0, idx % 2 === 0 ? -7 : 7, 0] }}
                  transition={{
                    opacity: { duration: 0.55, delay: node.delay },
                    scale: { duration: 0.55, delay: node.delay, ease: [0.16, 1, 0.3, 1] },
                    y: { duration: 4.2 + (idx % 4) * 0.45, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.12 }}
                  className="engineer-logo-chip group"
                  style={{
                    boxShadow: `inset 0 1px 0 rgba(255,255,255,0.2), 0 14px 32px -12px rgba(0,0,0,0.88), 0 0 22px -10px ${color}88`,
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="engineer-node-dot"
                    style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }}
                  />
                  <BrandIcon name={node.id} className="h-5 w-5" />
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-200 group-hover:text-white">
                    {node.label}
                  </span>
                </motion.button>
              </div>
            );
          })}
        </div>

        <div className="relative z-10 w-full flex flex-col items-center justify-center text-center px-4">
          <div className="mb-8 flex lg:hidden flex-wrap justify-center gap-2">
            {ENGINEER_NODES.slice(0, 7).map((node, idx) => (
              <motion.button
                key={node.id}
                type="button"
                onClick={() => scrollTo('#skills')}
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.72, y: -12 }}
                animate={
                  showBand
                    ? {
                        opacity: 1,
                        scale: 1,
                        y: shouldReduceMotion ? 0 : [0, idx % 2 === 0 ? -4 : 4, 0],
                      }
                    : { opacity: 0, scale: 0.72, y: -12 }
                }
                transition={{
                  opacity: { duration: 0.45, delay: idx * 0.05 },
                  scale: { duration: 0.48, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] },
                  y: shouldReduceMotion
                    ? { duration: 0.45 }
                    : { duration: 3.4 + (idx % 3) * 0.45, delay: 0.45 + idx * 0.05, repeat: Infinity, ease: 'easeInOut' },
                }}
                whileTap={{ scale: 0.94 }}
                className="engineer-logo-chip"
              >
                <BrandIcon name={node.id} className="h-4 w-4" />
                <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-zinc-200">
                  {node.label}
                </span>
              </motion.button>
            ))}
          </div>

          <div className="engineer-title-lockup">
            <div className="engineer-bg-software-mobile flex lg:hidden" aria-hidden="true">
              <div className="engineer-bg-software-stretch">
                <motion.div
                  className="engineer-bg-software-clip"
                  initial={
                    shouldReduceMotion
                      ? false
                      : { clipPath: 'inset(0% 0% 100% 0%)', y: -16, opacity: 0.1 }
                  }
                  animate={
                    showBand
                      ? { clipPath: 'inset(0% 0% 0% 0%)', y: 0, opacity: 0.38 }
                      : { clipPath: 'inset(0% 0% 100% 0%)', y: -14, opacity: 0.1 }
                  }
                  transition={{ duration: 0.95, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="engineer-bg-software">SOFTWARE</span>
                </motion.div>
              </div>
            </div>

            <span className="engineer-kicker font-mono text-[10px] uppercase text-zinc-100">
              FULL-STACK · CLOUD · AI
            </span>
            <h2 className="engineer-wordmark" aria-label={ENGINEER_WORD}>
              {ENGINEER_WORD.split('').map((char, idx) => (
                <motion.span
                  key={`${char}-${idx}`}
                  aria-hidden="true"
                  className="engineer-char"
                  initial={
                    shouldReduceMotion
                      ? false
                      : {
                          opacity: 0,
                          x: (idx - ENGINEER_CENTER) * -22,
                          scaleX: 0.65,
                          scaleY: 0.86,
                        }
                  }
                  animate={
                    showBand
                      ? { opacity: 1, x: 0, scaleX: 1, scaleY: 1 }
                      : {
                          opacity: 0,
                          x: (idx - ENGINEER_CENTER) * -22,
                          scaleX: 0.65,
                          scaleY: 0.86,
                        }
                  }
                  transition={{
                    duration: 0.82,
                    delay: 0.2 + Math.abs(idx - ENGINEER_CENTER) * 0.045,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </h2>
          </div>

          <div className="mt-8 flex lg:hidden flex-wrap justify-center gap-2">
            {ENGINEER_NODES.slice(7).map((node, idx) => (
              <motion.button
                key={node.id}
                type="button"
                onClick={() => scrollTo('#skills')}
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.72, y: 12 }}
                animate={
                  showBand
                    ? {
                        opacity: 1,
                        scale: 1,
                        y: shouldReduceMotion ? 0 : [0, idx % 2 === 0 ? 4 : -4, 0],
                      }
                    : { opacity: 0, scale: 0.72, y: 12 }
                }
                transition={{
                  opacity: { duration: 0.45, delay: 0.08 + idx * 0.05 },
                  scale: { duration: 0.48, delay: 0.08 + idx * 0.05, ease: [0.16, 1, 0.3, 1] },
                  y: shouldReduceMotion
                    ? { duration: 0.45 }
                    : { duration: 3.6 + (idx % 3) * 0.45, delay: 0.55 + idx * 0.05, repeat: Infinity, ease: 'easeInOut' },
                }}
                whileTap={{ scale: 0.94 }}
                className="engineer-logo-chip"
              >
                <BrandIcon name={node.id} className="h-4 w-4" />
                <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-zinc-200">
                  {node.label}
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      <div className="section-container craft-list-wrap">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8"
        >
          <div>
            <span className="stage-eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              03 · Capabilities
            </span>
            <h2 className="craft-heading grad-craft mt-4">
              WHAT I<br />CAN DO
            </h2>
          </div>
        </motion.div>

        <div className="craft-accordion">
          {CAPABILITY_ROWS.map((row, idx) => {
            const isOpen = openId === row.id;
            return (
              <motion.div
                key={row.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.48, delay: Math.min(idx * 0.05, 0.22), ease: [0.16, 1, 0.3, 1] }}
                className={`craft-row ${isOpen ? 'is-open' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : row.id)}
                  aria-expanded={isOpen}
                  data-cursor="disable"
                  className="craft-row-trigger"
                >
                  <span className="craft-row-index">{row.index}</span>
                  <span className="craft-row-title">{row.title}</span>
                  <span className={`craft-row-icon ${isOpen ? 'is-open' : ''}`}>
                    <Plus className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="craft-row-panel">
                        <p className="text-sm text-zinc-300 leading-relaxed max-w-3xl">
                          {row.summary}
                        </p>

                        <div className="craft-detail-grid mt-5">
                          <div className="craft-detail-card">
                            <span className="craft-detail-heading">What We Do</span>
                            <ul className="mt-2.5 space-y-2 text-xs sm:text-[13px] text-zinc-300 leading-relaxed">
                              {row.details.whatWeDo.map((point) => (
                                <li key={point} className="flex items-start gap-2">
                                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="craft-detail-card">
                            <span className="craft-detail-heading">Components Built</span>
                            <ul className="mt-2.5 space-y-2 text-xs sm:text-[13px] text-zinc-300 leading-relaxed">
                              {row.details.components.map((comp) => (
                                <li key={comp} className="flex items-start gap-2">
                                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                                  <span>{comp}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="craft-detail-card">
                            <span className="craft-detail-heading">Tools &amp; Technologies</span>
                            <div className="mt-2.5 flex flex-wrap gap-1.5">
                              {row.details.tools.map((tool) => (
                                <span key={tool} className="craft-tag">
                                  <BrandIcon name={tool} className="h-3.5 w-3.5 opacity-90" />
                                  {tool}
                                </span>
                              ))}
                            </div>
                            <p className="mt-3 pt-2.5 border-t border-white/[0.08] font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-400">
                              Applied In:{' '}
                              <span className="text-sky-300">{row.details.projectLink}</span>
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {row.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-white/10 bg-white/[0.02] px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-zinc-400"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => scrollTo('#work')}
                            className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-white hover:text-zinc-300"
                          >
                            See Builds <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhatIDo;
