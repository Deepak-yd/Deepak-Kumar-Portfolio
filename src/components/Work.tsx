import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Database,
  ExternalLink,
  Globe,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROJECTS, ProjectItem } from '../data/resume';
import { BrandIcon } from './BrandIcon';
import { useSmoothScroll } from './SmoothScrollContext';
import { SpaceModalShell } from './ui/SpaceModalShell';
import './styles/Work.css';

type ModalTab = 'overview' | 'role-demo' | 'api-docs';
type ErpRole = 'Student' | 'Faculty' | 'Admin' | 'Admissions' | 'Warden';

const ERP_ROLES: Record<
  ErpRole,
  { scope: string; tokenClaim: string; permissions: string[]; previewRows: [string, string][] }
> = {
  Student: {
    scope: 'Academic, Exam, Hostel & Messaging Portal',
    tokenClaim: 'ROLE_STUDENT · JWT Bearer',
    permissions: ['Course Registration & LMS', 'Proctored Online Exams', 'Course Chats & Fee Ledger'],
    previewRows: [
      ['CS301 · Timetable & Attendance', 'Synced · 94% Present'],
      ['Online Exam · Proctored Mode', 'Cam/Mic + Fullscreen Ready'],
      ['Course Group & Hostel Portal', 'Active · Institutional ID'],
    ],
  },
  Faculty: {
    scope: 'Approvals, Assessments & LMS Operations',
    tokenClaim: 'ROLE_FACULTY · JWT Bearer',
    permissions: ['Approve Registrations', 'Publish Marks & Attendance', 'Grade LMS & Exams'],
    previewRows: [
      ['Section Rosters & Attendance', 'PostgreSQL Synced'],
      ['Internal Marks & LMS Tasks', 'Evaluated · Published'],
      ['Course Group Channel', 'Real-Time Messaging Active'],
    ],
  },
  Admin: {
    scope: 'Admissions, Finance, Library & Cloud Gateway',
    tokenClaim: 'ROLE_ADMIN · JWT Bearer',
    permissions: ['Admissions & Fee Verification', 'Multi-Stage Approvals', 'Hostel, Library & Ledgers'],
    previewRows: [
      ['Spring Cloud Gateway + Eureka', 'Service Discovery Example'],
      ['JWT RBAC + Security Filter', 'Role Policies Enforced'],
      ['Admissions & Financial Ledgers', 'Multi-Stage Synced'],
    ],
  },
  Admissions: {
    scope: 'Admission Applications & Document Review',
    tokenClaim: 'ROLE_ADMISSION · JWT Bearer',
    permissions: ['Verify Applications', 'Review Documents', 'Process Enrollment'],
    previewRows: [
      ['Application intake', 'Document review'],
      ['Merit decision', 'Approval workflow'],
      ['Enrollment', 'Student account setup'],
    ],
  },
  Warden: {
    scope: 'Hostel Resident & Gate-Pass Operations',
    tokenClaim: 'ROLE_WARDEN · JWT Bearer',
    permissions: ['Manage Assigned Residents', 'Room Transfers', 'Gate-Pass Decisions'],
    previewRows: [
      ['Resident roster', 'Assigned hostel only'],
      ['Room transfer', 'Scoped update'],
      ['Gate-pass requests', 'Approve or reject'],
    ],
  },
};

const ERP_API_ENDPOINTS = [
  { method: 'POST', path: '/api/auth/login', desc: 'Authenticate institutional account and issue JWT', auth: 'Public' },
  { method: 'POST', path: '/api/admissions/{id}/verify', desc: 'Verify admission documents', auth: 'ADMIN / ADMISSION' },
  { method: 'POST', path: '/api/academic/registrations/save', desc: 'Save semester course registration', auth: 'STUDENT' },
  { method: 'POST', path: '/api/academic/quizzes/{id}/start', desc: 'Start a scheduled quiz attempt', auth: 'STUDENT' },
  { method: 'GET', path: '/api/messages/conversations', desc: 'List authorized course and direct conversations', auth: 'STUDENT / FACULTY' },
  { method: 'GET', path: '/api/messages/notifications', desc: 'Read message notifications and unread counts', auth: 'STUDENT / FACULTY' },
  { method: 'PUT', path: '/api/services/hostel/residents/{id}/room', desc: 'Update a resident room within authorized scope', auth: 'ADMIN / WARDEN' },
];

