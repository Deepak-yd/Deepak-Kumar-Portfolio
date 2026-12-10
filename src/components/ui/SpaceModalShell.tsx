import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import React from 'react';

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
    border: 'border-cyan-300/25',
    glow: 'shadow-[0_30px_90px_-15px_rgba(0,0,0,0.95),0_0_52px_-18px_rgba(34,211,238,0.28)]',
    pillBorder: 'border-cyan-400/35',
    pillBg: 'bg-cyan-400/10',
    pillText: 'text-[#67e8f9]',
    dot: 'bg-[#22d3ee]',
    reticle: 'border-[#22d3ee]/60',
    beam: 'via-[#22d3ee]',
  },
  indigo: {
    border: 'border-indigo-300/25',
    glow: 'shadow-[0_30px_90px_-15px_rgba(0,0,0,0.95),0_0_52px_-18px_rgba(129,140,248,0.3)]',
    pillBorder: 'border-indigo-400/35',
    pillBg: 'bg-indigo-400/12',
    pillText: 'text-indigo-200',
    dot: 'bg-[#818cf8]',
    reticle: 'border-[#818cf8]/60',
    beam: 'via-[#818cf8]',
  },
  amber: {
    border: 'border-amber-300/25',
    glow: 'shadow-[0_30px_90px_-15px_rgba(0,0,0,0.95),0_0_52px_-18px_rgba(251,191,36,0.26)]',
    pillBorder: 'border-amber-400/35',
    pillBg: 'bg-amber-400/12',
    pillText: 'text-amber-300',
    dot: 'bg-amber-400',
    reticle: 'border-amber-300/60',
    beam: 'via-amber-300',
  },
  emerald: {
    border: 'border-emerald-300/25',
    glow: 'shadow-[0_30px_90px_-15px_rgba(0,0,0,0.95),0_0_52px_-18px_rgba(52,211,153,0.26)]',
    pillBorder: 'border-emerald-400/35',
    pillBg: 'bg-emerald-400/12',
    pillText: 'text-emerald-300',
    dot: 'bg-emerald-400',
    reticle: 'border-emerald-400/60',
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
  layoutId,
  leadingIcon,
  headerRight,
  subHeader,
  closeLabel = 'Close modal',
  children,
}: SpaceModalShellProps) {
  const t = MODAL_TONES[tone];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[10020] flex items-end sm:items-center justify-center bg-[#02050d]/82 p-0 sm:p-5 backdrop-blur-lg"
        >
          <motion.div
            data-lenis-prevent
            layoutId={layoutId}
            initial={{ y: 38, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 28, opacity: 0, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 340, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className={`space-tech-modal relative flex max-h-[90dvh] w-full ${maxWidthClass} flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl border ${t.border} ${t.glow}`}
          >
            {/* Top Orbital Scanning Line */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-10 top-0 h-[1.5px] bg-gradient-to-r from-transparent ${t.beam} to-transparent`}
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
            <div className="shrink-0 border-b border-cyan-200/12 bg-slate-950/60 px-6 py-5 sm:px-7">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  {leadingIcon && (
                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${t.pillBorder} bg-slate-900/90 shadow-inner`}>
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
                    <h3 className="mt-2.5 text-lg sm:text-2xl font-bold text-slate-50 leading-snug">
                      {title}
                    </h3>
                    {subtitle && (
                      <p className="mt-1 text-xs sm:text-sm text-slate-300/80">{subtitle}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {headerRight}
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label={closeLabel}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/85 text-slate-300 transition hover:border-[#22d3ee] hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {subHeader && <div className="mt-4">{subHeader}</div>}
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-6 sm:p-7 space-y-5">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
