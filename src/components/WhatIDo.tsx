import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Cloud,
  Code2,
  Server,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { RoleCapability, WHAT_I_DO_ROLES } from '../data/resume';
import { BrandIcon } from './BrandIcon';
import { useSmoothScroll } from './SmoothScrollContext';
import './styles/WhatIDo.css';

gsap.registerPlugin(ScrollTrigger);

const ROLE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  fullstack: Code2,
  backend: Server,
  cloud: Cloud,
  ai: Bot,
};

const WhatIDo = () => {
  const [selectedRole, setSelectedRole] = useState<RoleCapability | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const activeSlideRef = useRef(0);

  const shouldReduceMotion = useReducedMotion();
  const { pauseScroll, resumeScroll, scrollTo } = useSmoothScroll();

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

  // Horizon Scroll Track (Pins on desktop >= 768px and slides 4 pillars left-to-right)
  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track || shouldReduceMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const getTravel = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

      const tween = gsap.to(track, {
        x: () => -getTravel(),
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          id: 'whatido-horizon',
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(getTravel() * 1.15, 720)}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.65,
          anticipatePin: 1,
          refreshPriority: 6,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressFillRef.current) {
              progressFillRef.current.style.transform = `scaleX(${Math.max(0.08, self.progress)})`;
            }
            const nextIdx = Math.min(
              WHAT_I_DO_ROLES.length - 1,
              Math.round(self.progress * (WHAT_I_DO_ROLES.length - 1))
            );
            if (nextIdx !== activeSlideRef.current) {
              activeSlideRef.current = nextIdx;
              setActiveSlide(nextIdx);
            }
          },
        },
      });

      triggerRef.current = tween.scrollTrigger ?? null;

      return () => {
        triggerRef.current = null;
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(track, { clearProps: 'transform' });
      };
    });

    return () => {
      mm.revert();
    };
  }, [shouldReduceMotion]);

  const jumpToSlide = (idx: number) => {
    const st = triggerRef.current;
    if (!st) return;
    const ratio = idx / Math.max(WHAT_I_DO_ROLES.length - 1, 1);
    const targetY = st.start + (st.end - st.start) * ratio;
    scrollTo(targetY);
  };

  return (
    <>
      <section ref={sectionRef} className="whatIDO" id="what-i-do">
        <div className="section-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <span className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#c2a4ff]">
              <Sparkles className="h-3.5 w-3.5" />
              02 / What I Do
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              Engineering <span className="text-[#c2a4ff]">Focus</span>
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-[#eae5ec]/70">
              Scroll to glide horizontally across all 4 CSE &amp; Cloud pillars—hover or click any card.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="liquid-glass-pill hidden md:inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] text-[#38bdf8]">
              0{activeSlide + 1} / 0{WHAT_I_DO_ROLES.length} ·{' '}
              <strong className="text-white">{WHAT_I_DO_ROLES[activeSlide]?.shortTitle}</strong>
            </span>
            <span className="liquid-glass-pill inline-flex md:hidden w-fit items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] text-[#38bdf8]">
              4 Core CSE &amp; Cloud Roles
            </span>
          </div>
        </div>

        {/* Horizontal Bento Slide Track on Desktop, Vertical Stack on Mobile */}
        <div ref={viewportRef} className="mt-5 overflow-x-clip py-2">
          <div
            ref={trackRef}
            className="flex flex-col gap-4 md:w-max md:flex-row md:flex-nowrap md:gap-6 will-change-transform"
          >
            {WHAT_I_DO_ROLES.map((role, idx) => {
              const Icon = ROLE_ICONS[role.id] || Code2;
              const isHighlighted = activeSlide === idx;
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setSelectedRole(role)}
                  data-cursor="disable"
                  className={`liquid-glass-card group flex w-full shrink-0 flex-col justify-between rounded-3xl p-5 sm:p-6 text-left transition-all duration-300 hover:-translate-y-1 md:w-[52vw] lg:w-[42vw] max-w-[520px] md:min-h-[225px] ${
                    isHighlighted
                      ? 'md:border-[#c2a4ff]/50 md:shadow-[0_18px_46px_-14px_rgba(194,164,255,0.34)]'
                      : 'md:opacity-85 hover:md:opacity-100'
                  }`}
                >
                  <div className="relative z-10 w-full">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="liquid-glass-pill flex h-11 w-11 items-center justify-center rounded-xl text-[#c2a4ff] group-hover:text-[#38bdf8] transition-colors">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#38bdf8]">
                            0{idx + 1} · {role.shortTitle}
                          </span>
                          <h3 className="text-lg sm:text-xl font-semibold text-white group-hover:text-[#c2a4ff] transition-colors">
                            {role.title}
                          </h3>
                        </div>
                      </div>

                      <ArrowUpRight className="h-4 w-4 shrink-0 text-white/40 group-hover:text-[#c2a4ff] transition-colors" />
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {role.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/30 px-2.5 py-0.5 font-mono text-[10.5px] text-[#eae5ec]/90"
                        >
                          <BrandIcon name={tag} className="h-3 w-3" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Always crisp summary footer on slide track, fuller pop-up inside hover/click */}
                  <div className="relative z-10 mt-5 space-y-2">
                    <p className="rounded-xl border border-white/10 bg-black/35 px-3.5 py-2.5 text-xs sm:text-[13px] text-[#eae5ec]/80 leading-relaxed">
                      {role.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Horizon Scroll Progress Strip (Desktop) */}
        <div className="mt-5 hidden md:flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {WHAT_I_DO_ROLES.map((role, idx) => {
              const active = idx === activeSlide;
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => jumpToSlide(idx)}
                  data-cursor="disable"
                  className={`rounded-full px-3 py-1 font-mono text-[10.5px] transition ${
                    active
                      ? 'bg-[#c2a4ff] font-semibold text-[#0b080c] shadow-[0_0_16px_-3px_rgba(194,164,255,0.7)]'
                      : 'liquid-glass-pill text-[#eae5ec]/75 hover:border-[#c2a4ff]/60'
                  }`}
                >
                  0{idx + 1} · {role.shortTitle}
                </button>
              );
            })}
          </div>

          <div className="relative h-1.5 w-48 lg:w-64 overflow-hidden rounded-full bg-white/10">
            <div
              ref={progressFillRef}
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#c2a4ff] via-[#38bdf8] to-[#22d3ee]"
              style={{ transform: 'scaleX(0.08)' }}
            />
          </div>
        </div>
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
