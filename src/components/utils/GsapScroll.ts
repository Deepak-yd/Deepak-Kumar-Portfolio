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
        scrub: 0.65,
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
        scrub: 0.65,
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
  ScrollTrigger.getById('career-tl')?.kill();
  ScrollTrigger.getById('tech-parallax-tl')?.kill();
  ScrollTrigger.getById('velocity-skew-tl')?.kill();

  // 1. Glowing Career Spine + 3D Conveyor Focus
  const careerTimeline = gsap.timeline({
    scrollTrigger: {
      id: 'career-tl',
      trigger: '.career-section',
      start: 'top 58%',
      end: '90% center',
      scrub: true,
      invalidateOnRefresh: true,
    },
  });

  careerTimeline
    .fromTo(
      '.career-timeline',
      { maxHeight: '10%', opacity: 0.2 },
      { maxHeight: '100%', opacity: 1, duration: 0.6 },
      0
    )
    .fromTo(
      '.career-info-box',
      { opacity: 0.2, y: 24, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, stagger: 0.12, duration: 0.5 },
      0
    );

  // 2. Scroll-Velocity Kinetic Skew on Career rows
  if (window.innerWidth > 900) {
    const skewSetter = gsap.quickTo('.career-info-box', 'skewY', {
      duration: 0.35,
      ease: 'power3.out',
    });
    const clampSkew = gsap.utils.clamp(-1.8, 1.8);

    ScrollTrigger.create({
      id: 'velocity-skew-tl',
      trigger: '.career-section',
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        const skew = clampSkew(self.getVelocity() / -350);
        skewSetter(skew);
      },
      onLeave: () => skewSetter(0),
      onLeaveBack: () => skewSetter(0),
    });
  }

  // 3. TechStack Scrubbed Title Parallax
  const techHeading = document.querySelector('.techstack h2');
  if (techHeading) {
    gsap.fromTo(
      techHeading,
      { y: -35, opacity: 0.35, scale: 0.94 },
      {
        y: 25,
        opacity: 1,
        scale: 1,
        ease: 'none',
        scrollTrigger: {
          id: 'tech-parallax-tl',
          trigger: '.techstack',
          start: 'top 80%',
          end: 'bottom 35%',
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      }
    );
  }
}
