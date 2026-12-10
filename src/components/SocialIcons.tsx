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
      {/* Vertical Coding Platform Profile List */}
      <nav
        className="social-icons liquid-glass"
        id="social"
        aria-label="Coding platform profiles"
      >
        {CODING_PROFILES.map((profile) => (
          <a
            key={profile.id}
            href={profile.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`${profile.name} profile (${profile.handle})`}
            title={`${profile.name} · ${profile.handle}`}
            className="coding-profile-pill group"
          >
            <span
              className="coding-profile-dot"
              style={{ backgroundColor: profile.accent }}
              aria-hidden="true"
            />
            <BrandIcon
              name={profile.id}
              className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:scale-110 sm:h-4 sm:w-4"
            />
            <span className="coding-profile-label">{profile.name}</span>
            <MdArrowOutward className="coding-profile-arrow" aria-hidden="true" />
          </a>
        ))}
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
