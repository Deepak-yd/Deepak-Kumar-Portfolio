import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Cloud,
  Code2,
  Server,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { RoleCapability, WHAT_I_DO_ROLES } from '../data/resume';
import { BrandIcon } from './BrandIcon';
import { useSmoothScroll } from './SmoothScrollContext';
import { HeroStageRail, HeroStageRow } from './ui/HeroPointerStage';
import { SpaceModalShell } from './ui/SpaceModalShell';
import { SpatialTone, SpotlightCard } from './ui/SpatialContainer';
import { bindScrollAssemble, scheduleScrollRefresh } from './utils/scrollAssemble';
import './styles/WhatIDo.css';

gsap.registerPlugin(ScrollTrigger);

const ROLE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  fullstack: Code2,
  backend: Server,
  cloud: Cloud,
  ai: Bot,
};

const ROLE_TONES: SpatialTone[] = ['cyan', 'indigo', 'emerald', 'violet'];
const ROLE_ACCENTS = ['#22d3ee', '#818cf8', '#34d399', '#c2a4ff'] as const;

const WhatIDo = () => {
  const [selectedRole, setSelectedRole] = useState<RoleCapability | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  const shouldReduceMotion = useReducedMotion();
  const { pauseScroll, resumeScroll, scrollTo } = useSmoothScroll();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 90%', 'start 36%'],
  });
  const dividerScaleX = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  useEffect(() => {
    if (selectedRole) {
      pauseScroll();
    } else {
      resumeScroll();
    }
    return () => resumeScroll();
  }, [selectedRole, pauseScroll, resumeScroll]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedRole(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || shouldReduceMotion) return;

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        bindScrollAssemble(headerRef.current, {
          idPrefix: 'whatido-head-asm',
          trigger: section,
          start: 'top 90%',
          refreshPriority: 8,
        });
      }
    }, section);

    scheduleScrollRefresh(80);

    return () => {
      ctx.revert();
    };
  }, [activeFilter, shouldReduceMotion]);

  const visibleRoles =
    activeFilter === 'all'
      ? WHAT_I_DO_ROLES
      : WHAT_I_DO_ROLES.filter((r) => r.id === activeFilter);

  return (
    <>
      <section ref={sectionRef} className="whatIDO stage-grid-bg overflow-x-clip" id="what-i-do">
        <div className="section-container space-y-6">
          {/* Clean Executive Header + Domain Filter */}
          <div ref={headerRef} className="space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div data-assemble="tl">
                <span className="stage-eyebrow">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#22d3ee]" />
                  02 · Engineering Capabilities
                </span>
                <h2 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-slate-50">
                  Engineering <span className="stage-heading-gradient">Focus</span>
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-slate-300/80 max-w-2xl">
                  Core software architecture domains shaped around Computer Science, Distributed Backends &amp; Cloud Infrastructure.
                </p>
              </div>

              <div
                data-assemble="tr"
                className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
              >
                {[
                  { id: 'all', label: 'All Domains (4)' },
                  ...WHAT_I_DO_ROLES.map((r) => ({
                    id: r.id,
                    label: r.shortTitle,
                  })),
                ].map((tab) => {
                  const active = activeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveFilter(tab.id)}
                      data-cursor="disable"
                      className={`relative shrink-0 rounded-xl px-3.5 py-1.5 font-mono text-[11px] transition ${
                        active
                          ? 'text-[#050914]'
                          : 'border border-cyan-200/15 bg-slate-900/70 text-slate-300 hover:border-cyan-300/40 hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="whatido-filter-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#22d3ee] to-[#818cf8]"
                        />
                      )}
                      <span className={`relative z-10 ${active ? 'font-bold' : ''}`}>
                        {tab.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <motion.div
              aria-hidden="true"
              style={shouldReduceMotion ? undefined : { scaleX: dividerScaleX }}
              className="h-[1.5px] w-full origin-left rounded-full bg-gradient-to-r from-[#22d3ee] via-[#818cf8] to-transparent"
            />
          </div>

          {/* Hero-Linked Vertical Capability Pointer Bus */}
          <HeroStageRail
            idPrefix="whatido"
            kicker="HERO // CRAFT"
            triggerKey={activeFilter}
            spineGradient="linear-gradient(180deg, #22d3ee 0%, #818cf8 38%, #34d399 72%, #c2a4ff 100%)"
          >
            {visibleRoles.map((role) => {
              const Icon = ROLE_ICONS[role.id] || Code2;
              const roleIndex = WHAT_I_DO_ROLES.findIndex((r) => r.id === role.id);
              const tone = ROLE_TONES[roleIndex % ROLE_TONES.length];
              const accent = ROLE_ACCENTS[roleIndex % ROLE_ACCENTS.length];

              return (
                <HeroStageRow key={role.id} accent={accent}>
                  <SpotlightCard
                    tone={tone}
                    variant="blueprint"
                    showCorners={true}
                    onClick={() => setSelectedRole(role)}
                    className="w-full hover:translate-x-1"
                    innerClassName="p-5 sm:p-6"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          style={{
                            borderColor: `${accent}55`,
                            color: accent,
                          }}
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-slate-950/90 shadow-[0_0_20px_-6px_rgba(34,211,238,0.35)]"
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <span
                            style={{ color: accent }}
                            className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em]"
                          >
                            0{roleIndex + 1} · {role.shortTitle}
                          </span>
                          <h3 className="mt-0.5 text-base sm:text-lg font-bold text-slate-50 leading-snug group-hover:text-white transition-colors">
                            {role.title}
                          </h3>
                        </div>
                      </div>

                      <span className="inline-flex w-fit items-center gap-1 rounded-lg border border-cyan-200/15 bg-slate-950/75 px-2.5 py-1 font-mono text-[10.5px] text-slate-300 group-hover:border-[#22d3ee]/60 group-hover:text-[#67e8f9] transition-colors shrink-0">
                        <span>Inspect</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    <p className="mt-3 text-xs sm:text-sm text-slate-300/85 leading-relaxed">
                      {role.summary}
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-cyan-200/10 pt-3">
                      {role.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-300/18 bg-slate-950/75 px-2.5 py-1 font-mono text-[10.5px] text-slate-200"
                        >
                          <BrandIcon name={tag} className="h-3.5 w-3.5 shrink-0" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </HeroStageRow>
              );
            })}
          </HeroStageRail>
        </div>
      </section>

      {/* Space-Tech Role Detail Pop-Up Modal */}
      <SpaceModalShell
        open={Boolean(selectedRole)}
        onClose={() => setSelectedRole(null)}
        tone="cyan"
        maxWidthClass="max-w-lg"
        eyebrow={selectedRole ? `${selectedRole.shortTitle} // SPECIALIZATION` : ''}
        title={selectedRole?.title ?? ''}
        closeLabel="Close role popup"
        leadingIcon={
          selectedRole ? (() => {
            const ModalIcon = ROLE_ICONS[selectedRole.id] || Code2;
            return <ModalIcon className="h-5 w-5 text-[#22d3ee]" />;
          })() : undefined
        }
      >
        {selectedRole && (
          <>
            <div className="space-telemetry-panel flex items-start gap-2.5 px-4 py-3.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22d3ee]" />
              <span>{selectedRole.summary}</span>
            </div>

            <div>
              <p className="mb-2.5 font-mono text-[10.5px] uppercase tracking-wider text-[#67e8f9]">
                Core Stack Telemetry
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedRole.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-300/20 bg-slate-900/85 px-3 py-1.5 font-mono text-xs text-slate-100"
                  >
                    <BrandIcon name={tag} className="h-3.5 w-3.5" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setSelectedRole(null);
                window.setTimeout(() => scrollTo('#work'), 150);
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#22d3ee] to-[#818cf8] px-5 py-3 text-xs sm:text-sm font-bold text-[#050914] transition hover:brightness-110"
            >
              Inspect Related Projects <ArrowUpRight className="h-4 w-4" />
            </button>
          </>
        )}
      </SpaceModalShell>
    </>
  );
};

export default WhatIDo;
