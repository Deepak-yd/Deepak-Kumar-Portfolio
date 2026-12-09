import { useEffect } from 'react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { MdVerified } from 'react-icons/md';
import { TbMail, TbNotes } from 'react-icons/tb';
import { PROFILE } from '../data/resume';
import HoverLinks from './HoverLinks';
import './styles/SocialIcons.css';

const SocialIcons = () => {
  useEffect(() => {
    const social = document.getElementById('social');
    if (!social || window.matchMedia('(hover: none)').matches) return;

    const cleanups: Array<() => void> = [];

    social.querySelectorAll('span').forEach((item) => {
      const elem = item as HTMLElement;
      const link = elem.querySelector('a') as HTMLElement | null;
      if (!link) return;

      let rect = elem.getBoundingClientRect();
      let mouseX = rect.width / 2;
      let mouseY = rect.height / 2;
      let currentX = mouseX;
      let currentY = mouseY;
      let rafId = 0;

      const updatePosition = () => {
        currentX += (mouseX - currentX) * 0.12;
        currentY += (mouseY - currentY) * 0.12;
        link.style.setProperty('--siLeft', `${currentX}px`);
        link.style.setProperty('--siTop', `${currentY}px`);
        rafId = window.requestAnimationFrame(updatePosition);
      };

      const onMouseMove = (e: MouseEvent) => {
        rect = elem.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        if (x < 48 && x > 2 && y < 48 && y > 2) {
          mouseX = x;
          mouseY = y;
        } else {
          mouseX = rect.width / 2;
          mouseY = rect.height / 2;
        }
      };

      document.addEventListener('mousemove', onMouseMove, { passive: true });
      rafId = window.requestAnimationFrame(updatePosition);

      cleanups.push(() => {
        window.cancelAnimationFrame(rafId);
        document.removeEventListener('mousemove', onMouseMove);
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        <span>
          <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub">
            <FaGithub />
          </a>
        </span>
        <span>
          <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FaLinkedinIn />
          </a>
        </span>
        <span>
          <a href={PROFILE.credlyUrl} target="_blank" rel="noreferrer" aria-label="Credly Badges">
            <MdVerified />
          </a>
        </span>
        <span>
          <a href={`mailto:${PROFILE.email}`} aria-label="Email Deepak">
            <TbMail />
          </a>
        </span>
      </div>

      <a className="resume-button" href="#credentials">
        <HoverLinks text="RESUME" />
        <span>
          <TbNotes />
        </span>
      </a>
    </div>
  );
};

export default SocialIcons;
