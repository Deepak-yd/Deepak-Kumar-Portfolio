import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';

gsap.registerPlugin(ScrollTrigger);

export const PORTFOLIO_SECTIONS = [
  { id: 'landingDiv', label: '00 · HERO', short: 'Hero' },
  { id: 'about', label: '01 · ABOUT', short: 'About' },
  { id: 'what-i-do', label: '02 · CRAFT', short: 'What I Do' },
  { id: 'journey', label: '03 · PATH', short: 'Leadership & Edu' },
  { id: 'work', label: '04 · WORK', short: 'Projects' },
  { id: 'skills', label: '05 · STACK', short: 'Skills Game' },
  { id: 'credentials', label: '06 · CERTS', short: 'Certifications' },
  { id: 'contact', label: '07 · CONTACT', short: 'Contact' },
] as const;

interface SmoothScrollContextValue {
  scrollTo: (target: string | number) => void;
  pauseScroll: () => void;
  resumeScroll: () => void;
  activeSectionIndex: number;
  autoSnapEnabled: boolean;
  setAutoSnapEnabled: (val: boolean) => void;
  goToSection: (index: number) => void;
  stepSection: (dir: 1 | -1) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
  pauseScroll: () => {},
  resumeScroll: () => {},
  activeSectionIndex: 0,
  autoSnapEnabled: true,
  setAutoSnapEnabled: () => {},
  goToSection: () => {},
  stepSection: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pausedRef = useRef(false);

  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const activeIdxRef = useRef(0);

  const [autoSnapEnabled, setAutoSnapEnabled] = useState(false);

  useEffect(() => {
    activeIdxRef.current = activeSectionIndex;
  }, [activeSectionIndex]);

  const scrollWithTransition = useCallback((target: string | number | HTMLElement, offset = -24) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset,
        duration: 1.05,
        easing: easeOutQuart,
      });
      return;
    }
    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
    } else if (typeof target === 'string') {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const getSectionElements = useCallback((): HTMLElement[] => {
    return PORTFOLIO_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
  }, []);

  const computeClosestSectionIndex = useCallback((): number => {
    const els = getSectionElements();
    if (!els.length) return 0;
    const probeY = window.innerHeight * 0.38;
    let bestIdx = 0;
    let bestDist = Infinity;

    for (let idx = 0; idx < els.length; idx++) {
      const rect = els[idx].getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom >= probeY) {
        return idx;
      }
      const dist = Math.min(Math.abs(rect.top - probeY), Math.abs(rect.bottom - probeY));
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    }
    return bestIdx;
  }, [getSectionElements]);

  const goToSection = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(index, PORTFOLIO_SECTIONS.length - 1));
      const sec = PORTFOLIO_SECTIONS[clamped];
      const el = document.getElementById(sec.id);
      if (!el) return;

      setActiveSectionIndex(clamped);
      activeIdxRef.current = clamped;

      if (clamped === 0 || sec.id === 'what-i-do' || sec.id === 'work') {
        scrollWithTransition(clamped === 0 ? 0 : el, 0);
      } else {
        scrollWithTransition(el, -16);
      }
    },
    [scrollWithTransition]
  );

  const stepSection = useCallback(
    (dir: 1 | -1) => {
      const current = computeClosestSectionIndex();
      goToSection(current + dir);
    },
    [computeClosestSectionIndex, goToSection]
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setAutoSnapEnabled(false);
      return;
    }

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.2,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Sync active section index cleanly even after async Suspense resolves
    const observer = new IntersectionObserver(
      (entries) => {
        const best = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!best) return;
        const foundIdx = PORTFOLIO_SECTIONS.findIndex((s) => s.id === best.target.id);
        if (foundIdx >= 0 && foundIdx !== activeIdxRef.current) {
          activeIdxRef.current = foundIdx;
          setActiveSectionIndex(foundIdx);
        }
      },
      { rootMargin: '-28% 0px -42% 0px', threshold: [0.1, 0.35, 0.65] }
    );

    const observeAllSections = () => {
      observer.disconnect();
      getSectionElements().forEach((el) => observer.observe(el));
    };
    observeAllSections();

    const syncAfterMount = () => {
      observeAllSections();
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };

    const refreshId = window.setTimeout(syncAfterMount, 450);
    document.fonts?.ready.then(syncAfterMount).catch(() => {});

    // Intercept local hash links so Lenis glides accurately even past pinned ScrollTriggers
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const secIdx = PORTFOLIO_SECTIONS.findIndex((s) => s.id === href.slice(1));
      if (secIdx >= 0) {
        e.preventDefault();
        goToSection(secIdx);
        return;
      }
      const el = document.querySelector(href);
      if (el) {
        e.preventDefault();
        scrollWithTransition(el as HTMLElement, -16);
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      window.clearTimeout(refreshId);
      observer.disconnect();
      document.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [getSectionElements, goToSection, scrollWithTransition]);

  const scrollTo = useCallback(
    (target: string | number) => {
      if (typeof target === 'string' && target.startsWith('#')) {
        const idx = PORTFOLIO_SECTIONS.findIndex((s) => s.id === target.slice(1));
        if (idx >= 0) {
          goToSection(idx);
          return;
        }
      }
      scrollWithTransition(target, -32);
    },
    [goToSection, scrollWithTransition]
  );

  const pauseScroll = useCallback(() => {
    pausedRef.current = true;
    lenisRef.current?.stop();
  }, []);

  const resumeScroll = useCallback(() => {
    pausedRef.current = false;
    lenisRef.current?.start();
  }, []);

  return (
    <SmoothScrollContext.Provider
      value={{
        scrollTo,
        pauseScroll,
        resumeScroll,
        activeSectionIndex,
        autoSnapEnabled,
        setAutoSnapEnabled,
        goToSection,
        stepSection,
      }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
}
