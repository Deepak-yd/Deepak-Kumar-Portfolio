import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { PORTFOLIO_SECTIONS, useSmoothScroll } from './SmoothScrollContext';

export function ScrollTelemetryHUD() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 28,
    restDelta: 0.001,
  });

  const percentTextRef = useRef<HTMLSpanElement>(null);

  const {
    activeSectionIndex,
    autoSnapEnabled,
    setAutoSnapEnabled,
    goToSection,
    stepSection,
  } = useSmoothScroll();

  useEffect(() => {
    return smoothProgress.on('change', (val) => {
      if (percentTextRef.current) {
        percentTextRef.current.textContent = `${Math.round(val * 100)}%`;
      }
    });
  }, [smoothProgress]);

  const activeSection = PORTFOLIO_SECTIONS[activeSectionIndex] ?? PORTFOLIO_SECTIONS[0];
  const ringCircumference = 2 * Math.PI * 14;
  const strokeOffset = useTransform(smoothProgress, [0, 1], [ringCircumference, 0]);

  if (shouldReduceMotion) return null;

  return (
    <>
      {/* Top Laser Progress Beam */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 z-[9998] h-[3px] origin-left bg-gradient-to-r from-[#7f40ff] via-[#c2a4ff] to-[#22d3ee] shadow-[0_0_14px_rgba(194,164,255,0.8)] pointer-events-none"
      />

      {/* Right-Edge Interactive Section Stage Dots */}
      <nav
        aria-label="Section stage transitions"
        className="fixed right-3 sm:right-5 top-1/2 z-[90] hidden -translate-y-1/2 lg:flex flex-col items-end gap-2.5"
      >
        {PORTFOLIO_SECTIONS.map((sec, idx) => {
          const isCurrent = idx === activeSectionIndex;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => goToSection(idx)}
              aria-label={`Jump to ${sec.short}`}
              data-cursor="disable"
              className="group flex items-center gap-2.5 py-0.5 text-right"
            >
              <span
                className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] tracking-wider transition-all duration-200 ${
                  isCurrent
                    ? 'liquid-glass-pill text-[#c2a4ff] opacity-100 translate-x-0'
                    : 'bg-black/70 text-white/75 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'
                }`}
              >
                {sec.short}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isCurrent
                    ? 'h-3.5 w-3.5 bg-[#c2a4ff] ring-4 ring-[#c2a4ff]/25 shadow-[0_0_12px_#c2a4ff]'
                    : 'h-2 w-2 bg-white/30 group-hover:bg-[#38bdf8] group-hover:scale-125'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Bottom Interactive Section Stepper + Auto-Snap HUD */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="liquid-glass-pill fixed bottom-14 md:bottom-5 left-1/2 z-[95] flex -translate-x-1/2 items-center gap-2 sm:gap-3 rounded-full px-3 sm:px-4 py-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.68)]"
      >
        <svg className="hidden sm:block h-7 w-7 -rotate-90 shrink-0" viewBox="0 0 34 34">
          <circle
            cx="17"
            cy="17"
            r="14"
            fill="none"
            stroke="rgba(194, 164, 255, 0.18)"
            strokeWidth="2.5"
          />
          <motion.circle
            cx="17"
            cy="17"
            r="14"
            fill="none"
            stroke="#c2a4ff"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={ringCircumference}
            style={{ strokeDashoffset: strokeOffset }}
          />
        </svg>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => stepSection(-1)}
            disabled={activeSectionIndex <= 0}
            aria-label="Previous section"
            data-cursor="disable"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#eae5ec] transition hover:border-[#c2a4ff] disabled:opacity-35"
          >
            <ChevronUp className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => stepSection(1)}
            disabled={activeSectionIndex >= PORTFOLIO_SECTIONS.length - 1}
            aria-label="Next section"
            data-cursor="disable"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#eae5ec] transition hover:border-[#c2a4ff] disabled:opacity-35"
          >
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-2 font-mono text-[10.5px] sm:text-[11px]">
          <span className="text-[#c2a4ff] font-semibold tracking-wider whitespace-nowrap">
            {activeSection.label}
          </span>
          <span className="hidden sm:inline text-white/25">|</span>
          <span ref={percentTextRef} className="hidden sm:inline text-[#eae5ec]/80 w-8 text-right">
            0%
          </span>
        </div>

        <button
          type="button"
          onClick={() => setAutoSnapEnabled(!autoSnapEnabled)}
          data-cursor="disable"
          title="Toggle automatic component scroll transitions"
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[9.5px] font-semibold transition ${
            autoSnapEnabled
              ? 'bg-[#c2a4ff] text-[#0b080c]'
              : 'border border-white/20 bg-white/[0.05] text-[#eae5ec]/70'
          }`}
        >
          <Sparkles className="h-2.5 w-2.5" />
          <span>{autoSnapEnabled ? 'AUTO' : 'FREE'}</span>
        </button>
      </motion.div>
    </>
  );
}
