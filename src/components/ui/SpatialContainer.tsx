import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import React from 'react';

export type SpatialTone = 'violet' | 'cyan' | 'emerald' | 'amber';

const TONE_MAP: Record<
  SpatialTone,
  { glow: string; border: string; reticle: string; topGleam: string }
> = {
  violet: {
    glow: 'rgba(194, 164, 255, 0.16)',
    border: 'rgba(194, 164, 255, 0.42)',
    reticle: 'border-[#c2a4ff]/45 group-hover:border-[#c2a4ff]',
    topGleam: 'via-[#c2a4ff]/45',
  },
  cyan: {
    glow: 'rgba(56, 189, 248, 0.16)',
    border: 'rgba(56, 189, 248, 0.42)',
    reticle: 'border-[#38bdf8]/45 group-hover:border-[#38bdf8]',
    topGleam: 'via-[#38bdf8]/45',
  },
  emerald: {
    glow: 'rgba(52, 211, 153, 0.15)',
    border: 'rgba(52, 211, 153, 0.42)',
    reticle: 'border-emerald-400/45 group-hover:border-emerald-300',
    topGleam: 'via-emerald-400/45',
  },
  amber: {
    glow: 'rgba(251, 191, 36, 0.15)',
    border: 'rgba(251, 191, 36, 0.4)',
    reticle: 'border-amber-400/45 group-hover:border-amber-300',
    topGleam: 'via-amber-400/45',
  },
};

interface SpatialChassisProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  tone?: SpatialTone;
}

/**
 * Dual-bezel recessed architectural chassis replacing flat single-border boxes.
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
      className={`relative rounded-[28px] border border-white/[0.11] bg-[#0d0914]/90 p-1.5 shadow-[0_28px_80px_-28px_rgba(0,0,0,0.95)] backdrop-blur-xl ${className}`}
    >
      {/* Top specular hairline */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent ${palette.topGleam} to-transparent`}
      />
      <div
        className={`relative h-full w-full rounded-[22px] border border-white/[0.06] bg-[linear-gradient(155deg,rgba(255,255,255,0.04)_0%,rgba(14,10,22,0.96)_45%,rgba(9,7,14,0.98)_100%)] p-5 sm:p-7 ${innerClassName}`}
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
 * Cursor-tracking obsidian Bento tile with dynamic radial light, perimeter edge shimmer,
 * hairline inner framing, and precision corner reticles.
 */
export const SpotlightCard = React.forwardRef<HTMLElement, SpotlightCardBaseProps>(
  function SpotlightCard(
    {
      children,
      className = '',
      innerClassName = '',
      tone = 'violet',
      showCorners = true,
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

    const spotlightBg = useMotionTemplate`radial-gradient(290px circle at ${mouseX}px ${mouseY}px, ${palette.glow}, transparent 78%)`;
    const borderHighlight = useMotionTemplate`radial-gradient(220px circle at ${mouseX}px ${mouseY}px, ${palette.border}, transparent 72%)`;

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

    const outerCls = `group relative overflow-hidden rounded-[22px] border text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c2a4ff] ${
      active
        ? 'border-[#c2a4ff]/55 bg-[#120d1d]/95 shadow-[0_22px_55px_-16px_rgba(194,164,255,0.34)]'
        : 'border-white/[0.11] bg-[#100b1a]/92 shadow-[0_16px_44px_-22px_rgba(0,0,0,0.85)] hover:border-white/[0.22]'
    } ${className}`;

    const chrome = (
      <>
        {/* Pointer-following radial border shimmer */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[22px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: borderHighlight,
            mask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
            maskComposite: 'exclude',
            WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
            WebkitMaskComposite: 'xor',
            padding: '1px',
          }}
        />

        {/* Cursor radial surface illumination */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: spotlightBg }}
        />

        {/* Top hairline gleam */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent ${palette.topGleam} to-transparent opacity-70`}
        />

        {/* Precision corner reticles */}
        {showCorners && (
          <>
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute left-2.5 top-2.5 h-2.5 w-2.5 border-l border-t transition-colors duration-300 ${palette.reticle}`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute right-2.5 bottom-2.5 h-2.5 w-2.5 border-r border-b transition-colors duration-300 ${palette.reticle}`}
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
