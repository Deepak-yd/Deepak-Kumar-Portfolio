import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import React from 'react';

export type SpatialTone = 'violet' | 'cyan' | 'emerald' | 'amber';

const TONE_MAP: Record<
  SpatialTone,
  { glow: string; border: string; reticle: string; topGleam: string }
> = {
  violet: {
    glow: 'rgba(194, 164, 255, 0.09)',
    border: 'rgba(194, 164, 255, 0.34)',
    reticle: 'border-[#c2a4ff]/35 group-hover:border-[#c2a4ff]/70',
    topGleam: 'via-white/20',
  },
  cyan: {
    glow: 'rgba(56, 189, 248, 0.09)',
    border: 'rgba(56, 189, 248, 0.32)',
    reticle: 'border-[#38bdf8]/35 group-hover:border-[#38bdf8]/70',
    topGleam: 'via-white/20',
  },
  emerald: {
    glow: 'rgba(52, 211, 153, 0.09)',
    border: 'rgba(52, 211, 153, 0.32)',
    reticle: 'border-emerald-400/35 group-hover:border-emerald-300/70',
    topGleam: 'via-white/20',
  },
  amber: {
    glow: 'rgba(251, 191, 36, 0.08)',
    border: 'rgba(251, 191, 36, 0.28)',
    reticle: 'border-amber-400/35 group-hover:border-amber-300/70',
    topGleam: 'via-white/20',
  },
};

interface SpatialChassisProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  tone?: SpatialTone;
}

/**
 * Clean executive dual-surface container panel tailored for corporate recruiter readability.
 */
export function SpatialChassis({
  children,
  className = '',
  innerClassName = '',
  tone = 'violet',
}: SpatialChassisProps) {
  const palette = TONE_MAP[tone];

  return (
    <div
      className={`relative rounded-3xl border border-white/[0.1] bg-[#0e0b14]/92 p-1 shadow-[0_24px_64px_-28px_rgba(0,0,0,0.88)] backdrop-blur-xl ${className}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-12 top-0 h-[1px] bg-gradient-to-r from-transparent ${palette.topGleam} to-transparent`}
      />
      <div
        className={`relative h-full w-full rounded-[20px] border border-white/[0.05] bg-[linear-gradient(160deg,rgba(255,255,255,0.025)_0%,rgba(16,13,24,0.96)_45%,rgba(11,9,17,0.98)_100%)] p-5 sm:p-7 ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
}

interface SpotlightCardBaseProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  tone?: SpatialTone;
  showCorners?: boolean;
  active?: boolean;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
}

/**
 * Understated executive card surface with subtle cursor-following border sheen.
 */
export const SpotlightCard = React.forwardRef<HTMLElement, SpotlightCardBaseProps>(
  function SpotlightCard(
    {
      children,
      className = '',
      innerClassName = '',
      tone = 'violet',
      showCorners = false,
      active = false,
      onClick,
      onMouseEnter,
      onMouseLeave,
      href,
      target,
      rel,
      ariaLabel,
    },
    ref
  ) {
    const mouseX = useMotionValue(-300);
    const mouseY = useMotionValue(-300);
    const palette = TONE_MAP[tone];

    const spotlightBg = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, ${palette.glow}, transparent 78%)`;
    const borderHighlight = useMotionTemplate`radial-gradient(210px circle at ${mouseX}px ${mouseY}px, ${palette.border}, transparent 72%)`;

    const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType === 'touch') return;
      const rect = e.currentTarget.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    };

    const handlePointerLeave = () => {
      mouseX.set(-300);
      mouseY.set(-300);
      onMouseLeave?.();
    };

    const outerCls = `group relative overflow-hidden rounded-2xl border text-left transition-[transform,border-color,background-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c2a4ff] ${
      active
        ? 'border-[#c2a4ff]/45 bg-[#141020]/96 shadow-[0_16px_42px_-16px_rgba(0,0,0,0.85)]'
        : 'border-white/[0.09] bg-[#110e19]/94 shadow-[0_12px_32px_-18px_rgba(0,0,0,0.78)] hover:border-white/[0.18]'
    } ${className}`;

    const chrome = (
      <>
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: borderHighlight,
            mask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
            maskComposite: 'exclude',
            WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
            WebkitMaskComposite: 'xor',
            padding: '1px',
          }}
        />

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: spotlightBg }}
        />

        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent ${palette.topGleam} to-transparent opacity-60`}
        />

        {showCorners && (
          <>
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute left-2.5 top-2.5 h-2 w-2 border-l border-t transition-colors duration-300 ${palette.reticle}`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute right-2.5 bottom-2.5 h-2 w-2 border-r border-b transition-colors duration-300 ${palette.reticle}`}
            />
          </>
        )}

        <div className={`relative z-10 h-full w-full ${innerClassName}`}>{children}</div>
      </>
    );

    if (href) {
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          data-cursor="disable"
          onPointerMove={handlePointerMove}
          onMouseEnter={onMouseEnter}
          onPointerLeave={handlePointerLeave}
          className={outerCls}
        >
          {chrome}
        </a>
      );
    }

    if (onClick) {
      return (
        <button
          ref={ref as React.Ref<HTMLButtonElement>}
          type="button"
          onClick={onClick}
          aria-label={ariaLabel}
          data-cursor="disable"
          onPointerMove={handlePointerMove}
          onMouseEnter={onMouseEnter}
          onPointerLeave={handlePointerLeave}
          className={outerCls}
        >
          {chrome}
        </button>
      );
    }

    return (
      <div
        ref={ref as React.Ref<HTMLDivElement>}
        data-cursor="disable"
        onPointerMove={handlePointerMove}
        onMouseEnter={onMouseEnter}
        onPointerLeave={handlePointerLeave}
        className={outerCls}
      >
        {chrome}
      </div>
    );
  }
);
