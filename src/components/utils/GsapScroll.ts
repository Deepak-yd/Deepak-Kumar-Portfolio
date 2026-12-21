import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Editorial Choreography matching the reference video:
 *  - Desktop: Hero portrait sits centered over giant metallic `PORTFOLIO`,
 *    then glides seamlessly down & left straight into the `Intro` section column,
 *    and fades cleanly away as you enter full-width `ENGINEER.` / `WHAT I CAN DO` / `SELECTED WORK`.
 *  - Mobile/Tablet: Crisp stacked vertical transitions with zero pinning stalls.
 */
export function setPortraitTimeline() {
  ScrollTrigger.getById('portrait-tl1')?.kill();
  ScrollTrigger.getById('portrait-fade-out')?.kill();
  ScrollTrigger.getById('about-morph-in')?.kill();
  ScrollTrigger.getById('hero-wordmark-parallax')?.kill();

  const mm = gsap.matchMedia();

  mm.add('(max-width: 1024px)', () => {
    if (window.scrollY < 10) {
      gsap.set('.portrait-3d-subject', { scale: 1, x: 0, y: 0, transformOrigin: '50% 60%' });
      gsap.set('.character-container', { autoAlpha: 1 });
    }

    const mobileWordmark = gsap.to('.hero-wordmark', {
      y: -26,
      opacity: 0.45,
      ease: 'none',
      scrollTrigger: {
        id: 'wordmark-mobile',
        trigger: '.landing-section',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.2,
        invalidateOnRefresh: true,
      },
    });

    const mobileAbout = gsap.fromTo(
      '.about-me',
      { opacity: 0.35, y: 26 },
      {
        opacity: 1,
        y: 0,
        duration: 0.52,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          id: 'about-morph-mobile',
          trigger: '.about-section',
          start: 'top 92%',
          once: true,
          invalidateOnRefresh: true,
        },
      }
    );

    return () => {
      mobileWordmark.kill();
      mobileAbout.kill();
    };
  });

  mm.add('(min-width: 1025px)', () => {
    const heroChar = document.querySelector('.character-container') as HTMLElement | null;
    const stagePortrait = document.querySelector('.about-stage-portrait') as HTMLElement | null;

    // Exact scroll-invariant target rect so fixed Hero portrait lands precisely onto the
    // inside-box `.about-stage-portrait`, then hands off cleanly so it NEVER escapes the box.
    const getIntroTarget = () => {
      const aboutEl = document.getElementById('about');
      const heroImg = document.querySelector('.hero-portrait-img') as HTMLElement | null;
      const boxImg = document.querySelector('.about-stage-portrait') as HTMLElement | null;
      if (!aboutEl || !heroImg || !boxImg) {
        return { dx: -window.innerWidth * 0.23, dy: -window.innerHeight * 0.08, scale: 0.78 };
      }

      const endOffsetTop = window.innerHeight * 0.06;
      const heroH = heroImg.offsetHeight || window.innerHeight * 0.76;
      const aboutRect = aboutEl.getBoundingClientRect();
      const boxRect = boxImg.getBoundingClientRect();

      const targetCenterX = boxRect.left + boxRect.width * 0.5;
      const targetBottomWhenLanded = boxRect.bottom - aboutRect.top + endOffsetTop;

      return {
        dx: targetCenterX - window.innerWidth * 0.5,
        dy: targetBottomWhenLanded - window.innerHeight,
        scale: Math.max(0.45, Math.min(1.15, boxRect.height / Math.max(1, heroH))),
      };
    };

    const setHandoff = (landed: boolean) => {
      if (heroChar) {
        heroChar.style.visibility = landed ? 'hidden' : 'visible';
        heroChar.style.opacity = landed ? '0' : '1';
      }
      if (stagePortrait) {
        stagePortrait.style.opacity = landed ? '1' : '0';
      }
    };

    if (window.scrollY < 10) {
      gsap.set('.character-container', { autoAlpha: 1, x: 0, y: 0, scale: 1 });
      gsap.set('.character-model', { x: 0, y: 0 });
      gsap.set('.portrait-3d-subject', { scale: 1, transformOrigin: '50% 100%' });
      gsap.set('.hero-wordmark', { y: 0, opacity: 1, scale: 1 });
      gsap.set('.hero-logo-orbit', { y: 0, opacity: 1, scale: 1 });
      gsap.set('.hero-bg-canvas', { opacity: 1 });
      setHandoff(false);
    }

    // 1. Giant `PORTFOLIO` wordmark drifts upward & dissolves smoothly on scroll
    const wordmarkTl = gsap.to('.hero-wordmark', {
      y: -90,
      scale: 0.94,
      opacity: 0,
      ease: 'power1.in',
      scrollTrigger: {
        id: 'hero-wordmark-parallax',
        trigger: '.landing-section',
        start: 'top top',
        end: 'bottom 32%',
        scrub: 0.18,
        invalidateOnRefresh: true,
      },
    });

    // 2. Hero -> `Intro` pixel-exact glide + seamless handoff to the inside-box portrait
    //    Once handed off, the portrait stays strictly clipped inside `.about-portrait-stage`
    //    and scrolls smoothly upward and away with `Intro` (never touching marquee or `ENGINEER.`).
    const glideTl = gsap.timeline({
      scrollTrigger: {
        id: 'portrait-tl1',
        trigger: '.landing-section',
        start: 'top top',
        endTrigger: '.about-section',
        end: 'top 6%',
        scrub: 0.16,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          setHandoff(self.progress >= 0.985);
        },
        onLeave: () => setHandoff(true),
        onEnterBack: () => setHandoff(false),
        onLeaveBack: () => setHandoff(false),
      },
    });

    glideTl
      .to(
        '.landing-intro',
        { y: -38, opacity: 0, duration: 0.36, ease: 'power2.in' },
        0
      )
      .to(
        '.landing-info',
        { y: -38, opacity: 0, duration: 0.36, ease: 'power2.in' },
        0
      )
      .to(
        '.hero-logo-orbit',
        { y: -36, scale: 1.08, opacity: 0, duration: 0.52, ease: 'power2.in' },
        0
      )
      .to(
        '.hero-bg-canvas',
        { opacity: 0, duration: 0.72, ease: 'power1.out' },
        0.04
      )
      .fromTo(
        '.character-model',
        { x: 0, y: 0 },
        {
          x: () => getIntroTarget().dx,
          y: () => getIntroTarget().dy,
          duration: 1,
          ease: 'power2.out',
        },
        0
      )
      .fromTo(
        '.portrait-3d-subject',
        { scale: 1, transformOrigin: '50% 100%' },
        {
          scale: () => getIntroTarget().scale,
          transformOrigin: '50% 100%',
          duration: 1,
          ease: 'power2.out',
        },
        0
      )
      .fromTo(
        '.hero-radar-rings',
        { opacity: 1, scale: 1 },
        { opacity: 0, scale: 1.12, duration: 0.45, ease: 'power1.out' },
        0.04
      );

    // 3. `Intro` right-column content glides cleanly in beside the portrait stage
    const aboutIn = gsap.fromTo(
      '.about-me',
      { opacity: 0, y: 42 },
      {
        opacity: 1,
        y: 0,
        ease: 'power2.out',
        scrollTrigger: {
          id: 'about-morph-in',
          trigger: '.about-section',
          start: 'top 90%',
          end: 'top 42%',
          scrub: 0.18,
          invalidateOnRefresh: true,
        },
      }
    );

    // Sync initial handoff state cleanly if user reloads or jumps mid-page
    const aboutInitTop = document.getElementById('about')?.getBoundingClientRect().top ?? 9999;
    setHandoff(aboutInitTop <= window.innerHeight * 0.06);

    return () => {
      wordmarkTl.kill();
      glideTl.kill();
      aboutIn.kill();
      if (heroChar) {
        heroChar.style.visibility = '';
        heroChar.style.opacity = '';
      }
      if (stagePortrait) {
        stagePortrait.style.opacity = '';
      }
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

  const stageIds = ['education', 'what-i-do', 'work', 'credentials', 'leadership', 'skills', 'contact'] as const;
  stageIds.forEach((id, idx) => {
    const el = document.getElementById(id);
    if (!el) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        id: `section-stage-${id}`,
        trigger: el,
        start: 'top 95%',
        end: 'top 52%',
        scrub: 0.2,
        refreshPriority: Math.max(1, 6 - idx),
        invalidateOnRefresh: true,
      },
    });

    tl.fromTo(
      el,
      { opacity: 0.72, y: 24 },
      { opacity: 1, y: 0, ease: 'power2.out' }
    );
  });
}
