import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function setPortraitTimeline() {
  ScrollTrigger.getById('portrait-tl1')?.kill();
  ScrollTrigger.getById('portrait-tl2')?.kill();
  ScrollTrigger.getById('about-morph-in')?.kill();

  const mm = gsap.matchMedia();

  mm.add('(min-width: 1025px)', () => {
    // 1. Pin-and-Morph Hero -> About Me (Particle Dissolve & Camera Pull-Back)
    const tl1 = gsap.timeline({
      scrollTrigger: {
        id: 'portrait-tl1',
        trigger: '.landing-section',
        start: 'top top',
        end: '+=68%',
        pin: true,
        pinSpacing: true,
        scrub: 0.55,
        anticipatePin: 1,
        refreshPriority: 12,
        invalidateOnRefresh: true,
      },
    });

    tl1
      .fromTo(
        '.character-model',
        { x: 0 },
        { x: '-24%', duration: 1, ease: 'power2.inOut' },
        0
      )
      .fromTo(
        '.portrait-3d-subject',
        { scale: 1 },
        { scale: 0.82, duration: 1, ease: 'power2.inOut' },
        0
      )
      .to(
        '.landing-intro',
        { y: '-36vh', opacity: 0, scale: 0.86, duration: 0.58, ease: 'power2.in' },
        0
      )
      .to(
        '.landing-info',
        { x: '8%', y: '-18vh', opacity: 0, duration: 0.52, ease: 'power2.in' },
        0.04
      );

    // About Me card fades up smoothly on the right-hand column
    const aboutIn = gsap.fromTo(
      '.about-me',
      { opacity: 0.08, y: 42, x: 24 },
      {
        opacity: 1,
        y: 0,
        x: 0,
        ease: 'power2.out',
        scrollTrigger: {
          id: 'about-morph-in',
          trigger: '.about-section',
          start: 'top 86%',
          end: 'top 26%',
          scrub: 0.5,
          refreshPriority: 11,
          invalidateOnRefresh: true,
        },
      }
    );

    // Clear fixed 3D avatar & disperse before #what-i-do reaches the horizontal pin stage
    const tl2 = gsap.timeline({
      scrollTrigger: {
        id: 'portrait-tl2',
        trigger: '.about-section',
        start: 'bottom 92%',
        end: 'bottom 58%',
        scrub: 0.45,
        refreshPriority: 10,
        invalidateOnRefresh: true,
      },
    });

    tl2.fromTo(
      '.character-container',
      { y: 0, autoAlpha: 1 },
      { y: '-45%', autoAlpha: 0, duration: 1, ease: 'power2.in', immediateRender: false },
      0
    );

    return () => {
      tl1.kill();
      aboutIn.kill();
      tl2.kill();
    };
  });

  ScrollTrigger.sort();
  ScrollTrigger.refresh();
}

export function setAllTimeline() {
  ScrollTrigger.getAll().forEach((st) => {
    if (String(st.vars.id || '').startsWith('section-stage-')) {
      st.kill();
    }
  });
}
