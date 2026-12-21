import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import React from 'react';
import { createPortal } from 'react-dom';

export type SpaceModalTone = 'cyan' | 'indigo' | 'amber' | 'emerald';

const MODAL_TONES: Record<
  SpaceModalTone,
  {
    border: string;
    glow: string;
    pillBorder: string;
    pillBg: string;
    pillText: string;
    dot: string;
    reticle: string;
    beam: string;
  }
> = {
  cyan: {
    border: 'border-cyan-300/45',
    glow: 'shadow-[0_32px_96px_-12px_rgba(0,0,0,0.98),0_0_58px_-14px_rgba(34,211,238,0.38)]',
    pillBorder: 'border-cyan-300/50',
    pillBg: 'bg-cyan-400/15',
    pillText: 'text-[#67e8f9]',
    dot: 'bg-[#22d3ee]',
    reticle: 'border-[#22d3ee]/80',
    beam: 'via-[#22d3ee]',
  },
  indigo: {
    border: 'border-indigo-300/45',
    glow: 'shadow-[0_32px_96px_-12px_rgba(0,0,0,0.98),0_0_58px_-14px_rgba(129,140,248,0.4)]',
    pillBorder: 'border-indigo-300/50',
    pillBg: 'bg-indigo-400/15',
    pillText: 'text-indigo-200',
    dot: 'bg-[#818cf8]',
    reticle: 'border-[#818cf8]/80',
    beam: 'via-[#818cf8]',
  },
  amber: {
    border: 'border-amber-300/45',
    glow: 'shadow-[0_32px_96px_-12px_rgba(0,0,0,0.98),0_0_58px_-14px_rgba(251,191,36,0.34)]',
    pillBorder: 'border-amber-300/50',
    pillBg: 'bg-amber-400/15',
    pillText: 'text-amber-200',
    dot: 'bg-amber-400',
    reticle: 'border-amber-300/80',
    beam: 'via-amber-300',
  },
  emerald: {
    border: 'border-emerald-300/45',
    glow: 'shadow-[0_32px_96px_-12px_rgba(0,0,0,0.98),0_0_58px_-14px_rgba(52,211,153,0.34)]',
    pillBorder: 'border-emerald-300/50',
    pillBg: 'bg-emerald-400/15',
    pillText: 'text-emerald-200',
    dot: 'bg-emerald-400',
    reticle: 'border-emerald-400/80',
    beam: 'via-emerald-400',
  },
};

interface SpaceModalShellProps {
  open: boolean;
  onClose: () => void;
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  tone?: SpaceModalTone;
  maxWidthClass?: string;
  layoutId?: string;
  leadingIcon?: React.ReactNode;
  headerRight?: React.ReactNode;
  subHeader?: React.ReactNode;
  closeLabel?: string;
  children: React.ReactNode;
}

/**
 * Shared Space-Tech Orbital Telemetry Pop-Up Modal shell used across all detail pop-ups.
 */
export function SpaceModalShell({
  open,
  onClose,
  eyebrow,
  title,
  subtitle,
  tone = 'cyan',
  maxWidthClass = 'max-w-xl',
  leadingIcon,
  headerRight,
  subHeader,
  closeLabel = 'Close modal',
  children,
}: SpaceModalShellProps) {
  const t = MODAL_TONES[tone];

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
          className="fixed inset-0 z-[10050] flex items-end sm:items-center justify-center bg-[#02050f]/90 p-0 sm:p-5 backdrop-blur-md"
        >
          <motion.div
            data-lenis-prevent
            initial={{ y: 28, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className={`space-tech-modal relative flex max-h-[90dvh] w-full ${maxWidthClass} flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl border-[1.5px] pb-[env(safe-area-inset-bottom,0px)] ${t.border} ${t.glow}`}
          >
            {/* Top Orbital Scanning Line */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-10 top-0 h-[2px] bg-gradient-to-r from-transparent ${t.beam} to-transparent`}
            />

            {/* HUD Corner Reticles */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute left-3 top-3 h-2.5 w-2.5 border-l-2 border-t-2 ${t.reticle}`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute right-3 top-3 h-2.5 w-2.5 border-r-2 border-t-2 ${t.reticle}`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute left-3 bottom-3 h-2.5 w-2.5 border-l-2 border-b-2 ${t.reticle} hidden sm:block`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute right-3 bottom-3 h-2.5 w-2.5 border-r-2 border-b-2 ${t.reticle} hidden sm:block`}
            />

            {/* Header */}
            <div className="shrink-0 border-b border-white/12 bg-[#0a0b0e]/95 px-6 py-5 sm:px-7">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  {leadingIcon && (
                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${t.pillBorder} bg-slate-900 shadow-inner`}>
                      {leadingIcon}
                    </div>
                  )}
                  <div className="min-w-0">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full border ${t.pillBorder} ${t.pillBg} px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] ${t.pillText}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${t.dot} animate-pulse`} />
                      {eyebrow}
                    </span>
                    <h3 className="mt-2.5 text-lg sm:text-2xl font-bold text-white leading-snug">
                      {title}
                    </h3>
                    {subtitle && (
                      <p className="mt-1 text-xs sm:text-sm text-slate-200">{subtitle}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {headerRight}
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label={closeLabel}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-600 bg-slate-900 text-slate-100 transition hover:border-[#22d3ee] hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {subHeader && <div className="mt-4">{subHeader}</div>}
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-6 sm:p-7 space-y-5 text-slate-100">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(modalContent, document.body);
}
