import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeProvider';

interface StarNode {
  x: number;
  y: number;
  r: number;
  alpha: number;
  speed: number;
  phase: number;
}

export function SpaceBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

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

    const count = w < 640 ? 32 : 64;
    const stars: StarNode[] = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.6 + Math.random() * 0.9,
      alpha: 0.1 + Math.random() * 0.22,
      speed: 0.008 + Math.random() * 0.012,
      phase: Math.random() * Math.PI * 2,
    }));

    let rafId = 0;
    let frame = 0;

    const renderFrame = () => {
      frame += 1;
      const scrollY = window.scrollY || 0;
      ctx.clearRect(0, 0, w, h);

      ctx.fillStyle = themeRef.current === 'light' ? '#64748b' : '#e4e4e7';
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const py = ((s.y - scrollY * 0.06) % h + h) % h;
        const twinkle = shouldReduceMotion ? 1 : 0.65 + 0.35 * Math.sin(frame * s.speed + s.phase);
        ctx.globalAlpha = s.alpha * twinkle;
        ctx.beginPath();
        ctx.arc(s.x, py, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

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
      className="pointer-events-none fixed inset-0 z-[1] opacity-80"
    />
  );
}
