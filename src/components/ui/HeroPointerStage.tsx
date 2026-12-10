import { useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import React, { useEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

interface HeroStageRailProps {
  idPrefix: string;
  kicker: string;
  children: React.ReactNode;
  className?: string;
  spineGradient?: string;
  triggerKey?: string;
}

/**
 * Shared Hero-Linked Vertical Pointer Bus + Staggered List-Down Stage.
 * Matches the Coding Platforms animation: Hero Origin Hub -> Master Beam ->
 * Vertical Spine -> Colored Branch Pointers -> Cascading Card Items.
 */
export function HeroStageRail({
  idPrefix,
  kicker,
  children,
  className = '',
  spineGradient = 'linear-gradient(180deg, #22d3ee 0%, #c2a4ff 50%, #34d399 100%)',
  triggerKey = 'default',
}: HeroStageRailProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const root = railRef.current;
    if (!root || shouldReduceMotion) return;

    const ctx = gsap.context(() => {
      const origin = root.querySelector('.hps-origin');
      const beam = root.querySelector('.hps-master-beam');
      const tag = root.querySelector('.hps-master-tag');
      const spine = root.querySelector('.hps-spine');
      const nodes = gsap.utils.toArray<HTMLElement>('.hps-node', root);
      const branches = gsap.utils.toArray<HTMLElement>('.hps-branch', root);
      const tips = gsap.utils.toArray<HTMLElement>('.hps-tip', root);
      const cards = gsap.utils.toArray<HTMLElement>('.hps-card', root);

      const tl = gsap.timeline({
        scrollTrigger: {
          id: `${idPrefix}-hero-list`,
          trigger: root,
          start: 'top 86%',
          toggleActions: 'play none none reverse',
          invalidateOnRefresh: true,
        },
      });

      if (origin) {
        tl.fromTo(
          origin,
          { scale: 0.2, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.28, ease: 'back.out(1.7)' },
          0
        );
      }
      if (beam) {
        tl.fromTo(
          beam,
          { scaleX: 0, opacity: 0.2 },
          { scaleX: 1, opacity: 1, duration: 0.26, ease: 'power2.out' },
          0.06
        );
      }
      if (tag) {
        tl.fromTo(
          tag,
          { opacity: 0, x: -8 },
          { opacity: 1, x: 0, duration: 0.24, ease: 'power2.out' },
          0.08
        );
      }
      if (spine) {
        tl.fromTo(
          spine,
          { scaleY: 0, opacity: 0.25 },
          { scaleY: 1, opacity: 1, duration: 0.56, ease: 'power1.out' },
          0.12
        );
      }
      if (nodes.length) {
        tl.fromTo(
          nodes,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.22, stagger: 0.08, ease: 'back.out(1.8)' },
          0.14
        );
      }
      if (branches.length) {
        tl.fromTo(
          branches,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.24, stagger: 0.08, ease: 'power2.out' },
          0.16
        );
      }
      if (tips.length) {
        tl.fromTo(
          tips,
          { scale: 0 },
          { scale: 1, duration: 0.18, stagger: 0.08, ease: 'back.out(2)' },
          0.26
        );
      }
      if (cards.length) {
        tl.fromTo(
          cards,
          { opacity: 0, y: -16, x: -16, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            x: 0,
            scale: 1,
            duration: 0.36,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.18
        );
      }
    }, root);

    return () => ctx.revert();
  }, [idPrefix, shouldReduceMotion, triggerKey]);

  return (
    <div ref={railRef} className={`flex items-start w-full ${className}`}>
      {/* Desktop Left Origin Reticle & Master Beam coming from docked Hero */}
      <div
        aria-hidden="true"
        className="hidden lg:flex items-center shrink-0 pt-[26px]"
      >
        <div className="hps-origin relative flex h-6 w-6 items-center justify-center shrink-0">
          <span className="absolute inset-0 rounded-full border border-[#22d3ee]/70 animate-ping opacity-35" />
          <span className="relative h-2.5 w-2.5 rounded-full bg-gradient-to-br from-white to-[#22d3ee] shadow-[0_0_16px_rgba(34,211,238,0.9)]" />
          <span className="absolute -left-2 h-2 w-2 border-l-2 border-b-2 border-[#22d3ee] rotate-45" />
        </div>
        <div className="w-10 xl:w-14 flex flex-col gap-1 -ml-px">
          <span className="hps-master-tag font-mono text-[8.5px] font-bold tracking-[0.16em] uppercase text-[#67e8f9] whitespace-nowrap pl-1">
            {kicker}
          </span>
          <div
            className="hps-master-beam h-[2px] w-full origin-left"
            style={{
              background: 'linear-gradient(90deg, #22d3ee 0%, #c2a4ff 100%)',
              boxShadow: '0 0 12px rgba(34,211,238,0.65)',
            }}
          />
        </div>
      </div>

      {/* Vertical Telemetry Spine + Listed Rows */}
      <div className="relative flex-1 min-w-0 flex flex-col gap-3.5">
        <div
          aria-hidden="true"
          className="hps-spine hidden lg:block absolute left-0 top-[36px] bottom-[36px] w-[2px] origin-top"
          style={{
            background: spineGradient,
            boxShadow: '0 0 14px rgba(194, 164, 255, 0.4)',
          }}
        />
        {children}
      </div>
    </div>
  );
}

interface HeroStageRowProps {
  accent?: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Single row connected to the vertical telemetry spine via a glowing colored pointer arm.
 */
export function HeroStageRow({
  accent = '#22d3ee',
  children,
  className = '',
}: HeroStageRowProps) {
  return (
    <div className={`flex items-center w-full ${className}`}>
      <div aria-hidden="true" className="hidden lg:flex items-center w-7 xl:w-10 shrink-0">
        <span
          className="hps-node h-[9px] w-[9px] rounded-full border-2 bg-[#070b14] -ml-[3.5px] z-[2] shrink-0"
          style={{ borderColor: accent, boxShadow: `0 0 10px ${accent}` }}
        />
        <div
          className="hps-branch h-[2px] flex-1 origin-left"
          style={{
            background: `linear-gradient(90deg, #22d3ee, ${accent})`,
            boxShadow: `0 0 10px ${accent}66`,
          }}
        />
        <span
          className="hps-tip h-[7px] w-[7px] rounded-full -mr-[3.5px] z-[2] shrink-0"
          style={{ backgroundColor: accent, boxShadow: `0 0 10px ${accent}` }}
        />
      </div>

      <div className="hps-card flex-1 min-w-0">{children}</div>
    </div>
  );
}
