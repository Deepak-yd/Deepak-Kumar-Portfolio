import {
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
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  CERTIFICATIONS,
  CERT_PLACEHOLDERS,
  CertificationItem,
  COURSEWORK,
} from '../data/resume';
import { BrandIcon } from './BrandIcon';
import { useSmoothScroll } from './SmoothScrollContext';
import { HeroStageRail, HeroStageRow } from './ui/HeroPointerStage';
import { SpaceModalShell } from './ui/SpaceModalShell';
import { SpatialChassis, SpotlightCard } from './ui/SpatialContainer';
import { bindScrollAssemble, scheduleScrollRefresh } from './utils/scrollAssemble';

gsap.registerPlugin(ScrollTrigger);

const ALL_CREDENTIAL_SLOTS: CertificationItem[] = [...CERTIFICATIONS, ...CERT_PLACEHOLDERS];

const CredentialsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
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

      if (courseworkWrapRef.current) {
        gsap.fromTo(
          courseworkWrapRef.current,
          { y: 28, rotateX: 6, scale: 0.95, opacity: 0 },
          {
            y: 0,
            rotateX: 0,
            scale: 1,
            opacity: 1,
            duration: 0.52,
            delay: 0.12,
            ease: 'power3.out',
            transformPerspective: 1000,
            clearProps: 'transform',
            scrollTrigger: {
              id: 'creds-coursework-asm',
              trigger: courseworkWrapRef.current,
              start: 'top 92%',
              toggleActions: 'play none none reverse',
              refreshPriority: 2,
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

      {/* Hero-Linked Verified Certifications & Modular Badge Bus */}
      <HeroStageRail
        idPrefix="creds"
        kicker="HERO // CERTS"
        spineGradient="linear-gradient(180deg, #34d399 0%, #22d3ee 45%, #818cf8 75%, #fbbf24 100%)"
      >
        {ALL_CREDENTIAL_SLOTS.map((cert) => {
          const isPlaceholder = Boolean(cert.isPlaceholder);
          const accent = cert.verified ? '#34d399' : isPlaceholder ? '#fbbf24' : '#818cf8';

          return (
            <HeroStageRow key={cert.id} accent={accent}>
              <SpotlightCard
                tone={cert.verified ? 'emerald' : isPlaceholder ? 'amber' : 'indigo'}
                variant="blueprint"
                showCorners={!isPlaceholder}
                onClick={() => setActiveCert(cert)}
                className={`w-full hover:translate-x-1 ${isPlaceholder ? 'border-dashed opacity-85 hover:opacity-100' : ''}`}
                innerClassName="p-4 sm:p-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-200/20 bg-slate-950/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_6px_20px_-6px_rgba(34,211,238,0.3)] transition-transform duration-300 group-hover:scale-105">
                      {isPlaceholder ? (
                        <FolderPlus className="h-5 w-5 text-amber-300/80" />
                      ) : (
                        <BrandIcon name={cert.badgeKey} className="h-5 w-5" />
                      )}
                    </div>

                    <div className="min-w-0">
                      <h3
                        className={`text-sm sm:text-base font-semibold leading-snug transition-colors ${
                          isPlaceholder
                            ? 'text-[#eae5ec]/75 group-hover:text-white'
                            : 'text-white group-hover:text-[#c2a4ff]'
                        }`}
                      >
                        {cert.title}
                      </h3>
                      <p className="mt-0.5 font-mono text-[11px] text-[#eae5ec]/65">{cert.issuer}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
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
                    <span className="font-mono text-[10.5px] text-[#c2a4ff] group-hover:text-white transition-colors">
                      {isPlaceholder ? 'Add Slot →' : 'Details →'}
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </HeroStageRow>
          );
        })}
      </HeroStageRail>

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

      {/* Space-Tech Certificate / Badge Pop-Up Modal */}
      <SpaceModalShell
        open={Boolean(activeCert)}
        onClose={() => setActiveCert(null)}
        tone={activeCert?.verified ? 'emerald' : 'amber'}
        maxWidthClass="max-w-md"
        eyebrow={activeCert?.verified ? 'CREDENTIAL // VERIFIED' : 'CREDENTIAL_SLOT // MODULAR'}
        title={activeCert?.title ?? ''}
        subtitle={activeCert?.issuer}
        closeLabel="Close certification details"
      >
        {activeCert && (
          <div className="space-y-4">
            {/* Certificate / Badge Preview Image Slot */}
            <div className="space-telemetry-panel flex flex-col items-center justify-center p-5 text-center">
              {activeCert.imagePath ? (
                <img
                  src={activeCert.imagePath}
                  alt={activeCert.title}
                  className="max-h-40 w-auto object-contain drop-shadow-[0_10px_25px_rgba(34,211,238,0.35)]"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 py-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-300/25 bg-slate-900/90 shadow-inner">
                    {activeCert.isPlaceholder ? (
                      <ImagePlus className="h-8 w-8 text-amber-300" />
                    ) : (
                      <BrandIcon name={activeCert.badgeKey} className="h-8 w-8" />
                    )}
                  </div>
                  <span className="font-mono text-[10.5px] uppercase tracking-wider text-slate-400">
                    {activeCert.isPlaceholder
                      ? 'Image Preview Slot · public/certificates/'
                      : `${activeCert.issuer} · Digital Badge Slot`}
                  </span>
                </div>
              )}
            </div>

            {activeCert.verified && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Verified Credential
                </span>
              </div>
            )}

            <p className="space-telemetry-panel p-4 text-xs sm:text-sm text-slate-200 leading-relaxed">
              {activeCert.summary}
            </p>

            <div>
              <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Skills Validated
              </p>
              <div className="flex flex-wrap gap-1.5">
                {activeCert.skills.map((sk) => (
                  <span
                    key={sk}
                    className="rounded-lg border border-cyan-300/20 bg-slate-900/85 px-3 py-1 font-mono text-[10.5px] text-[#67e8f9]"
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
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#22d3ee] to-emerald-400 px-5 py-3 text-sm font-bold text-[#050914] transition hover:brightness-110"
              >
                Verify / View Credential <ExternalLink className="h-4 w-4" />
              </a>
            ) : (
              <div className="space-telemetry-panel px-4 py-2.5 text-center font-mono text-[11px] text-slate-400">
                Add <span className="text-[#67e8f9]">imagePath</span> &amp;{' '}
                <span className="text-emerald-300">verifyUrl</span> in{' '}
                <code className="text-slate-200">src/data/resume.ts</code>
              </div>
            )}
          </div>
        )}
      </SpaceModalShell>
    </section>
  );
};

export default CredentialsSection;
