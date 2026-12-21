import { motion, useReducedMotion } from 'framer-motion';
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
  PROFILE,
} from '../data/resume';
import { BrandIcon } from './BrandIcon';
import { useSmoothScroll } from './SmoothScrollContext';
import { SpaceModalShell } from './ui/SpaceModalShell';

const ALL_CREDENTIAL_SLOTS: CertificationItem[] = [...CERTIFICATIONS, ...CERT_PLACEHOLDERS];

const CredentialsSection = () => {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const [showAllCourses, setShowAllCourses] = useState(false);
  const { pauseScroll, resumeScroll } = useSmoothScroll();
  const shouldReduceMotion = useReducedMotion();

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
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/12 pb-8"
        >
          <div>
            <span className="stage-eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              05 · Credentials
            </span>
            <h2 className="grad-certs mt-4 font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.04em] leading-[1.02]">
              Verified<br />Certifications
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-1.5 font-mono text-[11px] text-zinc-200">
              <BadgeCheck className="h-3.5 w-3.5 text-emerald-400" />
              {CERTIFICATIONS.length} Verified Credentials
            </span>
            <a
              href={PROFILE.credlyUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="inline-flex w-fit items-center gap-1.5 rounded-full border border-sky-400/35 bg-sky-400/10 px-4 py-1.5 font-mono text-[11px] font-semibold text-sky-300 transition hover:border-sky-300 hover:bg-sky-400/20"
            >
              Credly Profile <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </motion.div>

        <div className="border-t border-white/12">
          {ALL_CREDENTIAL_SLOTS.map((cert, idx) => {
            const isPlaceholder = Boolean(cert.isPlaceholder);
            return (
              <motion.button
                key={cert.id}
                type="button"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: isPlaceholder ? 0.65 : 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.48, delay: Math.min(idx * 0.05, 0.25), ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setActiveCert(cert)}
                className={`group flex w-full flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 py-5 px-1 sm:px-2 text-left transition hover:bg-white/[0.025] ${
                  isPlaceholder ? 'opacity-65 hover:opacity-100' : ''
                }`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="hidden sm:inline font-mono text-[11px] text-zinc-500 w-7 shrink-0">
                    0{idx + 1}
                  </span>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/14 bg-white/[0.04] p-1.5">
                    {isPlaceholder ? (
                      <FolderPlus className="h-4 w-4 text-zinc-400" />
                    ) : (
                      <BrandIcon name={cert.badgeKey} className="h-7 w-7" />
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
              </motion.button>
            );
          })}
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.56, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-white/10 bg-[#0b0c0f] p-5 sm:p-7"
        >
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
        </motion.div>
      </div>

      <SpaceModalShell
        open={Boolean(activeCert)}
        onClose={() => setActiveCert(null)}
        tone={activeCert?.verified ? 'emerald' : 'amber'}
        maxWidthClass="max-w-2xl"
        eyebrow={activeCert?.verified ? 'Verified Credential' : 'Credential Slot'}
        title={activeCert?.title ?? ''}
        subtitle={activeCert?.issuer}
        leadingIcon={
          activeCert && !activeCert.isPlaceholder ? (
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/14 bg-white/[0.05] p-1.5">
              <BrandIcon name={activeCert.badgeKey} className="h-7 w-7" />
            </span>
          ) : undefined
        }
        closeLabel="Close certification details"
      >
        {activeCert && (
          <div className="space-y-4">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] flex flex-col items-center justify-center p-3 text-center overflow-hidden">
              {activeCert.imagePath ? (
                <a
                  href={activeCert.imagePath}
                  target="_blank"
                  rel="noreferrer"
                  className="block w-full"
                >
                  <img
                    src={activeCert.imagePath}
                    alt={activeCert.title}
                    className="mx-auto max-h-[360px] w-auto rounded-lg object-contain"
                  />
                </a>
              ) : activeCert.pdfUrl ? (
                <iframe
                  src={`${activeCert.pdfUrl}#toolbar=0&navpanes=0&view=FitH`}
                  title={activeCert.title}
                  className="h-[300px] sm:h-[380px] w-full rounded-lg border border-white/10 bg-white"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 py-5">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/12 bg-black/50 p-2">
                    {activeCert.isPlaceholder ? (
                      <ImagePlus className="h-7 w-7 text-zinc-400" />
                    ) : (
                      <BrandIcon name={activeCert.badgeKey} className="h-10 w-10" />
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

            {(activeCert.pdfUrl || activeCert.secondaryPdfUrl) && (
              <div className="flex flex-wrap gap-2">
                {activeCert.pdfUrl && (
                  <a
                    href={activeCert.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 min-w-[160px] items-center justify-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-4 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-emerald-300 hover:bg-emerald-400/20"
                  >
                    Open Full PDF <ExternalLink className="h-3 w-3" />
                  </a>
                )}
                {activeCert.secondaryPdfUrl && (
                  <a
                    href={activeCert.secondaryPdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 min-w-[160px] items-center justify-center gap-1.5 rounded-full border border-white/16 bg-white/[0.04] px-4 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-zinc-200 hover:border-white/40 hover:text-white"
                  >
                    {activeCert.secondaryPdfLabel ?? 'Open Attachment'}{' '}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            )}

            {activeCert.verified && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Verified Credential
              </span>
            )}

            {(activeCert.issueDate || activeCert.credentialId || activeCert.scoreOrGrade) && (
              <div className="space-y-1.5 rounded-xl border border-white/10 bg-white/[0.025] p-3.5 font-mono text-[10.5px]">
                {activeCert.issueDate && (
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="text-zinc-400 uppercase tracking-[0.12em]">Date</span>
                    <span className="text-zinc-100 text-right">{activeCert.issueDate}</span>
                  </div>
                )}
                {activeCert.scoreOrGrade && (
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="text-zinc-400 uppercase tracking-[0.12em]">Result</span>
                    <span className="text-emerald-300 font-semibold text-right">{activeCert.scoreOrGrade}</span>
                  </div>
                )}
                {activeCert.credentialId && (
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="text-zinc-400 uppercase tracking-[0.12em]">ID / Ref</span>
                    <span className="text-zinc-200 text-right break-all">{activeCert.credentialId}</span>
                  </div>
                )}
              </div>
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

            {activeCert.verifyUrl || activeCert.secondaryVerifyUrl ? (
              <div className="flex flex-col sm:flex-row gap-2.5">
                {activeCert.verifyUrl && (
                  <a
                    href={activeCert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-[#07080a] hover:bg-zinc-200"
                  >
                    Verify Credential <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                {activeCert.secondaryVerifyUrl && (
                  <a
                    href={activeCert.secondaryVerifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-sky-400/40 bg-sky-400/10 px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-sky-300 hover:bg-sky-400/20"
                  >
                    {activeCert.secondaryVerifyLabel ?? 'View Link'}{' '}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            ) : (
              <a
                href={PROFILE.credlyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/16 bg-white/[0.04] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-zinc-200 hover:border-white/40 hover:text-white"
              >
                View Credly Profile <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        )}
      </SpaceModalShell>
    </section>
  );
};

export default CredentialsSection;
