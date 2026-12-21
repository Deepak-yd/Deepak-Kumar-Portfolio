import { motion } from 'framer-motion';
import { ArrowUpRight, GraduationCap, MapPin, Trophy } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CareerEntry, EDUCATION_ITEMS, LEADERSHIP_ITEMS } from '../data/resume';
import { useSmoothScroll } from './SmoothScrollContext';
import { SpaceModalShell } from './ui/SpaceModalShell';
import './styles/Career.css';

type CareerView = 'all' | 'education' | 'leadership';

const Career = () => {
  const [view, setView] = useState<CareerView>('all');
  const [activeItem, setActiveItem] = useState<CareerEntry | null>(null);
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

  const entries: CareerEntry[] =
    view === 'education'
      ? EDUCATION_ITEMS
      : view === 'leadership'
        ? LEADERSHIP_ITEMS
        : [...EDUCATION_ITEMS.slice(0, 1), ...LEADERSHIP_ITEMS, ...EDUCATION_ITEMS.slice(1)];

  return (
    <>
      <section className="career-section" id="journey">
        <div className="section-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8">
            <div>
              <span className="stage-eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                04 · Timeline
              </span>
              <h2 className="career-heading grad-career mt-4">
                EDUCATION &amp;<br />LEADERSHIP
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'education', label: 'Education' },
                  { id: 'leadership', label: 'Leadership' },
                ] as const
              ).map((tab) => {
                const active = view === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setView(tab.id)}
                    data-cursor="disable"
                    className={`rounded-full px-4 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] transition ${
                      active
                        ? 'bg-white text-[#07080a] font-bold'
                        : 'border border-white/15 bg-white/[0.03] text-zinc-300 hover:border-white/40 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Minimalist Hairline Timeline Rows matching video 00:13 */}
          <div className="border-t border-white/14">
            {entries.map((item) => {
              const isEdu = item.type === 'Education';
              return (
                <motion.button
                  key={item.id}
                  layout
                  type="button"
                  onClick={() => setActiveItem(item)}
                  className="career-timeline-row group"
                >
                  <span className="career-row-year">{item.duration}</span>

                  <div className="career-row-main">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-zinc-400">
                      {isEdu ? <GraduationCap className="h-3 w-3" /> : <Trophy className="h-3 w-3" />}
                      {item.type}
                    </span>
                    <h3 className="mt-1 text-base sm:text-xl font-bold text-white group-hover:text-zinc-200 transition-colors">
                      {item.title}
                    </h3>
                  </div>

                  <div className="career-row-meta">
                    <p className="text-xs sm:text-sm text-zinc-300">{item.institution}</p>
                    <p className="mt-0.5 inline-flex items-center gap-1 font-mono text-[10.5px] text-zinc-500">
                      <MapPin className="h-3 w-3" /> {item.fields.location}
                    </p>
                  </div>

                  <span className="career-row-arrow">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      <SpaceModalShell
        open={Boolean(activeItem)}
        onClose={() => setActiveItem(null)}
        eyebrow={activeItem ? `${activeItem.type} · ${activeItem.duration}` : ''}
        title={activeItem?.title ?? ''}
        subtitle={activeItem?.institution}
        tone={activeItem?.type === 'Education' ? 'cyan' : 'amber'}
        maxWidthClass="max-w-lg"
      >
        {activeItem && (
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
        )}
      </SpaceModalShell>
    </>
  );
};

export default Career;
