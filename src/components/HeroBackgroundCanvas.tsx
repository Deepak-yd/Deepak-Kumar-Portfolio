import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useLoading } from '../context/LoadingProvider';

interface GalaxyData {
  version: number;
  // [r, theta, z, size, brightness, colorIndex, speedFactor, phase, isGiant]
  stars: [number, number, number, number, number, number, number, number, number][];
  // [r, theta, z, radiusNorm, alpha, tintIndex]
  nebula: [number, number, number, number, number, number][];
  // [r, theta, z, radiusNorm, alpha]
  dust: [number, number, number, number, number][];
  // [x, y, r, alpha, phase, speed, glint, depth]
  bgStars: [number, number, number, number, number, number, number, number][];
}

const DATA_URL = '/data/hero-galaxy.json';

// JWST-inspired astrophysical palette (warm golden core -> rose H-II -> violet -> electric sapphire)
const STAR_COLORS = [
  '255, 244, 214', // 0 warm champagne-white
  '253, 211, 128', // 1 golden amber bulge
  '255, 255, 255', // 2 pure starlight white
  '244, 148, 206', // 3 rose-magenta H-II nursery
  '196, 181, 253', // 4 luminous lavender-violet
  '125, 211, 252', // 5 electric ice-cyan
  '186, 230, 253', // 6 pale sky blue
  '203, 213, 225', // 7 cool silver halo
];

const NEBULA_SPRITE_COLORS: [string, string][] = [
  ['rgba(255, 232, 180, 0.92)', 'rgba(245, 158, 11, 0)'],  // 0 champagne-gold core
  ['rgba(244, 114, 182, 0.88)', 'rgba(192, 38, 211, 0)'],  // 1 rose-magenta H-II
  ['rgba(139, 92, 246, 0.88)', 'rgba(79, 70, 229, 0)'],    // 2 violet-indigo arm
  ['rgba(56, 189, 248, 0.9)', 'rgba(14, 165, 233, 0)'],    // 3 electric ice-cyan
];

function createGlowSprite(inner: string, outer: string, size = 128): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const gctx = c.getContext('2d');
  if (gctx) {
    const half = size * 0.5;
    const grad = gctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, inner);
    grad.addColorStop(0.32, inner.replace(/[\d.]+\)$/, '0.34)'));
    grad.addColorStop(0.68, inner.replace(/[\d.]+\)$/, '0.07)'));
    grad.addColorStop(1, outer);
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, size, size);
  }
  return c;
}

function createDustSprite(size = 128): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const gctx = c.getContext('2d');
  if (gctx) {
    const half = size * 0.5;
    const grad = gctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, 'rgba(5, 6, 9, 0.95)');
    grad.addColorStop(0.45, 'rgba(6, 7, 11, 0.55)');
    grad.addColorStop(1, 'rgba(7, 8, 10, 0)');
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, size, size);
  }
  return c;
}

