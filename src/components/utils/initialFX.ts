import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { splitElementChars } from './splitText';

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
    backgroundColor: '#0b080c',
    duration: 0.35,
  });

  const landingText = splitElementChars(
    '.landing-info h3, .landing-intro h2, .landing-intro h1',
    'split-line'
  );
  gsap.fromTo(
    landingText.chars,
    { opacity: 0.15, y: 36 },
    {
      opacity: 1,
      duration: 0.65,
      ease: 'power3.out',
      y: 0,
      stagger: 0.015,
    }
  );

  gsap.fromTo(
    '.landing-info',
    { opacity: 0.2, y: 20 },
    {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power3.out',
    }
  );

  gsap.to(['.header', '.icons-section', '.nav-fade'], {
    opacity: 1,
    y: 0,
    duration: 0.5,
    ease: 'power2.out',
  });
}
