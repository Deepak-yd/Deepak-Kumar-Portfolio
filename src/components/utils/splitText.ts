import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface SplitResult {
  chars: HTMLElement[];
  revert: () => void;
}

/**
 * Splits an element's text into wrapped character spans without relying on trial plugins.
 */
export function splitElementChars(
  selectorOrEl: string | HTMLElement,
  wrapperClass = 'split-line'
): SplitResult {
  const elements =
    typeof selectorOrEl === 'string'
      ? Array.from(document.querySelectorAll<HTMLElement>(selectorOrEl))
      : [selectorOrEl];

  const chars: HTMLElement[] = [];
  const originals = new Map<HTMLElement, string>();

  elements.forEach((el) => {
    if (!el.dataset.originalHtml) {
      el.dataset.originalHtml = el.innerHTML;
    }
    const original = el.dataset.originalHtml;
    originals.set(el, original);

    const temp = document.createElement('div');
    temp.innerHTML = original;

    const rebuildNode = (node: ChildNode): Node => {
      if (node.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        const text = node.textContent || '';
        const words = text.split(/(\s+)/);
        words.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(' '));
            return;
          }
          const wordSpan = document.createElement('span');
          wordSpan.className = wrapperClass === 'split-h2' ? 'inline-flex whitespace-nowrap' : 'inline-block whitespace-nowrap';
          for (const ch of part) {
            const charSpan = document.createElement('span');
            charSpan.className = 'split-char';
            charSpan.textContent = ch;
            wordSpan.appendChild(charSpan);
            chars.push(charSpan);
          }
          frag.appendChild(wordSpan);
        });
        return frag;
      }

      if (node.nodeType === Node.ELEMENT_NODE) {
        const clone = node.cloneNode(false) as HTMLElement;
        Array.from(node.childNodes).forEach((child) => {
          clone.appendChild(rebuildNode(child));
        });
        return clone;
      }

      return node.cloneNode(true);
    };

    el.innerHTML = '';
    Array.from(temp.childNodes).forEach((child) => {
      el.appendChild(rebuildNode(child));
    });
  });

  return {
    chars,
    revert: () => {
      originals.forEach((html, el) => {
        el.innerHTML = html;
      });
    },
  };
}

interface ParaElement extends HTMLElement {
  anim?: gsap.core.Tween;
  split?: SplitResult;
}

export default function setSplitText() {
  ScrollTrigger.config({ ignoreMobileResize: true });
  if (window.innerWidth < 900) return;

  const paras: NodeListOf<ParaElement> = document.querySelectorAll('.para');
  const titles: NodeListOf<ParaElement> = document.querySelectorAll('.title');

  const TriggerStart = 'top 92%';
  const ToggleAction = 'play none none none';

  paras.forEach((para) => {
    para.classList.add('visible');
    if (para.anim) {
      para.anim.progress(1).kill();
      para.split?.revert();
    }

    para.split = splitElementChars(para, 'split-line');
    para.anim = gsap.fromTo(
      para.split.chars,
      { autoAlpha: 0.35, y: 24 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.65,
        ease: 'power3.out',
        stagger: 0.006,
        scrollTrigger: {
          trigger: para.parentElement?.parentElement || para,
          toggleActions: ToggleAction,
          start: TriggerStart,
          once: true,
        },
      }
    );
  });

  titles.forEach((title) => {
    if (title.anim) {
      title.anim.progress(1).kill();
      title.split?.revert();
    }

    title.split = splitElementChars(title, 'split-line');
    title.anim = gsap.fromTo(
      title.split.chars,
      { autoAlpha: 0.3, y: 32 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
        ease: 'power2.out',
        stagger: 0.02,
        scrollTrigger: {
          trigger: title.parentElement?.parentElement || title,
          toggleActions: ToggleAction,
          start: TriggerStart,
          once: true,
        },
      }
    );
  });
}
