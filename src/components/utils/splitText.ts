import gsap from 'gsap';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin);

interface AnimatedElement extends HTMLElement {
  anim?: gsap.core.Tween;
  splitInstance?: SplitText;
}

const CYBER_CHARS = '01//XO_<>#*~';

/**
 * Splits matched elements into GSAP SplitText character/word/line spans for masked slide-ups.
 */
export function splitElementChars(selector: string, linesClass = 'split-line') {
  const split = SplitText.create(selector, {
    type: 'chars,words,lines',
    linesClass,
    mask: 'lines',
  });
  return {
    chars: split.chars,
    words: split.words,
    lines: split.lines,
    revert: () => split.revert(),
  };
}

/**
 * Triggers a smooth cyber-style character decode animation using GSAP ScrambleTextPlugin.
 */
export function scrambleElement(el: HTMLElement, targetText: string, duration = 0.72) {
  gsap.to(el, {
    duration,
    scrambleText: {
      text: targetText,
      chars: CYBER_CHARS,
      speed: 0.6,
      revealDelay: 0.08,
    },
    ease: 'none',
  });
}

/**
 * Kinetic Typography System using official GSAP SplitText & ScrambleTextPlugin:
 * - Masked slide-up character reveals on `.title` / `.para` blocks
 * - Cyber character-decoding scramble reveals on `.stage-eyebrow` pills & `[data-scramble]`
 */
export default function setSplitText() {
  ScrollTrigger.config({ ignoreMobileResize: true });

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 900;
  const paras = document.querySelectorAll<AnimatedElement>('.para');
  const titles = document.querySelectorAll<AnimatedElement>('.title');

  paras.forEach((para) => {
    para.classList.add('visible');
    if (para.anim) {
      para.anim.progress(1).kill();
      para.splitInstance?.revert();
    }

    if (isDesktop) {
      const split = SplitText.create(para, {
        type: 'words,chars',
        mask: 'words',
      });
      para.splitInstance = split;
      para.anim = gsap.from(split.chars, {
        yPercent: 95,
        autoAlpha: 0.35,
        duration: 0.62,
        ease: 'power3.out',
        stagger: 0.005,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: para.parentElement?.parentElement || para,
          start: 'top 92%',
          once: true,
        },
      });
    } else {
      const split = SplitText.create(para, {
        type: 'words,lines',
        mask: 'lines',
      });
      para.splitInstance = split;
      para.anim = gsap.from(split.lines, {
        yPercent: 65,
        autoAlpha: 0.4,
        duration: 0.5,
        ease: 'power2.out',
        stagger: 0.06,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: para.parentElement?.parentElement || para,
          start: 'top 94%',
          once: true,
        },
      });
    }
  });

  titles.forEach((title) => {
    if (title.anim) {
      title.anim.progress(1).kill();
      title.splitInstance?.revert();
    }

    if (isDesktop) {
      const split = SplitText.create(title, {
        type: 'chars,words',
        mask: 'chars',
      });
      title.splitInstance = split;
      title.anim = gsap.from(split.chars, {
        yPercent: 105,
        rotateZ: 4,
        autoAlpha: 0.3,
        duration: 0.68,
        ease: 'power3.out',
        stagger: 0.018,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: title.parentElement?.parentElement || title,
          start: 'top 92%',
          once: true,
        },
      });
    } else {
      const split = SplitText.create(title, {
        type: 'words,lines',
        mask: 'lines',
      });
      title.splitInstance = split;
      title.anim = gsap.from(split.words, {
        yPercent: 75,
        autoAlpha: 0.35,
        duration: 0.52,
        ease: 'power3.out',
        stagger: 0.04,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: title.parentElement?.parentElement || title,
          start: 'top 94%',
          once: true,
        },
      });
    }
  });

  // Cyber-style ScrambleTextPlugin reveal across section eyebrow telemetry badges
  const eyebrows = document.querySelectorAll<AnimatedElement>('.stage-eyebrow, [data-scramble]');
  eyebrows.forEach((pill, idx) => {
    if (pill.dataset.scrambleBound === 'true') return;
    pill.dataset.scrambleBound = 'true';

    // Find the pure text node inside `.stage-eyebrow` so indicator dot spans stay intact
    let textTarget = pill.querySelector<HTMLElement>('[data-scramble-text]');
    if (!textTarget) {
      const textNodes = Array.from(pill.childNodes).filter(
        (n): n is Text => n.nodeType === Node.TEXT_NODE && Boolean(n.textContent?.trim())
      );
      if (textNodes.length > 0) {
        const span = document.createElement('span');
        span.dataset.scrambleText = 'true';
        span.textContent = textNodes.map((n) => n.textContent).join('');
        textNodes.forEach((n) => n.remove());
        pill.appendChild(span);
        textTarget = span;
      } else if (!pill.children.length && pill.textContent?.trim()) {
        textTarget = pill;
      }
    }

    if (!textTarget) return;
    const finalLabel = textTarget.textContent?.trim() || '';
    if (!finalLabel) return;

    gsap.to(textTarget, {
      duration: 0.78,
      scrambleText: {
        text: finalLabel,
        chars: CYBER_CHARS,
        speed: 0.55,
        revealDelay: 0.06,
      },
      ease: 'none',
      scrollTrigger: {
        id: `eyebrow-scramble-${idx}`,
        trigger: pill,
        start: 'top 94%',
        once: true,
      },
    });
  });
}
