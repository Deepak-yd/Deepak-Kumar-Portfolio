import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MapPin, Trophy, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CareerEntry, LEADERSHIP_ITEMS } from '../data/resume';
import { useSmoothScroll } from './SmoothScrollContext';
import { SpaceModalShell } from './ui/SpaceModalShell';
import './styles/Education.css';

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const Leadership = () => {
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

  return (
    <>
      <section className="leadership-section" id="leadership">
        <div className="edu-ambient" aria-hidden="true">
          <span className="lead-glow lead-glow--right" />
          <span className="edu-watermark">LEADERSHIP</span>
        </div>

        <div className="section-container relative z-10">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-white/10">
            <div>
              <span className="stage-eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.85)]" />
                06 · Campus Impact
              </span>
              <h2 className="edu-heading grad-leadership mt-4">LEADERSHIP</h2>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-violet-300/25 bg-violet-400/[0.06] px-4 py-1.5 font-mono text-[11px] text-violet-100">
              <Trophy className="h-3.5 w-3.5 text-violet-300" />
              <span>{LEADERSHIP_ITEMS.length} Active Campus Roles</span>
            </div>
          </div>

          {/* Separated Leadership Feature Cards */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {LEADERSHIP_ITEMS.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveItem(item)}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.64, delay: idx * 0.08, ease: REVEAL_EASE }}
                className="lead-card group text-left"
              >
                <span className="lead-card-gleam" aria-hidden="true" />
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-violet-300/20 bg-violet-400/[0.08]">
                    {idx === 0 ? (
                      <Trophy className="h-5 w-5 text-violet-300" />
                    ) : (
                      <Users className="h-5 w-5 text-sky-300" />
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                    {item.duration}
                  </span>
                </div>

                <div className="mt-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-violet-300/85">
                    0{idx + 1} · {item.fields.role}
                  </span>
                  <h3 className="mt-1.5 text-xl sm:text-2xl font-bold text-white group-hover:text-violet-100 transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-300">{item.institution}</p>
                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-zinc-400">
                    {item.fields.responsibilities}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-zinc-400">
                    <MapPin className="h-3 w-3" />
                    {item.fields.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-zinc-300 transition group-hover:text-white">
                    Inspect
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <SpaceModalShell
        open={Boolean(activeItem)}
        onClose={() => setActiveItem(null)}
        eyebrow={activeItem ? `Leadership · ${activeItem.duration}` : ''}
        title={activeItem?.title ?? ''}
        subtitle={activeItem?.institution}
        tone="indigo"
        maxWidthClass="max-w-lg"
      >
        {activeItem && (
          <div className="divide-y divide-white/10 rounded-xl border border-white/12 bg-white/[0.03]">
            {Object.entries(activeItem.fields).map(([key, val]) => {
              if (!val) return null;
              return (
                <div key={key} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 p-3.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400 sm:w-32 shrink-0">
                    {key}
                  </span>
                  <span className="text-xs sm:text-sm text-zinc-100 leading-relaxed">{val}</span>
                </div>
              );
            })}
          </div>
        )}
      </SpaceModalShell>
    </>
  );
};

export default Leadership;
