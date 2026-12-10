import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Calendar,
  GraduationCap,
  MapPin,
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
    <div className={`${isEdu ? 'career-edu-item' : 'career-lead-item'} relative pl-6 sm:pl-7`}>
      {/* Timeline Node Marker */}
      <span
        aria-hidden="true"
        className={`absolute left-[-5px] top-6 h-2.5 w-2.5 rounded-full ring-4 ring-[#0d0914] ${isEdu
          ? 'bg-[#38bdf8] shadow-[0_0_12px_rgba(56,189,248,0.85)]'
          : 'bg-[#c2a4ff] shadow-[0_0_12px_rgba(194,164,255,0.85)]'
          }`}
      />

      <motion.div
        layoutId={`career-card-${item.id}`}
        whileHover={{ y: -4, scale: 1.012 }}
        whileTap={{ scale: 0.99 }}
        transition={{ type: 'spring', stiffness: 360, damping: 24 }}
      >
        <SpotlightCard
          tone={isEdu ? 'cyan' : 'violet'}
          onClick={onSelect}
          innerClassName="p-4 sm:p-5"
        >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${isEdu ? 'text-[#38bdf8]' : 'text-[#c2a4ff]'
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
      </motion.div>
    </div>
  );
}

const Career = () => {
  const [view, setView] = useState<CareerView>('split');
  const [activeItem, setActiveItem] = useState<CareerEntry | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const eduColRef = useRef<HTMLDivElement>(null);
  const leadColRef = useRef<HTMLDivElement>(null);
  const eduRailRef = useRef<HTMLDivElement>(null);
  const leadRailRef = useRef<HTMLDivElement>(null);
  const centralSpineRef = useRef<HTMLDivElement>(null);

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

  // Slow-Parallax Backdrop Grid (0.2x) + Scroll-Drawn Timeline Rails + 3D Magnetic Column Cascade
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || shouldReduceMotion) return;

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0.25, y: 26 },
          {
            opacity: 1,
            y: 0,
            ease: 'power2.out',
            scrollTrigger: {
              id: 'career-header-reveal',
              trigger: section,
              start: 'top 88%',
              end: 'top 56%',
              scrub: 0.45,
              refreshPriority: 6,
              invalidateOnRefresh: true,
            },
          }
        );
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

      if (centralSpineRef.current) {
        gsap.fromTo(
          centralSpineRef.current,
          { scaleY: 0.04, opacity: 0.35 },
          {
            scaleY: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              id: 'career-central-spine',
              trigger: section,
              start: 'top 80%',
              end: 'bottom 68%',
              scrub: 0.45,
              refreshPriority: 6,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      if (eduColRef.current) {
        gsap.fromTo(
          eduColRef.current,
          { x: -34, y: 24, rotateY: 5, scale: 0.96, opacity: 0.35 },
          {
            x: 0,
            y: 0,
            rotateY: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              id: 'career-edu-depth',
              trigger: section,
              start: 'top 90%',
              end: 'top 50%',
              scrub: 0.55,
              refreshPriority: 6,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      if (leadColRef.current) {
        gsap.fromTo(
          leadColRef.current,
          { x: 34, y: 28, rotateY: -5, scale: 0.96, opacity: 0.35 },
          {
            x: 0,
            y: 0,
            rotateY: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              id: 'career-lead-depth',
              trigger: section,
              start: 'top 88%',
              end: 'top 46%',
              scrub: 0.6,
              refreshPriority: 6,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      [eduRailRef.current, leadRailRef.current].forEach((rail, rIdx) => {
        if (!rail) return;
        gsap.fromTo(
          rail,
          { scaleY: 0.08 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              id: `career-rail-draw-${rIdx}`,
              trigger: section,
              start: 'top 76%',
              end: 'bottom 70%',
              scrub: 0.5,
              refreshPriority: 6,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      const eduItems = gsap.utils.toArray<HTMLElement>('.career-edu-item');
      if (eduItems.length) {
        gsap.from(eduItems, {
          opacity: 0,
          x: -44,
          scale: 0.96,
          duration: 0.6,
          stagger: 0.12,
          ease: 'back.out(1.35)',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            id: 'career-edu-cascade',
            trigger: section,
            start: 'top 86%',
            toggleActions: 'play none none reverse',
            refreshPriority: 6,
            invalidateOnRefresh: true,
          },
        });
      }

      const leadItems = gsap.utils.toArray<HTMLElement>('.career-lead-item');
      if (leadItems.length) {
        gsap.from(leadItems, {
          opacity: 0,
          x: 44,
          scale: 0.96,
          duration: 0.6,
          stagger: 0.12,
          ease: 'back.out(1.35)',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            id: 'career-lead-cascade',
            trigger: section,
            start: 'top 86%',
            toggleActions: 'play none none reverse',
            refreshPriority: 6,
            invalidateOnRefresh: true,
          },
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
          <div ref={headerRef} className="space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#c2a4ff]">
                  Academic &amp; Leadership Credentials
                </span>
                <h2 className="mt-2 text-left">
                  Education <span>&amp;</span> Leadership
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-[#eae5ec]/75">
                  Degree progression and campus leadership roles—click any milestone to view structured details.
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

            <motion.div
              aria-hidden="true"
              style={shouldReduceMotion ? undefined : { scaleX: dividerScaleX }}
              className="h-[1.5px] w-full origin-left rounded-full bg-gradient-to-r from-[#38bdf8] via-[#c2a4ff] to-transparent"
            />
          </div>

          <div
            style={{ perspective: 1150 }}
            className={`relative grid gap-6 ${view === 'split' ? 'grid-cols-1 lg:grid-cols-12 lg:gap-10' : 'grid-cols-1'
              }`}
          >
            {view === 'split' && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-2 bottom-2 hidden -translate-x-1/2 lg:flex flex-col items-center z-0"
              >
                <span className="h-3.5 w-3.5 rounded-full border border-white/40 bg-gradient-to-br from-[#38bdf8] to-[#c2a4ff] shadow-[0_0_18px_rgba(194,164,255,0.9)]" />
                <div className="mt-1 h-full w-[2px] overflow-hidden rounded-full bg-white/10">
                  <div
                    ref={centralSpineRef}
                    className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[#38bdf8] via-[#c2a4ff] to-transparent shadow-[0_0_14px_rgba(56,189,248,0.65)]"
                  />
                </div>
              </div>
            )}

            {showEducation && (
              <div
                ref={eduColRef}
                className={`will-change-transform ${view === 'split' ? 'lg:col-span-6' : ''}`}
              >
                <SpatialChassis tone="cyan" innerClassName="space-y-5">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="liquid-glass-pill flex h-9 w-9 items-center justify-center rounded-xl text-[#38bdf8]">
                        <GraduationCap className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="!text-base sm:!text-lg !font-semibold !leading-tight text-white">
                          Education
                        </h3>
                        <p className="font-mono text-[10.5px] text-[#eae5ec]/60">
                          Academic Background
                        </p>
                      </div>
                    </div>
                    <span className="liquid-glass-pill rounded-full px-2.5 py-0.5 font-mono text-[10px] text-[#38bdf8]">
                      {EDUCATION_ITEMS.length} Milestones
                    </span>
                  </div>

                  <div className="relative ml-2.5 space-y-4">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-0 top-2 bottom-2 w-[2px] rounded-full bg-white/10 overflow-hidden"
                    >
                      <div
                        ref={eduRailRef}
                        className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[#38bdf8] via-[#c2a4ff] to-transparent"
                      />
                    </div>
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
                className={`will-change-transform ${view === 'split' ? 'lg:col-span-6' : ''}`}
              >
                <SpatialChassis tone="violet" innerClassName="space-y-5">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="liquid-glass-pill flex h-9 w-9 items-center justify-center rounded-xl text-[#c2a4ff]">
                        <Trophy className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="!text-base sm:!text-lg !font-semibold !leading-tight text-white">
                          Leadership Experience
                        </h3>
                        <p className="font-mono text-[10.5px] text-[#eae5ec]/60">
                          Team Management &amp; Event Coordination
                        </p>
                      </div>
                    </div>
                    <span className="liquid-glass-pill rounded-full px-2.5 py-0.5 font-mono text-[10px] text-[#c2a4ff]">
                      {LEADERSHIP_ITEMS.length} Roles
                    </span>
                  </div>

                  <div className="relative ml-2.5 space-y-4">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-0 top-2 bottom-2 w-[2px] rounded-full bg-white/10 overflow-hidden"
                    >
                      <div
                        ref={leadRailRef}
                        className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[#c2a4ff] via-[#38bdf8] to-transparent"
                      />
                    </div>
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
              layoutId={`career-card-${activeItem.id}`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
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
