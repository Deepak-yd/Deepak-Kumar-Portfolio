import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Mail,
  Phone,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  CERTIFICATIONS,
  CODING_PROFILES,
  EDUCATION_ITEMS,
  LEADERSHIP_ITEMS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/resume';
import { BrandIcon } from './BrandIcon';
import { useSmoothScroll } from './SmoothScrollContext';

interface WebResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function WebResumeModal({ open, onClose }: WebResumeModalProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const { pauseScroll, resumeScroll } = useSmoothScroll();

  useEffect(() => {
    if (open) {
      pauseScroll();
    } else {
      resumeScroll();
    }
    return () => resumeScroll();
  }, [open, pauseScroll, resumeScroll]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  async function copyEmail() {
    await navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  }

  async function handleDirectPdfDownload(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    if (downloading) return;
    setDownloading(true);
    try {
      const response = await fetch('/Deepak_Kumar_Resume.pdf', { cache: 'no-store' });
      if (!response.ok) throw new Error('PDF fetch failed');
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(new Blob([blob], { type: 'application/pdf' }));
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = 'Deepak_Kumar_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
      setDownloaded(true);
      window.setTimeout(() => setDownloaded(false), 2200);
    } catch {
      const fallbackLink = document.createElement('a');
      fallbackLink.href = '/Deepak_Kumar_Resume.pdf';
      fallbackLink.download = 'Deepak_Kumar_Resume.pdf';
      document.body.appendChild(fallbackLink);
      fallbackLink.click();
      document.body.removeChild(fallbackLink);
    } finally {
      setDownloading(false);
    }
  }

  const modalContent = (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="resume-modal-backdrop fixed inset-0 z-[10050] flex items-center justify-center bg-[#02050f]/90 p-2 sm:p-6 backdrop-blur-md"
        >
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="space-tech-modal resume-modal-dialog relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-cyan-300/25 shadow-[0_30px_90px_-15px_rgba(0,0,0,0.95),0_0_52px_-18px_rgba(34,211,238,0.28)]"
          >
            {/* Modal Action Header (Hidden in Print) */}
            <div className="print-hidden flex flex-wrap items-center justify-between gap-3 border-b border-cyan-200/15 bg-slate-950/65 px-5 py-4 sm:px-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/30 bg-cyan-400/10 text-[#22d3ee]">
                  <FileText className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-50">
                    Interactive Web Resume
                  </h2>
                  <p className="font-mono text-[10.5px] text-[#67e8f9]/80">
                    {PROFILE.name} · {PROFILE.specialization}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-300/25 bg-slate-900/80 px-3.5 py-1.5 font-mono text-xs text-slate-200 transition hover:border-[#22d3ee]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#22d3ee]" /> Copy Email
                    </>
                  )}
                </button>

                <a
                  href="/Deepak_Kumar_Resume.pdf"
                  download="Deepak_Kumar_Resume.pdf"
                  onClick={handleDirectPdfDownload}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#22d3ee] to-[#818cf8] px-4 py-1.5 font-mono text-xs font-bold text-[#050914] transition hover:brightness-110"
                >
                  {downloaded ? (
                    <>
                      <Check className="h-3.5 w-3.5" /> Downloaded PDF
                    </>
                  ) : (
                    <>
                      <Download className="h-3.5 w-3.5" />{' '}
                      {downloading ? 'Downloading...' : 'Download PDF'}
                    </>
                  )}
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="liquid-glass-pill flex h-9 w-9 items-center justify-center rounded-xl text-[#eae5ec] hover:border-[#c2a4ff]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Structured HTML/CSS Resume Body */}
            <div className="print-resume-sheet overflow-y-auto p-5 sm:p-8 space-y-6 text-[#eae5ec]">
              {/* Header & Contact */}
              <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/15 pb-5">
                <div>
                  <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
                    {PROFILE.name}
                  </h1>
                  <p className="mt-1 text-sm font-medium text-[#c2a4ff]">{PROFILE.degree}</p>
                  <p className="mt-0.5 font-mono text-xs text-[#eae5ec]/70">
                    {PROFILE.location} · {PROFILE.degreePeriod}
                  </p>
                </div>

                <div className="space-y-1.5 text-xs sm:text-right font-mono">
                  <div className="flex flex-wrap sm:justify-end gap-3 text-[#eae5ec]/85">
                    <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-1 hover:text-[#38bdf8]">
                      <Mail className="h-3.5 w-3.5 text-[#c2a4ff]" />
                      {PROFILE.email}
                    </a>
                    <a href={`tel:${PROFILE.phone}`} className="inline-flex items-center gap-1 hover:text-[#38bdf8]">
                      <Phone className="h-3.5 w-3.5 text-[#c2a4ff]" />
                      {PROFILE.phone}
                    </a>
                  </div>
                  <div className="flex flex-wrap sm:justify-end gap-3 text-[#38bdf8]">
                    <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                      {PROFILE.githubHandle} <ExternalLink className="h-3 w-3" />
                    </a>
                    <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                      LinkedIn <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                  <div className="flex flex-wrap sm:justify-end gap-2 pt-0.5">
                    {CODING_PROFILES.map((cp) => (
                      <a
                        key={cp.id}
                        href={cp.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 text-[10px] text-[#eae5ec]/90 hover:border-[#c2a4ff]"
                      >
                        <BrandIcon name={cp.id} className="h-3 w-3" />
                        {cp.name}
                      </a>
                    ))}
                  </div>
                </div>
              </header>

              {/* Summary */}
              <section className="space-y-2">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#c2a4ff]">
                  Professional Summary
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[#eae5ec]/85">
                  {PROFILE.summary}
                </p>
              </section>

              {/* Education */}
              <section className="space-y-3">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#c2a4ff]">
                  Education
                </h3>
                <div className="space-y-2.5">
                  {EDUCATION_ITEMS.map((ed) => (
                    <div
                      key={ed.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3"
                    >
                      <div>
                        <p className="text-sm font-semibold text-white">{ed.title}</p>
                        <p className="text-xs text-[#eae5ec]/75">
                          {ed.institution} · {ed.fields.location}
                          {ed.fields.stream ? ` · ${ed.fields.stream}` : ''}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-[#38bdf8] shrink-0">
                        {ed.duration}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Technical Skills */}
              <section className="space-y-3">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#c2a4ff]">
                  Technical Skills
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {SKILL_GROUPS.map((group) => (
                    <div
                      key={group.id}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5"
                    >
                      <p className="font-mono text-[11px] font-semibold text-[#38bdf8] mb-2">
                        {group.label}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-[#eae5ec]/90"
                          >
                            <BrandIcon name={item} className="h-3 w-3" />
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Projects */}
              <section className="space-y-3">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#c2a4ff]">
                  Featured Projects
                </h3>
                <div className="space-y-3">
                  {PROJECTS.map((proj) => (
                    <div
                      key={proj.id}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-white">
                          {proj.title}
                          {proj.badge ? (
                            <span className="ml-2 rounded-full border border-[#c2a4ff]/35 bg-[#c2a4ff]/10 px-2 py-0.5 font-mono text-[10px] text-[#c2a4ff]">
                              {proj.badge}
                            </span>
                          ) : null}
                        </p>
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono text-[11px] text-[#38bdf8] hover:underline"
                        >
                          Source
                        </a>
                      </div>
                      <p className="font-mono text-[10.5px] text-[#c2a4ff]/85">
                        {proj.stack.join(' · ')}
                      </p>
                      <p className="text-xs text-[#eae5ec]/80 leading-relaxed">{proj.summary}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Leadership & Certifications */}
              <div className="grid gap-5 sm:grid-cols-2">
                <section className="space-y-2.5">
                  <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#c2a4ff]">
                    Leadership Experience
                  </h3>
                  {LEADERSHIP_ITEMS.map((lead) => (
                    <div
                      key={lead.id}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs sm:text-sm font-semibold text-white">{lead.title}</p>
                        <span className="font-mono text-[10px] text-[#38bdf8]">{lead.duration}</span>
                      </div>
                      <p className="mt-1 text-xs text-[#eae5ec]/75">
                        {lead.fields.responsibilities}
                      </p>
                    </div>
                  ))}
                </section>

                <section className="space-y-2.5">
                  <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#c2a4ff]">
                    Verified Certifications
                  </h3>
                  <div className="space-y-2">
                    {CERTIFICATIONS.map((cert) => (
                      <div
                        key={cert.id}
                        className="flex items-start justify-between gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-3"
                      >
                        <div>
                          <p className="text-xs font-semibold text-white">{cert.title}</p>
                          <p className="text-[11px] text-[#eae5ec]/70">{cert.issuer}</p>
                        </div>
                        <span className="shrink-0 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-2 py-0.5 font-mono text-[9.5px] text-emerald-300">
                          {cert.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(modalContent, document.body);
}
