import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Mail, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/resume';
import HoverLinks from './HoverLinks';
import { useSmoothScroll } from './SmoothScrollContext';
import './styles/Navbar.css';

interface NavbarProps {
  onOpenCommandPalette?: () => void;
}

const NAV_ITEMS = [
  { id: 'about', index: '01', label: 'ABOUT', href: '#about' },
  { id: 'work', index: '02', label: 'WORK', href: '#work' },
  { id: 'credentials', index: '03', label: 'CERTS', href: '#credentials' },
  { id: 'contact', index: '04', label: 'CONTACT', href: '#contact' },
] as const;

const Navbar = ({ onOpenCommandPalette }: NavbarProps) => {
  const [activeId, setActiveId] = useState<string>('about');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pauseScroll, resumeScroll, scrollTo } = useSmoothScroll();

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-32% 0px -45% 0px',
        threshold: [0.1, 0.35, 0.65],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      pauseScroll();
    } else {
      resumeScroll();
    }
    return () => resumeScroll();
  }, [mobileOpen, pauseScroll, resumeScroll]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const currentHighlight = hoveredId ?? activeId;

  function handleMobileNav(href: string, id: string) {
    setActiveId(id);
    setMobileOpen(false);
    window.setTimeout(() => scrollTo(href), 140);
  }

  return (
    <>
      <div className="header">
        <div className="navbar-left">
          <a href="#landingDiv" className="navbar-title" data-cursor="disable">
            DEEPAK.K
          </a>

          <a
            href={`mailto:${PROFILE.email}`}
            className="navbar-connect"
            data-cursor="disable"
          >
            {PROFILE.email}
          </a>
        </div>

        {/* Desktop Liquid-Glass Floating Nav Dock */}
        <nav className="nav-dock hidden md:flex" aria-label="Primary navigation">
          <ul
            className="nav-dock-list"
            onMouseLeave={() => setHoveredId(null)}
          >
            {NAV_ITEMS.map((item) => {
              const isHighlighted = currentHighlight === item.id;
              const isActive = activeId === item.id;

              return (
                <li key={item.id} className="nav-dock-item">
                  <a
                    data-href={item.href}
                    href={item.href}
                    onMouseEnter={() => setHoveredId(item.id)}
                    onClick={() => setActiveId(item.id)}
                    className={`nav-pill ${isActive ? 'is-active' : ''}`}
                  >
                    {isHighlighted && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="nav-pill-bg"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 32,
                        }}
                      />
                    )}

                    <span className="nav-pill-content">
                      <span className="nav-pill-index" aria-hidden="true">
                        {item.index}
                      </span>
                      <HoverLinks text={item.label} />
                    </span>

                    <span
                      className={`nav-pill-dot ${isActive ? 'is-visible' : ''}`}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              );
            })}

            {onOpenCommandPalette && (
              <li className="nav-dock-cmd-wrap">
                <button
                  type="button"
                  onClick={onOpenCommandPalette}
                  data-cursor="disable"
                  aria-label="Open command navigator"
                  className="nav-cmd-btn"
                >
                  <span className="nav-cmd-key">⌘K</span>
                </button>
              </li>
            )}
          </ul>
        </nav>

        {/* Mobile Compact Controls */}
        <div className="flex items-center gap-2 md:hidden justify-self-end">
          {onOpenCommandPalette && (
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open command navigator"
              className="liquid-glass-pill rounded-full px-3 py-1.5 font-mono text-xs font-semibold text-[#c2a4ff]"
            >
              ⌘K
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="liquid-glass-pill flex h-10 w-10 items-center justify-center rounded-full text-[#eae5ec] transition hover:border-[#c2a4ff]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Liquid Transparent Mobile Navigation Pop-Up Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-[9998] flex items-start justify-center bg-black/65 px-4 pt-20 pb-6 backdrop-blur-lg md:hidden"
          >
            <motion.div
              data-lenis-prevent
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass-modal w-full max-w-sm rounded-3xl p-5 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#c2a4ff]">
                  Navigation
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300 border border-emerald-400/25">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  AWS 981/1000
                </span>
              </div>

              <div className="space-y-2">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleMobileNav(item.href, item.id)}
                      className={`flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left transition ${
                        isActive
                          ? 'border border-[#c2a4ff]/50 bg-[#c2a4ff]/15 text-white'
                          : 'border border-white/10 bg-white/[0.03] text-[#eae5ec]/85 hover:border-white/25'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-xs text-[#c2a4ff]">{item.index}</span>
                        <span className="font-display text-sm font-semibold tracking-wider">
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#c2a4ff]" />
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-white/10 pt-3 space-y-2.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs text-[#eae5ec]"
                >
                  <span className="flex items-center gap-2 truncate">
                    <Mail className="h-4 w-4 shrink-0 text-[#c2a4ff]" />
                    <span className="truncate font-mono">{PROFILE.email}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#c2a4ff]" />
                </a>

                <div className="grid grid-cols-3 gap-2">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl border border-white/10 bg-white/[0.04] py-2 text-center font-mono text-[11px] text-[#eae5ec]/85"
                  >
                    GitHub
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl border border-white/10 bg-white/[0.04] py-2 text-center font-mono text-[11px] text-[#eae5ec]/85"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={PROFILE.credlyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl border border-white/10 bg-white/[0.04] py-2 text-center font-mono text-[11px] text-[#eae5ec]/85"
                  >
                    Credly
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
