import gsap from 'gsap';
import { splitElementChars, SplitResult } from './splitText';

export function initialFX(resumeLenis?: () => void) {
  document.body.style.overflowY = 'auto';
  resumeLenis?.();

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

  const landingText2 = splitElementChars('.landing-h2-info', 'split-h2');
  gsap.fromTo(
    landingText2.chars,
    { opacity: 0.15, y: 36 },
    {
      opacity: 1,
      duration: 0.65,
      ease: 'power3.out',
      y: 0,
      stagger: 0.015,
    }
  );

  gsap.to(['.landing-info-h2', '.header', '.icons-section', '.nav-fade'], {
    opacity: 1,
    y: 0,
    duration: 0.5,
    ease: 'power2.out',
  });

  const landingText3 = splitElementChars('.landing-h2-info-1', 'split-h2');
  const landingText4 = splitElementChars('.landing-h2-1', 'split-h2');
  const landingText5 = splitElementChars('.landing-h2-2', 'split-h2');

  gsap.set([landingText3.chars, landingText5.chars], { opacity: 0, y: 70 });

  LoopText(landingText2, landingText3);
  LoopText(landingText4, landingText5);
}

function LoopText(Text1: SplitResult, Text2: SplitResult) {
  if (!Text1.chars.length || !Text2.chars.length) return;
  const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
  const delay = 4;
  const delay2 = delay * 2 + 1;

  tl.fromTo(
    Text2.chars,
    { opacity: 0, y: 70 },
    {
      opacity: 1,
      duration: 1.0,
      ease: 'power3.inOut',
      y: 0,
      stagger: 0.06,
      delay,
    },
    0
  )
    .fromTo(
      Text1.chars,
      { y: 70 },
      {
        duration: 1.0,
        ease: 'power3.inOut',
        y: 0,
        stagger: 0.06,
        delay: delay2,
      },
      1
    )
    .fromTo(
      Text1.chars,
      { y: 0 },
      {
        y: -70,
        duration: 1.0,
        ease: 'power3.inOut',
        stagger: 0.06,
        delay,
      },
      0
    )
    .to(
      Text2.chars,
      {
        y: -70,
        duration: 1.0,
        ease: 'power3.inOut',
        stagger: 0.06,
        delay: delay2,
      },
      1
    );
}
