import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Database,
  ExternalLink,
  Layers,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

gsap.registerPlugin(ScrollTrigger);
import { PROJECTS, ProjectItem } from '../data/resume';
import { BrandIcon } from './BrandIcon';
import { useSmoothScroll } from './SmoothScrollContext';
import { HeroStageRail, HeroStageRow } from './ui/HeroPointerStage';
import { SpaceModalShell } from './ui/SpaceModalShell';
import { SpotlightCard } from './ui/SpatialContainer';
import { bindScrollAssemble, scheduleScrollRefresh } from './utils/scrollAssemble';
import './styles/Work.css';

type ModalTab = 'overview' | 'role-demo' | 'api-docs';
type ErpRole = 'Student' | 'Faculty' | 'Admin';

const ERP_ROLES: Record<
  ErpRole,
  { scope: string; tokenClaim: string; permissions: string[]; previewRows: [string, string][] }
> = {
  Student: {
    scope: 'Academic Portal · Read & Submit Workflows',
    tokenClaim: 'ROLE_STUDENT · JWT Bearer',
    permissions: ['View Enrolled Courses', 'Track Attendance & Marks', 'Access Notices'],
    previewRows: [
      ['CS301 · DBMS', 'Attendance 94% · Grade A'],
      ['CS304 · OS', 'Attendance 91% · Active'],
      ['CS312 · Full-Stack ERP', 'Module Submitted'],
    ],
  },
  Faculty: {
    scope: 'Course Instruction & Record Management',
    tokenClaim: 'ROLE_FACULTY · JWT Bearer',
    permissions: ['Mark Attendance', 'Publish Internal Marks', 'Manage Section Rosters'],
    previewRows: [
      ['Section A · 64 Students', 'Attendance Logged'],
      ['Internal Assessments', 'PostgreSQL Updated'],
      ['Academic Schedule', 'Published via REST API'],
    ],
  },
  Admin: {
    scope: 'Full Institutional CRUD & RBAC Control',
    tokenClaim: 'ROLE_ADMIN · JWT Bearer',
    permissions: ['Provision Accounts', 'Assign Faculty Roles', 'Audit Record CRUD Logs'],
    previewRows: [
      ['RBAC Security Filter', 'Spring Security Active'],
      ['PostgreSQL Cluster', 'Schema Validated · CRUD Ready'],
      ['REST API Gateway', 'All Endpoints Healthy'],
    ],
  },
};

const ERP_API_ENDPOINTS = [
  { method: 'POST', path: '/api/auth/login', desc: 'Authenticate user & issue signed JWT token', auth: 'Public' },
  { method: 'GET', path: '/api/students', desc: 'Fetch paginated student profiles & academic records', auth: 'ADMIN / FACULTY' },
  { method: 'POST', path: '/api/academics/records', desc: 'Create or update student attendance & marks', auth: 'FACULTY' },
  { method: 'PUT', path: '/api/faculty/{id}', desc: 'Modify faculty assignments and course allocations', auth: 'ADMIN' },
];

