import { MdArrowOutward } from 'react-icons/md';
import { TbFileText } from 'react-icons/tb';
import { CODING_PROFILES } from '../data/resume';
import { BrandIcon } from './BrandIcon';
import './styles/SocialIcons.css';

interface SocialIconsProps {
  onOpenResume: () => void;
}

const SocialIcons = ({ onOpenResume }: SocialIconsProps) => {
  return (
    <div className="icons-section">
      {/* Compact Monochrome Coding Links Dock (desktop left corner) */}
      <nav
        className="coding-telemetry-dock"
        id="social"
        aria-label="Coding platform profiles"
      >
        <div className="coding-dock-list">
          {CODING_PROFILES.map((profile) => (
            <a
              key={profile.id}
              href={profile.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${profile.name} profile (${profile.handle})`}
              title={`${profile.name} · @${profile.handle}`}
              className="coding-profile-pill group"
            >
              <BrandIcon name={profile.id} className="h-3.5 w-3.5 shrink-0 opacity-85 group-hover:opacity-100 transition-opacity" />
              <span className="coding-profile-label">{profile.name}</span>
              <MdArrowOutward className="coding-profile-arrow" aria-hidden="true" />
            </a>
          ))}
        </div>
      </nav>

      {/* Bottom-right Emerald-Dot Status Pill (matching reference video's floating pill) */}
      <button
        type="button"
        onClick={onOpenResume}
        className="resume-button"
        aria-label="Open Interactive Web Resume"
      >
        <span className="resume-status-dot" aria-hidden="true" />
        <span>Resume &amp; PDF</span>
        <TbFileText className="h-3.5 w-3.5 text-zinc-300" />
      </button>
    </div>
  );
};

export default SocialIcons;
