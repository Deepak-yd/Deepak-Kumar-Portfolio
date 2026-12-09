import { useEffect, useRef } from 'react';
import './styles/Cursor.css';
import gsap from 'gsap';

const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return;
    const cursor = cursorRef.current;
    if (!cursor) return;

    let hover = false;
    let rafId = 0;
    const mousePos = { x: -100, y: -100 };
    const cursorPos = { x: -100, y: -100 };

    const onMouseMove = (e: MouseEvent) => {
      mousePos.x = e.clientX;
      mousePos.y = e.clientY;
    };

    const loop = () => {
      if (!hover) {
        const delay = 6;
        cursorPos.x += (mousePos.x - cursorPos.x) / delay;
        cursorPos.y += (mousePos.y - cursorPos.y) / delay;
        gsap.set(cursor, { x: cursorPos.x, y: cursorPos.y });
      }
      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);

    const onPointerOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('[data-cursor]') as HTMLElement | null;
      if (!target) {
        cursor.classList.remove('cursor-disable', 'cursor-icons');
        hover = false;
        return;
      }

      const mode = target.dataset.cursor;
      if (mode === 'icons') {
        const rect = target.getBoundingClientRect();
        cursor.classList.add('cursor-icons');
        cursor.classList.remove('cursor-disable');
        gsap.to(cursor, { x: rect.left, y: rect.top, duration: 0.12 });
        cursor.style.setProperty('--cursorH', `${rect.height}px`);
        hover = true;
      } else if (mode === 'disable') {
        cursor.classList.add('cursor-disable');
        cursor.classList.remove('cursor-icons');
        hover = false;
      }
    };

    document.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseover', onPointerOver);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onPointerOver);
    };
  }, []);

  return <div className="cursor-main" ref={cursorRef}></div>;
};

export default Cursor;
