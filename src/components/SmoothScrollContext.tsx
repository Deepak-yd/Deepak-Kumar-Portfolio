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
ScrollTrigger.config({ ignoreMobileResize: true, limitCallbacks: true });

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

export interface PageTransitionEvent {
  id: string;
  label: string;
  short: string;
  dir: 1 | -1;
  seq: number;
}

interface SmoothScrollContextValue {
  scrollTo: (target: string | number) => void;
  pauseScroll: () => void;
  resumeScroll: () => void;
  activeSectionIndex: number;
  autoSnapEnabled: boolean;
  setAutoSnapEnabled: (val: boolean) => void;
  transitionEvent: PageTransitionEvent | null;
  goToSection: (index: number, dirOverride?: 1 | -1) => void;
  stepSection: (dir: 1 | -1) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
  pauseScroll: () => {},
  resumeScroll: () => {},
  activeSectionIndex: 0,
  autoSnapEnabled: true,
  setAutoSnapEnabled: () => {},
  transitionEvent: null,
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

  const [autoSnapEnabled, setAutoSnapEnabled] = useState(true);
  const [transitionEvent, setTransitionEvent] = useState<PageTransitionEvent | null>(null);
  const transitionSeqRef = useRef(0);
  const transitionClearRef = useRef(0);
  const isAutoScrollingRef = useRef(false);
  const autoScrollUnlockRef = useRef(0);

  useEffect(() => {
    activeIdxRef.current = activeSectionIndex;
  }, [activeSectionIndex]);

  const firePageTransition = useCallback((sec: (typeof PORTFOLIO_SECTIONS)[number], dir: 1 | -1) => {
    transitionSeqRef.current += 1;
    const evt: PageTransitionEvent = {
      id: sec.id,
      label: sec.label,
      short: sec.short,
      dir,
      seq: transitionSeqRef.current,
    };
    setTransitionEvent(evt);
    window.clearTimeout(transitionClearRef.current);
    transitionClearRef.current = window.setTimeout(() => {
      setTransitionEvent(null);
    }, 500);

    // Notify arriving section right after the veil sweeps so its content assembles cleanly
    window.setTimeout(() => {
      window.dispatchEvent(new CustomEvent('deepak:page-enter', { detail: { id: sec.id, dir } }));
    }, 150);
  }, []);

