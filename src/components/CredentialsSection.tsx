import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FileText,
  Maximize2,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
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
import './styles/CredentialsSection.css';

const ALL_CREDENTIAL_SLOTS: CertificationItem[] = [...CERTIFICATIONS, ...CERT_PLACEHOLDERS];

function getPrimaryMedia(cert: CertificationItem): string | undefined {
  return cert.imagePath ?? cert.previewImage;
}

function getRankCode(index: number): string {
  return String(index + 1).padStart(2, '0');
}

const CredentialsSection = () => {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const [previewSlot, setPreviewSlot] = useState<'primary' | 'secondary'>('primary');
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [lightboxTitle, setLightboxTitle] = useState('');
  const [showAllCourses, setShowAllCourses] = useState(false);
  const { pauseScroll, resumeScroll } = useSmoothScroll();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (activeCert || lightboxSrc) pauseScroll();
    else resumeScroll();
    return () => resumeScroll();
  }, [activeCert, lightboxSrc, pauseScroll, resumeScroll]);

  useEffect(() => {
    setPreviewSlot('primary');
  }, [activeCert]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (lightboxSrc) {
        setLightboxSrc(null);
        return;
      }
      setActiveCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxSrc]);

  const [featuredCert, ...gridCerts] = ALL_CREDENTIAL_SLOTS;
  const featuredMedia = featuredCert ? getPrimaryMedia(featuredCert) : undefined;
  const displayedCourses = showAllCourses ? COURSEWORK : COURSEWORK.slice(0, 10);

  const modalPrimaryMedia = activeCert ? getPrimaryMedia(activeCert) : undefined;
  const modalSecondaryMedia = activeCert?.secondaryPreviewImage;
  const activeModalMedia =
    previewSlot === 'secondary' && modalSecondaryMedia ? modalSecondaryMedia : modalPrimaryMedia;

  const openLightbox = (src: string, title: string) => {
    setLightboxSrc(src);
    setLightboxTitle(title);
  };

  return (
    <section
      id="credentials"
      className="relative z-20 w-full border-t border-white/[0.08] bg-[#07080a] py-[48px] sm:py-[64px]"
    >
      <div className="section-container space-y-6 sm:space-y-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/12 pb-6"
        >
          <div>
            <span className="stage-eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              05 · Credentials
            </span>
            <h2
              className="grad-certs mt-4 font-extrabold uppercase"
              style={{
                fontFamily: '"Syne", var(--font-display)',
                fontSize: 'var(--heading-size)',
                lineHeight: 'var(--heading-lh)',
                letterSpacing: 'var(--heading-track)',
              }}
            >
              Verified<br />Certifications
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-1.5 font-mono text-[11px] text-zinc-200">
              <BadgeCheck className="h-3.5 w-3.5 text-emerald-400" />
              {CERTIFICATIONS.length} Ordered by Importance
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

        {featuredCert && (
          <motion.article
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.99 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.56, ease: [0.16, 1, 0.3, 1] }}
            role="button"
            tabIndex={0}
            onClick={() => setActiveCert(featuredCert)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveCert(featuredCert);
              }
            }}
            className="cert-featured-card group cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
          >
            <div className="cert-media-frame">
              {featuredMedia ? (
                <>
                  <img
                    src={featuredMedia}
                    alt=""
                    aria-hidden="true"
                    className="cert-media-ambient"
                    loading="lazy"
                  />
                  <img
                    src={featuredMedia}
                    alt={featuredCert.title}
                    className="cert-media-img"
                    loading="lazy"
                  />
                </>
              ) : (
                <div className="cert-emblem-stage">
                  <BrandIcon name={featuredCert.badgeKey} className="h-14 w-14" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-300">
                    {featuredCert.issuer}
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between gap-3 p-4 sm:p-5 lg:px-6 lg:py-5">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-400/12 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em] text-emerald-300">
                      <Award className="h-3 w-3" />
                      #{getRankCode(0)} · {featuredCert.priorityLabel ?? 'Featured'}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/14 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[9.5px] text-zinc-200">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      {featuredCert.tag}
                    </span>
                  </div>
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/14 bg-white/[0.05] p-1">
                    <BrandIcon name={featuredCert.badgeKey} className="h-5 w-5" />
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug group-hover:text-emerald-200 transition-colors">
                    {featuredCert.title}
                  </h3>
                  <p className="mt-1 font-mono text-[10.5px] text-zinc-400">
                    {featuredCert.issuer}
                    {featuredCert.issueDate ? (
                      <>
                        {' · '}
                        <span className="text-zinc-300">{featuredCert.issueDate}</span>
                      </>
                    ) : null}
                  </p>
                </div>

                <p className="text-xs sm:text-[13px] text-zinc-300 leading-relaxed line-clamp-2">
                  {featuredCert.summary}
                </p>
              </div>

              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 pt-1">
                <div className="flex flex-wrap gap-1.5">
                  {featuredCert.skills.slice(0, 4).map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/12 bg-white/[0.04] px-2 py-0.5 font-mono text-[9.5px] text-zinc-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#07080a] transition group-hover:bg-zinc-200">
                    View Certificate <ArrowUpRight className="h-3 w-3" />
                  </span>
                  {featuredCert.pdfUrl && (
                    <a
                      href={featuredCert.pdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-emerald-300 transition hover:bg-emerald-400/20"
                    >
                      <FileText className="h-3 w-3" /> PDF
                    </a>
                  )}
                  {featuredCert.verifyUrl && (
                    <a
                      href={featuredCert.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 rounded-full border border-white/16 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.06em] text-zinc-200 transition hover:border-white/40 hover:text-white"
                    >
                      Verify <ExternalLink className="h-2.5 w-2.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.article>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {gridCerts.map((cert, idx) => {
            const rankIndex = idx + 1;
            const mediaSrc = getPrimaryMedia(cert);
            return (
              <motion.article
                key={cert.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.45,
                  delay: Math.min((idx % 4) * 0.05, 0.15),
                  ease: [0.16, 1, 0.3, 1],
                }}
                role="button"
                tabIndex={0}
                onClick={() => setActiveCert(cert)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveCert(cert);
                  }
                }}
                className="cert-card group cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70"
              >
                <div className="cert-media-frame">
                  {mediaSrc ? (
                    <>
                      <img
                        src={mediaSrc}
                        alt=""
                        aria-hidden="true"
                        className="cert-media-ambient"
                        loading="lazy"
                      />
                      <img
                        src={mediaSrc}
                        alt={cert.title}
                        className="cert-media-img"
                        loading="lazy"
                      />
                    </>
                  ) : (
                    <div className="cert-emblem-stage">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/14 bg-white/[0.04] p-2 shadow-lg">
                        <BrandIcon name={cert.badgeKey} className="h-8 w-8" />
                      </div>
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-zinc-400">
                        Verified Credential
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col gap-2.5 p-3.5 sm:p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/14 bg-white/[0.05] p-1">
                        <BrandIcon name={cert.badgeKey} className="h-4.5 w-4.5" />
                      </div>
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-sky-300 truncate">
                        #{getRankCode(rankIndex)}
                      </span>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/12 bg-white/[0.04] px-2 py-0.5 font-mono text-[9px] text-zinc-200">
                      {cert.verified && <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />}
                      {cert.tag}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-[13.5px] sm:text-sm font-bold text-white leading-snug line-clamp-2 group-hover:text-sky-200 transition-colors">
                      {cert.title}
                    </h3>
                    <p className="font-mono text-[10px] text-zinc-400 line-clamp-1">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {cert.skills.slice(0, 2).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[9px] text-zinc-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-2 border-t border-white/10 pt-2.5">
                    <span className="inline-flex items-center gap-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em] text-zinc-200 group-hover:text-white">
                      {mediaSrc ? 'View' : 'Details'}
                      <ArrowUpRight className="h-3 w-3 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                    <div className="flex items-center gap-1.5">
                      {cert.pdfUrl && (
                        <a
                          href={cert.pdfUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.05em] text-emerald-300 transition hover:bg-emerald-400/20"
                        >
                          PDF <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      )}
                      {cert.verifyUrl && !cert.pdfUrl && (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 rounded-full border border-white/14 bg-white/[0.04] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.05em] text-zinc-200 transition hover:border-white/40"
                        >
                          Verify <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.56, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-white/10 bg-[#0b0c0f] p-4 sm:p-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3 mb-4">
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
        maxWidthClass="max-w-3xl"
        eyebrow={
          activeCert
            ? `${activeCert.priorityLabel ?? 'Verified Credential'} · #${getRankCode(
                ALL_CREDENTIAL_SLOTS.findIndex((item) => item.id === activeCert.id),
              )}`
            : 'Verified Credential'
        }
        title={activeCert?.title ?? ''}
        subtitle={activeCert?.issuer}
        leadingIcon={
          activeCert ? (
            <BrandIcon name={activeCert.badgeKey} className="h-7 w-7" />
          ) : undefined
        }
        closeLabel="Close certification details"
      >
        {activeCert && (
          <div className="space-y-4">
            {modalPrimaryMedia && modalSecondaryMedia && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewSlot('primary')}
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] transition ${
                    previewSlot === 'primary'
                      ? 'border-emerald-400/55 bg-emerald-400/15 text-emerald-200'
                      : 'border-white/14 bg-white/[0.03] text-zinc-300 hover:border-white/35'
                  }`}
                >
                  Certificate
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewSlot('secondary')}
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] transition ${
                    previewSlot === 'secondary'
                      ? 'border-emerald-400/55 bg-emerald-400/15 text-emerald-200'
                      : 'border-white/14 bg-white/[0.03] text-zinc-300 hover:border-white/35'
                  }`}
                >
                  {activeCert.secondaryPreviewLabel ?? 'Secondary View'}
                </button>
              </div>
            )}

            <div className="cert-modal-stage">
              {activeModalMedia ? (
                <>
                  <img
                    src={activeModalMedia}
                    alt=""
                    aria-hidden="true"
                    className="cert-media-ambient"
                  />
                  <button
                    type="button"
                    onClick={() => openLightbox(activeModalMedia, activeCert.title)}
                    aria-label={`Expand ${activeCert.title} full screen`}
                    className="relative z-[1] flex max-h-full max-w-full cursor-zoom-in items-center justify-center focus:outline-none"
                  >
                    <img
                      src={activeModalMedia}
                      alt={activeCert.title}
                      className="cert-modal-img"
                    />
                  </button>
                </>
              ) : (
                <div className="flex flex-col items-center gap-3 py-8 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white/14 bg-white/[0.04] p-3">
                    <BrandIcon name={activeCert.badgeKey} className="h-12 w-12" />
                  </div>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-zinc-400">
                    {activeCert.issuer} · Verified Digital Credential
                  </span>
                </div>
              )}
            </div>

            {(activeModalMedia || activeCert.pdfUrl || activeCert.secondaryPdfUrl) && (
              <div className="flex flex-wrap gap-2">
                {activeModalMedia && (
                  <button
                    type="button"
                    onClick={() => openLightbox(activeModalMedia, activeCert.title)}
                    className="inline-flex flex-1 min-w-[140px] items-center justify-center gap-1.5 rounded-full border border-sky-400/40 bg-sky-400/10 px-4 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-sky-300 transition hover:bg-sky-400/20"
                  >
                    <Maximize2 className="h-3.5 w-3.5" /> Full View
                  </button>
                )}
                {activeCert.pdfUrl && (
                  <a
                    href={activeCert.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 min-w-[140px] items-center justify-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-4 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-emerald-300 transition hover:bg-emerald-400/20"
                  >
                    Open Full PDF <ExternalLink className="h-3 w-3" />
                  </a>
                )}
                {activeCert.secondaryPdfUrl && (
                  <a
                    href={activeCert.secondaryPdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 min-w-[140px] items-center justify-center gap-1.5 rounded-full border border-white/16 bg-white/[0.04] px-4 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-zinc-200 transition hover:border-white/40 hover:text-white"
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
                    <span className="text-emerald-300 font-semibold text-right">
                      {activeCert.scoreOrGrade}
                    </span>
                  </div>
                )}
                {activeCert.credentialId && (
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="text-zinc-400 uppercase tracking-[0.12em]">ID / Ref</span>
                    <span className="text-zinc-200 text-right break-all">
                      {activeCert.credentialId}
                    </span>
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

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {lightboxSrc && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={lightboxTitle}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightboxSrc(null)}
                className="cert-lightbox-backdrop"
              >
                <div
                  className="flex w-full max-w-6xl items-center justify-between gap-4 px-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <p className="truncate font-mono text-[11px] sm:text-xs uppercase tracking-[0.12em] text-zinc-200">
                    {lightboxTitle}
                  </p>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={lightboxSrc}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.08] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-white hover:bg-white/[0.16]"
                    >
                      Open Original <ExternalLink className="h-3 w-3" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setLightboxSrc(null)}
                      aria-label="Close full screen certificate view"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/[0.08] text-white transition hover:border-sky-400"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <motion.img
                  src={lightboxSrc}
                  alt={lightboxTitle}
                  initial={{ scale: 0.96, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.97, opacity: 0 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="cert-lightbox-img"
                />
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
};

export default CredentialsSection;
