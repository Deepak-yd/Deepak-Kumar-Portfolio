import { useEffect, useState } from 'react';
import './styles/Loading.css';
import { useLoading } from '../context/LoadingProvider';
import { useSmoothScroll } from './SmoothScrollContext';

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const { resumeScroll } = useSmoothScroll();
  const [loaded, setLoaded] = useState(false);
  const [clicked, setClicked] = useState(false);

  const clampedPercent = Math.min(Math.max(percent, 0), 100);

  // Step 1: At 100%, switch text to "Open" and transition immediately into the main page
  useEffect(() => {
    if (clampedPercent < 100) return;

    const showOpenTimer = window.setTimeout(() => {
      setLoaded(true);
    }, 120);

    const openCurtainTimer = window.setTimeout(() => {
      setClicked(true);
    }, 450);

    return () => {
      window.clearTimeout(showOpenTimer);
      window.clearTimeout(openCurtainTimer);
    };
  }, [clampedPercent]);

  // Step 2: Reveal main page immediately and unmount the preloader right after fade-out
  useEffect(() => {
    if (!clicked) return;

    let cancelled = false;
    document.body.style.overflowY = 'auto';
    resumeScroll();

    import('./utils/initialFX').then((module) => {
      if (cancelled) return;
      module.initialFX(resumeScroll);
    });

    const unmountTimer = window.setTimeout(() => {
      if (!cancelled) {
        setIsLoading(false);
      }
    }, 450);

    return () => {
      cancelled = true;
      window.clearTimeout(unmountTimer);
    };
  }, [clicked, resumeScroll, setIsLoading]);

  useEffect(() => {
    return () => {
      document.body.style.overflowY = 'auto';
    };
  }, []);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const { currentTarget: target } = e;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty('--mouse-x', `${x}px`);
    target.style.setProperty('--mouse-y', `${y}px`);
  }

  function handleOpenNow() {
    setLoaded(true);
    setClicked(true);
  }

  return (
    <>
      <div className={`loading-header transition-opacity duration-300 ${clicked ? 'opacity-0 pointer-events-none' : ''}`}>
        <a href="#landingDiv" className="loader-title" data-cursor="disable">
          DEEPAK.K
        </a>
        <div className={`loaderGame ${clicked ? 'loader-out' : ''}`}>
          <div className="loaderGame-container">
            <div className="loaderGame-in">
              {[...Array(27)].map((_, index) => (
                <div className="loaderGame-line" key={index}></div>
              ))}
            </div>
            <div className="loaderGame-ball"></div>
          </div>
        </div>
      </div>

      <div
        className={`loading-screen ${clicked ? 'loading-screen-out' : ''}`}
        onClick={handleOpenNow}
      >
        <div className="loading-marquee overflow-hidden">
          <div className="loading-marquee-track">
            <span>Full-Stack Developer</span>
            <span>AWS Cloud Practitioner</span>
            <span>Java &amp; Spring Boot</span>
            <span>Full-Stack Developer</span>
            <span>AWS Cloud Practitioner</span>
            <span>Java &amp; Spring Boot</span>
          </div>
        </div>

        <div
          className={`loading-wrap ${clicked ? 'loading-clicked' : ''}`}
          onMouseMove={handleMouseMove}
          onClick={(e) => {
            e.stopPropagation();
            handleOpenNow();
          }}
        >
          <div className="loading-hover"></div>
          <div className={`loading-button ${loaded ? 'loading-complete' : ''}`}>
            <div className="loading-container">
              <div className="loading-content">
                <div className="loading-content-in">
                  Loading <span>{clampedPercent}%</span>
                </div>
              </div>
              <div className="loading-box"></div>
            </div>
            <div className="loading-content2">
              <span>{loaded ? 'Open' : 'Welcome'}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Loading;

export const setProgress = (setLoading: (value: number) => void) => {
  let percent = 0;

  let interval = window.setInterval(() => {
    if (percent <= 60) {
      const rand = Math.round(Math.random() * 8) + 4;
      percent = Math.min(percent + rand, 65);
      setLoading(percent);
    } else {
      window.clearInterval(interval);
      interval = window.setInterval(() => {
        percent = Math.min(percent + 4, 96);
        setLoading(percent);
        if (percent >= 96) {
          window.clearInterval(interval);
        }
      }, 220);
    }
  }, 55);

  function clear() {
    window.clearInterval(interval);
    setLoading(100);
  }

  function loaded() {
    return new Promise<number>((resolve) => {
      window.clearInterval(interval);
      interval = window.setInterval(() => {
        if (percent < 100) {
          percent += 4;
          setLoading(Math.min(percent, 100));
        } else {
          setLoading(100);
          resolve(100);
          window.clearInterval(interval);
        }
      }, 6);
    });
  }

  return { loaded, percent, clear };
};
