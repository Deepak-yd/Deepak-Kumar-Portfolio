import { TbFileText } from 'react-icons/tb';
import { CODING_PROFILES } from '../data/resume';
import { BrandIcon } from './BrandIcon';
import HoverLinks from './HoverLinks';
import './styles/SocialIcons.css';

interface SocialIconsProps {
  onOpenResume: () => void;
}

const SocialIcons = ({ onOpenResume }: SocialIconsProps) => {
  return (
    <div className="icons-section">
      {/* Official Coding Platform Profile Links */}
      <div className="social-icons liquid-glass-pill" id="social">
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
            <BrandIcon name={profile.id} className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110" />
            <span className="coding-profile-label">{profile.name}</span>
          </a>
        ))}
      </div>

      {/* Interactive Web Resume Button */}
      <button
        type="button"
        onClick={onOpenResume}
        className="resume-button liquid-glass-pill"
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
