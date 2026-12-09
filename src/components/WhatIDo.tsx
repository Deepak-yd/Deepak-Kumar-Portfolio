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

const ROLE_ACCENTS = [
  'from-[#c2a4ff]/14 via-transparent to-[#38bdf8]/10',
  'from-[#38bdf8]/14 via-transparent to-[#c2a4ff]/10',
  'from-emerald-400/12 via-transparent to-[#38bdf8]/10',
  'from-[#c2a4ff]/14 via-transparent to-pink-400/10',
];

const WhatIDo = () => {
  const [selectedRole, setSelectedRole] = useState<RoleCapability | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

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

  // Clean horizontal-inward scroll glide on desktop without trapping page scroll or clipping cards
  useEffect(() => {
    const section = sectionRef.current;
    const cards = cardRefs.current.filter((el): el is HTMLButtonElement => Boolean(el));
    if (!section || !cards.length || shouldReduceMotion) return;

    const ctx = gsap.context(() => {
      cards.forEach((card, idx) => {
        const isLeft = idx % 2 === 0;
        gsap.fromTo(
          card,
          {
            opacity: 0.35,
            x: window.innerWidth >= 768 ? (isLeft ? -34 : 34) : 0,
            y: 24,
          },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 0.6,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              id: `whatido-card-${idx}`,
              trigger: card,
              start: 'top 90%',
              end: 'top 58%',
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, [activeFilter, shouldReduceMotion]);

  const visibleRoles =
    activeFilter === 'all'
      ? WHAT_I_DO_ROLES
      : WHAT_I_DO_ROLES.filter((r) => r.id === activeFilter);

  return (
    <>
      <section ref={sectionRef} className="whatIDO overflow-x-clip" id="what-i-do">
        <div className="section-container space-y-6">
          {/* Header + Filter Controls */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <span className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#c2a4ff]">
                <Sparkles className="h-3.5 w-3.5" />
                02 / What I Do
              </span>
              <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight text-white">
                Engineering <span className="text-[#c2a4ff]">Focus</span>
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-[#eae5ec]/75">
                Core Computer Science &amp; Cloud Engineering pillars—hover to preview or click for stack details.
              </p>
            </div>

            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setActiveFilter('all')}
                data-cursor="disable"
                className={`shrink-0 rounded-full px-3.5 py-1.5 font-mono text-[11px] transition ${
                  activeFilter === 'all'
                    ? 'bg-[#c2a4ff] font-semibold text-[#0b080c] shadow-[0_0_16px_-3px_rgba(194,164,255,0.65)]'
                    : 'liquid-glass-pill text-[#eae5ec]/80 hover:border-[#c2a4ff]/65'
                }`}
              >
                All (4)
              </button>
              {WHAT_I_DO_ROLES.map((r, i) => {
                const active = activeFilter === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setActiveFilter(r.id)}
                    data-cursor="disable"
                    className={`shrink-0 rounded-full px-3.5 py-1.5 font-mono text-[11px] transition ${
                      active
                        ? 'bg-[#c2a4ff] font-semibold text-[#0b080c] shadow-[0_0_16px_-3px_rgba(194,164,255,0.65)]'
                        : 'liquid-glass-pill text-[#eae5ec]/80 hover:border-[#c2a4ff]/65'
                    }`}
                  >
                    0{i + 1} · {r.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2x2 Collision-Free Bento Grid */}
          <div
            className={`grid gap-5 ${
              visibleRoles.length === 1 ? 'grid-cols-1 max-w-2xl mx-auto w-full' : 'grid-cols-1 md:grid-cols-2'
            }`}
          >
            {visibleRoles.map((role, idx) => {
              const Icon = ROLE_ICONS[role.id] || Code2;
              const roleIndex = WHAT_I_DO_ROLES.findIndex((r) => r.id === role.id);
              const gradientTint = ROLE_ACCENTS[roleIndex % ROLE_ACCENTS.length];
              return (
                <button
                  key={role.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => setSelectedRole(role)}
                  data-cursor="disable"
                  className={`liquid-glass-card group relative flex w-full flex-col justify-between rounded-3xl bg-gradient-to-br ${gradientTint} p-5 sm:p-6 text-left transition-all duration-300 hover:-translate-y-1`}
                >
                  <div className="relative z-10 w-full">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <span className="liquid-glass-pill flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#c2a4ff] group-hover:text-[#38bdf8] transition-colors">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#38bdf8]">
                            0{roleIndex + 1} · {role.shortTitle}
                          </span>
                          <h3 className="mt-0.5 text-lg sm:text-xl font-semibold text-white leading-snug group-hover:text-[#c2a4ff] transition-colors">
                            {role.title}
                          </h3>
                        </div>
                      </div>

                      <span className="liquid-glass-pill flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white/60 group-hover:border-[#c2a4ff] group-hover:text-[#c2a4ff] transition-colors">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <p className="mt-3.5 text-xs sm:text-sm text-[#eae5ec]/80 leading-relaxed">
                      {role.summary}
                    </p>
                  </div>

                  <div className="relative z-10 mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {role.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/35 px-2.5 py-0.5 font-mono text-[10.5px] text-[#eae5ec]/90"
                        >
                          <BrandIcon name={tag} className="h-3 w-3 shrink-0" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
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
