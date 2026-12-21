import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { useEffect } from 'react';
import { useLoading } from '../context/LoadingProvider';
import { BrandIcon, getBrandMeta } from './BrandIcon';

interface FloatTileItem {
  id: string;
  tag: string;
  side: -1 | 1;
  desktopPos: string;
  tabletShow?: boolean;
  mobileShow?: boolean;
  depth: number;
  tilt: number; // resting Z angle for dynamic zero-gravity feel
  scatterX: number;
  scatterY: number;
  scatterZ: number;
  floatY: number;
  floatX: number;
  duration: number;
}

const FLOAT_TILES: FloatTileItem[] = [
  // Left Flank (5 floating frosted-glass tech tiles)
  {
    id: 'java',
    tag: 'JAVA',
    side: -1,
    desktopPos: 'left-[3.5%] sm:left-[5%] lg:left-[6.5%] top-[16%] sm:top-[18%] lg:top-[20%]',
    tabletShow: true,
    mobileShow: true,
    depth: 1.0,
    tilt: -6,
    scatterX: -260,
    scatterY: -140,
    scatterZ: -440,
    floatY: -16,
    floatX: 8,
    duration: 4.1,
  },
  {
    id: 'spring boot',
    tag: 'SPRING',
    side: -1,
    desktopPos: 'left-[13%] lg:left-[15.5%] top-[40%] lg:top-[43%]',
    tabletShow: true,
    mobileShow: false,
    depth: 1.38,
    tilt: 5,
    scatterX: -320,
    scatterY: 30,
    scatterZ: -520,
    floatY: 18,
    floatX: -7,
    duration: 4.9,
  },
  {
    id: 'react.js',
    tag: 'REACT',
    side: -1,
    desktopPos: 'left-[6%] sm:left-[7%] lg:left-[6%] top-[53%] sm:top-[59%] lg:top-[62%]',
    tabletShow: true,
    mobileShow: true,
    depth: 0.92,
    tilt: -4,
    scatterX: -250,
    scatterY: 170,
    scatterZ: -390,
    floatY: -14,
    floatX: 9,
    duration: 4.4,
  },
  {
    id: 'typescript',
    tag: 'TS',
    side: -1,
    desktopPos: 'left-[21.5%] lg:left-[22%] top-[14%] lg:top-[16%]',
    tabletShow: false,
    mobileShow: false,
    depth: 0.74,
    tilt: 7,
    scatterX: -200,
    scatterY: -190,
    scatterZ: -460,
    floatY: 15,
    floatX: -6,
    duration: 5.2,
  },
  {
    id: 'postgresql',
    tag: 'PGSQL',
    side: -1,
    desktopPos: 'left-[20%] lg:left-[21.5%] top-[64%] lg:top-[65%]',
    tabletShow: false,
    mobileShow: false,
    depth: 1.18,
    tilt: -5,
    scatterX: -290,
    scatterY: 200,
    scatterZ: -490,
    floatY: 16,
    floatX: 6,
    duration: 4.6,
  },

  // Right Flank (5 floating frosted-glass tech tiles)
  {
    id: 'python',
    tag: 'PYTHON',
    side: 1,
    desktopPos: 'right-[3.5%] sm:right-[5%] lg:right-[6.5%] top-[16%] sm:top-[18%] lg:top-[20%]',
    tabletShow: true,
    mobileShow: true,
    depth: 1.06,
    tilt: 6,
    scatterX: 260,
    scatterY: -140,
    scatterZ: -440,
    floatY: 16,
    floatX: -8,
    duration: 4.3,
  },
  {
    id: 'aws',
    tag: 'AWS',
    side: 1,
    desktopPos: 'right-[13%] lg:right-[15.5%] top-[40%] lg:top-[43%]',
    tabletShow: true,
    mobileShow: true,
    depth: 1.34,
    tilt: -5,
    scatterX: 320,
    scatterY: 30,
    scatterZ: -520,
    floatY: -18,
    floatX: 7,
    duration: 4.8,
  },
  {
    id: 'docker',
    tag: 'DOCKER',
    side: 1,
    desktopPos: 'right-[6%] sm:right-[7%] lg:right-[6%] top-[53%] sm:top-[59%] lg:top-[62%]',
    tabletShow: true,
    mobileShow: false,
    depth: 0.94,
    tilt: 4,
    scatterX: 250,
    scatterY: 170,
    scatterZ: -390,
    floatY: 15,
    floatX: -9,
    duration: 4.5,
  },
  {
    id: 'c++',
    tag: 'C++',
    side: 1,
    desktopPos: 'right-[21.5%] lg:right-[22%] top-[14%] lg:top-[16%]',
    tabletShow: false,
    mobileShow: false,
    depth: 0.76,
    tilt: -7,
    scatterX: 200,
    scatterY: -190,
    scatterZ: -460,
    floatY: -15,
    floatX: 6,
    duration: 5.3,
  },
  {
    id: 'linux',
    tag: 'LINUX',
    side: 1,
    desktopPos: 'right-[20%] lg:right-[21.5%] top-[64%] lg:top-[65%]',
    tabletShow: false,
    mobileShow: false,
    depth: 1.2,
    tilt: 5,
    scatterX: 290,
    scatterY: 200,
    scatterZ: -490,
    floatY: -16,
    floatX: -6,
    duration: 4.7,
  },
];

const ASSEMBLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function FloatingTechTile({
  item,
  index,
  assembled,
  shouldReduceMotion,
  smoothX,
  smoothY,
}: {
  item: FloatTileItem;
  index: number;
  assembled: boolean;
  shouldReduceMotion: boolean;
  smoothX: ReturnType<typeof useSpring>;
  smoothY: ReturnType<typeof useSpring>;
}) {
  const meta = getBrandMeta(item.id);
  const px = useTransform(smoothX, [-0.5, 0.5], [-18 * item.depth, 18 * item.depth]);
  const py = useTransform(smoothY, [-0.5, 0.5], [-12 * item.depth, 12 * item.depth]);

  const visibilityCls = item.mobileShow
    ? 'flex'
    : item.tabletShow
      ? 'hidden sm:flex'
      : 'hidden lg:flex';

  return (
    <motion.div
      style={
        shouldReduceMotion
          ? undefined
          : {
              x: px,
              y: py,
              transformStyle: 'preserve-3d',
            }
      }
      className={`hero-orbit-slot ${visibilityCls} ${item.desktopPos}`}
    >
      <motion.div
        initial={
          shouldReduceMotion
            ? false
            : {
                opacity: 0,
                x: item.scatterX,
                y: item.scatterY,
                z: item.scatterZ,
                rotateY: item.side * 120,
                rotateX: index % 2 === 0 ? 38 : -38,
                rotateZ: item.tilt * 3,
                scale: 0.25,
              }
        }
        animate={
          assembled
            ? {
                opacity: 1,
                x: 0,
                y: 0,
                z: 0,
                rotateY: 0,
                rotateX: 0,
                rotateZ: item.tilt,
                scale: 1,
              }
            : {
                opacity: 0,
                x: item.scatterX,
                y: item.scatterY,
                z: item.scatterZ,
                rotateY: item.side * 120,
                rotateX: index % 2 === 0 ? 38 : -38,
                rotateZ: item.tilt * 3,
                scale: 0.25,
              }
        }
        transition={{
          duration: 1.05,
          delay: 0.14 + (index % 5) * 0.08 + (item.side > 0 ? 0.04 : 0),
          ease: ASSEMBLE_EASE,
        }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <motion.div
          animate={
            !shouldReduceMotion && assembled
              ? {
                  y: [0, item.floatY, 0, -item.floatY * 0.65, 0],
                  x: [0, item.floatX, 0, -item.floatX * 0.6, 0],
                  rotateZ: [0, item.side * 4, 0, -item.side * 3, 0],
                  rotateY: [0, item.side * 16, 0, -item.side * 12, 0],
                  rotateX: [0, index % 2 === 0 ? 10 : -10, 0, index % 2 === 0 ? -8 : 8, 0],
                }
              : undefined
          }
          transition={{
            duration: item.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.25 + index * 0.18,
          }}
          whileHover={
            shouldReduceMotion
              ? undefined
              : {
                  scale: 1.15,
                  rotateZ: 0,
                  rotateY: 0,
                  rotateX: 0,
                }
          }
          className="hero-float-tile group relative flex h-[54px] w-[54px] sm:h-[62px] sm:w-[62px] lg:h-[68px] lg:w-[68px] flex-col items-center justify-center gap-1 rounded-2xl"
          style={{
            boxShadow: `inset 0 1px 0 rgba(255,255,255,0.22), 0 18px 36px -14px rgba(0,0,0,0.9), 0 0 26px -10px ${meta.color}55`,
          }}
        >
          {/* Corner micro-accent dot */}
          <span
            aria-hidden="true"
            className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full opacity-80"
            style={{ backgroundColor: meta.color, boxShadow: `0 0 8px ${meta.color}` }}
          />
          {/* Subtle corner hairline bracket */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1.5 top-1.5 h-1.5 w-1.5 border-l border-t border-white/35"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1.5 right-1.5 h-1.5 w-1.5 border-b border-r border-white/35"
          />

          <BrandIcon name={item.id} className="relative z-10 h-5 w-5 sm:h-6 sm:w-6 lg:h-[26px] lg:w-[26px]" />
          <span className="font-mono text-[8px] sm:text-[8.5px] font-semibold tracking-[0.14em] text-zinc-300/90 group-hover:text-white">
            {item.tag}
          </span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/**
 * 3D Zero-Gravity Floating Frosted-Glass Tech Tiles assembling from deep 3D space
 * around Deepak's portrait when the loading screen opens.
 */
export function HeroLogoOrbit() {
  const { isLoading } = useLoading();
  const shouldReduceMotion = Boolean(useReducedMotion());
  const assembled = !isLoading || shouldReduceMotion;

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 100, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 100, damping: 22 });

  useEffect(() => {
    if (shouldReduceMotion || window.matchMedia('(hover: none)').matches) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointerX.set(e.clientX / Math.max(1, window.innerWidth) - 0.5);
      pointerY.set(e.clientY / Math.max(1, window.innerHeight) - 0.5);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [shouldReduceMotion, pointerX, pointerY]);

  return (
    <div className="hero-logo-orbit" aria-hidden="true" style={{ perspective: 1100 }}>
      {FLOAT_TILES.map((item, idx) => (
        <FloatingTechTile
          key={item.id}
          item={item}
          index={idx}
          assembled={assembled}
          shouldReduceMotion={shouldReduceMotion}
          smoothX={smoothX}
          smoothY={smoothY}
        />
      ))}
    </div>
  );
}
