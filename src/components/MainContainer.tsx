import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PropsWithChildren, useEffect, useState } from 'react';
import About from './About';
import ArcadeGame from './ArcadeGame';
import { CommandPalette } from './CommandPalette';
import Contact from './Contact';
import CredentialsSection from './CredentialsSection';
import Cursor from './Cursor';
import Education from './Education';
import Landing from './Landing';
import Leadership from './Leadership';
import Navbar from './Navbar';
import { PageTransitionVeil } from './PageTransitionVeil';
import SocialIcons from './SocialIcons';
import { SpaceBackdrop } from './SpaceBackdrop';
import TechStack from './TechStack';
import { WebResumeModal } from './WebResumeModal';
import WhatIDo from './WhatIDo';
import Work from './Work';
import { useTheme } from '../context/ThemeProvider';
import setSplitText from './utils/splitText';

const MainContainer = ({ children }: PropsWithChildren) => {
  const [isDesktopView, setIsDesktopView] = useState<boolean>(
    typeof window !== 'undefined' ? window.innerWidth > 1024 : true
  );
  const [commandOpen, setCommandOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    let lastWidth = window.innerWidth;
    setSplitText();
    setIsDesktopView(lastWidth > 1024);

    let resizeTimer = 0;
    const resizeHandler = () => {
      const nextWidth = window.innerWidth;
      if (nextWidth === lastWidth) return;
      lastWidth = nextWidth;
      setIsDesktopView(nextWidth > 1024);
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        setSplitText();
        ScrollTrigger.refresh();
      }, 150);
    };

    window.addEventListener('resize', resizeHandler, { passive: true });
    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', resizeHandler);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="container-main">
      <Cursor />
      <PageTransitionVeil />
      <Navbar onOpenCommandPalette={() => setCommandOpen(true)} />
      <SocialIcons onOpenResume={() => setResumeOpen(true)} />
      <WebResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      {isDesktopView && children}
      <div id="smooth-wrapper">
        <SpaceBackdrop />
        <div id="smooth-content" className="relative z-[2]">
          <div className="container-main">
            <Landing>{!isDesktopView && children}</Landing>
            <About />
            <div className="post-about-stage">
              <Education />
              <WhatIDo />
              <Work />
              <CredentialsSection />
              <Leadership />
              <TechStack />
              <ArcadeGame />
              <Contact />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContainer;
