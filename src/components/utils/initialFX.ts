import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initialFX(resumeLenis?: () => void) {
  document.body.style.overflowY = 'auto';
  resumeLenis?.();
  window.setTimeout(() => ScrollTrigger.refresh(), 140);

  const mainEl = document.getElementsByTagName('main')[0];
  if (mainEl) {
    mainEl.classList.add('main-active');
    mainEl.style.opacity = '1';
  }

  gsap.to('body', {
    backgroundColor: '#07080a',
    duration: 0.35,
  });

  // Hero wordmark letters, portrait, radar rings, Python canvas, and bottom copy
  // run a coordinated Framer Motion + Canvas assembly sequence when `isLoading` clears.
  gsap.to(['.header', '.icons-section', '.nav-fade'], {
    opacity: 1,
    y: 0,
    duration: 0.55,
    ease: 'power3.out',
  });
}
