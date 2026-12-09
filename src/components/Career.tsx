import { AnimatePresence, motion } from 'framer-motion';
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  GraduationCap,
  MapPin,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { TIMELINE, TimelineItem } from '../data/resume';
import { useSmoothScroll } from './SmoothScrollContext';
import './styles/Career.css';

type CareerView = 'split' | 'experience' | 'education';

const EXPERIENCE_ITEMS = TIMELINE.filter((item) => item.type !== 'Education');
const EDUCATION_ITEMS = TIMELINE.filter((item) => item.type === 'Education');

function TrackCard({
  item,
  onSelect,
}: {
  item: TimelineItem;
  onSelect: () => void;
}) {
  const isEdu = item.type === 'Education';
  const isIntern = item.type === 'Internship';

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      data-cursor="disable"
      className="career-info-box liquid-glass-card group relative w-full text-left rounded-2xl p-5 sm:p-6 hover:-translate-y-0.5"
    >
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
              isEdu
                ? 'text-[#38bdf8]'
                : isIntern
                  ? 'text-emerald-300'
                  : 'text-[#c2a4ff]'
            }`}
          >
            {isEdu ? (
              <GraduationCap className="h-3 w-3" />
            ) : isIntern ? (
              <Briefcase className="h-3 w-3" />
            ) : (
              <Trophy className="h-3 w-3" />
            )}
            {item.type}
          </span>

          {item.metric && (
            <span className="rounded-full border border-emerald-400/35 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
              {item.metric}
            </span>
          )}
        </div>

        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#eae5ec]/65">
          <Calendar className="h-3 w-3 text-[#c2a4ff]" />
          {item.period}
        </span>
      </div>

      <h4 className="relative z-10 text-base sm:text-lg font-semibold text-white group-hover:text-[#c2a4ff] transition-colors">
        {item.title}
      </h4>

      <p className="relative z-10 mt-1 text-xs sm:text-sm font-medium text-[#c2a4ff]">
        {item.organization}
        {item.location ? ` · ${item.location}` : ''}
      </p>

      <p className="relative z-10 mt-3 text-xs sm:text-sm text-[#eae5ec]/75 leading-relaxed line-clamp-2">
        {item.details.join(' ')}
      </p>
    </motion.button>
  );
}

const Career = () => {
  const [view, setView] = useState<CareerView>('split');
  const [activeItem, setActiveItem] = useState<TimelineItem | null>(null);
  const { pauseScroll, resumeScroll } = useSmoothScroll();

  useEffect(() => {
    if (activeItem) {
      pauseScroll();
    } else {
      resumeScroll();
    }
    return () => resumeScroll();
  }, [activeItem, pauseScroll, resumeScroll]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showExperience = view === 'split' || view === 'experience';
  const showEducation = view === 'split' || view === 'education';

  return (
    <>
      <section className="career-section section-container" id="journey">
        <div className="career-container space-y-10">
          {/* Header + Split Filter Switcher */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-white/10 pb-6">
            <div>
              <span className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#c2a4ff]">
                <Sparkles className="h-3.5 w-3.5" />
                03 / Experience &amp; Academics
              </span>
              <h2 className="mt-3 text-left">
                Work Experience <span>&amp;</span> Education
              </h2>
            </div>

            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
              {[
                { key: 'split' as const, label: 'Split View' },
                {
                  key: 'experience' as const,
                  label: `Internships & Leadership (${EXPERIENCE_ITEMS.length})`,
                },
                {
                  key: 'education' as const,
                  label: `Education (${EDUCATION_ITEMS.length})`,
                },
              ].map((tab) => {
                const active = view === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setView(tab.key)}
                    data-cursor="disable"
                    className={`relative shrink-0 rounded-full px-4 py-1.5 font-mono text-[11px] transition ${
                      active
                        ? 'text-[#0b080c]'
                        : 'liquid-glass-pill text-[#eae5ec]/80 hover:border-[#c2a4ff]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="career-split-tab"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-[#c2a4ff]"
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

          {/* Dedicated Split Tracks: Internships/Leadership vs Academic Education */}
          <div
            className={`grid gap-6 ${
              view === 'split' ? 'grid-cols-1 lg:grid-cols-12' : 'grid-cols-1'
            }`}
          >
            {showExperience && (
              <div
                className={`liquid-glass rounded-3xl p-5 sm:p-7 space-y-5 ${
                  view === 'split' ? 'lg:col-span-7' : ''
                }`}
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="liquid-glass-pill flex h-9 w-9 items-center justify-center rounded-xl text-[#c2a4ff]">
                      <Briefcase className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="!text-base sm:!text-lg !font-semibold !leading-tight text-white">
                        Internships &amp; Leadership
                      </h3>
                      <p className="font-mono text-[10.5px] text-[#eae5ec]/55">
                        Industry Programs, Security &amp; Campus Roles
                      </p>
                    </div>
                  </div>
                  <span className="liquid-glass-pill rounded-full px-2.5 py-0.5 font-mono text-[10px] text-[#c2a4ff]">
                    {EXPERIENCE_ITEMS.length} Roles
                  </span>
                </div>

                <div className="space-y-4">
                  {EXPERIENCE_ITEMS.map((item) => (
                    <TrackCard
                      key={item.id}
                      item={item}
                      onSelect={() => setActiveItem(item)}
                    />
                  ))}
                </div>
              </div>
            )}

            {showEducation && (
              <div
                className={`liquid-glass rounded-3xl p-5 sm:p-7 space-y-5 ${
                  view === 'split' ? 'lg:col-span-5' : ''
                }`}
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="liquid-glass-pill flex h-9 w-9 items-center justify-center rounded-xl text-[#38bdf8]">
                      <GraduationCap className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="!text-base sm:!text-lg !font-semibold !leading-tight text-white">
                        Academic Education
                      </h3>
                      <p className="font-mono text-[10.5px] text-[#eae5ec]/55">
                        B.Tech CSE &amp; Secondary Schools
                      </p>
                    </div>
                  </div>
                  <span className="liquid-glass-pill rounded-full px-2.5 py-0.5 font-mono text-[10px] text-[#38bdf8]">
                    {EDUCATION_ITEMS.length} Degrees
                  </span>
                </div>

                <div className="space-y-4">
                  {EDUCATION_ITEMS.map((item) => (
                    <TrackCard
                      key={item.id}
                      item={item}
                      onSelect={() => setActiveItem(item)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Experience / Education Detail Pop-Up Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveItem(null)}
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
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="liquid-glass-pill rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#c2a4ff]">
                      {activeItem.type} · {activeItem.period}
                    </span>
                    {activeItem.metric && (
                      <span className="rounded-full border border-emerald-400/35 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                        {activeItem.metric}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 text-xl font-semibold text-white">
                    {activeItem.title}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs sm:text-sm text-[#c2a4ff]">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    {activeItem.organization}
                    {activeItem.location ? ` · ${activeItem.location}` : ''}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  aria-label="Close detail popup"
                  className="liquid-glass-pill flex h-9 w-9 shrink-0 items-center justify-center rounded-xl hover:border-[#c2a4ff]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <ul className="mt-5 space-y-3">
                {activeItem.details.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs sm:text-sm text-[#eae5ec]/85"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Career;
