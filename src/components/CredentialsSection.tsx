import { AnimatePresence, motion } from 'framer-motion';
import {
  BadgeCheck,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FolderPlus,
  ImagePlus,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  CERTIFICATIONS,
  CERT_PLACEHOLDERS,
  CertificationItem,
  COURSEWORK,
} from '../data/resume';
import { BrandIcon } from './BrandIcon';
import { useSmoothScroll } from './SmoothScrollContext';

const ALL_CREDENTIAL_SLOTS: CertificationItem[] = [...CERTIFICATIONS, ...CERT_PLACEHOLDERS];

const CredentialsSection = () => {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const [showAllCourses, setShowAllCourses] = useState(false);
  const { pauseScroll, resumeScroll } = useSmoothScroll();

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
      id="credentials"
      className="section-container relative py-16 sm:py-24 space-y-8 overflow-x-clip"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <span className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#c2a4ff]">
            <ShieldCheck className="h-3.5 w-3.5" />
            06 / Verified Certifications &amp; Coursework
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-medium tracking-tight">
            Verified <span className="text-[#c2a4ff]">Certifications</span>
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-[#eae5ec]/70">
            Official issuer badges with modular slots in <code className="font-mono text-[#c2a4ff]">public/certificates/</code>—hover or tap to preview.
          </p>
        </div>

        <span className="liquid-glass-pill inline-flex w-fit items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[11px] text-[#eae5ec]/80">
          <Sparkles className="h-3.5 w-3.5 text-[#c2a4ff]" />
          {CERTIFICATIONS.length} Verified · {CERT_PLACEHOLDERS.length} Modular Slots
        </span>
      </div>

      {/* Verified Certifications + Modular Placeholder Slots */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ALL_CREDENTIAL_SLOTS.map((cert, idx) => {
          const isPlaceholder = Boolean(cert.isPlaceholder);

          return (
            <motion.button
              key={cert.id}
              type="button"
              onClick={() => setActiveCert(cert)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25) }}
              data-cursor="disable"
              className={`group relative flex flex-col justify-between rounded-2xl p-5 text-left transition-all duration-300 hover:-translate-y-1 ${
                isPlaceholder
                  ? 'border border-dashed border-white/20 bg-white/[0.02] hover:border-[#c2a4ff]/65'
                  : 'liquid-glass-card'
              }`}
            >
              <div className="relative z-10 w-full">
                <div className="flex items-start justify-between gap-3">
                  <div className="liquid-glass-pill flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110">
                    {isPlaceholder ? (
                      <FolderPlus className="h-5 w-5 text-[#c2a4ff]/75" />
                    ) : (
                      <BrandIcon name={cert.badgeKey} className="h-5 w-5" />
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

                <p className="mt-1 text-xs text-[#eae5ec]/65">{cert.issuer}</p>
              </div>

              <div className="relative z-10 mt-4 w-full">
                {/* Hover Tooltip Preview */}
                <div className="max-h-0 overflow-hidden opacity-0 transition-all duration-300 group-hover:max-h-20 group-hover:opacity-100">
                  <p className="mb-2.5 rounded-xl border border-white/10 bg-black/45 px-3 py-1.5 font-mono text-[10px] text-[#38bdf8]">
                    {cert.hoverHint}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10.5px]">
                  <span className="text-[#c2a4ff]">
                    {isPlaceholder ? 'Modular Template Slot' : 'Tap to preview badge'}
                  </span>
                  <span className="text-white/60 group-hover:text-white transition-colors">
                    Pop-Up View
                  </span>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Compact Core CS & Coursework */}
      <div className="liquid-glass rounded-3xl p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-4 w-4 text-[#c2a4ff]" />
            <h3 className="text-base sm:text-lg font-medium text-white">
              Core CS &amp; Coursework
            </h3>
          </div>
          <span className="font-mono text-xs text-[#eae5ec]/55">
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
              className="liquid-glass-pill rounded-full px-3 py-1 text-xs text-[#eae5ec]/85"
            >
              {course}
            </motion.span>
          ))}
        </motion.div>

        <button
          type="button"
          onClick={() => setShowAllCourses((prev) => !prev)}
          data-cursor="disable"
          className="liquid-glass-pill mt-4 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-xs text-[#c2a4ff] hover:border-[#c2a4ff]"
        >
          {showAllCourses ? 'Show Fewer' : `Show All ${COURSEWORK.length} Subjects`}
        </button>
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
