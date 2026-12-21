import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CareerEntry, EDUCATION_ITEMS } from '../data/resume';
import { useSmoothScroll } from './SmoothScrollContext';
import { SpaceModalShell } from './ui/SpaceModalShell';
import './styles/Education.css';

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const EDU_LOGOS: Record<string, { src: string; alt: string }> = {
  'klu-btech': {
    src: '/images/edu/kl-university.png',
    alt: 'KL University logo',
  },
  'dps-xii': {
    src: '/images/edu/dps-dhanbad.png',
    alt: 'Delhi Public School Dhanbad logo',
  },
  'kids-garden-x': {
    src: '/images/edu/kids-garden.png',
    alt: 'Kids Garden Secondary School logo',
  },
};

const Education = () => {
  const [activeItem, setActiveItem] = useState<CareerEntry | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { pauseScroll, resumeScroll } = useSmoothScroll();

  useEffect(() => {
    if (activeItem) pauseScroll();
    else resumeScroll();
    return () => resumeScroll();
  }, [activeItem, pauseScroll, resumeScroll]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const primary = EDUCATION_ITEMS[0];
  const primaryLogo = primary ? EDU_LOGOS[primary.id] : undefined;
  const schooling = EDUCATION_ITEMS.slice(1);

  return (
    <>
      <section className="education-section" id="education">
        {/* Ambient cosmic lighting & watermark */}
        <div className="edu-ambient" aria-hidden="true">
          <span className="edu-glow edu-glow--left" />
          <span className="edu-glow edu-glow--right" />
          <span className="edu-watermark">ACADEMICS</span>
        </div>

        <div className="section-container relative z-10">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-white/10">
            <div>
              <span className="stage-eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.85)]" />
                02 · Academic Journey
              </span>
              <h2 className="edu-heading grad-career mt-4">EDUCATION</h2>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-300/25 bg-amber-400/[0.06] px-4 py-1.5 font-mono text-[11px] text-amber-100">
              <GraduationCap className="h-3.5 w-3.5 text-amber-300" />
              <span>{EDUCATION_ITEMS.length} Academic Milestones</span>
            </div>
          </div>

          {/* Flagship Degree Card (B.Tech CSE) */}
          {primary && (
            <motion.button
              type="button"
              onClick={() => setActiveItem(primary)}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.68, ease: REVEAL_EASE }}
              className="edu-hero-card group mt-10 w-full text-left"
            >
              <span className="edu-card-gleam" aria-hidden="true" />
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="flex flex-col sm:flex-row sm:items-center gap-5 min-w-0 flex-1">
                  {primaryLogo && (
                    <div className="flex h-24 w-24 sm:h-32 sm:w-32 lg:h-36 lg:w-36 shrink-0 items-center justify-center rounded-2xl bg-white/[0.96] p-1.5 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.85)] ring-1 ring-white/25 transition-transform duration-300 group-hover:scale-105">
                      <img
                        src={primaryLogo.src}
                        alt={primaryLogo.alt}
                        className="h-full w-full object-contain select-none"
                        draggable={false}
                      />
                    </div>
                  )}

                  <div className="min-w-0 flex-1 space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                        Pursuing · {primary.duration}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-zinc-400">
                        <MapPin className="h-3 w-3 text-amber-300/80" />
                        {primary.fields.location}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight group-hover:text-amber-100 transition-colors">
                        {primary.title}
                      </h3>
                      <p className="mt-1.5 text-sm sm:text-base text-zinc-300">
                        {primary.institution}
                      </p>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-amber-200/80">
                        {primary.fields.department}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex lg:flex-col items-center lg:items-end justify-between gap-4 shrink-0">
                  <span className="edu-year-stamp">2024—28</span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.05] px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-white transition group-hover:border-amber-300/60 group-hover:bg-amber-300/10">
                    Details
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </motion.button>
          )}

          {/* Previous Schooling Grid (Class XII & Class X) */}
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {schooling.map((item, idx) => {
              const logo = EDU_LOGOS[item.id];
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveItem(item)}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.62, delay: 0.08 + idx * 0.08, ease: REVEAL_EASE }}
                  className="edu-school-card group text-left"
                >
                  <div className="flex items-center justify-between gap-5">
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-zinc-400">
                          0{idx + 2} · Completed
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-zinc-300">
                          <Calendar className="h-3 w-3 text-amber-300/80" />
                          {item.duration}
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-amber-100 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-zinc-300">{item.institution}</p>
                      {item.fields.stream && (
                        <p className="font-mono text-[10.5px] text-amber-200/75">
                          Stream: {item.fields.stream}
                        </p>
                      )}
                    </div>

                    <div className="flex h-24 w-24 sm:h-28 sm:w-28 shrink-0 items-center justify-center rounded-2xl bg-white/[0.96] p-1.5 shadow-[0_12px_28px_-12px_rgba(0,0,0,0.85)] ring-1 ring-white/25 transition-transform duration-300 group-hover:scale-105">
                      {logo && (
                        <img
                          src={logo.src}
                          alt={logo.alt}
                          className="h-full w-full object-contain select-none"
                          draggable={false}
                        />
                      )}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-zinc-400">
                      <MapPin className="h-3 w-3" />
                      {item.fields.location}
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/14 text-zinc-300 transition group-hover:border-amber-300/60 group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      <SpaceModalShell
        open={Boolean(activeItem)}
        onClose={() => setActiveItem(null)}
        eyebrow={activeItem ? `Education · ${activeItem.duration}` : ''}
        title={activeItem?.title ?? ''}
        subtitle={activeItem?.institution}
        tone="amber"
        maxWidthClass="max-w-lg"
      >
        {activeItem && (
          <div className="space-y-4">
            {EDU_LOGOS[activeItem.id] && (
              <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                <div className="flex h-20 w-20 sm:h-24 sm:w-24 shrink-0 items-center justify-center rounded-xl bg-white/[0.96] p-1">
                  <img
                    src={EDU_LOGOS[activeItem.id].src}
                    alt={EDU_LOGOS[activeItem.id].alt}
                    className="h-full w-full object-contain"
                    draggable={false}
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{activeItem.institution}</p>
                  <p className="font-mono text-[11px] text-amber-200/80">{activeItem.duration}</p>
                </div>
              </div>
            )}

            <div className="divide-y divide-white/10 rounded-xl border border-white/12 bg-white/[0.03]">
              {Object.entries(activeItem.fields).map(([key, val]) => {
                if (!val) return null;
                return (
                  <div key={key} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 p-3.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400 sm:w-28 shrink-0">
                      {key}
                    </span>
                    <span className="text-xs sm:text-sm text-zinc-100 leading-relaxed">{val}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </SpaceModalShell>
    </>
  );
};

export default Education;