  const scrollWithTransition = useCallback(
    (target: string | number | HTMLElement, offset = -24, onComplete?: () => void) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, {
          offset,
          duration: 0.85,
          easing: easeOutQuart,
          onComplete,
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
      onComplete?.();
    },
    []
  );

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
    (index: number, dirOverride?: 1 | -1) => {
      const clamped = Math.max(0, Math.min(index, PORTFOLIO_SECTIONS.length - 1));
      const sec = PORTFOLIO_SECTIONS[clamped];
      const el = document.getElementById(sec.id);
      if (!el) return;

      const prevIdx = activeIdxRef.current;
      const dir: 1 | -1 = dirOverride ?? (clamped >= prevIdx ? 1 : -1);

      setActiveSectionIndex(clamped);
      activeIdxRef.current = clamped;

      isAutoScrollingRef.current = true;
      window.clearTimeout(autoScrollUnlockRef.current);
      const unlock = () => {
        window.clearTimeout(autoScrollUnlockRef.current);
        autoScrollUnlockRef.current = window.setTimeout(() => {
          isAutoScrollingRef.current = false;
        }, 140);
      };
      autoScrollUnlockRef.current = window.setTimeout(() => {
        isAutoScrollingRef.current = false;
      }, 950);

      firePageTransition(sec, dir);

      if (clamped === 0 || sec.id === 'work' || sec.id === 'what-i-do') {
        scrollWithTransition(clamped === 0 ? 0 : el, 0, unlock);
      } else {
        scrollWithTransition(el, -12, unlock);
      }
    },
    [firePageTransition, scrollWithTransition]
  );

  const stepSection = useCallback(
    (dir: 1 | -1) => {
      const current = computeClosestSectionIndex();
      goToSection(current + dir, dir);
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
      lerp: 0.12,
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.15,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Sync active section highlight quietly on normal scroll (full-page veil runs on page switches)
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
          window.dispatchEvent(
            new CustomEvent('deepak:page-enter', { detail: { id: PORTFOLIO_SECTIONS[foundIdx].id } })
          );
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

    // Check if the user is currently scrubbing inside a pinned GSAP timeline (must never hijack mid-pin)
    const isInsidePinnedScrub = (): boolean => {
      const scrollY = window.scrollY;
      const st = ScrollTrigger.getById('portrait-tl1');
      if (st && st.isActive && scrollY > st.start + 18 && scrollY < st.end - 18) {
        return true;
      }
      return false;
    };

    // Smart Scroll-Hold at TRUE section edges (never intercepts mid-section reading or mid-pin scrubbing)
    let settleTimer = 0;
    let holdTimer = 0;
    let lastDir: 1 | -1 = 1;
    let edgeHoldDelta = 0;
    let lastEdgeWheelAt = 0;
    let keyHoldTimer = 0;
    let keyHeldDir: 1 | -1 | null = null;

    const tryBoundarySwitch = (dir: 1 | -1, immediateHold: boolean) => {
      if (pausedRef.current || isAutoScrollingRef.current || isInsidePinnedScrub()) return;

      const curIdx = computeClosestSectionIndex();
      const curSec = PORTFOLIO_SECTIONS[curIdx];
      const curEl = document.getElementById(curSec.id);
      if (!curEl) return;

      const vh = window.innerHeight || 800;
      const rect = curEl.getBoundingClientRect();

      if (dir > 0) {
        const nextIdx = Math.min(curIdx + 1, PORTFOLIO_SECTIONS.length - 1);
        if (nextIdx === curIdx) return;
        const nextEl = document.getElementById(PORTFOLIO_SECTIONS[nextIdx].id);
        const nextRect = nextEl?.getBoundingClientRect();
        if (!nextRect) return;

        // Only switch when user is truly crossing into next section OR holding scroll with bottom already in viewport
        const atBottomEdge = nextRect.top <= vh + 24 && nextRect.top >= vh * 0.25 && rect.top <= -24;
        const straddlingNext = nextRect.top > vh * 0.14 && nextRect.top < vh * 0.64;
        if ((immediateHold && atBottomEdge) || (!immediateHold && straddlingNext)) {
          edgeHoldDelta = 0;
          goToSection(nextIdx, 1);
        }
      } else {
        const prevIdx = Math.max(curIdx - 1, 0);
        if (prevIdx === curIdx) return;
        const atTopEdge = rect.top >= -24 && rect.top <= vh * 0.45;
        const straddlingPrev = rect.top > vh * 0.26 && rect.top < vh * 0.78;
        if ((immediateHold && atTopEdge) || (!immediateHold && straddlingPrev)) {
          edgeHoldDelta = 0;
          goToSection(prevIdx, -1);
        }
      }
    };

    const scheduleSettle = (dir: 1 | -1) => {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        tryBoundarySwitch(dir, false);
      }, 320);
    };

    const handleWheel = (e: WheelEvent) => {
      if (pausedRef.current || isAutoScrollingRef.current) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('[role="dialog"], [aria-modal="true"]')) return;
      if (Math.abs(e.deltaY) < 4) return;

      const dir: 1 | -1 = e.deltaY > 0 ? 1 : -1;
      const now = performance.now();
      if (dir !== lastDir || now - lastEdgeWheelAt > 420) {
        edgeHoldDelta = 0;
      }
      lastDir = dir;
      lastEdgeWheelAt = now;

      // Only accumulate hold impulse when already near a true section boundary
      if (!isInsidePinnedScrub()) {
        const curIdx = computeClosestSectionIndex();
        const curEl = document.getElementById(PORTFOLIO_SECTIONS[curIdx].id);
        const vh = window.innerHeight || 800;
        const rect = curEl?.getBoundingClientRect();
        const nearEdge =
          rect &&
          ((dir > 0 && rect.bottom <= vh + 40 && rect.top <= -20) ||
            (dir < 0 && rect.top >= -40 && curIdx > 0));

        if (nearEdge) {
          edgeHoldDelta += Math.abs(e.deltaY);
          window.clearTimeout(holdTimer);
          if (edgeHoldDelta >= 150) {
            holdTimer = window.setTimeout(() => {
              tryBoundarySwitch(dir, true);
              edgeHoldDelta = 0;
            }, 180);
          }
        } else {
          edgeHoldDelta = 0;
        }
      } else {
        edgeHoldDelta = 0;
      }

      scheduleSettle(dir);
    };

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0]?.clientY ?? 0;
    };
    const handleTouchEnd = (e: TouchEvent) => {
      if (pausedRef.current || isAutoScrollingRef.current) return;
      const touchEndY = e.changedTouches[0]?.clientY ?? touchStartY;
      const diff = touchStartY - touchEndY;
      if (Math.abs(diff) < 28) return;
      const dir: 1 | -1 = diff > 0 ? 1 : -1;
      lastDir = dir;
      scheduleSettle(dir);
    };

    const handleKeyDownHold = (e: KeyboardEvent) => {
      if (pausedRef.current || isAutoScrollingRef.current) return;
      const activeTag = (document.activeElement?.tagName || '').toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select') return;

      let dir: 1 | -1 | null = null;
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)) {
        dir = 1;
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey)) {
        dir = -1;
      }
      if (!dir) return;

      if (e.repeat && !isInsidePinnedScrub()) {
        if (keyHeldDir === dir) return;
        keyHeldDir = dir;
        window.clearTimeout(keyHoldTimer);
        keyHoldTimer = window.setTimeout(() => {
          tryBoundarySwitch(dir!, true);
        }, 160);
      }
    };

    const handleKeyUpHold = () => {
      keyHeldDir = null;
      window.clearTimeout(keyHoldTimer);
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('keydown', handleKeyDownHold);
    window.addEventListener('keyup', handleKeyUpHold);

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
      window.clearTimeout(settleTimer);
      window.clearTimeout(holdTimer);
      window.clearTimeout(keyHoldTimer);
      window.clearTimeout(transitionClearRef.current);
      window.clearTimeout(autoScrollUnlockRef.current);
      observer.disconnect();
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('keydown', handleKeyDownHold);
      window.removeEventListener('keyup', handleKeyUpHold);
      document.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [computeClosestSectionIndex, firePageTransition, getSectionElements, goToSection, scrollWithTransition]);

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
        transitionEvent,
        goToSection,
        stepSection,
      }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
}
