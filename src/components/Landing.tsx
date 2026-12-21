import { motion, useReducedMotion } from 'framer-motion';
import { PropsWithChildren, useLayoutEffect, useRef } from 'react';
import { MdArrowDownward, MdArrowOutward } from 'react-icons/md';
import { useLoading } from '../context/LoadingProvider';
import { PROFILE } from '../data/resume';
import { HeroBackgroundCanvas } from './HeroBackgroundCanvas';
import './styles/Landing.css';

const WORDMARK_LETTERS = ['P', 'O', 'R', 'T', 'F', 'O', 'L', 'I', 'O'] as const;
const ASSEMBLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const Landing = ({ children }: PropsWithChildren) => {
  const { isLoading } = useLoading();
  const shouldReduceMotion = useReducedMotion();
  const assembled = !isLoading || Boolean(shouldReduceMotion);

  const wordmarkWrapRef = useRef<HTMLDivElement>(null);
  const wordmarkStretchRef = useRef<HTMLSpanElement>(null);
  const wordmarkTextRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const wrap = wordmarkWrapRef.current;
    const stretch = wordmarkStretchRef.current;
    const text = wordmarkTextRef.current;
    if (!wrap || !stretch || !text) return;

    let active = true;

    const fitWordmark = () => {
      if (!active) return;
      const style = window.getComputedStyle(wrap);
      const padX = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
      const targetWidth = Math.max(0, wrap.clientWidth - padX) * 0.975;
      if (!targetWidth) return;

      // Sum untransformed child offsetWidths + flex gaps so per-letter assembly transforms never skew sizing
      const refSize = 200;
      text.style.fontSize = `${refSize}px`;
      const letters = text.children;
      let measured = 0;
      for (let i = 0; i < letters.length; i++) {
        measured += (letters[i] as HTMLElement).offsetWidth;
      }
      const gapPx = parseFloat(window.getComputedStyle(text).columnGap) || 0;
      if (letters.length > 1) {
        measured += gapPx * (letters.length - 1);
      }
      if (!measured) return;

      const fitted = Math.max(48, (targetWidth / measured) * refSize);
      text.style.fontSize = `${fitted.toFixed(2)}px`;

      // Compute vertical scale inside safe zone between navbar and bottom copy row
      const width = window.innerWidth;
      const isDesktop = width > 1024;
      const isTablet = width >= 640 && width <= 1024;
      const stageHeight = wrap.parentElement?.clientHeight || window.innerHeight * 0.55;
      const targetHeight = isDesktop
        ? window.innerHeight * 0.46
        : isTablet
          ? stageHeight * 0.48
          : stageHeight * 0.42;
      const inkHeight = Math.max(1, text.offsetHeight * 0.74);
      const maxScaleY = isDesktop ? 1.52 : isTablet ? 1.58 : 1.68;
      const scaleY = Math.min(maxScaleY, Math.max(1, targetHeight / inkHeight));
      stretch.style.transform = `scaleY(${scaleY.toFixed(3)})`;
    };

    fitWordmark();
    document.fonts?.load('800 200px "Big Shoulders Display"').then(fitWordmark).catch(() => {});
    document.fonts?.ready.then(fitWordmark).catch(() => {});

    const ro = new ResizeObserver(fitWordmark);
    ro.observe(wrap);
    window.addEventListener('resize', fitWordmark);

    return () => {
      active = false;
      ro.disconnect();
      window.removeEventListener('resize', fitWordmark);
    };
  }, []);

  return (
    <section className="landing-section" id="landingDiv">
      {/* Soft Studio Keylight Glow (keeps galaxy spiral clean with zero stiff circular wireframe rings) */}
      <div className="hero-radar-rings" aria-hidden="true">
        <motion.span
          className="hero-studio-glow"
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.72 }}
          animate={assembled ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.72 }}
          transition={{ duration: 1.1, ease: ASSEMBLE_EASE }}
        />
      </div>

      {/* Python-Simulated Logarithmic Spiral Galaxy Animation */}
      <HeroBackgroundCanvas />

      {/* Centered Stage Wrapper: keeps `PORTFOLIO`, 3D logo medallions & portrait locked together */}
      <div className="hero-stage-center">
        <div
          className="hero-wordmark"
          aria-label="PORTFOLIO"
          ref={wordmarkWrapRef}
        >
          <span className="hero-wordmark-stretch" ref={wordmarkStretchRef}>
            <span
              className={`hero-wordmark-text ${assembled ? 'is-assembled' : ''}`}
              ref={wordmarkTextRef}
              style={{ perspective: 1000 }}
            >
              {WORDMARK_LETTERS.map((ch, idx) => {
                const offset = idx - 4;
                const dir = idx % 2 === 0 ? -1 : 1;
                const bgPosX = (idx / (WORDMARK_LETTERS.length - 1)) * 100;
                return (
                  <motion.span
                    key={`${ch}-${idx}`}
                    className="hero-wordmark-letter hero-gradient-letter"
                    style={{
                      backgroundPosition: `${bgPosX}% 50%`,
                    }}
                    initial={
                      shouldReduceMotion
                        ? false
                        : {
                            opacity: 0,
                            x: -offset * 46,
                            y: dir * 32,
                            z: -220,
                            rotateY: -offset * 14,
                            rotateX: -dir * 36,
                            scale: 0.78,
                            clipPath: dir < 0 ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)',
                          }
                    }
                    animate={
                      assembled
                        ? {
                            opacity: 1,
                            x: 0,
                            y: 0,
                            z: 0,
                            rotateY: 0,
                            rotateX: 0,
                            scale: 1,
                            clipPath: 'inset(0% 0% 0% 0%)',
                          }
                        : {
                            opacity: 0,
                            x: -offset * 46,
                            y: dir * 32,
                            z: -220,
                            rotateY: -offset * 14,
                            rotateX: -dir * 36,
                            scale: 0.78,
                            clipPath: dir < 0 ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)',
                          }
                    }
                    transition={{
                      duration: 1.05,
                      delay: 0.08 + Math.abs(offset) * 0.055,
                      ease: ASSEMBLE_EASE,
                    }}
                  >
                    {ch}
                  </motion.span>
                );
              })}
            </span>
          </span>
        </div>

        {/* Inline Portrait Slot on Mobile/Tablet (matches MainContainer > 1024px breakpoint) */}
        {children && (
          <div className="hero-mobile-portrait-slot">
            {children}
          </div>
        )}
      </div>

      {/* Bottom Copy Row (assembles cleanly from left & right edges above bottom dock) */}
      <div className="landing-container">
        <motion.div
          className="landing-intro"
          initial={shouldReduceMotion ? false : { opacity: 0, x: -26, y: 20 }}
          animate={assembled ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: -26, y: 20 }}
          transition={{ duration: 0.78, delay: 0.34, ease: ASSEMBLE_EASE }}
        >
          <h2>Software Developer</h2>
          <p className="hero-subline">
            B.Tech CSE · Cloud &amp; AI Engineer
          </p>
          <motion.a
            href="#credentials"
            data-cursor="disable"
            className="hero-cert-chip"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14, scale: 0.92 }}
            animate={assembled ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 14, scale: 0.92 }}
            transition={{ duration: 0.65, delay: 0.48, ease: ASSEMBLE_EASE }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>AWS Certified · 981/1000</span>
          </motion.a>
        </motion.div>

        <motion.div
          className="landing-info"
          initial={shouldReduceMotion ? false : { opacity: 0, x: 26, y: 20 }}
          animate={assembled ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: 26, y: 20 }}
          transition={{ duration: 0.78, delay: 0.38, ease: ASSEMBLE_EASE }}
        >
          <div className="hero-actions">
            <motion.a
              href="#contact"
              data-cursor="disable"
              className="hero-pill-btn"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14, scale: 0.92 }}
              animate={assembled ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 14, scale: 0.92 }}
              transition={{ duration: 0.62, delay: 0.46, ease: ASSEMBLE_EASE }}
            >
              <span>Contact</span>
              <MdArrowOutward className="h-3.5 w-3.5" />
            </motion.a>
            <motion.a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="hero-pill-btn hero-pill-btn--ghost"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14, scale: 0.92 }}
              animate={assembled ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 14, scale: 0.92 }}
              transition={{ duration: 0.62, delay: 0.54, ease: ASSEMBLE_EASE }}
            >
              <span>GitHub</span>
              <MdArrowOutward className="h-3.5 w-3.5 opacity-75" />
            </motion.a>
          </div>
          <motion.a
            href="#about"
            className="hero-scroll-hint"
            data-cursor="disable"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={assembled ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.6, delay: 0.64, ease: ASSEMBLE_EASE }}
          >
            <span>SCROLL DOWN</span>
            <MdArrowDownward className="h-3 w-3 animate-bounce" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Landing;
