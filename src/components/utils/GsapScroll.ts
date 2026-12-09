import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function setPortraitTimeline() {
  ScrollTrigger.getById('portrait-tl1')?.kill();
  ScrollTrigger.getById('portrait-tl2')?.kill();
  ScrollTrigger.getById('about-morph-in')?.kill();

  const mm = gsap.matchMedia();

  mm.add('(min-width: 1025px)', () => {
    // 1. Pin-and-Morph Hero -> About Me
    const tl1 = gsap.timeline({
      scrollTrigger: {
        id: 'portrait-tl1',
        trigger: '.landing-section',
        start: 'top top',
        end: '+=85%',
        pin: true,
        pinSpacing: true,
        scrub: 0.65,
        anticipatePin: 1,
        refreshPriority: 10,
        invalidateOnRefresh: true,
      },
    });

    tl1
      .fromTo(
        '.character-model',
        { x: 0, y: 0, opacity: 1 },
        { x: '-25%', duration: 1, ease: 'power2.inOut' },
        0
      )
      .fromTo(
        '.portrait-3d-subject',
        { scale: 1 },
        { scale: 0.88, duration: 1, ease: 'power2.inOut' },
        0
      )
      .to(
        '.landing-intro',
        { y: '-38vh', opacity: 0, scale: 0.94, duration: 0.62, ease: 'power2.in' },
        0
      )
      .to(
        '.landing-info',
        { x: '12%', y: '-18vh', opacity: 0, duration: 0.55, ease: 'power2.in' },
        0.04
      );

    // About Me card glides in cleanly from the right as Hero avatar settles on the left
    const aboutIn = gsap.fromTo(
      '.about-me',
      { opacity: 0.15, x: 64, y: 20 },
      {
        opacity: 1,
        x: 0,
        y: 0,
        ease: 'power2.out',
        scrollTrigger: {
          id: 'about-morph-in',
          trigger: '.about-section',
          start: 'top 86%',
          end: 'top 28%',
          scrub: 0.55,
          refreshPriority: 9,
          invalidateOnRefresh: true,
        },
      }
    );

    const tl2 = gsap.timeline({
      scrollTrigger: {
        id: 'portrait-tl2',
        trigger: '.about-section',
        start: 'bottom 68%',
        end: 'bottom 12%',
        scrub: 0.55,
        refreshPriority: 8,
        invalidateOnRefresh: true,
      },
    });

    tl2.to('.character-model', { y: '-95%', opacity: 0, duration: 1, ease: 'power2.in' }, 0);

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

  // Credentials and Contact use clean non-pinned viewport transitions;
  // WhatIDo, Career, Work, and TechStack orchestrate their own dedicated ScrollTriggers.
  const sectionIds = ['credentials', 'contact'];

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  sectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;

    gsap.fromTo(
      el,
      {
        opacity: 0.65,
        y: 34,
        scale: 0.985,
        force3D: true,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.55,
        ease: 'power2.out',
        force3D: true,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          id: `section-stage-${id}`,
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      }
    );
  });
}
