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

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pausedRef = useRef(false);
  const transitionLockUntilRef = useRef(0);
  const wheelAccumRef = useRef(0);
  const wheelResetTimerRef = useRef<number>(0);

  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const activeIdxRef = useRef(0);

  const [autoSnapEnabled, setAutoSnapEnabled] = useState(true);
  const autoSnapRef = useRef(true);

  useEffect(() => {
    autoSnapRef.current = autoSnapEnabled;
  }, [autoSnapEnabled]);

  useEffect(() => {
    activeIdxRef.current = activeSectionIndex;
  }, [activeSectionIndex]);

  const scrollWithTransition = useCallback((target: string | number | HTMLElement, offset = -24) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset,
        duration: 1.05,
        easing: easeOutExpo,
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

    els.forEach((el, idx) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom >= probeY) {
        bestIdx = idx;
        bestDist = 0;
      } else {
        const dist = Math.min(Math.abs(rect.top - probeY), Math.abs(rect.bottom - probeY));
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      }
    });
    return bestIdx;
  }, [getSectionElements]);

  const goToSection = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(index, PORTFOLIO_SECTIONS.length - 1));
      const sec = PORTFOLIO_SECTIONS[clamped];
      const el = document.getElementById(sec.id);
      if (!el) return;

      transitionLockUntilRef.current = performance.now() + 880;
      setActiveSectionIndex(clamped);
      activeIdxRef.current = clamped;

      if (clamped === 0) {
        scrollWithTransition(0, 0);
      } else {
        scrollWithTransition(el, -56);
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
      lerp: 0.085,
      smoothWheel: false, // Handled cleanly through our auto-step section orchestrator + Lenis easing
      wheelMultiplier: 0.95,
      touchMultiplier: 1.35,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onScrollSync = () => {
      const idx = computeClosestSectionIndex();
      if (idx !== activeIdxRef.current) {
        activeIdxRef.current = idx;
        setActiveSectionIndex(idx);
      }
    };
    window.addEventListener('scroll', onScrollSync, { passive: true });

    // Intercept local hash links for weighted inertial scroll
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const targetId = href.slice(1);
      const secIdx = PORTFOLIO_SECTIONS.findIndex((s) => s.id === targetId);
      if (secIdx >= 0) {
        e.preventDefault();
        goToSection(secIdx);
        return;
      }
      const el = document.querySelector(href);
      if (el) {
        e.preventDefault();
        scrollWithTransition(el as HTMLElement, -28);
      }
    };

    const handleDirectionalStep = (dir: 1 | -1): boolean => {
      const els = getSectionElements();
      const idx = computeClosestSectionIndex();
      const currentEl = els[idx];
      if (!currentEl) return false;

      const rect = currentEl.getBoundingClientRect();
      const vh = window.innerHeight;

      if (dir === 1) {
        const overflowBottom = rect.bottom - vh;
        if (overflowBottom > 110) {
          const stepPx = Math.min(overflowBottom + 32, vh * 0.72);
          transitionLockUntilRef.current = performance.now() + 680;
          scrollWithTransition(window.scrollY + stepPx, 0);
          return true;
        }
        if (idx < els.length - 1) {
          goToSection(idx + 1);
          return true;
        }
        return false;
      } else {
        const overflowTop = -rect.top;
        if (idx > 0 && overflowTop > 115) {
          const stepPx = Math.min(overflowTop + 56, vh * 0.72);
          transitionLockUntilRef.current = performance.now() + 680;
          scrollWithTransition(Math.max(0, window.scrollY - stepPx), 0);
          return true;
        }
        if (idx > 0) {
          goToSection(idx - 1);
          return true;
        }
        return false;
      }
    };

    // Wheel-driven automatic component transitions
    const handleWheel = (e: WheelEvent) => {
      if (!autoSnapRef.current || pausedRef.current) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-lenis-prevent], input, textarea, select')) return;
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;

      e.preventDefault();

      const now = performance.now();
      if (now < transitionLockUntilRef.current) return;

      wheelAccumRef.current += e.deltaY;
      window.clearTimeout(wheelResetTimerRef.current);
      wheelResetTimerRef.current = window.setTimeout(() => {
        wheelAccumRef.current = 0;
      }, 160);

      if (Math.abs(wheelAccumRef.current) < 22) return;
      const dir: 1 | -1 = wheelAccumRef.current > 0 ? 1 : -1;
      wheelAccumRef.current = 0;

      handleDirectionalStep(dir);
    };

    // Touch swipe transitions at section boundaries on mobile
    let touchStartY = 0;
    const onTouchStart = (e: TouchEvent) => {
      if (!autoSnapRef.current || pausedRef.current) return;
      touchStartY = e.touches[0]?.clientY ?? 0;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!autoSnapRef.current || pausedRef.current) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-lenis-prevent]')) return;
      const endY = e.changedTouches[0]?.clientY ?? touchStartY;
      const diff = touchStartY - endY;
      if (Math.abs(diff) < 55) return;

      const els = getSectionElements();
      const idx = computeClosestSectionIndex();
      const currentEl = els[idx];
      if (!currentEl) return;

      const rect = currentEl.getBoundingClientRect();
      const vh = window.innerHeight;
      if (diff > 55 && rect.bottom <= vh + 95 && idx < els.length - 1) {
        goToSection(idx + 1);
      } else if (diff < -55 && rect.top >= -85 && idx > 0) {
        goToSection(idx - 1);
      }
    };

    // Keyboard arrow / PageUp / PageDown chapter stepping
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!autoSnapRef.current || pausedRef.current) return;
      const tag = (e.target as HTMLElement | null)?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        handleDirectionalStep(1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        handleDirectionalStep(-1);
      }
    };

    document.addEventListener('click', handleAnchorClick);
    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      window.removeEventListener('scroll', onScrollSync);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(wheelResetTimerRef.current);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [computeClosestSectionIndex, getSectionElements, goToSection, scrollWithTransition]);

  const scrollTo = useCallback(
    (target: string | number) => {
      if (typeof target === 'string' && target.startsWith('#')) {
        const idx = PORTFOLIO_SECTIONS.findIndex((s) => s.id === target.slice(1));
        if (idx >= 0) {
          goToSection(idx);
          return;
        }
      }
      scrollWithTransition(target, -28);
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
