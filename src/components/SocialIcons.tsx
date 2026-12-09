import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { MdVerified } from 'react-icons/md';
import { TbMail, TbNotes } from 'react-icons/tb';
import { PROFILE } from '../data/resume';
import HoverLinks from './HoverLinks';
import './styles/SocialIcons.css';

const SocialIcons = () => {
  return (
    <div className="icons-section">
      <div className="social-icons liquid-glass-pill" id="social">
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          title="GitHub"
        >
          <FaGithub />
        </a>
        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <FaLinkedinIn />
        </a>
        <a
          href={PROFILE.credlyUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Credly Badges"
          title="Credly Verified Badges"
        >
          <MdVerified />
        </a>
        <a
          href={`mailto:${PROFILE.email}`}
          aria-label="Email Deepak"
          title="Email Deepak"
        >
          <TbMail />
        </a>
      </div>

      <a className="resume-button liquid-glass-pill" href="#credentials">
        <HoverLinks text="CREDENTIALS" />
        <span>
          <TbNotes />
        </span>
      </a>
    </div>
  );
};

export default SocialIcons;
