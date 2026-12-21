import { useEffect, useRef } from 'react';
import './styles/Cursor.css';

type SectionMode =
  | 'hero'
  | 'about'
  | 'craft'
  | 'work'
  | 'career'
  | 'leadership'
  | 'skills'
  | 'arcade'
  | 'certs'
  | 'contact';

type TargetMode = 'idle' | 'link' | 'button' | 'input' | 'project' | 'tile' | 'icons' | 'hide';

const TRAIL_COUNT = 5;

const SECTION_PHYSICS: Record<
  SectionMode,
  { ringLerp: number; dotLerp: number; trailLerp: number; stretchFactor: number }
> = {
  hero: { ringLerp: 0.14, dotLerp: 0.78, trailLerp: 0.34, stretchFactor: 0.008 },
  about: { ringLerp: 0.09, dotLerp: 0.56, trailLerp: 0.22, stretchFactor: 0.004 },
  craft: { ringLerp: 0.32, dotLerp: 0.9, trailLerp: 0.45, stretchFactor: 0.0 },
  work: { ringLerp: 0.18, dotLerp: 0.72, trailLerp: 0.28, stretchFactor: 0.005 },
  career: { ringLerp: 0.16, dotLerp: 0.75, trailLerp: 0.3, stretchFactor: 0.002 },
  leadership: { ringLerp: 0.2, dotLerp: 0.78, trailLerp: 0.32, stretchFactor: 0.004 },
  skills: { ringLerp: 0.28, dotLerp: 0.88, trailLerp: 0.42, stretchFactor: 0.006 },
  arcade: { ringLerp: 0.34, dotLerp: 0.92, trailLerp: 0.46, stretchFactor: 0.006 },
  certs: { ringLerp: 0.15, dotLerp: 0.7, trailLerp: 0.26, stretchFactor: 0.003 },
  contact: { ringLerp: 0.12, dotLerp: 0.65, trailLerp: 0.24, stretchFactor: 0.005 },
};

function detectSectionMode(el: HTMLElement | null): SectionMode {
  if (!el) return 'hero';
  if (el.closest('#contact')) return 'contact';
  if (el.closest('#arcade')) return 'arcade';
  if (el.closest('#credentials')) return 'certs';
  if (el.closest('#skills')) return 'skills';
  if (el.closest('#leadership')) return 'leadership';
  if (el.closest('#education') || el.closest('#journey')) return 'career';
  if (el.closest('#work')) return 'work';
  if (el.closest('#what-i-do')) return 'craft';
  if (el.closest('#about')) return 'about';
  return 'hero';
}

