import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useLoading } from '../context/LoadingProvider';
import { setProgress } from './Loading';
import { setAllTimeline, setPortraitTimeline } from './utils/GsapScroll';

const STUDIO_PORTRAIT_SRC = '/images/deepak-hero-studio.png';

interface HeroCloudData {
  count: number;
  aspect: number;
  positions: number[];
  scatterPositions: number[];
  colors: number[];
  delays: number[];
}

/**
 * Editorial Studio Portrait Stage with crisp Python-computed 3D Pixel-Assemble Reveal:
 * Micro-pixels spiral in from 3D space (using `/data/hero-cloud-*.json`) and cross-fade
 * seamlessly into the razor-sharp `deepak-hero-studio.png` cutout when loading opens.
 */
const HeroPortraitStage = () => {
  const { isLoading, setLoading } = useLoading();
  const shouldReduceMotion = useReducedMotion();
  const [portraitReady, setPortraitReady] = useState(false);
  const [cloudDone, setCloudDone] = useState(false);
  const pixelCanvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [3, -3]), {
    stiffness: 150,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-4.5, 4.5]), {
    stiffness: 150,
    damping: 24,
  });
  const shiftX = useSpring(useTransform(pointerX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 130,
    damping: 24,
  });
  const shiftY = useSpring(useTransform(pointerY, [-0.5, 0.5], [-4, 4]), {
    stiffness: 130,
    damping: 24,
  });

  useEffect(() => {
    let cancelled = false;
    const progress = setProgress((val) => {
      if (!cancelled) setLoading(val);
    });

    const img = new Image();
    img.src = STUDIO_PORTRAIT_SRC;

    const finish = () => {
      if (cancelled) return;
      setPortraitReady(true);
      progress.loaded().then(() => {
        if (cancelled) return;
        setPortraitTimeline();
        setAllTimeline();
      });
    };

    img.onload = finish;
    img.onerror = () => {
      if (cancelled) return;
      progress.clear();
      setPortraitReady(true);
      setPortraitTimeline();
      setAllTimeline();
    };

    return () => {
      cancelled = true;
    };
  }, [setLoading]);

  useEffect(() => {
    if (shouldReduceMotion || window.matchMedia('(hover: none)').matches) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointerX.set(e.clientX / window.innerWidth - 0.5);
      pointerY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [shouldReduceMotion, pointerX, pointerY]);

  // Crisp 2D Retina 3D-vortex pixel-assemble burst driven by Python cloud data
  useEffect(() => {
    if (shouldReduceMotion) {
      setCloudDone(true);
      return;
    }
    if (isLoading || !portraitReady || cloudDone) return;

    const canvas = pixelCanvasRef.current;
    const imgEl = imgRef.current;
    if (!canvas || !imgEl) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cancelled = false;
    let rafId = 0;

    const isCompact = window.innerWidth < 768;
    const url = isCompact ? '/data/hero-cloud-mobile.json' : '/data/hero-cloud-desktop.json';
    const worldHeight = isCompact ? 4.9 : 6.2;
    const yShift = isCompact ? -0.3 : -0.45;

    const run = async () => {
      try {
        const res = await fetch(url);
        if (!res.ok) {
          if (!cancelled) setCloudDone(true);
          return;
        }
        const data = (await res.json()) as HeroCloudData;
        if (cancelled) return;

        const rect = imgEl.getBoundingClientRect();
        const boxW = Math.max(200, rect.width || window.innerWidth * 0.4);
        const boxH = Math.max(240, rect.height || window.innerHeight * 0.72);
        const worldWidth = worldHeight * data.aspect;

        // Extra canvas bleed so scattered vortex pixels fly freely from outside the portrait silhouette
        const padX = Math.round(boxW * 0.55);
        const padY = Math.round(boxH * 0.25);
        const cw = Math.round(boxW + padX * 2);
        const ch = Math.round(boxH + padY * 2);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.style.width = `${cw}px`;
        canvas.style.height = `${ch}px`;
        canvas.style.left = `${-padX}px`;
        canvas.style.top = `${-padY}px`;
        canvas.width = Math.floor(cw * dpr);
        canvas.height = Math.floor(ch * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // Precompute fillStyle strings once so hot loop runs at locked 60fps
        const count = data.count;
        const pos = data.positions;
        const scat = data.scatterPositions;
        const cols = data.colors;
        const delays = data.delays;
        const colorStyles = new Array<string>(count);
        for (let i = 0; i < count; i++) {
          const r = Math.round(cols[i * 3] * 255);
          const g = Math.round(cols[i * 3 + 1] * 255);
          const b = Math.round(cols[i * 3 + 2] * 255);
          colorStyles[i] = `rgb(${r},${g},${b})`;
        }

        const start = performance.now();
        const totalMs = 1350;
        const dotBase = isCompact ? 2.4 : 2.8;

        const frame = (now: number) => {
          if (cancelled) return;
          const elapsed = now - start;
          const raw = Math.min(1, elapsed / totalMs);
          ctx.clearRect(0, 0, cw, ch);

          // Fade cloud cleanly out over the final 35% as sharp portrait locks in
          const cloudAlpha = raw < 0.62 ? 1 : Math.max(0, 1 - (raw - 0.62) / 0.38);
          ctx.globalAlpha = cloudAlpha;

          for (let i = 0; i < count; i++) {
            const d = delays[i] * 0.72;
            const localT = Math.min(1, Math.max(0, (raw - d) / (1 - d * 0.85)));
            const ease = 1 - Math.pow(1 - localT, 3.4);

            const i3 = i * 3;
            const tx = pos[i3];
            const ty = pos[i3 + 1];
            const tz = pos[i3 + 2];

            const sx0 = scat[i3];
            const sy0 = scat[i3 + 1];
            const sz0 = scat[i3 + 2];

            // Subtle swirl angle decaying to 0 as pixels snap to exact portrait coordinates
            const swirl = (1 - ease) * 0.52;
            const cosS = Math.cos(swirl);
            const sinS = Math.sin(swirl);
            const mx = sx0 + (tx - sx0) * ease;
            const my = sy0 + (ty - sy0) * ease;
            const mz = sz0 + (tz - sz0) * ease;
            const rx = mx * cosS - mz * sinS;
            const rz = mx * sinS + mz * cosS;

            const persp = 4.6 / Math.max(1.2, 4.6 - rz * (1 - ease * 0.6));
            const nx = (rx * persp) / worldWidth;
            const ny = (my * persp - yShift) / worldHeight;

            const px = padX + (nx + 0.5) * boxW;
            const py = padY + (0.5 - ny) * boxH;
            const sz = Math.max(1.2, dotBase * (0.7 + 0.5 * (1 - ease)) * persp * 0.9);

            ctx.fillStyle = colorStyles[i];
            ctx.fillRect(px - sz * 0.5, py - sz * 0.5, sz, sz);
          }
          ctx.globalAlpha = 1;

          if (raw < 1) {
            rafId = window.requestAnimationFrame(frame);
          } else {
            ctx.clearRect(0, 0, cw, ch);
            setCloudDone(true);
          }
        };

        rafId = window.requestAnimationFrame(frame);
      } catch {
        if (!cancelled) setCloudDone(true);
      }
    };

    void run();

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isLoading, portraitReady, cloudDone, shouldReduceMotion]);

  const showImg = shouldReduceMotion || (portraitReady && !isLoading);

  return (
    <div className="character-container">
      <div className="character-model flex items-end justify-center">
        {/* Outer wrapper dedicated strictly to GSAP scroll glide & scale; inner handles pointer tilt */}
        <div
          style={{ perspective: 1200 }}
          className="portrait-3d-subject relative z-[12] flex items-end justify-center will-change-transform"
        >
          <motion.div
            style={
              shouldReduceMotion
                ? undefined
                : {
                    rotateX,
                    rotateY,
                    x: shiftX,
                    y: shiftY,
                    transformStyle: 'preserve-3d',
                  }
            }
            className="relative flex items-end justify-center"
          >
            {/* Sharp Python 3D Pixel-Assemble Canvas overlay (unmounts cleanly after locking in) */}
            {!cloudDone && (
              <canvas
                ref={pixelCanvasRef}
                aria-hidden="true"
                className="pointer-events-none absolute z-20"
              />
            )}

            <motion.img
              ref={imgRef}
              src={STUDIO_PORTRAIT_SRC}
              alt="Deepak Kumar — Software Developer"
              className="hero-portrait-img select-none object-contain"
              draggable={false}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 14 }}
              animate={showImg ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.96, y: 14 }}
              transition={{
                duration: 0.85,
                delay: shouldReduceMotion ? 0 : 0.42,
                ease: [0.16, 1, 0.3, 1],
              }}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default HeroPortraitStage;
