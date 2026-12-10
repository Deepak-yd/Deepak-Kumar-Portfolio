import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  BadgeCheck,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FolderPlus,
  ImagePlus,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

gsap.registerPlugin(ScrollTrigger);
import {
  CERTIFICATIONS,
  CERT_PLACEHOLDERS,
  CertificationItem,
  COURSEWORK,
} from '../data/resume';
import { BrandIcon } from './BrandIcon';
import { useSmoothScroll } from './SmoothScrollContext';
import { SpatialChassis, SpotlightCard } from './ui/SpatialContainer';
import { bindScrollAssemble } from './utils/scrollAssemble';

const ALL_CREDENTIAL_SLOTS: CertificationItem[] = [...CERTIFICATIONS, ...CERT_PLACEHOLDERS];

const CredentialsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const courseworkWrapRef = useRef<HTMLDivElement>(null);
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const [showAllCourses, setShowAllCourses] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { pauseScroll, resumeScroll } = useSmoothScroll();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 90%', 'start 38%'],
  });
  const dividerScaleX = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || shouldReduceMotion) return;

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        bindScrollAssemble(headerRef.current, {
          idPrefix: 'creds-head-asm',
          trigger: section,
          start: 'top 92%',
          end: 'top 50%',
          scrub: 0.45,
          refreshPriority: 2,
        });
      }

      const cards = gsap.utils.toArray<HTMLElement>('.cert-card-3d');
      cards.forEach((card, idx) => {
        const colIdx = idx % 3;
        gsap.fromTo(
          card,
          {
            x: colIdx === 0 ? -42 : colIdx === 2 ? 42 : 0,
            rotateX: 18,
            rotateY: colIdx === 0 ? 12 : colIdx === 2 ? -12 : 0,
            y: 44,
            scale: 0.9,
            opacity: 0.2,
          },
          {
            x: 0,
            rotateX: 0,
            rotateY: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            transformOrigin: 'center center',
            transformPerspective: 1000,
            scrollTrigger: {
              id: `cert-3d-tilt-${idx}`,
              trigger: card,
              start: 'top 94%',
              end: 'top 58%',
              scrub: 0.5,
              refreshPriority: 2,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      if (courseworkWrapRef.current) {
        gsap.fromTo(
          courseworkWrapRef.current,
          { y: 38, rotateX: 10, scale: 0.94, opacity: 0.2 },
          {
            y: 0,
            rotateX: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            transformPerspective: 1000,
            scrollTrigger: {
              id: 'creds-coursework-asm',
              trigger: courseworkWrapRef.current,
              start: 'top 94%',
              end: 'top 62%',
              scrub: 0.5,
              refreshPriority: 2,
              invalidateOnRefresh: true,
            },
          }
        );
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
  }, [shouldReduceMotion, showAllCourses]);

  useEffect(() => {
    if (activeCert) {
      pauseScroll();
    } else {
      resumeScroll();
    }
    return () => resumeScroll();
  }, [activeCert, pauseScroll, resumeScroll]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const displayedCourses = showAllCourses ? COURSEWORK : COURSEWORK.slice(0, 8);

  return (
    <section
      ref={sectionRef}
      id="credentials"
      className="section-container relative py-16 sm:py-24 space-y-8 overflow-x-clip"
    >
      {/* Header */}
      <div
        ref={headerRef}
        className="relative flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-cyan-200/12 pb-6"
      >
        <div data-assemble="tl">
          <span className="stage-eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            06 · Verified Badges &amp; Coursework
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-slate-50">
            Certifications <span className="stage-heading-gradient">&amp; Coursework</span>
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-300/80">
            Official industry certifications paired with Core Computer Science &amp; Cloud coursework at KL University.
          </p>
        </div>

        <span
          data-assemble="tr"
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-2 font-mono text-[11px] font-semibold text-emerald-300"
        >
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
          {CERTIFICATIONS.length} Verified Credentials
        </span>

        <motion.div
          style={shouldReduceMotion ? undefined : { scaleX: dividerScaleX, transformOrigin: 'left center' }}
          className="pointer-events-none absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-emerald-400/80 via-[#22d3ee]/70 to-amber-300/50"
        />
      </div>

      {/* Verified Certifications + Modular Placeholder Slots (3D Perspective Sweep) */}
      <div
        ref={gridRef}
        style={{ perspective: 1000, transformStyle: 'preserve-3d' }}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {ALL_CREDENTIAL_SLOTS.map((cert) => {
          const isPlaceholder = Boolean(cert.isPlaceholder);

          return (
            <div
              key={cert.id}
              className="cert-card-3d h-full will-change-transform"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <SpotlightCard
                tone={cert.verified ? 'emerald' : isPlaceholder ? 'amber' : 'indigo'}
                variant="blueprint"
                showCorners={!isPlaceholder}
                onClick={() => setActiveCert(cert)}
                className={`h-full hover:-translate-y-1 ${isPlaceholder ? 'border-dashed opacity-85 hover:opacity-100' : ''}`}
                innerClassName="flex h-full flex-col justify-between p-5"
              >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-200/20 bg-slate-950/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_6px_20px_-6px_rgba(34,211,238,0.3)] transition-transform duration-300 group-hover:scale-110">
                    {isPlaceholder ? (
                      <FolderPlus className="h-5 w-5 text-amber-300/80" />
                    ) : (
                      <BrandIcon name={cert.badgeKey} className="h-6 w-6" />
                    )}
                  </div>

                  {cert.verified ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                      <BadgeCheck className="h-3 w-3" />
                      {cert.tag}
                    </span>
                  ) : (
                    <span className="liquid-glass-pill rounded-full px-2.5 py-0.5 font-mono text-[10px] text-[#eae5ec]/65">
                      {cert.tag}
                    </span>
                  )}
                </div>

                <h3
                  className={`mt-4 text-base font-semibold leading-snug transition-colors ${
                    isPlaceholder
                      ? 'text-[#eae5ec]/75 group-hover:text-white'
                      : 'text-white group-hover:text-[#c2a4ff]'
                  }`}
                >
                  {cert.title}
                </h3>

                <p className="mt-1 font-mono text-[11px] text-[#eae5ec]/65">{cert.issuer}</p>
              </div>

              <div className="mt-4 w-full">
                <div className="max-h-0 overflow-hidden opacity-0 transition-all duration-300 group-hover:max-h-20 group-hover:opacity-100">
                  <p className="mb-2.5 rounded-xl border border-white/10 bg-black/50 px-3 py-1.5 font-mono text-[10px] text-[#38bdf8]">
                    {cert.hoverHint}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[10.5px]">
                  <span className="text-[#c2a4ff]">
                    {isPlaceholder ? 'Add Credential Slot' : 'View Credential'}
                  </span>
                  <span className="text-white/60 group-hover:text-white transition-colors">
                    Details →
                  </span>
                </div>
              </div>
              </SpotlightCard>
            </div>
          );
        })}
      </div>

      {/* Compact Core CS & Coursework Chassis */}
      <div ref={courseworkWrapRef} style={{ perspective: 1000 }}>
        <SpatialChassis tone="cyan" variant="blueprint">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 border-b border-cyan-200/10 pb-3.5">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-4 w-4 text-[#22d3ee]" />
            <h3 className="text-base sm:text-lg font-bold text-slate-50">
              Core CS &amp; Coursework Matrix
            </h3>
          </div>
          <span className="font-mono text-xs text-slate-400">
            {COURSEWORK.length} Subjects · KL University CSE
          </span>
        </div>

        <motion.div layout className="flex flex-wrap gap-2">
          {displayedCourses.map((course) => (
            <motion.span
              key={course}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-lg border border-cyan-200/12 bg-slate-950/75 px-3.5 py-1.5 font-mono text-[11px] text-slate-200"
            >
              {course}
            </motion.span>
          ))}
        </motion.div>

        <button
          type="button"
          onClick={() => setShowAllCourses((prev) => !prev)}
          data-cursor="disable"
          className="mt-4 inline-flex items-center gap-1.5 rounded-xl border border-cyan-300/25 bg-cyan-400/10 px-4 py-1.5 font-mono text-xs font-semibold text-[#67e8f9] transition hover:border-[#22d3ee] hover:bg-cyan-400/20"
        >
          {showAllCourses ? 'Show Fewer' : `Show All ${COURSEWORK.length} Subjects`}
        </button>
        </SpatialChassis>
      </div>

      {/* Certificate / Badge Pop-Up Modal with Preview Image Slot */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-[10000] flex items-end sm:items-center justify-center bg-black/75 p-0 sm:p-4 backdrop-blur-md"
          >
            <motion.div
              data-lenis-prevent
              initial={{ opacity: 0, scale: 0.92, y: 28 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass-modal relative w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl p-6 sm:p-7"
            >
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certification details"
                className="liquid-glass-pill absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl hover:border-[#c2a4ff]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="space-y-4">
                {/* Certificate / Badge Preview Image Slot */}
                <div className="flex flex-col items-center justify-center rounded-2xl border border-white/12 bg-white/[0.03] p-5 text-center">
                  {activeCert.imagePath ? (
                    <img
                      src={activeCert.imagePath}
                      alt={activeCert.title}
                      className="max-h-40 w-auto object-contain drop-shadow-[0_10px_25px_rgba(194,164,255,0.35)]"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 py-4">
                      <div className="liquid-glass-pill flex h-16 w-16 items-center justify-center rounded-2xl">
                        {activeCert.isPlaceholder ? (
                          <ImagePlus className="h-8 w-8 text-[#c2a4ff]" />
                        ) : (
                          <BrandIcon name={activeCert.badgeKey} className="h-8 w-8" />
                        )}
                      </div>
                      <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#eae5ec]/55">
                        {activeCert.isPlaceholder
                          ? 'Image Preview Slot · public/certificates/'
                          : `${activeCert.issuer} · Digital Badge Slot`}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {activeCert.verified ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Verified Credential
                    </span>
                  ) : (
                    <span className="liquid-glass-pill rounded-full px-3 py-1 font-mono text-[11px] text-[#c2a4ff]">
                      Modular Placeholder
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-[#eae5ec]">{activeCert.title}</h3>
                  <p className="mt-1 text-sm text-[#c2a4ff]">{activeCert.issuer}</p>
                </div>

                <p className="rounded-2xl border border-white/12 bg-white/[0.03] p-4 text-xs sm:text-sm text-[#eae5ec]/85 leading-relaxed">
                  {activeCert.summary}
                </p>

                <div>
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[#eae5ec]/55">
                    Skills Validated
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {activeCert.skills.map((sk) => (
                      <span
                        key={sk}
                        className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[10.5px] text-[#c2a4ff]"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                {activeCert.verifyUrl ? (
                  <a
                    href={activeCert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#c2a4ff] px-5 py-3 text-sm font-semibold text-[#0b080c] transition hover:brightness-110"
                  >
                    Verify / View Credential <ExternalLink className="h-4 w-4" />
                  </a>
                ) : (
                  <div className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2.5 text-center font-mono text-[11px] text-[#eae5ec]/60">
                    Add <span className="text-[#c2a4ff]">imagePath</span> &amp;{' '}
                    <span className="text-[#38bdf8]">verifyUrl</span> in{' '}
                    <code className="text-white/80">src/data/resume.ts</code>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default CredentialsSection;