const Cursor = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rippleLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

    const root = rootRef.current;
    const aura = auraRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    const dot = dotRef.current;
    const rippleLayer = rippleLayerRef.current;
    if (!root || !aura || !ring || !label || !dot || !rippleLayer) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const trails = trailRefs.current.filter((n): n is HTMLDivElement => n !== null);

    let rafId = 0;
    let visible = false;
    let lockedEl: HTMLElement | null = null;
    let currentSection: SectionMode = 'hero';
    let currentTarget: TargetMode = 'idle';

    const mouse = { x: -120, y: -120 };
    const dotPos = { x: -120, y: -120 };
    const ringPos = { x: -120, y: -120 };
    const auraPos = { x: -120, y: -120 };
    const trailPos = trails.map(() => ({ x: -120, y: -120 }));

    root.dataset.section = currentSection;
    root.dataset.target = currentTarget;

    const applyState = (section: SectionMode, target: TargetMode) => {
      if (section !== currentSection) {
        currentSection = section;
        root.dataset.section = section;
      }
      if (target !== currentTarget) {
        currentTarget = target;
        root.dataset.target = target;
        if (target === 'project') {
          label.textContent = 'VIEW ↗';
        } else if (target === 'link') {
          label.textContent = '↗';
        } else if (target === 'button') {
          label.textContent = '';
        } else {
          label.textContent = '';
        }
      }
    };

    const showCursor = () => {
      if (!visible) {
        visible = true;
        root.classList.add('is-visible');
      }
    };

    const updateTargetFromEl = (el: HTMLElement | null) => {
      if (!el) return;
      const section = detectSectionMode(el);

      const cursorAttr = el.closest('[data-cursor]') as HTMLElement | null;
      const mode = cursorAttr?.dataset.cursor;

      if (mode === 'hide') {
        lockedEl = null;
        applyState(section, 'hide');
        return;
      }

      if (mode === 'icons' && cursorAttr) {
        lockedEl = cursorAttr;
        const rect = cursorAttr.getBoundingClientRect();
        ring.style.setProperty('--ringW', `${Math.max(rect.width + 10, 44)}px`);
        ring.style.setProperty('--ringH', `${Math.max(rect.height + 6, 44)}px`);
        applyState(section, 'icons');
        return;
      }

      const tile = el.closest('.hero-float-tile') as HTMLElement | null;
      if (tile) {
        lockedEl = tile;
        const rect = tile.getBoundingClientRect();
        ring.style.setProperty('--ringW', `${Math.max(rect.width + 12, 66)}px`);
        ring.style.setProperty('--ringH', `${Math.max(rect.height + 12, 66)}px`);
        applyState(section, 'tile');
        return;
      }

      lockedEl = null;

      if (el.closest('input, textarea, select')) {
        applyState(section, 'input');
        return;
      }
      if (el.closest('.work-split-row')) {
        applyState(section, 'project');
        return;
      }
      if (el.closest('button, [role="button"], .hero-pill-btn')) {
        applyState(section, 'button');
        return;
      }
      if (el.closest('a, [data-cursor="pointer"]')) {
        applyState(section, 'link');
        return;
      }
      applyState(section, 'idle');
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      showCursor();
      updateTargetFromEl(e.target as HTMLElement | null);
    };

    const onMouseLeave = () => {
      visible = false;
      root.classList.remove('is-visible');
    };

    const onMouseDown = (e: MouseEvent) => {
      root.classList.add('is-pressed');
      if (reducedMotion || currentTarget === 'hide') return;

      const wave = document.createElement('span');
      wave.className = `cursor-ripple cursor-ripple--${currentSection}`;
      wave.style.left = `${e.clientX}px`;
      wave.style.top = `${e.clientY}px`;
      wave.addEventListener('animationend', () => wave.remove(), { once: true });
      rippleLayer.appendChild(wave);
    };

    const onMouseUp = () => {
      root.classList.remove('is-pressed');
    };

    const onPointerOver = (e: MouseEvent) => {
      updateTargetFromEl(e.target as HTMLElement | null);
    };

    const onScroll = () => {
      if (!visible) return;
      const under = document.elementFromPoint(mouse.x, mouse.y) as HTMLElement | null;
      if (under) updateTargetFromEl(under);
    };

    const tick = () => {
      const phys = SECTION_PHYSICS[currentSection];
      const isLocked = lockedEl !== null && (currentTarget === 'icons' || currentTarget === 'tile');

      let targetX = mouse.x;
      let targetY = mouse.y;
      if (isLocked && lockedEl) {
        const rect = lockedEl.getBoundingClientRect();
        targetX = rect.left + rect.width * 0.5;
        targetY = rect.top + rect.height * 0.5;
      }

      dotPos.x += (mouse.x - dotPos.x) * (reducedMotion ? 1 : phys.dotLerp);
      dotPos.y += (mouse.y - dotPos.y) * (reducedMotion ? 1 : phys.dotLerp);

      const rLerp = reducedMotion ? 1 : isLocked ? 0.28 : phys.ringLerp;
      ringPos.x += (targetX - ringPos.x) * rLerp;
      ringPos.y += (targetY - ringPos.y) * rLerp;

      auraPos.x += (mouse.x - auraPos.x) * 0.08;
      auraPos.y += (mouse.y - auraPos.y) * 0.08;

      const vx = targetX - ringPos.x;
      const vy = targetY - ringPos.y;
      const speed = Math.min(Math.hypot(vx, vy), 50);

      let rotation = 0;
      let sx = 1;
      let sy = 1;

      if (
        currentTarget === 'project' ||
        currentTarget === 'link' ||
        currentTarget === 'button' ||
        currentTarget === 'input' ||
        isLocked
      ) {
        rotation = 0;
        sx = 1;
        sy = 1;
      } else if (phys.stretchFactor > 0) {
        rotation = (Math.atan2(vy, vx) * 180) / Math.PI;
        sx = 1 + speed * phys.stretchFactor;
        sy = Math.max(0.76, 1 - speed * (phys.stretchFactor * 0.55));
      }

      dot.style.transform = `translate3d(${dotPos.x}px, ${dotPos.y}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%) rotate(${rotation}deg) scale(${sx}, ${sy})`;
      aura.style.transform = `translate3d(${auraPos.x}px, ${auraPos.y}px, 0) translate(-50%, -50%)`;

      let leaderX = dotPos.x;
      let leaderY = dotPos.y;
      for (let i = 0; i < trails.length; i++) {
        const tp = trailPos[i];
        const follow = reducedMotion ? 1 : Math.max(0.16, phys.trailLerp - i * 0.04);
        tp.x += (leaderX - tp.x) * follow;
        tp.y += (leaderY - tp.y) * follow;
        leaderX = tp.x;
        leaderY = tp.y;

        const scale = Math.max(0.28, 1 - i * 0.16);
        trails[i].style.transform = `translate3d(${tp.x}px, ${tp.y}px, 0) translate(-50%, -50%) scale(${scale})`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    document.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseover', onPointerOver);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseover', onPointerOver);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      <div className="cursor-layer" ref={rootRef} aria-hidden="true">
        <div className="cursor-aura" ref={auraRef} />
        {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
          <div
            key={i}
            className="cursor-trail"
            style={{ ['--trail-i' as string]: i }}
            ref={(el) => {
              trailRefs.current[i] = el;
            }}
          />
        ))}
        <div className="cursor-ring" ref={ringRef}>
          <span className="cursor-cross cursor-cross--h" />
          <span className="cursor-cross cursor-cross--v" />
          <span className="cursor-label" ref={labelRef} />
        </div>
        <div className="cursor-dot" ref={dotRef} />
      </div>
      <div className="cursor-ripple-layer" ref={rippleLayerRef} aria-hidden="true" />
    </>
  );
};

export default Cursor;
