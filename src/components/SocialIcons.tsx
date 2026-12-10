import { MdArrowOutward } from 'react-icons/md';
import { TbFileText } from 'react-icons/tb';
import { CODING_PROFILES } from '../data/resume';
import { BrandIcon } from './BrandIcon';
import HoverLinks from './HoverLinks';
import { useSmoothScroll } from './SmoothScrollContext';
import './styles/SocialIcons.css';

interface SocialIconsProps {
  onOpenResume: () => void;
}

const SocialIcons = ({ onOpenResume }: SocialIconsProps) => {
  const { activeSectionIndex } = useSmoothScroll();
  const boostedGlow = activeSectionIndex >= 5;
  return (
    <div className="icons-section">
      {/* Space-Tech Vertical Coding Telemetry Dock */}
      <nav
        className="social-icons coding-telemetry-dock"
        id="social"
        aria-label="Coding platform profiles"
      >
        <div className="coding-dock-header">
          <span className="coding-dock-pulse" aria-hidden="true" />
          <span>CODING // TELEMETRY</span>
        </div>

        <div className="coding-dock-list">
          {CODING_PROFILES.map((profile) => (
            <a
              key={profile.id}
              href={profile.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${profile.name} profile (${profile.handle})`}
              title={`${profile.name} · ${profile.handle}`}
              style={{ '--plat-accent': profile.accent } as React.CSSProperties}
              className="coding-profile-pill group"
            >
              <span className="coding-profile-emblem">
                <BrandIcon
                  name={profile.id}
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110 sm:h-4.5 sm:w-4.5"
                />
              </span>
              <span className="coding-profile-meta">
                <span className="coding-profile-label">{profile.name}</span>
                <span className="coding-profile-handle">@{profile.handle}</span>
              </span>
              <MdArrowOutward className="coding-profile-arrow" aria-hidden="true" />
            </a>
          ))}
        </div>
      </nav>

      {/* Interactive Web Resume Button */}
      <button
        type="button"
        onClick={onOpenResume}
        className={`resume-button liquid-glass-pill ${boostedGlow ? 'resume-button--cosmic' : ''}`}
        aria-label="Open Interactive Web Resume"
      >
        <HoverLinks text="RESUME" />
        <span>
          <TbFileText />
        </span>
      </button>
    </div>
  );
};

export default SocialIcons;
