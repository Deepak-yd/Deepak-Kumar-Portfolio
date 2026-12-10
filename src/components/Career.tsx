import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Calendar,
  GraduationCap,
  MapPin,
  Trophy,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CareerEntry, EDUCATION_ITEMS, LEADERSHIP_ITEMS } from '../data/resume';
import { useSmoothScroll } from './SmoothScrollContext';
import { HeroStageRail, HeroStageRow } from './ui/HeroPointerStage';
import { SpaceModalShell } from './ui/SpaceModalShell';
import { SpotlightCard } from './ui/SpatialContainer';
import { bindScrollAssemble, scheduleScrollRefresh } from './utils/scrollAssemble';
import './styles/Career.css';

gsap.registerPlugin(ScrollTrigger);

type CareerView = 'split' | 'leadership' | 'education';

function CompactCareerCard({
  item,
  onSelect,
}: {
  item: CareerEntry;
  onSelect: () => void;
}) {
  const isEdu = item.type === 'Education';

  return (
    <motion.div
      layoutId={`career-card-${item.id}`}
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: 'spring', stiffness: 360, damping: 24 }}
      className="w-full"
    >
      <SpotlightCard
        tone={isEdu ? 'cyan' : 'amber'}
        variant="blueprint"
        onClick={onSelect}
        innerClassName="p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
              isEdu
                ? 'border-cyan-400/30 bg-cyan-400/10 text-[#67e8f9]'
                : 'border-amber-400/30 bg-amber-400/10 text-amber-300'
            }`}
          >
            {isEdu ? <GraduationCap className="h-3 w-3" /> : <Trophy className="h-3 w-3" />}
            {item.type}
          </span>

          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-300">
            <Calendar className={`h-3 w-3 ${isEdu ? 'text-[#22d3ee]' : 'text-amber-300'}`} />
            {item.duration}
          </span>
        </div>

        <h4 className="mt-2.5 text-base sm:text-lg font-bold text-slate-50 group-hover:text-white transition-colors">
          {item.title}
        </h4>

        <div className="mt-1 flex items-center justify-between gap-2">
          <p className="text-xs sm:text-sm font-medium text-slate-300/85">
            {item.institution}
          </p>
          <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-slate-400 group-hover:text-white transition-colors shrink-0">
            <span>Details</span>
            <ArrowUpRight className={`h-3.5 w-3.5 ${isEdu ? 'text-cyan-400' : 'text-amber-400'}`} />
          </span>
        </div>

        <div className="mt-0 max-h-0 overflow-hidden opacity-0 transition-all duration-300 group-hover:mt-3 group-hover:max-h-14 group-hover:opacity-100">
          <div className="rounded-xl border border-slate-700/70 bg-slate-950/75 px-3 py-1.5 font-mono text-[10.5px] text-[#67e8f9]">
            {item.hoverHint} · Click for structured details
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}

const Career = () => {
  const [view, setView] = useState<CareerView>('split');
  const [activeItem, setActiveItem] = useState<CareerEntry | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);

  const shouldReduceMotion = useReducedMotion();
  const { pauseScroll, resumeScroll } = useSmoothScroll();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 90%', 'start 36%'],
  });
  const dividerScaleX = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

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

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || shouldReduceMotion) return;

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        bindScrollAssemble(headerRef.current, {
          idPrefix: 'career-head-asm',
          trigger: section,
          start: 'top 90%',
          refreshPriority: 6,
        });
      }

      if (backdropRef.current) {
        gsap.fromTo(
          backdropRef.current,
          { yPercent: -8 },
          {
            yPercent: 10,
            ease: 'none',
            scrollTrigger: {
              id: 'career-bg-parallax',
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
              refreshPriority: 6,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    }, section);

    scheduleScrollRefresh(80);

    return () => {
      ctx.revert();
    };
  }, [view, shouldReduceMotion]);

  const visibleEntries: CareerEntry[] =
    view === 'education'
      ? EDUCATION_ITEMS
      : view === 'leadership'
        ? LEADERSHIP_ITEMS
        : [...EDUCATION_ITEMS, ...LEADERSHIP_ITEMS];

  return (
    <>
      <section ref={sectionRef} className="career-section overflow-hidden" id="journey">
        <div
          ref={backdropRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-75 will-change-transform"
          style={{
            backgroundImage:
              'radial-gradient(rgba(194,164,255,0.22) 1px, transparent 1px), radial-gradient(rgba(56,189,248,0.16) 1px, transparent 1px)',
            backgroundSize: '36px 36px, 56px 56px',
            backgroundPosition: '0 0, 18px 24px',
            maskImage: 'radial-gradient(ellipse at center, black 44%, transparent 82%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 44%, transparent 82%)',
          }}
        />
        <div className="career-container section-container relative z-10 space-y-6">
          <div ref={headerRef} className="space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
              <div data-assemble="tl">
                <span className="stage-eyebrow">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  03 · Academic &amp; Campus Track
                </span>
                <h2 className="mt-3 text-left">
                  Education <span>&amp;</span> Leadership
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-300/80">
                  Academic milestones &amp; student leadership roles—click any card to view verified details.
                </p>
              </div>

              <div
                data-assemble="tr"
                className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
              >
                {[
                  { key: 'split' as const, label: 'All Milestones (5)' },
                  {
                    key: 'education' as const,
                    label: `Education (${EDUCATION_ITEMS.length})`,
                  },
                  {
                    key: 'leadership' as const,
                    label: `Leadership (${LEADERSHIP_ITEMS.length})`,
                  },
                ].map((tab) => {
                  const active = view === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setView(tab.key)}
                      data-cursor="disable"
                      className={`relative shrink-0 rounded-xl px-4 py-1.5 font-mono text-[11px] transition ${
                        active
                          ? 'text-[#050914]'
                          : 'border border-slate-700/70 bg-slate-900/70 text-slate-300 hover:border-cyan-400/50'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="career-split-tab"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#38bdf8] to-[#fbbf24]"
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
              className="h-[1.5px] w-full origin-left rounded-full bg-gradient-to-r from-[#22d3ee] via-[#a78bfa] to-[#fbbf24]"
            />
          </div>

          <HeroStageRail
            idPrefix="career"
            kicker="HERO // PATH"
            triggerKey={view}
            spineGradient="linear-gradient(180deg, #22d3ee 0%, #818cf8 48%, #fbbf24 100%)"
          >
            {visibleEntries.map((item) => (
              <HeroStageRow
                key={item.id}
                accent={item.type === 'Education' ? '#22d3ee' : '#fbbf24'}
              >
                <CompactCareerCard
                  item={item}
                  onSelect={() => setActiveItem(item)}
                />
              </HeroStageRow>
            ))}
          </HeroStageRail>
        </div>
      </section>

      {/* Space-Tech Structured Credential Metadata Modal */}
      <SpaceModalShell
        open={Boolean(activeItem)}
        onClose={() => setActiveItem(null)}
        tone={activeItem?.type === 'Education' ? 'cyan' : 'amber'}
        maxWidthClass="max-w-lg"
        layoutId={activeItem ? `career-card-${activeItem.id}` : undefined}
        eyebrow={activeItem ? `${activeItem.type.toUpperCase()} // ${activeItem.duration}` : ''}
        title={activeItem?.title ?? ''}
        subtitle={activeItem?.institution}
        closeLabel="Close details modal"
        leadingIcon={
          activeItem ? (
            activeItem.type === 'Education' ? (
              <GraduationCap className="h-5 w-5 text-[#22d3ee]" />
            ) : (
              <Trophy className="h-5 w-5 text-amber-300" />
            )
          ) : undefined
        }
      >
        {activeItem &&
          (activeItem.type === 'Education' ? (
            <div className="grid gap-3">
              {activeItem.fields.university && (
                <div className="space-telemetry-panel px-4 py-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#67e8f9]">
                    University
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-50">
                    {activeItem.fields.university}
                  </p>
                </div>
              )}
              {activeItem.fields.school && (
                <div className="space-telemetry-panel px-4 py-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#67e8f9]">
                    School
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-50">
                    {activeItem.fields.school}
                  </p>
                </div>
              )}
              {activeItem.fields.department && (
                <div className="space-telemetry-panel px-4 py-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#67e8f9]">
                    Department
                  </p>
                  <p className="mt-1 text-sm text-slate-200">{activeItem.fields.department}</p>
                </div>
              )}
              {activeItem.fields.stream && (
                <div className="space-telemetry-panel px-4 py-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#67e8f9]">
                    Stream
                  </p>
                  <p className="mt-1 text-sm text-slate-200">{activeItem.fields.stream}</p>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-telemetry-panel px-4 py-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#67e8f9]">
                    Location
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-200">
                    <MapPin className="h-3.5 w-3.5 text-[#22d3ee]" />
                    {activeItem.fields.location}
                  </p>
                </div>
                <div className="space-telemetry-panel px-4 py-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#67e8f9]">
                    Year
                  </p>
                  <p className="mt-1 font-mono text-sm font-bold text-[#22d3ee]">
                    {activeItem.fields.year}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid gap-3">
              <div className="space-telemetry-panel px-4 py-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-amber-300">
                  Organization
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-50">
                  {activeItem.fields.organization}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-telemetry-panel px-4 py-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-amber-300">
                    Role
                  </p>
                  <p className="mt-1 text-sm text-slate-200">{activeItem.fields.role}</p>
                </div>
                <div className="space-telemetry-panel px-4 py-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-amber-300">
                    Duration
                  </p>
                  <p className="mt-1 font-mono text-sm font-bold text-amber-300">
                    {activeItem.fields.duration}
                  </p>
                </div>
              </div>

              <div className="space-telemetry-panel px-4 py-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-amber-300">
                  Location
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-200">
                  <MapPin className="h-3.5 w-3.5 text-amber-300" />
                  {activeItem.fields.location}
                </p>
              </div>

              <div className="space-telemetry-panel px-4 py-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-amber-300">
                  Responsibilities
                </p>
                <p className="mt-1 text-sm text-slate-200 leading-relaxed">
                  {activeItem.fields.responsibilities}
                </p>
              </div>
            </div>
          ))}
      </SpaceModalShell>
    </>
  );
};

export default Career;
