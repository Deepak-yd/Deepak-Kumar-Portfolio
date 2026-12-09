import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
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
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

gsap.registerPlugin(ScrollTrigger);
import { PROJECTS, ProjectItem } from '../data/resume';
import { BrandIcon } from './BrandIcon';
import { useSmoothScroll } from './SmoothScrollContext';
import WorkImage from './WorkImage';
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
  const gridRef = useRef<HTMLDivElement>(null);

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
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { y: 28, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              id: 'work-header-reveal',
              trigger: headerRef.current,
              start: 'top 92%',
              end: 'top 56%',
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      if (gridRef.current) {
        gsap.fromTo(
          '.work-card-item',
          { y: 42, opacity: 0, scale: 0.94, rotateX: 6 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            rotateX: 0,
            duration: 0.65,
            ease: 'power3.out',
            transformOrigin: 'center top',
            transformPerspective: 1000,
            stagger: { each: 0.08, from: 'start', grid: 'auto' },
            clearProps: 'transform,opacity',
            scrollTrigger: {
              id: 'work-cards-wave',
              trigger: gridRef.current,
              start: 'top 86%',
              toggleActions: 'play none none reverse',
              invalidateOnRefresh: true,
            },
          }
        );

        gsap.fromTo(
          '.work-top-depth',
          { y: 12 },
          {
            y: -6,
            ease: 'none',
            scrollTrigger: {
              id: 'work-top-parallax',
              trigger: gridRef.current,
              start: 'top 90%',
              end: 'bottom 25%',
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          }
        );

        gsap.fromTo(
          '.work-bottom-depth',
          { y: 20 },
          {
            y: -8,
            ease: 'none',
            scrollTrigger: {
              id: 'work-bottom-parallax',
              trigger: gridRef.current,
              start: 'top 82%',
              end: 'bottom 15%',
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  // Put Flagship & Enterprise RAG leads first on top row, followed by 3 supporting builds below
  const orderedIndices = [1, 2, 3, 4, 0];

  return (
    <>
      <section ref={sectionRef} className="work-section overflow-x-clip" id="work">
        <div className="section-container space-y-8">
          <div
            ref={headerRef}
            className="relative flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-5"
          >
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#c2a4ff]">
                Software &amp; Systems Portfolio
              </span>
              <h2 className="!mt-2">
                Featured <span>Projects</span>
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-[#eae5ec]/75">
                Production-minded full-stack web apps, AI/RAG pipelines, and hardware builds—click any card for problem-solution breakdown.
              </p>
            </div>

            <span className="inline-flex w-fit items-center gap-2 rounded-lg border border-white/12 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] text-[#eae5ec]/85">
              <Layers className="h-3.5 w-3.5 text-[#c2a4ff]" />
              {PROJECTS.length} Engineering Builds
            </span>

            <motion.div
              style={{ scaleX: dividerScaleX, transformOrigin: 'left center' }}
              className="pointer-events-none absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-[#c2a4ff]/80 via-[#38bdf8]/65 to-transparent"
            />
          </div>

          {/* Scannable Executive Grid: 2 Flagship/System Cards on top, 3 Builds below */}
          <div
            ref={gridRef}
            className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6"
            style={{ perspective: '1100px' }}
          >
            {orderedIndices.map((projIdx, pos) => {
              const project = PROJECTS[projIdx];
              const isTopRow = pos < 2;
              return (
                <div
                  key={project.id}
                  className={`work-card-item ${isTopRow ? 'lg:col-span-3' : 'lg:col-span-2'}`}
                >
                  <div className={isTopRow ? 'work-top-depth h-full' : 'work-bottom-depth h-full'}>
                    <WorkImage
                      index={projIdx}
                      title={project.title}
                      subtitle={project.subtitle}
                      category={project.category}
                      badge={project.badge}
                      isFlagship={project.isFlagship}
                      featured={isTopRow}
                      summary={project.summary}
                      stack={project.stack}
                      githubUrl={project.githubUrl}
                      liveUrl={project.liveUrl}
                      onInspect={() => setActiveIndex(projIdx)}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Progressive Disclosure Project Pop-Up Modal */}
      <AnimatePresence>
        {activeProject && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[10000] flex items-end sm:items-center justify-center bg-black/75 p-0 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              data-lenis-prevent
              initial={{ y: 48, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 48, opacity: 0, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass-modal max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl sm:rounded-3xl p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-4">
                <div>
                  <span className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] text-[#c2a4ff]">
                    0{activeIndex + 1} · {activeProject.badge} · {activeProject.category}
                  </span>
                  <h3 className="mt-3 text-xl sm:text-2xl font-semibold text-[#eae5ec]">
                    {activeProject.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#eae5ec]/70">
                    {activeProject.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close project modal"
                  className="liquid-glass-pill flex h-10 w-10 shrink-0 items-center justify-center rounded-xl hover:border-[#c2a4ff]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {activeProject.isFlagship && (
                <div className="mt-4 flex flex-wrap gap-2">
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
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] transition ${active
                          ? 'bg-[#c2a4ff] font-semibold text-[#0b080c]'
                          : 'liquid-glass-pill text-[#eae5ec]/80 hover:border-[#c2a4ff]'
                          }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="mt-5 space-y-5">
                {modalTab === 'overview' && (
                  <>
                    {/* Problem -> Solution Breakdown */}
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-rose-300">
                          Problem Statement
                        </p>
                        <p className="mt-1.5 text-xs sm:text-sm text-[#eae5ec]/85 leading-relaxed">
                          {activeProject.problem}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                          Engineered Solution
                        </p>
                        <p className="mt-1.5 text-xs sm:text-sm text-[#eae5ec]/85 leading-relaxed">
                          {activeProject.solution}
                        </p>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-mono text-xs uppercase tracking-wider text-[#c2a4ff] mb-2.5">
                        Key Features &amp; Execution
                      </h4>
                      <ul className="space-y-2">
                        {activeProject.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[#eae5ec]/85"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-mono text-xs uppercase tracking-wider text-[#c2a4ff] mb-2.5">
                        System Architecture
                      </h4>
                      <div className="space-y-2">
                        {activeProject.architecture.map((layer, idx) => (
                          <div
                            key={layer}
                            className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs sm:text-sm text-[#eae5ec]/85"
                          >
                            <span className="font-mono text-xs text-[#c2a4ff]">0{idx + 1}</span>
                            <span>{layer}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {activeProject.isFlagship && modalTab === 'role-demo' && (
                  <div className="space-y-4 rounded-2xl border border-white/12 bg-white/[0.03] p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#c2a4ff]">
                        Interactive Role-Switcher Preview
                      </span>
                      <div className="flex gap-1.5">
                        {(['Student', 'Faculty', 'Admin'] as const).map((r) => (
                          <button
                            key={r}
                            type="button"
                            onClick={() => setErpRole(r)}
                            className={`rounded-full px-3 py-1 font-mono text-[11px] transition ${erpRole === r
                              ? 'bg-[#38bdf8] font-semibold text-[#0b080c]'
                              : 'border border-white/15 bg-white/[0.04] text-[#eae5ec]/80'
                              }`}
                          >
                            {r}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/35 px-3.5 py-2.5 font-mono text-[11px]">
                      <span className="text-[#eae5ec]/85">{ERP_ROLES[erpRole].scope}</span>
                      <span className="inline-flex items-center gap-1 text-emerald-300">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        {ERP_ROLES[erpRole].tokenClaim}
                      </span>
                    </div>

                    <div className="space-y-2">
                      {ERP_ROLES[erpRole].previewRows.map(([k, v]) => (
                        <div
                          key={k}
                          className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2 text-xs"
                        >
                          <span className="font-medium text-white">{k}</span>
                          <span className="font-mono text-[#c2a4ff]">{v}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {ERP_ROLES[erpRole].permissions.map((perm) => (
                        <span
                          key={perm}
                          className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-[#38bdf8]"
                        >
                          {perm}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {activeProject.isFlagship && modalTab === 'api-docs' && (
                  <div className="space-y-3 rounded-2xl border border-white/12 bg-white/[0.03] p-4 sm:p-5">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#c2a4ff]">
                        <Database className="h-3.5 w-3.5" /> Spring Boot REST API Endpoints
                      </span>
                      <span className="font-mono text-[10px] text-emerald-300">PostgreSQL + JWT</span>
                    </div>

                    <div className="space-y-2">
                      {ERP_API_ENDPOINTS.map((ep) => (
                        <div
                          key={ep.path}
                          className="rounded-xl border border-white/10 bg-black/35 p-3 space-y-1"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                            <span className="inline-flex items-center gap-2">
                              <span className="rounded bg-[#c2a4ff]/20 px-2 py-0.5 text-[10px] font-bold text-[#c2a4ff]">
                                {ep.method}
                              </span>
                              <span className="text-white">{ep.path}</span>
                            </span>
                            <span className="text-[10px] text-[#38bdf8]">{ep.auth}</span>
                          </div>
                          <p className="text-xs text-[#eae5ec]/70">{ep.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-xs text-[#c2a4ff]"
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
                    className="inline-flex flex-1 min-w-[150px] items-center justify-center gap-2 rounded-xl bg-[#c2a4ff] px-5 py-3 text-xs sm:text-sm font-semibold text-[#0b080c] transition hover:brightness-110"
                  >
                    GitHub Repository
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="liquid-glass-pill inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs sm:text-sm font-semibold text-[#38bdf8]"
                    >
                      Live Demo <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex - 1 + PROJECTS.length) % PROJECTS.length)
                    }
                    className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs text-[#eae5ec]/85 hover:border-[#c2a4ff]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" /> Prev
                  </button>
                  <span className="font-mono text-[11px] text-[#eae5ec]/55">
                    Project {activeIndex + 1} / {PROJECTS.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 1) % PROJECTS.length)}
                    className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs text-[#eae5ec]/85 hover:border-[#c2a4ff]"
                  >
                    Next <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Work;
