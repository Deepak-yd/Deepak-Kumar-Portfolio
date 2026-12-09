import { useEffect, useRef } from 'react';
import './styles/Cursor.css';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, [data-cursor="pointer"]';

const Cursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const aura = auraRef.current;
    if (!dot || !ring || !aura) return;

    let rafId = 0;
    let visible = false;
    let lockedIcons = false;

    const mouse = { x: -120, y: -120 };
    const dotPos = { x: -120, y: -120 };
    const ringPos = { x: -120, y: -120 };
    const auraPos = { x: -120, y: -120 };

    const showCursor = () => {
      if (!visible) {
        visible = true;
        dot.style.opacity = '1';
        ring.style.opacity = '1';
        aura.style.opacity = '1';
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      showCursor();
    };

    const onMouseLeave = () => {
      visible = false;
      dot.style.opacity = '0';
      ring.style.opacity = '0';
      aura.style.opacity = '0';
    };

    const onMouseDown = () => {
      ring.classList.add('is-pressed');
      dot.classList.add('is-pressed');
    };

    const onMouseUp = () => {
      ring.classList.remove('is-pressed');
      dot.classList.remove('is-pressed');
    };

    const onPointerOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement | null;
      if (!el) return;

      const cursorTarget = el.closest('[data-cursor]') as HTMLElement | null;
      const mode = cursorTarget?.dataset.cursor;

      if (mode === 'icons' && cursorTarget) {
        const rect = cursorTarget.getBoundingClientRect();
        lockedIcons = true;
        ring.classList.add('is-icons');
        ring.classList.remove('is-hidden', 'is-active');
        ringPos.x = rect.left + rect.width / 2;
        ringPos.y = rect.top + rect.height / 2;
        ring.style.setProperty('--ringW', `${Math.max(rect.width + 10, 44)}px`);
        ring.style.setProperty('--ringH', `${Math.max(rect.height + 6, 44)}px`);
        return;
      }

      lockedIcons = false;
      ring.classList.remove('is-icons');

      if (mode === 'hide') {
        ring.classList.add('is-hidden');
        dot.classList.add('is-hidden');
        return;
      }

      ring.classList.remove('is-hidden');
      dot.classList.remove('is-hidden');

      if (el.closest(INTERACTIVE_SELECTOR)) {
        ring.classList.add('is-active');
        dot.classList.add('is-active');
      } else {
        ring.classList.remove('is-active');
        dot.classList.remove('is-active');
      }
    };

    const tick = () => {
      dotPos.x += (mouse.x - dotPos.x) * 0.72;
      dotPos.y += (mouse.y - dotPos.y) * 0.72;

      if (!lockedIcons) {
        ringPos.x += (mouse.x - ringPos.x) * 0.16;
        ringPos.y += (mouse.y - ringPos.y) * 0.16;
      }

      auraPos.x += (mouse.x - auraPos.x) * 0.08;
      auraPos.y += (mouse.y - auraPos.y) * 0.08;

      const vx = mouse.x - ringPos.x;
      const vy = mouse.y - ringPos.y;
      const speed = Math.min(Math.hypot(vx, vy), 45);
      const angle = (Math.atan2(vy, vx) * 180) / Math.PI;
      const stretch = lockedIcons ? 1 : 1 + speed * 0.0055;
      const squash = lockedIcons ? 1 : 1 - speed * 0.003;

      dot.style.transform = `translate3d(${dotPos.x}px, ${dotPos.y}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%) rotate(${angle}deg) scale(${stretch}, ${squash})`;
      aura.style.transform = `translate3d(${auraPos.x}px, ${auraPos.y}px, 0) translate(-50%, -50%)`;

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    document.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseover', onPointerOver);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseover', onPointerOver);
    };
  }, []);

  return (
    <>
      <div className="cursor-aura" ref={auraRef} aria-hidden="true" />
      <div className="cursor-ring" ref={ringRef} aria-hidden="true" />
      <div className="cursor-dot" ref={dotRef} aria-hidden="true" />
    </>
  );
};

export default Cursor;
