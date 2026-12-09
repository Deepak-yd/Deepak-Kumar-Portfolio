import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function setPortraitTimeline() {
  ScrollTrigger.getById('portrait-tl1')?.kill();
  ScrollTrigger.getById('portrait-tl2')?.kill();

  const mm = gsap.matchMedia();

  mm.add('(min-width: 1025px)', () => {
    const tl1 = gsap.timeline({
      scrollTrigger: {
        id: 'portrait-tl1',
        trigger: '.landing-section',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.45,
        invalidateOnRefresh: true,
      },
    });

    tl1
      .fromTo('.character-model', { x: 0, y: 0, opacity: 1 }, { x: '-24%', duration: 1 }, 0)
      .fromTo('.portrait-3d-subject', { scale: 1 }, { scale: 0.92, duration: 1 }, 0)
      .to('.landing-container', { opacity: 0, y: '35%', duration: 0.6 }, 0);

    const tl2 = gsap.timeline({
      scrollTrigger: {
        id: 'portrait-tl2',
        trigger: '.about-section',
        start: 'bottom 60%',
        end: 'bottom top',
        scrub: 0.45,
        invalidateOnRefresh: true,
      },
    });

    tl2.to('.character-model', { y: '-90%', opacity: 0, duration: 1 }, 0);

    return () => {
      tl1.kill();
      tl2.kill();
    };
  });
}

export function setAllTimeline() {
  ScrollTrigger.getAll().forEach((st) => {
    if (String(st.vars.id || '').startsWith('section-stage-')) {
      st.kill();
    }
  });

  const sectionIds = [
    'about',
    'what-i-do',
    'journey',
    'work',
    'skills',
    'credentials',
    'contact',
  ];

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  sectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;

    gsap.fromTo(
      el,
      {
        opacity: 0.72,
        y: 28,
        scale: 0.98,
        force3D: true,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.48,
        ease: 'power2.out',
        force3D: true,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          id: `section-stage-${id}`,
          trigger: el,
          start: 'top 92%',
          once: true,
        },
      }
    );
  });
}
