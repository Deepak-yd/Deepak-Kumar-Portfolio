import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'landingDiv', label: '00 · HERO' },
  { id: 'about', label: '01 · ABOUT' },
  { id: 'what-i-do', label: '02 · CRAFT' },
  { id: 'journey', label: '03 · CAREER' },
  { id: 'work', label: '04 · WORK' },
  { id: 'skills', label: '05 · STACK' },
  { id: 'credentials', label: '06 · CERTS' },
  { id: 'contact', label: '07 · CONTACT' },
];

export function ScrollTelemetryHUD() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const [percent, setPercent] = useState(0);
  const [activeLabel, setActiveLabel] = useState(SECTIONS[0].label);

  useEffect(() => {
    return smoothProgress.on('change', (val) => {
      setPercent(Math.round(val * 100));
    });
  }, [smoothProgress]);

  useEffect(() => {
    const els = SECTIONS.map((s) => ({
      label: s.label,
      el: document.getElementById(s.id),
    })).filter((x): x is { label: string; el: HTMLElement } => Boolean(x.el));

    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const best = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (best) {
          const match = els.find((item) => item.el === best.target);
          if (match) setActiveLabel(match.label);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.65] }
    );

    els.forEach((item) => observer.observe(item.el));
    return () => observer.disconnect();
  }, []);

  const ringCircumference = 2 * Math.PI * 14;
  const strokeOffset = useTransform(smoothProgress, [0, 1], [ringCircumference, 0]);

  if (shouldReduceMotion) return null;

  return (
    <>
      {/* Top Laser Progress Beam */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 z-[9998] h-[3px] origin-left bg-gradient-to-r from-[#7f40ff] via-[#c2a4ff] to-[#22d3ee] shadow-[0_0_16px_rgba(194,164,255,0.85)] pointer-events-none"
      />

      {/* Compact Floating Scroll Telemetry Pill (Bottom Center on desktop, hidden when at very top) */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: percent > 2 ? 1 : 0, y: percent > 2 ? 0 : 16 }}
        transition={{ duration: 0.25 }}
        className="pointer-events-none fixed bottom-5 left-1/2 z-[90] hidden -translate-x-1/2 md:flex items-center gap-3 rounded-full border border-[#c2a4ff]/30 bg-[#0b080c]/80 px-4 py-1.5 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.65)]"
      >
        <svg className="h-8 w-8 -rotate-90" viewBox="0 0 34 34">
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

        <div className="flex items-center gap-2.5 font-mono text-[11px]">
          <span className="text-[#c2a4ff] font-semibold tracking-wider">{activeLabel}</span>
          <span className="text-white/25">|</span>
          <span className="text-[#eae5ec]/80 w-8 text-right">{percent}%</span>
        </div>
      </motion.div>
    </>
  );
}
