import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initialFX(resumeLenis?: () => void) {
  document.documentElement.style.overflowY = 'auto';
  document.body.style.overflowY = 'visible';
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

  gsap.to(['.header', '.icons-section', '.nav-fade'], {
    opacity: 1,
    y: 0,
    duration: 0.55,
    ease: 'power3.out',
  });
}
