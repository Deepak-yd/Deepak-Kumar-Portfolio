import { lazy, PropsWithChildren, Suspense, useEffect, useState } from 'react';
import About from './About';
import Career from './Career';
import { CommandPalette } from './CommandPalette';
import Contact from './Contact';
import CredentialsSection from './CredentialsSection';
import Cursor from './Cursor';
import Landing from './Landing';
import Navbar from './Navbar';
import { ScrollTelemetryHUD } from './ScrollTelemetryHUD';
import SocialIcons from './SocialIcons';
import { WebResumeModal } from './WebResumeModal';
import WhatIDo from './WhatIDo';
import Work from './Work';
import setSplitText from './utils/splitText';

const TechStack = lazy(() => import('./TechStack'));

const MainContainer = ({ children }: PropsWithChildren) => {
  const [isDesktopView, setIsDesktopView] = useState<boolean>(
    typeof window !== 'undefined' ? window.innerWidth > 1024 : true
  );
  const [commandOpen, setCommandOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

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
      resizeTimer = window.setTimeout(() => setSplitText(), 150);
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
      <ScrollTelemetryHUD />
      <Cursor />
      <Navbar onOpenCommandPalette={() => setCommandOpen(true)} />
      <SocialIcons onOpenResume={() => setResumeOpen(true)} />
      <WebResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        theme="dark"
        onToggleTheme={() => {}}
      />
      {isDesktopView && children}
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <div className="container-main">
            <Landing>{!isDesktopView && children}</Landing>
            <About />
            <WhatIDo />
            <Career />
            <Work />
            <Suspense fallback={<div className="py-20 text-center text-xs">Loading 3D Stack...</div>}>
              <TechStack />
            </Suspense>
            <CredentialsSection />
            <Contact />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContainer;
