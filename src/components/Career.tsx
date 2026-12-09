import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Calendar,
  GraduationCap,
  MapPin,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CareerEntry, EDUCATION_ITEMS, LEADERSHIP_ITEMS } from '../data/resume';
import { useSmoothScroll } from './SmoothScrollContext';
import { SpatialChassis, SpotlightCard } from './ui/SpatialContainer';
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
    <div className="relative pl-6 sm:pl-7">
      {/* Timeline Node Marker */}
      <span
        aria-hidden="true"
        className={`absolute left-[-5px] top-6 h-2.5 w-2.5 rounded-full ring-4 ring-[#0d0914] ${
          isEdu
            ? 'bg-[#38bdf8] shadow-[0_0_12px_rgba(56,189,248,0.85)]'
            : 'bg-[#c2a4ff] shadow-[0_0_12px_rgba(194,164,255,0.85)]'
        }`}
      />

      <SpotlightCard
        tone={isEdu ? 'cyan' : 'violet'}
        onClick={onSelect}
        innerClassName="p-4 sm:p-5"
        className="hover:-translate-y-0.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
              isEdu ? 'text-[#38bdf8]' : 'text-[#c2a4ff]'
            }`}
          >
            {isEdu ? <GraduationCap className="h-3 w-3" /> : <Trophy className="h-3 w-3" />}
            {item.type}
          </span>

          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#eae5ec]/75">
            <Calendar className="h-3 w-3 text-[#c2a4ff]" />
            {item.duration}
          </span>
        </div>

        <h4 className="mt-2.5 text-base sm:text-lg font-semibold text-white group-hover:text-[#c2a4ff] transition-colors">
          {item.title}
        </h4>

        <div className="mt-1 flex items-center justify-between gap-2">
          <p className="text-xs sm:text-sm font-medium text-[#eae5ec]/80">
            {item.institution}
          </p>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#c2a4ff]/65 group-hover:text-[#38bdf8] transition-colors" />
        </div>

        <div className="mt-0 max-h-0 overflow-hidden opacity-0 transition-all duration-300 group-hover:mt-3 group-hover:max-h-14 group-hover:opacity-100">
          <div className="rounded-xl border border-white/12 bg-black/45 px-3 py-1.5 font-mono text-[10.5px] text-[#38bdf8]">
            {item.hoverHint} · Click for structured details
          </div>
        </div>
      </SpotlightCard>
    </div>
  );
}

const Career = () => {
  const [view, setView] = useState<CareerView>('split');
  const [activeItem, setActiveItem] = useState<CareerEntry | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const eduColRef = useRef<HTMLDivElement>(null);
  const leadColRef = useRef<HTMLDivElement>(null);

  const shouldReduceMotion = useReducedMotion();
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

  // Slow-Parallax Backdrop Grid (speed 0.2x) + Dual-Depth 3D Magnetic Column Cascade
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || shouldReduceMotion) return;

    const ctx = gsap.context(() => {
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
              refreshPriority: 4,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      if (eduColRef.current) {
        gsap.fromTo(
          eduColRef.current,
          { x: -16, y: 22, rotateX: 4, scale: 0.97, opacity: 0.45 },
          {
            x: 0,
            y: 0,
            rotateX: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              id: 'career-edu-depth',
              trigger: section,
              start: 'top 90%',
              end: 'top 52%',
              scrub: 0.5,
              refreshPriority: 4,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      if (leadColRef.current) {
        gsap.fromTo(
          leadColRef.current,
          { x: 16, y: 28, rotateX: 5, rotateY: -2, scale: 0.96, opacity: 0.4 },
          {
            x: 0,
            y: 0,
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              id: 'career-lead-depth',
              trigger: section,
              start: 'top 88%',
              end: 'top 48%',
              scrub: 0.55,
              refreshPriority: 4,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, [view, shouldReduceMotion]);

  const showLeadership = view === 'split' || view === 'leadership';
  const showEducation = view === 'split' || view === 'education';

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
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-white/10 pb-6">
            <div>
              <span className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#c2a4ff]">
                <Sparkles className="h-3.5 w-3.5" />
                03 / Leadership &amp; Education
              </span>
              <h2 className="mt-3 text-left">
                Leadership <span>&amp;</span> Education
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-[#eae5ec]/70">
                Hover for quick overview or click any card for cleanly structured academic &amp; leadership fields.
              </p>
            </div>

            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
              {[
                { key: 'split' as const, label: 'Split View' },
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

          <div
            style={{ perspective: 1150 }}
            className={`grid gap-6 ${
              view === 'split' ? 'grid-cols-1 lg:grid-cols-12' : 'grid-cols-1'
            }`}
          >
            {showEducation && (
              <div
                ref={eduColRef}
                className={`will-change-transform ${view === 'split' ? 'lg:col-span-7' : ''}`}
              >
                <SpatialChassis tone="cyan" innerClassName="space-y-5">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="liquid-glass-pill flex h-9 w-9 items-center justify-center rounded-xl text-[#38bdf8]">
                        <GraduationCap className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="!text-base sm:!text-lg !font-semibold !leading-tight text-white">
                          Education Track
                        </h3>
                        <p className="font-mono text-[10.5px] text-[#eae5ec]/60">
                          University &amp; School Credentials
                        </p>
                      </div>
                    </div>
                    <span className="liquid-glass-pill rounded-full px-2.5 py-0.5 font-mono text-[10px] text-[#38bdf8]">
                      {EDUCATION_ITEMS.length} Milestones
                    </span>
                  </div>

                  <div className="relative ml-2.5 space-y-4 border-l border-[#38bdf8]/35">
                    {EDUCATION_ITEMS.map((item) => (
                      <CompactCareerCard
                        key={item.id}
                        item={item}
                        onSelect={() => setActiveItem(item)}
                      />
                    ))}
                  </div>
                </SpatialChassis>
              </div>
            )}

            {showLeadership && (
              <div
                ref={leadColRef}
                className={`will-change-transform ${view === 'split' ? 'lg:col-span-5' : ''}`}
              >
                <SpatialChassis tone="violet" innerClassName="space-y-5">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="liquid-glass-pill flex h-9 w-9 items-center justify-center rounded-xl text-[#c2a4ff]">
                        <Trophy className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="!text-base sm:!text-lg !font-semibold !leading-tight text-white">
                          Leadership Track
                        </h3>
                        <p className="font-mono text-[10.5px] text-[#eae5ec]/60">
                          eSports Strategy &amp; Campus Coordination
                        </p>
                      </div>
                    </div>
                    <span className="liquid-glass-pill rounded-full px-2.5 py-0.5 font-mono text-[10px] text-[#c2a4ff]">
                      {LEADERSHIP_ITEMS.length} Roles
                    </span>
                  </div>

                  <div className="relative ml-2.5 space-y-4 border-l border-[#c2a4ff]/35">
                    {LEADERSHIP_ITEMS.map((item) => (
                      <CompactCareerCard
                        key={item.id}
                        item={item}
                        onSelect={() => setActiveItem(item)}
                      />
                    ))}
                  </div>
                </SpatialChassis>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Strictly Separated Structured Pop-Up Details */}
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
              className="liquid-glass-modal max-h-[88dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl sm:rounded-3xl p-6 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-4">
                <div>
                  <span className="liquid-glass-pill rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#c2a4ff]">
                    {activeItem.type} · {activeItem.duration}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-white">
                    {activeItem.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  aria-label="Close details modal"
                  className="liquid-glass-pill flex h-9 w-9 shrink-0 items-center justify-center rounded-xl hover:border-[#c2a4ff]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {activeItem.type === 'Education' ? (
                <div className="mt-5 grid gap-3">
                  {activeItem.fields.university && (
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#c2a4ff]">
                        University
                      </p>
                      <p className="mt-1 text-sm font-medium text-white">
                        {activeItem.fields.university}
                      </p>
                    </div>
                  )}
                  {activeItem.fields.school && (
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#c2a4ff]">
                        School
                      </p>
                      <p className="mt-1 text-sm font-medium text-white">
                        {activeItem.fields.school}
                      </p>
                    </div>
                  )}
                  {activeItem.fields.department && (
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#c2a4ff]">
                        Department
                      </p>
                      <p className="mt-1 text-sm text-[#eae5ec]/90">
                        {activeItem.fields.department}
                      </p>
                    </div>
                  )}
                  {activeItem.fields.stream && (
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#c2a4ff]">
                        Stream
                      </p>
                      <p className="mt-1 text-sm text-[#eae5ec]/90">
                        {activeItem.fields.stream}
                      </p>
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#c2a4ff]">
                        Location
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-[#eae5ec]/90">
                        <MapPin className="h-3.5 w-3.5 text-[#38bdf8]" />
                        {activeItem.fields.location}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#c2a4ff]">
                        Year
                      </p>
                      <p className="mt-1 font-mono text-sm font-semibold text-[#38bdf8]">
                        {activeItem.fields.year}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-5 grid gap-3">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#c2a4ff]">
                      Organization
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">
                      {activeItem.fields.organization}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#c2a4ff]">
                        Role
                      </p>
                      <p className="mt-1 text-sm text-[#eae5ec]/90">{activeItem.fields.role}</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#c2a4ff]">
                        Duration
                      </p>
                      <p className="mt-1 font-mono text-sm font-semibold text-[#38bdf8]">
                        {activeItem.fields.duration}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#c2a4ff]">
                      Location
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-[#eae5ec]/90">
                      <MapPin className="h-3.5 w-3.5 text-[#38bdf8]" />
                      {activeItem.fields.location}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#c2a4ff]">
                      Responsibilities
                    </p>
                    <p className="mt-1 text-sm text-[#eae5ec]/90 leading-relaxed">
                      {activeItem.fields.responsibilities}
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Career;
