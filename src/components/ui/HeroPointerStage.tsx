import { useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import React, { useEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

export type StageMotionMode =
  | 'orbital'
  | 'rise3d'
  | 'cascade'
  | 'deck'
  | 'zoomburst'
  | 'flip3d'
  | 'converge';

interface HeroStageRailProps {
  idPrefix: string;
  kicker: string;
  children: React.ReactNode;
  className?: string;
  spineGradient?: string;
  triggerKey?: string;
  motionMode?: StageMotionMode;
}

function getCardMotionKeyframes(mode: StageMotionMode, idx: number, isDesktop: boolean) {
  switch (mode) {
    case 'rise3d':
      return {
        from: {
          opacity: 0.35,
          x: 0,
          y: 64,
          rotateX: 22,
          rotateY: 0,
          rotateZ: 0,
          scale: 0.88,
          transformOrigin: 'center bottom',
        },
        plateau: { y: 0, x: 0, scale: 1 },
        exit: {
          opacity: 0.48,
          x: 0,
          y: -26,
          rotateX: -14,
          rotateY: 0,
          rotateZ: 0,
          scale: 0.92,
        },
      };
    case 'cascade': {
      const fromTop = idx % 2 === 0;
      return {
        from: {
          opacity: 0.35,
          x: 0,
          y: fromTop ? -44 : 48,
          rotateX: fromTop ? -22 : 22,
          rotateY: fromTop ? 8 : -8,
          rotateZ: 0,
          scale: 0.9,
          transformOrigin: fromTop ? 'center top' : 'center bottom',
        },
        plateau: { y: 0, x: 0, scale: 1 },
        exit: {
          opacity: 0.5,
          x: 0,
          y: -18,
          rotateX: -10,
          rotateY: 0,
          rotateZ: 0,
          scale: 0.94,
        },
      };
    }
    case 'deck':
      return {
        from: {
          opacity: 0.38,
          x: 0,
          y: 82,
          rotateX: 16,
          rotateY: 0,
          rotateZ: 0,
          scale: 0.86,
          transformOrigin: 'center bottom',
        },
        plateau: { y: 0, x: 0, scale: 1 },
        exit: {
          opacity: 0.52,
          x: 0,
          y: -22,
          rotateX: -8,
          rotateY: 0,
          rotateZ: 0,
          scale: 0.92,
        },
      };
    case 'zoomburst':
      return {
        from: {
          opacity: 0.3,
          x: 0,
          y: 28,
          rotateX: 12,
          rotateY: 0,
          rotateZ: 0,
          scale: 0.72,
          transformOrigin: 'center center',
        },
        plateau: { y: 0, x: 0, scale: 1 },
        exit: {
          opacity: 0.5,
          x: 0,
          y: -14,
          rotateX: -8,
          rotateY: 0,
          rotateZ: 0,
          scale: 0.9,
        },
      };
    case 'flip3d':
      return {
        from: {
          opacity: 0.35,
          x: 0,
          y: 36,
          rotateX: isDesktop ? 14 : 16,
          rotateY: isDesktop ? (idx % 2 === 0 ? -36 : 36) : idx % 2 === 0 ? -16 : 16,
          rotateZ: 0,
          scale: isDesktop ? 0.88 : 0.91,
          transformOrigin: 'center center',
        },
        plateau: { y: 0, x: 0, scale: 1 },
        exit: {
          opacity: 0.5,
          x: 0,
          y: -16,
          rotateX: -12,
          rotateY: 0,
          rotateZ: 0,
          scale: 0.94,
        },
      };
    case 'converge':
      return {
        from: {
          opacity: 0.35,
          x: 0,
          y: 52,
          rotateX: 14,
          rotateY: 0,
          rotateZ: 0,
          scale: 0.88,
          transformOrigin: 'center bottom',
        },
        plateau: { y: 0, x: 0, scale: 1 },
        exit: {
          opacity: 0.65,
          x: 0,
          y: -10,
          rotateX: 0,
          rotateY: 0,
          rotateZ: 0,
          scale: 0.96,
        },
      };
    default:
      return {
        from: {
          opacity: 0.42,
          x: isDesktop ? -32 : 0,
          y: 34,
          rotateZ: isDesktop ? 6 : 0,
          rotateY: isDesktop ? -10 : 0,
          rotateX: 8,
          scale: 0.9,
          transformOrigin: isDesktop ? '-180px 50%' : 'center bottom',
        },
        plateau: { x: isDesktop ? 4 : 0, y: 0, scale: 1 },
        exit: {
          opacity: 0.48,
          x: isDesktop ? -26 : 0,
          y: -14,
          rotateZ: isDesktop ? -5 : 0,
          rotateY: isDesktop ? -8 : 0,
          rotateX: 0,
          scale: 0.93,
        },
      };
  }
}

/**
 * Hero-Linked Telemetry Pointer Bus with Multi-Directional 3D Choreography
 * (`rise3d`, `cascade`, `deck`, `zoomburst`, `flip3d`, `converge`, `orbital`).
 */
export function HeroStageRail({
  idPrefix,
  kicker,
  children,
  className = '',
  spineGradient = 'linear-gradient(180deg, #22d3ee 0%, #c2a4ff 50%, #34d399 100%)',
  triggerKey = 'default',
  motionMode = 'rise3d',
}: HeroStageRailProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const root = railRef.current;
    if (!root || shouldReduceMotion) return;

    const isDesktop = window.innerWidth >= 1025;

    const ctx = gsap.context(() => {
      const origin = root.querySelector('.hps-origin');
      const beam = root.querySelector('.hps-master-beam');
      const tag = root.querySelector('.hps-master-tag');
      const spine = root.querySelector('.hps-spine');
      const rows = gsap.utils.toArray<HTMLElement>('.hps-row', root);

      // 1. Hero Origin Hub + Master Pointer Beam draw gracefully as section enters
      const headTl = gsap.timeline({
        scrollTrigger: {
          id: `${idPrefix}-hero-head`,
          trigger: root,
          start: 'top 96%',
          end: 'top 66%',
          scrub: 0.2,
          invalidateOnRefresh: true,
        },
      });

      if (origin) {
        headTl.fromTo(
          origin,
          { scale: 0.25, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.7)' },
          0
        );
      }
      if (beam) {
        headTl.fromTo(
          beam,
          { scaleX: 0, opacity: 0.2 },
          { scaleX: 1, opacity: 1, duration: 0.55, ease: 'power2.out' },
          0.18
        );
      }
      if (tag) {
        headTl.fromTo(
          tag,
          { opacity: 0, x: -8 },
          { opacity: 1, x: 0, duration: 0.45, ease: 'power2.out' },
          0.22
        );
      }

      // 2. Vertical distribution spine draws down smoothly in sync with scroll travel
      if (spine) {
        gsap.fromTo(
          spine,
          { scaleY: 0, opacity: 0.35 },
          {
            scaleY: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              id: `${idPrefix}-hero-spine`,
              trigger: root,
              start: 'top 88%',
              end: 'bottom 76%',
              scrub: 0.2,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      // 3. Each branch pointer + card orbits smoothly around Hero star on scroll:
      // Generous orbital swing-in (top 98% -> top 62%) -> reading lock (top 62% -> 28%) -> upper orbit revolve
      rows.forEach((row, idx) => {
        const node = row.querySelector('.hps-node');
        const branch = row.querySelector('.hps-branch');
        const tip = row.querySelector('.hps-tip');
        const card = row.querySelector('.hps-card');

        const rowTl = gsap.timeline({
          scrollTrigger: {
            id: `${idPrefix}-hero-row-${idx}`,
            trigger: row,
            start: 'top 98%',
            end: 'top 6%',
            scrub: 0.22,
            invalidateOnRefresh: true,
          },
        });

        // Entry orbital swing (0.00 -> 0.36 = top 98% -> top 62%)
        if (node) {
          rowTl.fromTo(
            node,
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.16, ease: 'back.out(1.6)' },
            0
          );
        }
        if (branch) {
          rowTl.fromTo(
            branch,
            { scaleX: 0, opacity: 0.25 },
            { scaleX: 1, opacity: 1, duration: 0.2, ease: 'sine.out' },
            0.06
          );
        }
        if (tip) {
          rowTl.fromTo(
            tip,
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.14, ease: 'back.out(1.8)' },
            0.2
          );
        }
        if (card) {
          const motionSpec = getCardMotionKeyframes(motionMode, idx, isDesktop);
          rowTl
            .fromTo(
              card,
              motionSpec.from,
              {
                opacity: 1,
                x: 0,
                y: 0,
                rotateX: 0,
                rotateY: 0,
                rotateZ: 0,
                scale: 1,
                duration: isDesktop ? 0.28 : 0.2,
                ease: motionMode === 'zoomburst' ? 'back.out(1.35)' : 'sine.out',
                transformPerspective: isDesktop ? 1100 : 880,
              },
              0.02
            )
            // Generous focused reading plateau so all cards are crystal visible before exit
            .to(
              card,
              {
                ...motionSpec.plateau,
                duration: isDesktop ? 0.48 : 0.62,
                ease: 'sine.inOut',
              },
              isDesktop ? 0.3 : 0.22
            )
            // Distinct 3D depth/vertical exit near viewport top
            .to(
              card,
              {
                ...motionSpec.exit,
                duration: isDesktop ? 0.22 : 0.16,
                ease: 'sine.in',
                transformPerspective: isDesktop ? 1100 : 880,
                immediateRender: false,
              },
              isDesktop ? 0.78 : 0.84
            );
        }
      });
    }, root);

    return () => ctx.revert();
  }, [idPrefix, motionMode, shouldReduceMotion, triggerKey]);

  return (
    <div ref={railRef} className={`flex flex-col lg:flex-row items-stretch lg:items-start w-full ${className}`}>
      {/* Mobile Compact Header Node above Spine */}
      <div aria-hidden="true" className="flex lg:hidden items-center gap-2 mb-2 pl-0.5">
        <div className="hps-origin relative flex h-4 w-4 items-center justify-center shrink-0">
          <span className="h-2 w-2 rounded-full bg-[#22d3ee] shadow-[0_0_10px_rgba(34,211,238,0.9)]" />
        </div>
        <div className="hps-master-beam h-[2px] w-6 origin-left bg-gradient-to-r from-[#22d3ee] to-[#c2a4ff]" />
        <span className="hps-master-tag font-mono text-[9.5px] font-bold tracking-[0.16em] uppercase text-[#67e8f9]">
          {kicker}
        </span>
      </div>

      {/* Desktop Left Solar Origin Hub & Master Orbit Beam coming from docked Hero */}
      <div
        aria-hidden="true"
        className="hidden lg:flex items-center shrink-0 pt-[26px]"
      >
        <div className="hps-origin relative flex h-7 w-7 items-center justify-center shrink-0">
          <span className="absolute inset-0 rounded-full border border-dashed border-[#22d3ee]/65 animate-spin" style={{ animationDuration: '12s' }} />
          <span className="absolute inset-1 rounded-full border border-[#c2a4ff]/65 animate-spin" style={{ animationDuration: '7s', animationDirection: 'reverse' }} />
          <span className="relative h-2.5 w-2.5 rounded-full bg-gradient-to-br from-white via-[#67e8f9] to-[#c2a4ff] shadow-[0_0_16px_rgba(34,211,238,0.95)]" />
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

      {/* Vertical Telemetry Spine + Listed Rows (Desktop & Mobile) */}
      <div className="relative flex-1 min-w-0 flex flex-col gap-3 sm:gap-3.5 pl-1.5 sm:pl-2 lg:pl-0">
        <div
          aria-hidden="true"
          className="hps-spine absolute left-1.5 sm:left-2 lg:left-0 top-[24px] lg:top-[36px] bottom-[24px] lg:bottom-[36px] w-[2px] origin-top"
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
    <div className={`hps-row flex items-center w-full ${className}`}>
      <div aria-hidden="true" className="flex items-center w-3 sm:w-5 lg:w-7 xl:w-10 shrink-0">
        <span
          className="hps-node relative flex items-center justify-center h-[10px] w-[10px] lg:h-[13px] lg:w-[13px] rounded-full border bg-[#070b14] -ml-[4px] lg:-ml-[5.5px] z-[2] shrink-0"
          style={{ borderColor: accent, boxShadow: `0 0 12px ${accent}` }}
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: accent }}
          />
        </span>
        <div
          className="hps-branch h-[2px] flex-1 origin-left"
          style={{
            background: `linear-gradient(90deg, #22d3ee, ${accent})`,
            boxShadow: `0 0 10px ${accent}66`,
          }}
        />
        <span
          className="hps-tip h-[5px] w-[5px] lg:h-[7px] lg:w-[7px] rounded-full -mr-[2.5px] lg:-mr-[3.5px] z-[2] shrink-0"
          style={{ backgroundColor: accent, boxShadow: `0 0 10px ${accent}` }}
        />
      </div>

      <div className="hps-card flex-1 min-w-0 will-change-transform">{children}</div>
    </div>
  );
}