function drawSixPointSpike(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  len: number,
  color: string,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = `rgba(${color}, ${alpha.toFixed(3)})`;
  ctx.lineWidth = 0.85;
  for (let k = 0; k < 3; k++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(-len, 0);
    ctx.lineTo(len, 0);
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Python-Simulated JWST-Style Spiral Galaxy & Gravitational-Lensing Accretion Canvas.
 * Layers:
 *   1. Multi-depth parallax starfield (140 stars + 4-point diffraction glints)
 *   2. Twin relativistic polar energy jets perpendicular to the galactic disk
 *   3. Additive nebula clouds (gold core, rose H-II nurseries, violet & cyan arms)
 *   4. Dark absorbing dust lanes along inner spiral arm edges for photographic depth
 *   5. Gravitational-lensing Einstein / photon ring behind `PORTFOLIO`
 *   6. 2,600 differential-rotation stars with interactive cursor gravity-well swirl
 *      and 6-point JWST diffraction spikes on 16 flagged supergiants
 *   7. Staggered twin shooting stars (ice-cyan & champagne-gold)
 */
export function HeroBackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { isLoading } = useLoading();
  const assembleStartRef = useRef<number | null>(isLoading ? null : performance.now());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!isLoading && assembleStartRef.current === null) {
      assembleStartRef.current = performance.now();
    }
  }, [isLoading]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cancelled = false;
    let inView = true;
    let data: GalaxyData | null = null;
    let rafId = 0;

    let w = 0;
    let h = 0;
    let dpr = 1;

    let pointerActive = false;
    let pointerPxX = -9999;
    let pointerPxY = -9999;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPX = 0;
    let smoothPY = 0;

    const nebulaSprites = NEBULA_SPRITE_COLORS.map(([inner, outer]) =>
      createGlowSprite(inner, outer, 128)
    );
    const dustSprite = createDustSprite(128);
    const coreSprite = createGlowSprite('rgba(255, 240, 200, 0.96)', 'rgba(244, 114, 182, 0)', 256);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      w = parent.clientWidth || window.innerWidth;
      h = parent.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawShootingStar = (
      timeSec: number,
      period: number,
      phaseOffset: number,
      startX: number,
      startY: number,
      dirX: number,
      dirY: number,
      tailLen: number,
      headColor: string,
      midColor: string,
      fadeColor: string
    ) => {
      const local = (((timeSec + phaseOffset) % period) + period) % period;
      const windowDur = period * 0.14;
      if (local >= windowDur) return;
      const p = local / windowDur;
      const travel = Math.min(w, h) * 0.72;
      const x0 = startX + dirX * p * travel;
      const y0 = startY + dirY * p * travel;
      const tx = x0 - dirX * tailLen;
      const ty = y0 - dirY * tailLen;
      const fade = Math.sin(p * Math.PI);

      const grad = ctx.createLinearGradient(x0, y0, tx, ty);
      grad.addColorStop(0, `rgba(${headColor}, ${(0.95 * fade).toFixed(3)})`);
      grad.addColorStop(0.32, `rgba(${midColor}, ${(0.48 * fade).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${fadeColor}, 0)`);

      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(tx, ty);
      ctx.stroke();

      ctx.fillStyle = `rgba(${headColor}, ${fade.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x0, y0, 1.8, 0, Math.PI * 2);
      ctx.fill();
    };

    const renderFrame = (timeSec: number) => {
      if (!data || !w || !h) return;

      const rawAssemble = shouldReduceMotion
        ? 1
        : assembleStartRef.current === null
          ? 0
          : Math.min(1, Math.max(0, (performance.now() - assembleStartRef.current) / 1750));
      const assembleEase = 1 - Math.pow(1 - rawAssemble, 3.1);
      const radialBurst = 1 + (1 - assembleEase) * 0.65;
      const assembleTwist = (1 - assembleEase) * 1.25;

      smoothPX += (pointerX - smoothPX) * 0.04;
      smoothPY += (pointerY - smoothPY) * 0.04;

      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, w, h);

      const isCompact = w < 768;
      const cx = w * 0.5 + smoothPX * (isCompact ? 0 : 24);
      const cy = h * (isCompact ? 0.36 : 0.43) + smoothPY * (isCompact ? 0 : 16);
      const galaxyScale = Math.min(w * (isCompact ? 0.72 : 0.58), h * (isCompact ? 0.56 : 0.74));

      const tiltPitch = 1.07 + smoothPY * 0.14;
      const cosPitch = Math.cos(tiltPitch);
      const sinPitch = Math.sin(tiltPitch);
      const rollZ = -0.27 + smoothPX * 0.08;
      const cosRoll = Math.cos(rollZ);
      const sinRoll = Math.sin(rollZ);
      const camDist = 3.2;

      const projectGalaxy = (r: number, theta: number, z: number): [number, number, number] => {
        const rr = r * radialBurst;
        const x0 = Math.cos(theta) * rr;
        const y0 = Math.sin(theta) * rr;
        const y1 = y0 * cosPitch - z * sinPitch;
        const z1 = y0 * sinPitch + z * cosPitch;
        const x2 = x0 * cosRoll - y1 * sinRoll;
        const y2 = x0 * sinRoll + y1 * cosRoll;
        const persp = camDist / Math.max(1.1, camDist + z1);
        return [cx + x2 * galaxyScale * persp, cy + y2 * galaxyScale * persp, persp];
      };

      // ---------------------------------------------------------------
      // 1. Multi-Depth Parallax Background Starfield
      // ---------------------------------------------------------------
      const bgStars = data.bgStars;
      const bgCount = isCompact ? Math.min(82, bgStars.length) : bgStars.length;
      for (let i = 0; i < bgCount; i++) {
        const s = bgStars[i];
        const depth = s[7];
        const sx = s[0] * w + smoothPX * (isCompact ? 0 : 18 * depth);
        const sy = s[1] * h + smoothPY * (isCompact ? 0 : 12 * depth);
        const twinkle = shouldReduceMotion ? 1 : 0.62 + 0.38 * Math.sin(timeSec * s[5] + s[4]);
        const alpha = s[3] * twinkle * (0.28 + 0.72 * assembleEase);

        ctx.fillStyle = `rgba(241, 245, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, s[2], 0, Math.PI * 2);
        ctx.fill();

        if (s[6] && alpha > 0.34) {
          const arm = s[2] * (3.5 + twinkle * 1.3);
          ctx.strokeStyle = `rgba(224, 242, 254, ${(alpha * 0.4).toFixed(3)})`;
          ctx.lineWidth = 0.65;
          ctx.beginPath();
          ctx.moveTo(sx - arm, sy);
          ctx.lineTo(sx + arm, sy);
          ctx.moveTo(sx, sy - arm);
          ctx.lineTo(sx, sy + arm);
          ctx.stroke();
        }
      }

      // ---------------------------------------------------------------
      // 2. Twin Relativistic Polar Energy Jets (Perpendicular to Disk)
      // ---------------------------------------------------------------
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.translate(cx, cy);
      ctx.rotate(rollZ);
      const jetPulse = shouldReduceMotion ? 1 : 0.85 + 0.15 * Math.sin(timeSec * 0.9);
      const jetLen = galaxyScale * (isCompact ? 0.56 : 0.68) * assembleEase * jetPulse;
      const jetWidth = galaxyScale * 0.055;
      for (const dir of [-1, 1]) {
        const jGrad = ctx.createLinearGradient(0, 0, 0, dir * jetLen);
        jGrad.addColorStop(0, `rgba(255, 232, 180, ${(0.16 * assembleEase).toFixed(3)})`);
        jGrad.addColorStop(0.28, `rgba(196, 181, 253, ${(0.095 * assembleEase).toFixed(3)})`);
        jGrad.addColorStop(0.7, `rgba(56, 189, 248, ${(0.035 * assembleEase).toFixed(3)})`);
        jGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = jGrad;
        ctx.beginPath();
        ctx.moveTo(-jetWidth * 0.25, 0);
        ctx.lineTo(jetWidth * 0.25, 0);
        ctx.lineTo(jetWidth * 1.45, dir * jetLen);
        ctx.lineTo(-jetWidth * 1.45, dir * jetLen);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // ---------------------------------------------------------------
      // 3. Additive JWST Nebula Gas Clouds (Gold / Rose H-II / Violet / Cyan)
      // ---------------------------------------------------------------
      ctx.globalCompositeOperation = 'lighter';
      const nebula = data.nebula;
      for (let i = 0; i < nebula.length; i++) {
        const k = nebula[i];
        const rot = k[1] + timeSec * 0.046 * (0.65 + 0.5 / (0.4 + k[0])) - assembleTwist * (1 - k[0] * 0.3);
        const [sx, sy, persp] = projectGalaxy(k[0], rot, k[2]);
        const drawR = k[3] * galaxyScale * persp * 1.42;
        const alpha = k[4] * (isCompact ? 1.15 : 1.38) * assembleEase;
        ctx.globalAlpha = Math.min(0.28, alpha);
        ctx.drawImage(nebulaSprites[k[5] % nebulaSprites.length], sx - drawR, sy - drawR, drawR * 2, drawR * 2);
      }

      // ---------------------------------------------------------------
      // 4. Dark Absorbing Dust Lanes (Inner Spiral Edge Contrast)
      // ---------------------------------------------------------------
      ctx.globalCompositeOperation = 'source-over';
      const dust = data.dust;
      for (let i = 0; i < dust.length; i++) {
        const d = dust[i];
        const rot = d[1] + timeSec * 0.046 * (0.65 + 0.5 / (0.4 + d[0])) - assembleTwist * (1 - d[0] * 0.3);
        const [sx, sy, persp] = projectGalaxy(d[0], rot, d[2]);
        const drawR = d[3] * galaxyScale * persp * 1.15;
        ctx.globalAlpha = d[4] * assembleEase;
        ctx.drawImage(dustSprite, sx - drawR, sy - drawR, drawR * 2, drawR * 2);
      }

      // ---------------------------------------------------------------
      // 5. Gravitational-Lensing Photon Ring & Core Glow Behind `PORTFOLIO`
      // ---------------------------------------------------------------
      ctx.globalCompositeOperation = 'lighter';
      const coreR = galaxyScale * (isCompact ? 0.44 : 0.5) * (0.72 + 0.28 * assembleEase);
      ctx.globalAlpha = 0.44 * assembleEase;
      ctx.drawImage(coreSprite, cx - coreR, cy - coreR, coreR * 2, coreR * 2);

      // Subtle bent Einstein / photon ring wrapping behind the center letters
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rollZ);
      const lensR = galaxyScale * (isCompact ? 0.16 : 0.155) * (0.78 + 0.22 * assembleEase);
      const lensGrad = ctx.createLinearGradient(-lensR, -lensR, lensR, lensR);
      lensGrad.addColorStop(0, `rgba(125, 211, 252, ${(0.28 * assembleEase).toFixed(3)})`);
      lensGrad.addColorStop(0.5, `rgba(255, 240, 200, ${(0.46 * assembleEase).toFixed(3)})`);
      lensGrad.addColorStop(1, `rgba(244, 114, 182, ${(0.26 * assembleEase).toFixed(3)})`);
      ctx.strokeStyle = lensGrad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, lensR, 0, Math.PI * 2);
      ctx.stroke();

      // Secondary outer golden lensing rim
      ctx.strokeStyle = `rgba(255, 244, 214, ${(0.12 * assembleEase).toFixed(3)})`;
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, lensR * 1.18, lensR * 0.96, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // ---------------------------------------------------------------
      // 6. 2,600 Spiral Stars + Cursor Gravity Well + 6-Point Supergiants
      // ---------------------------------------------------------------
      const stars = data.stars;
      const starCount = isCompact ? Math.min(1200, stars.length) : stars.length;
      const baseSpin = timeSec * 0.05;
      const wellR = 148;
      const wellR2 = wellR * wellR;
      const useWell = !isCompact && !shouldReduceMotion && pointerActive && rawAssemble > 0.7;

      for (let i = 0; i < starCount; i++) {
        const st = stars[i];
        const r = st[0];
        const theta = st[1] + baseSpin * st[6] - assembleTwist * (1.0 - r * 0.32);
        let [sx, sy, persp] = projectGalaxy(r, theta, st[2]);

        // Subtle gravitational-lensing swirl toward mouse pointer
        if (useWell) {
          const dx = pointerPxX - sx;
          const dy = pointerPxY - sy;
          const d2 = dx * dx + dy * dy;
          if (d2 < wellR2 && d2 > 9) {
            const dist = Math.sqrt(d2);
            const pull = (1 - dist / wellR) * 14;
            const nx = dx / dist;
            const ny = dy / dist;
            // Combine gentle inward pull + faint tangential swirl
            sx += (nx - ny * 0.45) * pull;
            sy += (ny + nx * 0.45) * pull;
          }
        }

        if (sx < -24 || sx > w + 24 || sy < -24 || sy > h + 24) continue;

        const twinkle = shouldReduceMotion ? 1 : 0.72 + 0.28 * Math.sin(timeSec * 1.4 + st[7]);
        const alpha = Math.min(1, st[4] * twinkle * (0.18 + 0.82 * assembleEase));
        const sz = Math.max(0.65, st[3] * persp * (isCompact ? 0.92 : 1.0));
        const col = STAR_COLORS[st[5] % STAR_COLORS.length];

        ctx.globalAlpha = alpha;
        ctx.fillStyle = `rgb(${col})`;
        if (st[8] === 1) {
          // Flagged supergiant with crisp 6-point JWST diffraction spikes
          ctx.beginPath();
          ctx.arc(sx, sy, sz * 0.9, 0, Math.PI * 2);
          ctx.fill();
          drawSixPointSpike(ctx, sx, sy, sz * (4.2 + twinkle * 1.6), col, alpha * 0.52);
        } else if (sz < 1.35) {
          ctx.fillRect(sx - sz * 0.5, sy - sz * 0.5, sz, sz);
        } else {
          ctx.beginPath();
          ctx.arc(sx, sy, sz * 0.62, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;

      // ---------------------------------------------------------------
      // 7. Twin Staggered Shooting Stars (Ice-Cyan & Champagne-Gold)
      // ---------------------------------------------------------------
      if (!shouldReduceMotion && rawAssemble > 0.85) {
        drawShootingStar(
          timeSec,
          8.6,
          0.5,
          w * 0.12,
          h * 0.08,
          0.93,
          0.36,
          isCompact ? 68 : 138,
          '255,255,255',
          '125,211,252',
          '196,181,253'
        );
        drawShootingStar(
          timeSec,
          11.4,
          5.2,
          w * 0.86,
          h * 0.12,
          -0.9,
          0.42,
          isCompact ? 58 : 118,
          '255,248,220',
          '253,211,128',
          '244,114,182'
        );
      }
    };

    const startTime = performance.now();
    const tick = (now: number) => {
      if (cancelled || !inView || document.hidden) {
        rafId = 0;
        return;
      }
      renderFrame((now - startTime) * 0.001);
      rafId = window.requestAnimationFrame(tick);
    };

    const ensureLoop = () => {
      if (shouldReduceMotion || cancelled || !data || !inView || document.hidden || rafId) return;
      rafId = window.requestAnimationFrame(tick);
    };

    const init = async () => {
      resize();
      try {
        const res = await fetch(DATA_URL);
        if (!res.ok) return;
        const json = (await res.json()) as GalaxyData;
        if (cancelled) return;
        data = json;
        renderFrame(0);
        setReady(true);
        ensureLoop();
      } catch {
        // Silent fallback
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointerActive = true;
      pointerPxX = e.clientX;
      pointerPxY = e.clientY;
      pointerX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointerY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    const onPointerLeave = () => {
      pointerActive = false;
      pointerX = 0;
      pointerY = 0;
    };

    const onVisibility = () => {
      if (document.hidden) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        ensureLoop();
      }
    };

    const onResize = () => {
      resize();
      if (data) renderFrame((performance.now() - startTime) * 0.001);
    };

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (!inView && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        } else if (inView) {
          ensureLoop();
        }
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    void init();

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`hero-bg-canvas ${ready ? 'is-ready' : ''}`}
    />
  );
}
