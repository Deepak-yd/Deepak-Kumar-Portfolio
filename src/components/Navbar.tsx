import HoverLinks from './HoverLinks';
import KLULogo3D from './KLULogo3D';
import { PROFILE } from '../data/resume';
import './styles/Navbar.css';

interface NavbarProps {
  onOpenCommandPalette?: () => void;
}

const Navbar = ({ onOpenCommandPalette }: NavbarProps) => {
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

        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#credentials" href="#credentials">
              <HoverLinks text="CERTS" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
          {onOpenCommandPalette && (
            <li>
              <button
                type="button"
                onClick={onOpenCommandPalette}
                data-cursor="disable"
                aria-label="Open command navigator"
                className="rounded-full border border-white/20 px-2.5 py-0.5 font-mono text-[11px] text-[#c2a4ff] hover:border-[#c2a4ff] transition"
              >
                ⌘K
              </button>
            </li>
          )}
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
