import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function setPortraitTimeline() {
  ScrollTrigger.getById('portrait-tl1')?.kill();
  ScrollTrigger.getById('portrait-tl2')?.kill();
  ScrollTrigger.getById('about-morph-in')?.kill();

  const mm = gsap.matchMedia();

  mm.add('(max-width: 1024px)', () => {
    const mobileAboutIn = gsap.fromTo(
      '.about-me',
      { opacity: 0.2, y: 36 },
      {
        opacity: 1,
        y: 0,
        ease: 'power2.out',
        scrollTrigger: {
          id: 'about-morph-mobile',
          trigger: '.about-section',
          start: 'top 90%',
          end: 'top 42%',
          scrub: 0.45,
          invalidateOnRefresh: true,
        },
      }
    );

    const mobileParallax = gsap.to('.character-model', {
      y: -36,
      ease: 'none',
      scrollTrigger: {
        id: 'portrait-parallax-mobile',
        trigger: '.landing-section',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.45,
        invalidateOnRefresh: true,
      },
    });

    return () => {
      mobileAboutIn.kill();
      mobileParallax.kill();
    };
  });

  mm.add('(min-width: 1025px)', () => {
    // 1. Pinned Hero -> Left-Dock + Coding Platforms Pointer List -> About Me Handoff
    const tl1 = gsap.timeline({
      scrollTrigger: {
        id: 'portrait-tl1',
        trigger: '.landing-section',
        start: 'top top',
        end: '+=140%',
        pin: true,
        pinSpacing: true,
        scrub: 0.55,
        anticipatePin: 1,
        refreshPriority: 12,
        invalidateOnRefresh: true,
      },
    });

    // Beat 1 (0.00 -> 0.36): Hero slides cleanly left & stays fixed across all pages
    tl1
      .fromTo(
        '.character-model',
        { x: 0 },
        { x: '-27%', duration: 0.36, ease: 'power2.inOut' },
        0
      )
      .fromTo(
        '.portrait-3d-subject',
        { scale: 1 },
        { scale: 0.78, duration: 0.36, ease: 'power2.inOut' },
        0
      )
      .to(
        '.landing-intro',
        { y: '-36vh', opacity: 0, scale: 0.86, duration: 0.28, ease: 'power2.in' },
        0
      )
      .to(
        '.landing-info',
        { x: '8%', y: '-18vh', opacity: 0, duration: 0.26, ease: 'power2.in' },
        0.02
      )
      .fromTo(
        '.coding-telemetry-dock',
        { y: 0, autoAlpha: 1, pointerEvents: 'auto' },
        { y: 26, autoAlpha: 0, pointerEvents: 'none', duration: 0.22, ease: 'power2.in' },
        0.04
      )
      // Beat 2 (0.26 -> 0.93): Hero Pointer Beams + Coding Platforms List-Down Reveal
      .fromTo(
        '.hero-coding-stage',
        { autoAlpha: 0, y: 18, scale: 1, pointerEvents: 'none' },
        { autoAlpha: 1, y: 0, scale: 1, pointerEvents: 'auto', duration: 0.14, ease: 'power2.out' },
        0.26
      )
      .fromTo(
        '.hcp-hero-origin',
        { scale: 0.25, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.14, ease: 'back.out(1.7)' },
        0.28
      )
      .fromTo(
        '.hcp-master-beam',
        { scaleX: 0, opacity: 0.2 },
        { scaleX: 1, opacity: 1, duration: 0.14, ease: 'power2.out' },
        0.32
      )
      .fromTo(
        '.hcp-master-tag',
        { opacity: 0, x: -8 },
        { opacity: 1, x: 0, duration: 0.12, ease: 'power2.out' },
        0.34
      )
      .fromTo(
        '.hcp-header',
        { opacity: 0, y: -12 },
        { opacity: 1, y: 0, duration: 0.14, ease: 'power2.out' },
        0.34
      )
      .fromTo(
        '.hcp-vertical-spine',
        { scaleY: 0, opacity: 0.25 },
        { scaleY: 1, opacity: 1, duration: 0.42, ease: 'power1.out' },
        0.36
      )
      .fromTo(
        '.hcp-branch-node',
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.12, stagger: 0.11, ease: 'back.out(1.8)' },
        0.38
      )
      .fromTo(
        '.hcp-branch-line',
        { scaleX: 0 },
        { scaleX: 1, duration: 0.14, stagger: 0.11, ease: 'power2.out' },
        0.4
      )
      .fromTo(
        '.hcp-branch-tip',
        { scale: 0 },
        { scale: 1, duration: 0.1, stagger: 0.11, ease: 'back.out(2)' },
        0.48
      )
      .fromTo(
        '.hero-coding-stage .hcp-card',
        { opacity: 0, y: -18, x: -16, scale: 0.94 },
        { opacity: 1, y: 0, x: 0, scale: 1, duration: 0.18, stagger: 0.11, ease: 'power3.out' },
        0.42
      )
      // Beat 3 (0.93 -> 1.18): Brief dwell window while Coding Platforms are active
      .to({}, { duration: 0.25 }, 0.93)
      // Beat 4 (1.18 -> 1.45): Coding Platforms exit cleanly, keeping Hero docked left for #about
      .to(
        '.hero-coding-stage',
        {
          autoAlpha: 0,
          y: -38,
          scale: 0.97,
          pointerEvents: 'none',
          duration: 0.27,
          ease: 'power2.in',
          immediateRender: false,
        },
        1.18
      );

    // About Me card fades and glides in cleanly alongside the left-docked Hero
    const aboutIn = gsap.fromTo(
      '.about-me',
      { opacity: 0.12, y: 44, x: 28 },
      {
        opacity: 1,
        y: 0,
        x: 0,
        ease: 'power2.out',
        scrollTrigger: {
          id: 'about-morph-in',
          trigger: '.about-section',
          start: 'top 90%',
          end: 'top 34%',
          scrub: 0.5,
          refreshPriority: 11,
          invalidateOnRefresh: true,
        },
      }
    );

    // Keep Hero portrait permanently docked on the left across all sections below #landingDiv
    return () => {
      tl1.kill();
      aboutIn.kill();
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

  // Full-page entrance depth transition across all post-About right-column stages
  const stageIds = ['what-i-do', 'journey', 'work', 'skills', 'credentials', 'contact'] as const;
  stageIds.forEach((id, idx) => {
    const el = document.getElementById(id);
    if (!el) return;
    gsap.fromTo(
      el,
      { y: 28, opacity: 0.2 },
      {
        y: 0,
        opacity: 1,
        duration: 0.44,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          id: `section-stage-${id}`,
          trigger: el,
          start: 'top 92%',
          toggleActions: 'play none none reverse',
          refreshPriority: Math.max(1, 6 - idx),
          invalidateOnRefresh: true,
        },
      }
    );
  });
}
