import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import HoverLinks from './HoverLinks';
import KLULogo3D from './KLULogo3D';
import { PROFILE } from '../data/resume';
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

  const currentHighlight = hoveredId ?? activeId;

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

        <div className="navbar-center">
          <KLULogo3D href="#about" />
        </div>

        <nav className="nav-dock" aria-label="Primary navigation">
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
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
