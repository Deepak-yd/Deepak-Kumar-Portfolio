import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FolderPlus,
  ImagePlus,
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
import { SpaceModalShell } from './ui/SpaceModalShell';

const ALL_CREDENTIAL_SLOTS: CertificationItem[] = [...CERTIFICATIONS, ...CERT_PLACEHOLDERS];

const CredentialsSection = () => {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const [showAllCourses, setShowAllCourses] = useState(false);
  const { pauseScroll, resumeScroll } = useSmoothScroll();

  useEffect(() => {
    if (activeCert) pauseScroll();
    else resumeScroll();
    return () => resumeScroll();
  }, [activeCert, pauseScroll, resumeScroll]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const displayedCourses = showAllCourses ? COURSEWORK : COURSEWORK.slice(0, 10);

  return (
    <section
      id="credentials"
      className="relative z-20 w-full border-t border-white/[0.08] bg-[#07080a] py-20 sm:py-28"
    >
      <div className="section-container space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/12 pb-8">
          <div>
            <span className="stage-eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              05 · Credentials
            </span>
            <h2 className="grad-certs mt-4 font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.04em] leading-[1.02]">
              Verified<br />Certifications
            </h2>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-1.5 font-mono text-[11px] text-zinc-200">
            <BadgeCheck className="h-3.5 w-3.5 text-emerald-400" />
            {CERTIFICATIONS.length} Verified Credentials
          </span>
        </div>

        {/* Hairline Editorial Rows */}
        <div className="border-t border-white/12">
          {ALL_CREDENTIAL_SLOTS.map((cert, idx) => {
            const isPlaceholder = Boolean(cert.isPlaceholder);
            return (
              <button
                key={cert.id}
                type="button"
                onClick={() => setActiveCert(cert)}
                className={`group flex w-full flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 py-5 px-1 sm:px-2 text-left transition hover:bg-white/[0.025] ${
                  isPlaceholder ? 'opacity-65 hover:opacity-100' : ''
                }`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="hidden sm:inline font-mono text-[11px] text-zinc-500 w-7 shrink-0">
                    0{idx + 1}
                  </span>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.03]">
                    {isPlaceholder ? (
                      <FolderPlus className="h-4 w-4 text-zinc-400" />
                    ) : (
                      <BrandIcon name={cert.badgeKey} className="h-5 w-5" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-bold text-white leading-snug group-hover:text-zinc-200">
                      {cert.title}
                    </h3>
                    <p className="font-mono text-[11px] text-zinc-400">{cert.issuer}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0 pl-14 sm:pl-0">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-zinc-300">
                    {cert.verified && <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />}
                    {cert.tag}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Core CS & Coursework */}
        <div className="rounded-2xl border border-white/10 bg-[#0b0c0f] p-5 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4 mb-5">
            <div className="flex items-center gap-2.5">
              <BookOpen className="h-4 w-4 text-zinc-300" />
              <h3 className="text-base sm:text-lg font-bold text-white">
                Core CS &amp; Coursework
              </h3>
            </div>
            <span className="font-mono text-[11px] text-zinc-400">
              {COURSEWORK.length} Subjects · KL University CSE
            </span>
          </div>

          <motion.div layout className="flex flex-wrap gap-2">
            {displayedCourses.map((course) => (
              <motion.span
                key={course}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] text-zinc-200"
              >
                {course}
              </motion.span>
            ))}
          </motion.div>

          <button
            type="button"
            onClick={() => setShowAllCourses((prev) => !prev)}
            data-cursor="disable"
            className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-white/18 bg-white/[0.04] px-4 py-1.5 font-mono text-[11px] font-medium text-white transition hover:border-white/45"
          >
            {showAllCourses ? 'Show Fewer' : `Show All ${COURSEWORK.length} Subjects`}
          </button>
        </div>
      </div>

      {/* Certification Detail Modal */}
      <SpaceModalShell
        open={Boolean(activeCert)}
        onClose={() => setActiveCert(null)}
        tone={activeCert?.verified ? 'emerald' : 'amber'}
        maxWidthClass="max-w-md"
        eyebrow={activeCert?.verified ? 'Verified Credential' : 'Credential Slot'}
        title={activeCert?.title ?? ''}
        subtitle={activeCert?.issuer}
        closeLabel="Close certification details"
      >
        {activeCert && (
          <div className="space-y-4">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] flex flex-col items-center justify-center p-5 text-center">
              {activeCert.imagePath ? (
                <img
                  src={activeCert.imagePath}
                  alt={activeCert.title}
                  className="max-h-40 w-auto object-contain"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 py-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/12 bg-black/50">
                    {activeCert.isPlaceholder ? (
                      <ImagePlus className="h-7 w-7 text-zinc-400" />
                    ) : (
                      <BrandIcon name={activeCert.badgeKey} className="h-8 w-8" />
                    )}
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    {activeCert.isPlaceholder
                      ? 'Image Preview Slot · public/certificates/'
                      : `${activeCert.issuer} · Digital Badge`}
                  </span>
                </div>
              )}
            </div>

            {activeCert.verified && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Verified Credential
              </span>
            )}

            <p className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-xs sm:text-sm text-zinc-200 leading-relaxed">
              {activeCert.summary}
            </p>

            <div>
              <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                Skills Validated
              </p>
              <div className="flex flex-wrap gap-1.5">
                {activeCert.skills.map((sk) => (
                  <span
                    key={sk}
                    className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 font-mono text-[10.5px] text-zinc-200"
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
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-[#07080a] hover:bg-zinc-200"
              >
                Verify Credential <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : (
              <div className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2.5 text-center font-mono text-[10.5px] text-zinc-400">
                Add <code className="text-white">imagePath</code> &amp;{' '}
                <code className="text-white">verifyUrl</code> in{' '}
                <code className="text-zinc-300">src/data/resume.ts</code>
              </div>
            )}
          </div>
        )}
      </SpaceModalShell>
    </section>
  );
};

export default CredentialsSection;
