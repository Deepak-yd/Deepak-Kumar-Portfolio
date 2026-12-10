import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Cloud,
  Code2,
  Server,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { RoleCapability, WHAT_I_DO_ROLES } from '../data/resume';
import { BrandIcon } from './BrandIcon';
import { useSmoothScroll } from './SmoothScrollContext';
import { SpatialTone, SpotlightCard } from './ui/SpatialContainer';
import { bindScrollAssemble } from './utils/scrollAssemble';
import './styles/WhatIDo.css';

gsap.registerPlugin(ScrollTrigger);

const ROLE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  fullstack: Code2,
  backend: Server,
  cloud: Cloud,
  ai: Bot,
};

const ROLE_TONES: SpatialTone[] = ['violet', 'cyan', 'emerald', 'violet'];

const WhatIDo = () => {
  const [selectedRole, setSelectedRole] = useState<RoleCapability | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [activeRailIndex, setActiveRailIndex] = useState<number>(0);

  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const railViewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const railProgressRef = useRef<HTMLDivElement>(null);

  const shouldReduceMotion = useReducedMotion();
  const { pauseScroll, resumeScroll, scrollTo } = useSmoothScroll();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 90%', 'start 36%'],
  });
  const dividerScaleX = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  const isHorizontalMode = activeFilter === 'all' && !shouldReduceMotion;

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
          end: 'top 46%',
          scrub: 0.5,
          refreshPriority: 8,
        });
      }

      if (isHorizontalMode && railViewportRef.current && trackRef.current) {
        const viewport = railViewportRef.current;
        const track = trackRef.current;
        const getScrollDist = () => Math.max(track.scrollWidth - viewport.clientWidth, 0);

        const railTween = gsap.to(track, {
          x: () => -getScrollDist(),
          ease: 'none',
          scrollTrigger: {
            id: 'whatido-horizontal-rail',
            trigger: section,
            start: 'top top',
            end: () => `+=${Math.max(getScrollDist(), window.innerHeight * 0.9)}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.65,
            anticipatePin: 1,
            refreshPriority: 8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (railProgressRef.current) {
                railProgressRef.current.style.transform = `scaleX(${Math.max(0.08, self.progress)})`;
              }
              const idx = Math.min(
                WHAT_I_DO_ROLES.length - 1,
                Math.floor(self.progress * (WHAT_I_DO_ROLES.length - 0.01))
              );
              setActiveRailIndex((prev) => (prev === idx ? prev : idx));
            },
          },
        });

        const cardShells = gsap.utils.toArray<HTMLElement>('.whatido-card-shell');
        cardShells.forEach((card, idx) => {
          if (idx === 0) {
            gsap.fromTo(
              card,
              { opacity: 0.4, y: 24, rotateX: 5, scale: 0.95 },
              {
                opacity: 1,
                y: 0,
                rotateX: 0,
                scale: 1,
                ease: 'power2.out',
                scrollTrigger: {
                  id: 'whatido-card-0',
                  trigger: section,
                  start: 'top 84%',
                  end: 'top 35%',
                  scrub: 0.45,
                  refreshPriority: 8,
                  invalidateOnRefresh: true,
                },
              }
            );
            } else {
            gsap.fromTo(
              card,
              { opacity: 0.32, rotateY: -12, rotateX: 6, y: 24, scale: 0.9 },
              {
                opacity: 1,
                rotateY: 0,
                rotateX: 0,
                y: 0,
                scale: 1,
                ease: 'power2.out',
                delay: idx * 0.15,
                scrollTrigger: {
                  id: `whatido-card-${idx}`,
                  trigger: card,
                  containerAnimation: railTween,
                  start: 'left 94%',
                  end: 'left 56%',
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              }
            );
            const innerTags = gsap.utils.toArray<HTMLElement>('.whatido-tag', card);
            if (innerTags.length) {
              gsap.fromTo(
                innerTags,
                { y: 12, scale: 0.86, opacity: 0.15 },
                {
                  y: 0,
                  scale: 1,
                  opacity: 1,
                  stagger: 0.05,
                  ease: 'power2.out',
                  scrollTrigger: {
                    id: `whatido-card-tags-${idx}`,
                    trigger: card,
                    containerAnimation: railTween,
                    start: 'left 88%',
                    end: 'left 52%',
                    scrub: true,
                    invalidateOnRefresh: true,
                  },
                }
              );
            }
          }
        });
      } else {
        const cardShells = gsap.utils.toArray<HTMLElement>('.whatido-card-shell');
        cardShells.forEach((card, idx) => {
          gsap.fromTo(
            card,
            { opacity: 0.25, y: 24, rotateX: 4, scale: 0.96 },
            {
              opacity: 1,
              y: 0,
              rotateX: 0,
              scale: 1,
              duration: 0.5,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                id: `whatido-single-${idx}`,
                trigger: card,
                start: 'top 90%',
                toggleActions: 'play none none reverse',
                refreshPriority: 8,
                invalidateOnRefresh: true,
              },
            }
          );
        });
      }
    }, section);

    const refreshRaf = window.requestAnimationFrame(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(refreshRaf);
      ctx.revert();
    };
  }, [activeFilter, isHorizontalMode, shouldReduceMotion]);

  function jumpToRailCard(idx: number) {
    const st = ScrollTrigger.getById('whatido-horizontal-rail');
    if (!st) return;
    const frac = WHAT_I_DO_ROLES.length > 1 ? idx / (WHAT_I_DO_ROLES.length - 1) : 0;
    const targetY = st.start + (st.end - st.start) * frac;
    scrollTo(targetY);
  }

  const visibleRoles =
    activeFilter === 'all'
      ? WHAT_I_DO_ROLES
      : WHAT_I_DO_ROLES.filter((r) => r.id === activeFilter);

  return (
    <>
      <section ref={sectionRef} className="whatIDO overflow-x-clip" id="what-i-do">
        <div className="section-container space-y-6">
          {/* Clean Executive Header + Domain Filter */}
          <div ref={headerRef} className="space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div data-assemble="tl">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#c2a4ff]">
                  Core Engineering Competencies
                </span>
                <h2 className="mt-2 text-3xl sm:text-5xl font-semibold tracking-tight text-white">
                  Engineering <span className="text-[#c2a4ff]">Focus</span>
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-[#eae5ec]/75">
                  Software engineering capabilities aligned with Computer Science &amp; Cloud Infrastructure training.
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
                      className={`relative shrink-0 rounded-lg px-3 py-1.5 font-mono text-[11px] transition ${
                        active
                          ? 'text-[#0b080c]'
                          : 'border border-white/12 bg-white/[0.03] text-[#eae5ec]/80 hover:border-white/25'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="whatido-filter-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-lg bg-[#c2a4ff]"
                        />
                      )}
                      <span className={`relative z-10 ${active ? 'font-semibold' : ''}`}>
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
              className="h-[1.5px] w-full origin-left rounded-full bg-gradient-to-r from-[#c2a4ff] via-[#38bdf8] to-transparent"
            />
          </div>

          {/* Horizontal Panoramic Rail Track (Pinned when All Domains is active) */}
          <div
            ref={railViewportRef}
            style={{ perspective: 1200 }}
            className={isHorizontalMode ? 'overflow-hidden py-2' : ''}
          >
            <div
              ref={trackRef}
              className={
                isHorizontalMode
                  ? 'flex items-stretch gap-5 sm:gap-6 will-change-transform'
                  : `grid gap-5 ${
                      visibleRoles.length === 1
                        ? 'grid-cols-1 max-w-2xl mx-auto w-full'
                        : 'grid-cols-1 md:grid-cols-2'
                    }`
              }
            >
              {visibleRoles.map((role, idx) => {
                const Icon = ROLE_ICONS[role.id] || Code2;
                const roleIndex = WHAT_I_DO_ROLES.findIndex((r) => r.id === role.id);
                const tone = ROLE_TONES[roleIndex % ROLE_TONES.length];

                return (
                  <div
                    key={role.id}
                    className={`whatido-card-shell ${
                      isHorizontalMode
                        ? 'w-[84vw] sm:w-[66vw] md:w-[46vw] lg:w-[40vw] max-w-[540px] shrink-0'
                        : ''
                    }`}
                  >
                    <SpotlightCard
                      tone={tone}
                      active={isHorizontalMode && activeRailIndex === idx}
                      onClick={() => setSelectedRole(role)}
                      className="h-full hover:-translate-y-0.5"
                      innerClassName="flex flex-col justify-between p-5 sm:p-6"
                    >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[#c2a4ff] group-hover:text-[#38bdf8] transition-colors">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#38bdf8]">
                            {role.shortTitle}
                          </span>
                          <h3 className="mt-0.5 text-lg sm:text-xl font-semibold text-white leading-snug group-hover:text-[#c2a4ff] transition-colors">
                            {role.title}
                          </h3>
                        </div>
                      </div>

                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-black/30 text-white/55 group-hover:border-[#c2a4ff]/50 group-hover:text-[#c2a4ff] transition-colors">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <p className="mt-3.5 text-xs sm:text-sm text-[#eae5ec]/80 leading-relaxed">
                      {role.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-3.5">
                    {role.tags.map((tag) => (
                      <span
                        key={tag}
                        className="whatido-tag inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-black/35 px-2.5 py-1 font-mono text-[11px] text-[#eae5ec]/90"
                      >
                        <BrandIcon name={tag} className="h-3.5 w-3.5 shrink-0" />
                        {tag}
                      </span>
                    ))}
                  </div>
                  </SpotlightCard>
                </div>
              );
            })}
            </div>
          </div>

          {isHorizontalMode && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-2 font-mono text-[11px] text-[#eae5ec]/70">
                <span className="font-semibold text-[#c2a4ff]">
                  0{activeRailIndex + 1} / 0{WHAT_I_DO_ROLES.length}
                </span>
                <span className="text-white/30">·</span>
                <span>Scroll to glide panoramic rail</span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {WHAT_I_DO_ROLES.map((r, rIdx) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => jumpToRailCard(rIdx)}
                    data-cursor="disable"
                    className={`rounded-full px-2.5 py-1 font-mono text-[10px] transition ${
                      activeRailIndex === rIdx
                        ? 'border border-[#c2a4ff]/60 bg-[#c2a4ff]/18 font-semibold text-[#c2a4ff]'
                        : 'border border-white/10 bg-white/[0.03] text-white/55 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    0{rIdx + 1} · {r.shortTitle}
                  </button>
                ))}
              </div>

              <div className="h-1 w-full sm:w-44 overflow-hidden rounded-full bg-white/10">
                <div
                  ref={railProgressRef}
                  style={{ transform: 'scaleX(0.08)', transformOrigin: 'left center' }}
                  className="h-full w-full rounded-full bg-gradient-to-r from-[#c2a4ff] via-[#38bdf8] to-emerald-400"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Role Detail Pop-Up Modal */}
      <AnimatePresence>
        {selectedRole && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedRole(null)}
            className="fixed inset-0 z-[10000] flex items-end sm:items-center justify-center bg-black/75 p-0 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              data-lenis-prevent
              initial={{ y: 36, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 28, opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 330, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass-modal max-h-[85dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl sm:rounded-3xl p-6 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-4">
                <div>
                  <span className="liquid-glass-pill rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#c2a4ff]">
                    {selectedRole.shortTitle} Specialization
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-white">
                    {selectedRole.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedRole(null)}
                  aria-label="Close role popup"
                  className="liquid-glass-pill flex h-9 w-9 shrink-0 items-center justify-center rounded-xl hover:border-[#c2a4ff]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-xs sm:text-sm text-[#eae5ec]/85 leading-relaxed">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" />
                  <span>{selectedRole.summary}</span>
                </div>

                <div>
                  <p className="mb-2 font-mono text-[10.5px] uppercase tracking-wider text-[#c2a4ff]">
                    Key Technologies
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedRole.tags.map((tag) => (
                      <span
                        key={tag}
                        className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs text-white"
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
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#c2a4ff] px-5 py-3 text-xs sm:text-sm font-semibold text-[#0b080c] transition hover:brightness-110"
                >
                  Inspect Related Projects <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default WhatIDo;
