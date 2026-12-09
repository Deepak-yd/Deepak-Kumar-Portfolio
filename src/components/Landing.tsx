import { AnimatePresence, motion } from 'framer-motion';
import { PropsWithChildren, useEffect, useState } from 'react';
import { MdArrowDownward, MdArrowOutward, MdAutoAwesome, MdVerified } from 'react-icons/md';
import './styles/Landing.css';

const HERO_ROLES = [
  { line1: 'Full-Stack', line2: 'Developer' },
  { line1: 'Cloud & AI', line2: 'Engineer' },
] as const;

const Landing = ({ children }: PropsWithChildren) => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, []);

  const currentRole = HERO_ROLES[roleIndex];

  return (
    <div className="landing-section" id="landingDiv">
      <div className="landing-container">
        <div className="landing-intro">
          <a
            href="#credentials"
            data-cursor="disable"
            className="liquid-glass-pill group mb-4 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 shadow-[0_0_25px_-6px_rgba(194,164,255,0.55)] transition hover:border-[#c2a4ff]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <MdVerified className="text-sm text-[#c2a4ff]" />
            <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#eae5ec]">
              AWS CERTIFIED · <span className="text-[#c2a4ff]">981/1000</span>
            </span>
          </a>

          <h2>Hello! I&apos;m</h2>

          <h1 className="hero-name-title">
            <span className="block text-[#eae5ec]">DEEPAK</span>
            <span className="hero-name-gradient block">KUMAR</span>
          </h1>

          <div className="mt-4 flex items-center justify-center lg:justify-start gap-3">
            <span className="h-[2px] w-10 rounded-full bg-gradient-to-r from-[#c2a4ff] to-[#22d3ee]" />
            <p className="font-mono text-[11px] sm:text-xs tracking-[0.14em] uppercase text-[#eae5ec]/75">
              B.Tech CSE · K L University
            </p>
          </div>
        </div>

        <div className="landing-info liquid-glass rounded-3xl p-5 sm:p-6 lg:p-7">
          <div className="mb-2 flex items-center justify-center lg:justify-start gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
            <h3 className="!m-0">A Creative</h3>
          </div>

          <div className="hero-role-rotator" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentRole.line1}
                initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -14, filter: 'blur(4px)' }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col"
              >
                <span className="hero-role-primary">{currentRole.line1}</span>
                <span className="hero-role-secondary">{currentRole.line2}</span>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
            <a
              href="#work"
              data-cursor="disable"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#c2a4ff] px-4 py-2 text-xs font-semibold text-[#0b080c] shadow-[0_0_24px_-6px_rgba(194,164,255,0.65)] transition hover:brightness-110"
            >
              Explore Work <MdArrowDownward />
            </a>
            <a
              href="#credentials"
              data-cursor="disable"
              className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-[#eae5ec] transition hover:border-[#c2a4ff]"
            >
              Certifications <MdArrowOutward className="text-[#c2a4ff]" />
            </a>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('deepak:reassemble'))}
              data-cursor="disable"
              className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full border-[#c2a4ff]/40 px-4 py-2 text-xs font-medium text-[#c2a4ff] transition hover:bg-[#c2a4ff]/20"
            >
              <MdAutoAwesome /> Assemble 3D
            </button>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
};

export default Landing;
