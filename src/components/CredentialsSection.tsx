import { AnimatePresence, motion } from 'framer-motion';
import { Award, CheckCircle2, ShieldCheck, Sparkles, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CERTIFICATIONS, CertificationItem } from '../data/resume';
import { useSmoothScroll } from './SmoothScrollContext';

const CredentialsSection = () => {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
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
            06 / Certifications
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-medium tracking-tight">
            Verified <span className="text-[#c2a4ff]">Certifications</span>
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-[#eae5ec]/65">
            Clean credential badges—hover for summary preview or click to view details.
          </p>
        </div>

        <span className="liquid-glass-pill inline-flex w-fit items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[11px] text-[#eae5ec]/80">
          <Sparkles className="h-3.5 w-3.5 text-[#c2a4ff]" />
          {CERTIFICATIONS.length} Resume Certifications
        </span>
      </div>

      {/* Minimalist 4-Card Liquid Glass Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CERTIFICATIONS.map((cert, idx) => (
          <motion.button
            key={cert.id}
            type="button"
            onClick={() => setActiveCert(cert)}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
            data-cursor="disable"
            className="liquid-glass-card group flex flex-col justify-between rounded-2xl p-5 text-left hover:-translate-y-1"
          >
            <div className="relative z-10 w-full">
              <div className="flex items-start justify-between gap-3">
                <div className="liquid-glass-pill flex h-10 w-10 items-center justify-center rounded-xl text-[#c2a4ff] transition-transform duration-300 group-hover:scale-110">
                  <Award className="h-5 w-5" />
                </div>
                <span className="liquid-glass-pill rounded-full px-2.5 py-0.5 font-mono text-[10px] text-[#38bdf8]">
                  {cert.tag}
                </span>
              </div>

              <h3 className="mt-4 text-base font-semibold leading-snug text-white group-hover:text-[#c2a4ff] transition-colors">
                {cert.title}
              </h3>

              <p className="mt-1.5 text-xs text-[#eae5ec]/70">{cert.issuer}</p>
            </div>

            <div className="relative z-10 mt-4 w-full">
              {/* Hover Tooltip / Progressive Summary Preview */}
              <div className="max-h-0 overflow-hidden opacity-0 transition-all duration-300 group-hover:max-h-20 group-hover:opacity-100">
                <p className="mb-2.5 rounded-xl border border-white/10 bg-black/40 px-3 py-1.5 font-mono text-[10px] text-[#38bdf8]">
                  {cert.hoverHint}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10.5px] text-[#c2a4ff]">
                <span>{cert.category}</span>
                <span className="text-white/60 group-hover:text-white transition-colors">
                  Click details
                </span>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Certification Detail Pop-Up Modal */}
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
              className="liquid-glass-modal relative w-full max-w-md max-h-[88dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl p-6 sm:p-7"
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
                <div className="flex items-center gap-3">
                  <div className="liquid-glass-pill flex h-11 w-11 items-center justify-center rounded-xl text-[#c2a4ff]">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <span className="liquid-glass-pill rounded-full px-3 py-1 font-mono text-[11px] text-[#38bdf8]">
                    {activeCert.tag}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-[#eae5ec]">{activeCert.title}</h3>
                  <p className="mt-1 text-sm text-[#c2a4ff]">{activeCert.issuer}</p>
                </div>

                <p className="rounded-2xl border border-white/12 bg-white/[0.03] p-4 text-xs sm:text-sm text-[#eae5ec]/85 leading-relaxed">
                  {activeCert.summary}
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default CredentialsSection;
