import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Mail, Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeProvider';
import { PROFILE } from '../data/resume';
import { useSmoothScroll } from './SmoothScrollContext';
import './styles/Navbar.css';

interface NavbarProps {
  onOpenCommandPalette?: () => void;
}

const NAV_ITEMS = [
  { id: 'landingDiv', label: 'HOME', href: '#landingDiv' },
  { id: 'about', label: 'ABOUT', href: '#about' },
  { id: 'education', label: 'EDUCATION', href: '#education' },
  { id: 'what-i-do', label: 'CRAFT', href: '#what-i-do' },
  { id: 'work', label: 'WORK', href: '#work' },
  { id: 'leadership', label: 'LEADERSHIP', href: '#leadership' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
] as const;

const Navbar = ({ onOpenCommandPalette }: NavbarProps) => {
  const [activeId, setActiveId] = useState<string>('landingDiv');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pauseScroll, resumeScroll, scrollTo } = useSmoothScroll();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
        rootMargin: '-28% 0px -48% 0px',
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

  function handleMobileNav(href: string, id: string) {
    setActiveId(id);
    setMobileOpen(false);
    window.setTimeout(() => scrollTo(href), 140);
  }

  return (
    <>
      <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="navbar-left">
          <a href="#landingDiv" className="navbar-brand" data-cursor="disable">
            <span className="navbar-brand-mark" aria-hidden="true">D</span>
            <span className="navbar-title">DEEPAK.</span>
          </a>
        </div>

        <nav className="hidden md:flex items-center gap-6" aria-label="Primary navigation">
          <ul className="nav-minimal-list">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => setActiveId(item.id)}
                    data-cursor="disable"
                    className={`nav-minimal-link ${isActive ? 'is-active' : ''}`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            onClick={toggleTheme}
            data-cursor="disable"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="nav-theme-btn"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5" />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
          </button>

          {onOpenCommandPalette && (
            <button
              type="button"
              onClick={onOpenCommandPalette}
              data-cursor="disable"
              aria-label="Open command navigator"
              className="nav-cmd-btn"
            >
              ⌘K
            </button>
          )}
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="nav-theme-btn"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5" />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
          </button>
          {onOpenCommandPalette && (
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open command navigator"
              className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] font-semibold text-zinc-200"
            >
              ⌘K
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition hover:border-white/40"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-[9998] flex items-start justify-center bg-black/75 px-4 pt-20 pb-6 backdrop-blur-md md:hidden"
          >
            <motion.div
              data-lenis-prevent
              initial={{ opacity: 0, y: -14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass-modal w-full max-w-sm rounded-3xl p-5 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-zinc-400">
                  Navigation
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  AWS 981/1000
                </span>
              </div>

              <div className="divide-y divide-white/[0.08]">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleMobileNav(item.href, item.id)}
                      className={`flex w-full items-center justify-between py-3.5 text-left transition ${
                        isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-[10px] text-zinc-500">0{idx}</span>
                        <span className="font-display text-sm font-semibold tracking-[0.14em]">
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-zinc-400" />
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-white/10 pt-3 space-y-2.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs text-zinc-200"
                >
                  <span className="flex items-center gap-2 truncate">
                    <Mail className="h-4 w-4 shrink-0 text-zinc-300" />
                    <span className="truncate font-mono">{PROFILE.email}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                </a>

                <div className="grid grid-cols-3 gap-2">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl border border-white/10 bg-white/[0.03] py-2 text-center font-mono text-[11px] text-zinc-300"
                  >
                    GitHub
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl border border-white/10 bg-white/[0.03] py-2 text-center font-mono text-[11px] text-zinc-300"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={PROFILE.credlyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl border border-white/10 bg-white/[0.03] py-2 text-center font-mono text-[11px] text-zinc-300"
                  >
                    Credly
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="nav-fade" />
    </>
  );
};

export default Navbar;