const Work = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [modalTab, setModalTab] = useState<ModalTab>('overview');
  const [erpRole, setErpRole] = useState<ErpRole>('Student');
  const { pauseScroll, resumeScroll } = useSmoothScroll();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (activeIndex !== null) pauseScroll();
    else resumeScroll();
    return () => resumeScroll();
  }, [activeIndex, pauseScroll, resumeScroll]);

  useEffect(() => {
    setModalTab('overview');
  }, [activeIndex]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeIndex === null) return;
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % PROJECTS.length));
      if (e.key === 'ArrowLeft') setActiveIndex((prev) => (prev === null ? 0 : (prev - 1 + PROJECTS.length) % PROJECTS.length));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  const activeProject: ProjectItem | null = activeIndex !== null ? PROJECTS[activeIndex] : null;
  const isErpProject = activeProject?.id === 'college-erp';

  return (
    <>
      <section className="work-section" id="work">
        <div className="section-container">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/12 pb-8"
          >
            <div>
              <span className="stage-eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                04 · Selected Builds
              </span>
              <h2 className="work-heading grad-work mt-4">
                SELECTED<br />WORK
              </h2>
            </div>
          </motion.div>

          <div className="divide-y divide-white/10">
            {PROJECTS.map((project, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <motion.article
                  key={project.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 28, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.58, delay: Math.min(idx * 0.06, 0.24), ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setActiveIndex(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveIndex(idx);
                    }
                  }}
                  className={`work-split-row group ${reversed ? 'is-reversed' : ''}`}
                >
                  <div className="work-preview-frame">
                    <div className="work-preview-top">
                      <span className="font-mono text-[10px] tracking-[0.16em] text-zinc-500 uppercase">
                        0{idx + 1} / 0{PROJECTS.length}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-zinc-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        {project.badge}
                      </span>
                    </div>

                    <div className="my-auto py-8">
                      <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white/95 leading-[1.02]">
                        {project.title.split('(')[0].trim()}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.stack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-black/40 px-2.5 py-1 font-mono text-[10px] text-zinc-300"
                          >
                            <BrandIcon name={tech} className="h-3.5 w-3.5" />
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="work-preview-foot">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                        {project.category}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-white opacity-70 transition group-hover:opacity-100">
                        Inspect <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>

                  <div className="work-copy-col">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-zinc-400">
                      0{idx + 1} · {project.category}
                      {project.isFlagship ? ' · Flagship' : ''}
                    </span>
                    <h3 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-white leading-snug group-hover:text-zinc-200 transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 font-mono text-[11px] text-zinc-400">
                      {project.subtitle}
                    </p>
                    <p className="mt-4 text-sm text-zinc-300 leading-relaxed max-w-lg">
                      {project.summary}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#07080a] transition group-hover:bg-zinc-200">
                        {project.id === 'college-erp' ? 'Live Demo & Docs' : 'View Architecture'}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/18 px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.1em] text-zinc-300 transition hover:border-white/50 hover:text-white"
                      >
                        GitHub <ExternalLink className="h-3 w-3" />
                      </a>
                      {idx > 0 &&
                        ((project.liveUrl || project.previewUrl) ? (
                          <a
                            href={project.liveUrl || project.previewUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/40 bg-sky-400/10 px-4 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-sky-300 transition hover:border-sky-300 hover:bg-sky-400/20"
                          >
                            <Globe className="h-3 w-3" /> {project.liveUrl ? 'Live Website' : 'Website Preview'}
                          </a>
                        ) : (
                          <span
                            onClick={(e) => e.stopPropagation()}
                            aria-disabled="true"
                            title="Add live website URL in src/data/resume.ts"
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.1em] text-zinc-400 opacity-75 cursor-not-allowed"
                          >
                            <Globe className="h-3 w-3" /> Live Website Soon
                          </span>
                        ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <SpaceModalShell
        open={Boolean(activeProject)}
        onClose={() => setActiveIndex(null)}
        eyebrow={
          activeProject
            ? `0${(activeIndex ?? 0) + 1} · ${activeProject.category} · ${activeProject.badge}`
            : ''
        }
        title={activeProject?.title ?? ''}
        subtitle={activeProject?.subtitle}
        tone="cyan"
        maxWidthClass="max-w-3xl"
        headerRight={
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev === null ? 0 : (prev - 1 + PROJECTS.length) % PROJECTS.length))}
              aria-label="Previous project"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-200 hover:border-white/40"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % PROJECTS.length))}
              aria-label="Next project"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-200 hover:border-white/40"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        }
        subHeader={
          isErpProject ? (
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'overview' as const, label: 'Architecture', icon: ShieldCheck },
                { id: 'role-demo' as const, label: 'Role Switcher Demo', icon: UserCheck },
                { id: 'api-docs' as const, label: 'API Docs', icon: Code2 },
              ].map((t) => {
                const Icon = t.icon;
                const active = modalTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setModalTab(t.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[10.5px] transition ${
                      active
                        ? 'bg-white text-[#07080a] font-bold'
                        : 'border border-white/15 bg-white/[0.04] text-zinc-300 hover:text-white'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {t.label}
                  </button>
                );
              })}
            </div>
          ) : undefined
        }
      >
        {activeProject && (
          <div className="space-y-5">
            {(!isErpProject || modalTab === 'overview') && (
              <>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                      Problem Statement
                    </p>
                    <p className="mt-1.5 text-xs sm:text-sm text-zinc-200 leading-relaxed">
                      {activeProject.problem}
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                      Engineering Solution
                    </p>
                    <p className="mt-1.5 text-xs sm:text-sm text-zinc-200 leading-relaxed">
                      {activeProject.solution}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400 mb-2">
                    Architecture Flow
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {activeProject.architecture.map((step, i) => (
                      <div key={step} className="inline-flex items-center gap-2">
                        <span className="rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-zinc-100">
                          {step}
                        </span>
                        {i < activeProject.architecture.length - 1 && (
                          <span className="text-zinc-600">→</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <ul className="space-y-2">
                  {activeProject.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-1">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-200"
                    >
                      <BrandIcon name={tech} className="h-3.5 w-3.5" />
                      {tech}
                    </span>
                  ))}
                </div>
              </>
            )}

            {isErpProject && modalTab === 'role-demo' && (
              <div className="space-y-4">
                <p className="text-xs text-zinc-400">Illustrative role preview with sample data, not a live ERP session.</p>
                <div className="flex flex-wrap gap-2">
                  {(['Student', 'Faculty', 'Admin', 'Admissions', 'Warden'] as ErpRole[]).map((role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setErpRole(role)}
                      className={`rounded-full px-4 py-1.5 font-mono text-xs transition ${
                        erpRole === role
                          ? 'bg-white text-[#07080a] font-bold'
                          : 'border border-white/15 text-zinc-300 hover:border-white/40'
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>

                <motion.div
                  key={erpRole}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl border border-white/12 bg-white/[0.03] p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                    <span className="text-sm font-semibold text-white">{ERP_ROLES[erpRole].scope}</span>
                    <span className="font-mono text-[10px] text-emerald-300">{ERP_ROLES[erpRole].tokenClaim}</span>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {ERP_ROLES[erpRole].permissions.map((perm) => (
                      <div key={perm} className="rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-xs text-zinc-200">
                        {perm}
                      </div>
                    ))}
                  </div>
                  <div className="space-y-1.5 pt-1">
                    {ERP_ROLES[erpRole].previewRows.map(([k, v]) => (
                      <div key={k} className="flex items-center justify-between rounded-lg bg-black/40 px-3 py-2 font-mono text-[11px]">
                        <span className="text-zinc-300 flex items-center gap-2">
                          <Database className="h-3.5 w-3.5 text-zinc-500" /> {k}
                        </span>
                        <span className="text-emerald-300">{v}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            )}

            {isErpProject && modalTab === 'api-docs' && (
              <div className="divide-y divide-white/10 rounded-xl border border-white/12 bg-white/[0.03]">
                {ERP_API_ENDPOINTS.map((ep) => (
                  <div key={ep.path} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#07080a]">
                          {ep.method}
                        </span>
                        <code className="font-mono text-xs text-white truncate">{ep.path}</code>
                      </div>
                      <p className="mt-1 text-xs text-zinc-400">{ep.desc}</p>
                    </div>
                    <span className="font-mono text-[10px] text-zinc-300 shrink-0">{ep.auth}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#07080a] hover:bg-zinc-200"
                >
                  Open Repository <ExternalLink className="h-3.5 w-3.5" />
                </a>
                {activeIndex !== null &&
                  activeIndex > 0 &&
                  ((activeProject.liveUrl || activeProject.previewUrl) ? (
                    <a
                      href={activeProject.liveUrl || activeProject.previewUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-sky-400/45 bg-sky-400/12 px-5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-sky-300 hover:bg-sky-400/20"
                    >
                      <Globe className="h-3.5 w-3.5" /> {activeProject.liveUrl ? 'Live Website' : 'Website Preview'}
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-5 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-400 opacity-75 cursor-not-allowed"
                    >
                      <Globe className="h-3.5 w-3.5" /> Live Website Soon
                    </span>
                  ))}
              </div>
              <span className="font-mono text-[10px] text-zinc-500">
                Use ← / → keys to switch builds
              </span>
            </div>
          </div>
        )}
      </SpaceModalShell>
    </>
  );
};

export default Work;
