import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';

interface StarNode {
  x: number;
  y: number;
  r: number;
  depth: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
  color: string;
}

/**
 * Ambient 60FPS Deep-Space Starfield & Orbital Telemetry Backdrop for the post-Hero portfolio stage.
 */
export function SpaceBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const palette = ['#e2e8f0', '#67e8f9', '#818cf8', '#34d399', '#fbbf24'];
    let w = window.innerWidth;
    let h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = w < 640 ? 64 : 120;
    const stars: StarNode[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.7 + Math.random() * 1.6,
      depth: 0.15 + Math.random() * 0.65,
      alpha: 0.25 + Math.random() * 0.55,
      twinkleSpeed: 0.012 + Math.random() * 0.02,
      phase: Math.random() * Math.PI * 2,
      color: palette[i % palette.length],
    }));

    let rafId = 0;
    let frame = 0;
    const renderFrame = () => {
      frame += 1;
      const scrollY = window.scrollY || 0;
      const inStage = scrollY > h * 0.85;

      ctx.clearRect(0, 0, w, h);
      if (!inStage) {
        if (!shouldReduceMotion) rafId = window.requestAnimationFrame(renderFrame);
        return;
      }

      // Faint orbital telemetry radar rings in deep space
      ctx.save();
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.045)';
      ctx.lineWidth = 1;
      const driftY = (scrollY * 0.06) % (h * 0.4);
      ctx.beginPath();
      ctx.arc(w * 0.86, h * 0.28 - driftY * 0.2, Math.min(w, h) * 0.34, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(129, 140, 248, 0.04)';
      ctx.beginPath();
      ctx.arc(w * 0.14, h * 0.74 - driftY * 0.15, Math.min(w, h) * 0.28, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const py = ((s.y - scrollY * 0.12 * s.depth) % h + h) % h;
        const twinkle = shouldReduceMotion
          ? 1
          : 0.55 + 0.45 * Math.sin(frame * s.twinkleSpeed + s.phase);
        ctx.globalAlpha = s.alpha * twinkle;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, py, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.restore();

      if (!shouldReduceMotion && !document.hidden) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    if (shouldReduceMotion) {
      renderFrame();
    } else {
      rafId = window.requestAnimationFrame(renderFrame);
    }

    const onScroll = () => {
      if (shouldReduceMotion) renderFrame();
    };
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
    };
  }, [shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] opacity-90"
    />
  );
}