const Work = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [modalTab, setModalTab] = useState<ModalTab>('overview');
  const [erpRole, setErpRole] = useState<ErpRole>('Student');

  const prefersReducedMotion = useReducedMotion();
  const { pauseScroll, resumeScroll } = useSmoothScroll();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 90%', 'start 36%'],
  });
  const dividerScaleX = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  const activeProject: ProjectItem | null =
    activeIndex !== null ? PROJECTS[activeIndex] ?? null : null;

  useEffect(() => {
    setModalTab('overview');
  }, [activeIndex]);

  useEffect(() => {
    if (activeProject) {
      pauseScroll();
    } else {
      resumeScroll();
    }
    return () => resumeScroll();
  }, [activeProject, pauseScroll, resumeScroll]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (activeIndex !== null && e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % PROJECTS.length));
      } else if (activeIndex !== null && e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + PROJECTS.length) % PROJECTS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  useEffect(() => {
    const section = sectionRef.current;
    if (prefersReducedMotion || !section) return;

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        bindScrollAssemble(headerRef.current, {
          idPrefix: 'work-head-asm',
          trigger: section,
          start: 'top 92%',
          refreshPriority: 4,
        });
      }
    }, section);

    scheduleScrollRefresh(80);

    return () => {
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <>
      <section ref={sectionRef} className="work-section overflow-x-clip" id="work">
        <div className="section-container space-y-5 sm:space-y-6">
          <div
            ref={headerRef}
            className="relative flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-cyan-200/12 pb-4"
          >
            <div data-assemble="tl">
              <span className="stage-eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                04 · Featured Engineering Builds
              </span>
              <h2 className="!mt-2.5 text-slate-50">
                Featured <span>Projects</span>
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-300/80">
                Engineering systems connected directly to your technical profile—click any build to inspect specs, demos &amp; code.
              </p>
            </div>

            <span
              data-assemble="tr"
              className="inline-flex w-fit items-center gap-2 rounded-xl border border-indigo-400/25 bg-slate-900/75 px-3.5 py-2 font-mono text-[11px] text-slate-200"
            >
              <Layers className="h-3.5 w-3.5 text-[#22d3ee]" />
              0{PROJECTS.length} Engineering Builds
            </span>

            <motion.div
              style={{ scaleX: dividerScaleX, transformOrigin: 'left center' }}
              className="pointer-events-none absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-[#22d3ee]/80 via-[#818cf8]/75 to-emerald-400/60"
            />
          </div>

          {/* Hero-Linked Vertical Project Pointer Bus */}
          <HeroStageRail
            idPrefix="work"
            kicker="HERO // BUILDS"
            spineGradient="linear-gradient(180deg, #22d3ee 0%, #818cf8 40%, #34d399 75%, #c2a4ff 100%)"
          >
            {PROJECTS.map((project, projIdx) => (
              <HeroStageRow key={project.id} accent={project.accentFrom || '#22d3ee'}>
                <SpotlightCard
                  tone={project.isFlagship ? 'indigo' : 'cyan'}
                  variant="blueprint"
                  showCorners={true}
                  onClick={() => setActiveIndex(projIdx)}
                  className="w-full hover:translate-x-1"
                  innerClassName="p-5 sm:p-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          style={{ color: project.accentFrom || '#22d3ee' }}
                          className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]"
                        >
                          0{projIdx + 1} · {project.category}
                        </span>
                        {project.isFlagship && (
                          <span className="rounded-full border border-indigo-400/45 bg-indigo-400/15 px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-wider text-indigo-300">
                            ★ {project.badge}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-1.5 text-lg sm:text-xl font-bold text-slate-50 leading-snug group-hover:text-white transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                        {project.subtitle}
                      </p>
                    </div>

                    <span className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-cyan-200/15 bg-slate-950/75 px-3 py-1 font-mono text-[10.5px] text-slate-200 group-hover:border-[#22d3ee]/60 group-hover:text-[#67e8f9] transition-colors shrink-0">
                      <span>Architecture</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <p className="mt-3 text-xs sm:text-sm text-slate-300/85 leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-cyan-200/10 pt-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-300/18 bg-slate-950/75 px-2.5 py-1 font-mono text-[10.5px] text-slate-200"
                        >
                          <BrandIcon name={tech} className="h-3.5 w-3.5 shrink-0" />
                          {tech}
                        </span>
                      ))}
                    </div>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      data-cursor="disable"
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#67e8f9] hover:text-white shrink-0"
                    >
                      GitHub <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </SpotlightCard>
              </HeroStageRow>
            ))}
          </HeroStageRail>
        </div>
      </section>

      {/* Space-Tech Project Architecture Pop-Up Modal */}
      <SpaceModalShell
        open={Boolean(activeProject && activeIndex !== null)}
        onClose={() => setActiveIndex(null)}
        tone={activeProject?.isFlagship ? 'indigo' : 'cyan'}
        maxWidthClass="max-w-2xl"
        eyebrow={
          activeProject && activeIndex !== null
            ? `0${activeIndex + 1} // ${activeProject.badge} // ${activeProject.category}`
            : ''
        }
        title={activeProject?.title ?? ''}
        subtitle={activeProject?.subtitle}
        closeLabel="Close project modal"
        subHeader={
          activeProject?.isFlagship ? (
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'overview' as const, label: 'Architecture & Highlights', icon: Layers },
                { id: 'role-demo' as const, label: 'Role-Switcher Demo', icon: UserCheck },
                { id: 'api-docs' as const, label: 'API Docs', icon: Code2 },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = modalTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setModalTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 font-mono text-[11px] transition ${
                      active
                        ? 'bg-gradient-to-r from-[#22d3ee] to-[#818cf8] font-bold text-[#050914]'
                        : 'border border-slate-700/80 bg-slate-900/80 text-slate-300 hover:border-[#22d3ee]/60 hover:text-white'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          ) : undefined
        }
      >
        {activeProject && activeIndex !== null && (
          <div className="space-y-5">
            {modalTab === 'overview' && (
              <>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-telemetry-panel p-4">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-rose-300">
                      Problem Statement
                    </p>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {activeProject.problem}
                    </p>
                  </div>
                  <div className="space-telemetry-panel p-4">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                      Engineered Solution
                    </p>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {activeProject.solution}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#67e8f9] mb-2.5">
                    Key Features &amp; Execution
                  </h4>
                  <ul className="space-y-2">
                    {activeProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22d3ee]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#67e8f9] mb-2.5">
                    System Architecture Layers
                  </h4>
                  <div className="space-y-2">
                    {activeProject.architecture.map((layer, idx) => (
                      <div
                        key={layer}
                        className="space-telemetry-panel flex items-center gap-3 px-3.5 py-2.5 text-xs sm:text-sm text-slate-200"
                      >
                        <span className="font-mono text-xs font-bold text-[#22d3ee]">
                          L0{idx + 1}
                        </span>
                        <span>{layer}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {activeProject.isFlagship && modalTab === 'role-demo' && (
              <div className="space-telemetry-panel space-y-4 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#67e8f9]">
                    Interactive Role-Switcher Preview
                  </span>
                  <div className="flex gap-1.5">
                    {(['Student', 'Faculty', 'Admin'] as const).map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setErpRole(r)}
                        className={`rounded-lg px-3 py-1 font-mono text-[11px] transition ${
                          erpRole === r
                            ? 'bg-[#22d3ee] font-bold text-[#050914]'
                            : 'border border-slate-700 bg-slate-900 text-slate-300'
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-cyan-300/15 bg-slate-950/80 px-3.5 py-2.5 font-mono text-[11px]">
                  <span className="text-slate-200">{ERP_ROLES[erpRole].scope}</span>
                  <span className="inline-flex items-center gap-1 text-emerald-300">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {ERP_ROLES[erpRole].tokenClaim}
                  </span>
                </div>

                <div className="space-y-2">
                  {ERP_ROLES[erpRole].previewRows.map(([k, v]) => (
                    <div
                      key={k}
                      className="flex items-center justify-between gap-2 rounded-xl border border-slate-700/60 bg-slate-900/70 px-3.5 py-2 text-xs"
                    >
                      <span className="font-medium text-white">{k}</span>
                      <span className="font-mono text-[#67e8f9]">{v}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {ERP_ROLES[erpRole].permissions.map((perm) => (
                    <span
                      key={perm}
                      className="rounded-lg border border-cyan-300/20 bg-slate-900/80 px-2.5 py-1 font-mono text-[10px] text-[#22d3ee]"
                    >
                      {perm}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {activeProject.isFlagship && modalTab === 'api-docs' && (
              <div className="space-telemetry-panel space-y-3 p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#67e8f9]">
                    <Database className="h-3.5 w-3.5" /> Spring Boot REST API Endpoints
                  </span>
                  <span className="font-mono text-[10px] text-emerald-300">PostgreSQL + JWT</span>
                </div>

                <div className="space-y-2">
                  {ERP_API_ENDPOINTS.map((ep) => (
                    <div
                      key={ep.path}
                      className="rounded-xl border border-slate-700/60 bg-slate-950/75 p-3 space-y-1"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                        <span className="inline-flex items-center gap-2">
                          <span className="rounded bg-[#22d3ee]/20 px-2 py-0.5 text-[10px] font-bold text-[#67e8f9]">
                            {ep.method}
                          </span>
                          <span className="text-white">{ep.path}</span>
                        </span>
                        <span className="text-[10px] text-emerald-300">{ep.auth}</span>
                      </div>
                      <p className="text-xs text-slate-300/80">{ep.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              {activeProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-300/20 bg-slate-900/85 px-3 py-1 font-mono text-xs text-slate-100"
                >
                  <BrandIcon name={tech} className="h-3.5 w-3.5" />
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 min-w-[150px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#22d3ee] to-[#818cf8] px-5 py-3 text-xs sm:text-sm font-bold text-[#050914] transition hover:brightness-110"
              >
                GitHub Repository
                <ArrowUpRight className="h-4 w-4" />
              </a>
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-400/10 px-5 py-3 text-xs sm:text-sm font-semibold text-emerald-300 transition hover:bg-emerald-400/20"
                >
                  Live Demo <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-cyan-200/10 pt-4">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex - 1 + PROJECTS.length) % PROJECTS.length)
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-1.5 font-mono text-xs text-slate-200 transition hover:border-[#22d3ee]"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Prev
              </button>
              <span className="font-mono text-[11px] text-slate-400">
                Project 0{activeIndex + 1} / 0{PROJECTS.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % PROJECTS.length)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-1.5 font-mono text-xs text-slate-200 transition hover:border-[#22d3ee]"
              >
                Next <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </SpaceModalShell>
    </>
  );
};

export default Work;
