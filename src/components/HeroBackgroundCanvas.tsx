import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useLoading } from '../context/LoadingProvider';
import { useTheme } from '../context/ThemeProvider';

interface GalaxyData {
  version: number;
  stars: [number, number, number, number, number, number, number, number, number][];
  nebula: [number, number, number, number, number, number][];
  dust: [number, number, number, number, number][];
  bgStars: [number, number, number, number, number, number, number, number][];
}

const DATA_URL = '/data/hero-galaxy.json';

const STAR_COLORS = [
  '255, 244, 214',
  '253, 211, 128',
  '255, 255, 255',
  '244, 148, 206',
  '196, 181, 253',
  '125, 211, 252',
  '186, 230, 253',
  '203, 213, 225',
];

const NEBULA_SPRITE_COLORS: [string, string][] = [
  ['rgba(255, 232, 180, 0.92)', 'rgba(245, 158, 11, 0)'],
  ['rgba(244, 114, 182, 0.88)', 'rgba(192, 38, 211, 0)'],
  ['rgba(139, 92, 246, 0.88)', 'rgba(79, 70, 229, 0)'],
  ['rgba(56, 189, 248, 0.9)', 'rgba(14, 165, 233, 0)'],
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

export function HeroBackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { isLoading } = useLoading();
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;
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

    const renderDaylightStudio = (timeSec: number, assembleEase: number, isCompact: boolean) => {
      const mx = smoothPX * (isCompact ? 0 : 1);
      const my = smoothPY * (isCompact ? 0 : 1);
      const t = shouldReduceMotion ? 0 : timeSec;

      ctx.save();
      ctx.globalAlpha = assembleEase;
      for (let i = 0; i < 3; i++) {
        const sx = w * (0.08 + i * 0.28) + Math.sin(t * 0.18 + i * 1.9) * 32 + mx * 18;
        const beamW = w * (isCompact ? 0.34 : 0.2);
        const beamGrad = ctx.createLinearGradient(sx, 0, sx + w * 0.26, h * 0.92);
        const colors = [
          'rgba(56, 189, 248, 0.13)',
          'rgba(129, 140, 248, 0.12)',
          'rgba(251, 191, 36, 0.11)',
        ];
        beamGrad.addColorStop(0, colors[i]);
        beamGrad.addColorStop(0.55, colors[i].replace(/[\d.]+\)$/, '0.03)'));
        beamGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = beamGrad;
        ctx.beginPath();
        ctx.moveTo(sx, 0);
        ctx.lineTo(sx + beamW, 0);
        ctx.lineTo(sx + beamW + w * 0.24, h);
        ctx.lineTo(sx + w * 0.12, h);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      ctx.save();
      const horizonY = h * (isCompact ? 0.62 : 0.66) + my * 10;
      const vpX = w * 0.5 + mx * 26;
      ctx.globalAlpha = 0.26 * assembleEase;

      const rayCount = isCompact ? 10 : 18;
      for (let i = -rayCount; i <= rayCount; i++) {
        const spread = (i / rayCount) * w * 1.35;
        const g = ctx.createLinearGradient(vpX, horizonY, vpX + spread, h);
        g.addColorStop(0, 'rgba(37, 99, 235, 0)');
        g.addColorStop(0.35, 'rgba(79, 70, 229, 0.22)');
        g.addColorStop(1, 'rgba(37, 99, 235, 0.02)');
        ctx.strokeStyle = g;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(vpX, horizonY);
        ctx.lineTo(vpX + spread, h);
        ctx.stroke();
      }

      for (let r = 1; r <= 7; r++) {
        const frac = Math.pow(r / 7, 1.9);
        const ly = horizonY + (h - horizonY) * frac;
        ctx.strokeStyle = `rgba(37, 99, 235, ${(0.04 + 0.12 * Math.sin(frac * Math.PI)).toFixed(3)})`;
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(0, ly);
        ctx.lineTo(w, ly);
        ctx.stroke();
      }
      ctx.restore();

      const ribbons = [
        {
          yNorm: 0.42,
          amp: 0.095,
          freq: 1.55,
          speed: 0.48,
          phase: 0.2,
          thickness: 0.17,
          grad: ['rgba(14, 165, 233, 0.24)', 'rgba(99, 102, 241, 0.24)', 'rgba(168, 85, 247, 0.16)'],
          crest: 'rgba(14, 165, 233, 0.45)',
        },
        {
          yNorm: 0.5,
          amp: 0.085,
          freq: 1.9,
          speed: -0.38,
          phase: 1.8,
          thickness: 0.19,
          grad: ['rgba(99, 102, 241, 0.22)', 'rgba(236, 72, 153, 0.16)', 'rgba(245, 158, 11, 0.2)'],
          crest: 'rgba(99, 102, 241, 0.42)',
        },
        {
          yNorm: 0.34,
          amp: 0.075,
          freq: 2.25,
          speed: 0.32,
          phase: 3.4,
          thickness: 0.13,
          grad: ['rgba(56, 189, 248, 0.18)', 'rgba(52, 211, 153, 0.14)', 'rgba(129, 140, 248, 0.18)'],
          crest: 'rgba(56, 189, 248, 0.36)',
        },
        {
          yNorm: 0.6,
          amp: 0.07,
          freq: 1.4,
          speed: -0.28,
          phase: 5.0,
          thickness: 0.15,
          grad: ['rgba(251, 191, 36, 0.2)', 'rgba(244, 114, 182, 0.16)', 'rgba(59, 130, 246, 0.2)'],
          crest: 'rgba(244, 114, 182, 0.3)',
        },
      ];

      ctx.save();
      ctx.globalAlpha = assembleEase;
      const steps = isCompact ? 42 : 76;

      for (let ri = 0; ri < ribbons.length; ri++) {
        const rb = ribbons[ri];
        const baseY = h * rb.yNorm + my * (14 - ri * 3);
        const ampPx = h * rb.amp * (0.75 + 0.25 * assembleEase);
        const halfThick = h * rb.thickness * 0.5;

        const topPts: [number, number][] = [];
        const botPts: [number, number][] = [];

        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const x = u * w;
          const wave1 = Math.sin(u * Math.PI * rb.freq + t * rb.speed + rb.phase);
          const wave2 = Math.cos(u * Math.PI * (rb.freq * 1.6) - t * rb.speed * 0.7 + rb.phase) * 0.38;
          const distM = Math.abs(u - (0.5 + mx * 0.5));
          const ripple = Math.max(0, 1 - distM * 2.4) * my * 22;
          const centerY = baseY + (wave1 + wave2) * ampPx + ripple;
          const swell = halfThick * (0.62 + 0.38 * Math.sin(u * Math.PI + t * 0.4 + ri));
          topPts.push([x, centerY - swell]);
          botPts.push([x, centerY + swell]);
        }

        const rg = ctx.createLinearGradient(0, baseY - ampPx, w, baseY + ampPx);
        rg.addColorStop(0, rb.grad[0]);
        rg.addColorStop(0.5, rb.grad[1]);
        rg.addColorStop(1, rb.grad[2]);
        ctx.fillStyle = rg;

        ctx.beginPath();
        ctx.moveTo(topPts[0][0], topPts[0][1]);
        for (let s = 1; s <= steps; s++) {
          ctx.lineTo(topPts[s][0], topPts[s][1]);
        }
        for (let s = steps; s >= 0; s--) {
          ctx.lineTo(botPts[s][0], botPts[s][1]);
        }
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = rb.crest;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(topPts[0][0], topPts[0][1]);
        for (let s = 1; s <= steps; s++) {
          ctx.lineTo(topPts[s][0], topPts[s][1]);
        }
        ctx.stroke();
      }
      ctx.restore();

      const motes = isCompact ? 12 : 22;
      const moteColors = ['37, 99, 235', '109, 40, 217', '14, 165, 233', '217, 119, 6', '236, 72, 153'];
      ctx.save();
      for (let i = 0; i < motes; i++) {
        const seed = i * 13.7;
        const bx = ((Math.sin(seed * 1.3) * 0.5 + 0.5) * w + Math.sin(t * 0.25 + seed) * 28 + mx * (10 + (i % 4) * 5) + w) % w;
        const by = ((Math.cos(seed * 1.7) * 0.5 + 0.5) * h * 0.85 + Math.cos(t * 0.22 + seed) * 20 + my * 8 + h) % h;
        const rad = 4 + (i % 5) * 4.2;
        const col = moteColors[i % moteColors.length];
        const pulse = shouldReduceMotion ? 1 : 0.72 + 0.28 * Math.sin(t * 1.1 + seed);
        const mg = ctx.createRadialGradient(bx, by, 0, bx, by, rad);
        mg.addColorStop(0, `rgba(${col}, ${(0.22 * pulse * assembleEase).toFixed(3)})`);
        mg.addColorStop(0.55, `rgba(${col}, ${(0.09 * pulse * assembleEase).toFixed(3)})`);
        mg.addColorStop(1, `rgba(${col}, 0)`);
        ctx.fillStyle = mg;
        ctx.beginPath();
        ctx.arc(bx, by, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const renderFrame = (timeSec: number) => {
      if (!w || !h) return;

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

      if (themeRef.current === 'light') {
        renderDaylightStudio(timeSec, assembleEase, isCompact);
        return;
      }

      if (!data) return;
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

      ctx.globalCompositeOperation = 'lighter';
      const coreR = galaxyScale * (isCompact ? 0.44 : 0.5) * (0.72 + 0.28 * assembleEase);
      ctx.globalAlpha = 0.44 * assembleEase;
      ctx.drawImage(coreSprite, cx - coreR, cy - coreR, coreR * 2, coreR * 2);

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

      ctx.strokeStyle = `rgba(255, 244, 214, ${(0.12 * assembleEase).toFixed(3)})`;
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, lensR * 1.18, lensR * 0.96, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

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

        if (useWell) {
          const dx = pointerPxX - sx;
          const dy = pointerPxY - sy;
          const d2 = dx * dx + dy * dy;
          if (d2 < wellR2 && d2 > 9) {
            const dist = Math.sqrt(d2);
            const pull = (1 - dist / wellR) * 14;
            const nx = dx / dist;
            const ny = dy / dist;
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
      if (data || themeRef.current === 'light') renderFrame((performance.now() - startTime) * 0.001);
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
