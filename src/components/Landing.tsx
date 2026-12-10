import { AnimatePresence, motion } from 'framer-motion';
import { PropsWithChildren, useEffect, useState } from 'react';
import { MdArrowDownward, MdArrowOutward, MdAutoAwesome, MdVerified } from 'react-icons/md';
import { CODING_PROFILES } from '../data/resume';
import { BrandIcon } from './BrandIcon';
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

      {/* Desktop Pinned Stage (hidden at scrollY = 0; animates in right as Hero docks left before #about) */}
      <div
        className="hero-coding-stage hidden lg:flex"
        aria-label="Coding platforms linked from Hero"
      >
        <div className="hcp-bridge">
          {/* Origin reticle emitting directly from the left-docked Hero portrait */}
          <div className="hcp-origin-cluster" aria-hidden="true">
            <div className="hcp-hero-origin">
              <span className="hcp-origin-ring" />
              <span className="hcp-origin-core" />
              <span className="hcp-origin-chevron" />
            </div>
            <div className="hcp-master-wrap">
              <span className="hcp-master-tag">HERO // PROFILES</span>
              <div className="hcp-master-beam" />
            </div>
          </div>

          {/* Right column: Header + Vertical Spine + Branch Pointers + Platform Cards */}
          <div className="hcp-stack-wrap">
            <div className="hcp-header">
              <span className="hcp-header-dot" aria-hidden="true" />
              <span className="hcp-header-kicker">CODING PLATFORMS // TELEMETRY</span>
              <span className="hcp-header-sub">4 VERIFIED ARENAS</span>
            </div>

            <div className="hcp-rows">
              <div className="hcp-vertical-spine" aria-hidden="true" />

              {CODING_PROFILES.map((profile) => (
                <div key={profile.id} className="hcp-row">
                  <div className="hcp-branch" aria-hidden="true">
                    <span
                      className="hcp-branch-node"
                      style={{
                        borderColor: profile.accent,
                        boxShadow: `0 0 10px ${profile.accent}`,
                      }}
                    />
                    <div
                      className="hcp-branch-line"
                      style={{
                        background: `linear-gradient(90deg, #22d3ee, ${profile.accent})`,
                        boxShadow: `0 0 12px ${profile.accent}66`,
                      }}
                    />
                    <span
                      className="hcp-branch-tip"
                      style={{
                        backgroundColor: profile.accent,
                        boxShadow: `0 0 12px ${profile.accent}`,
                      }}
                    />
                  </div>

                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="disable"
                    style={{ '--plat-accent': profile.accent } as React.CSSProperties}
                    className="hcp-card group"
                  >
                    <span className="hcp-card-logo">
                      <BrandIcon name={profile.id} className="h-6 w-6 shrink-0" />
                    </span>

                    <div className="hcp-card-body">
                      <div className="hcp-card-top">
                        <span className="hcp-card-name">{profile.name}</span>
                        <span className="hcp-card-tag">{profile.codeTag}</span>
                      </div>
                      <div className="hcp-card-sub">
                        <span className="hcp-card-handle">@{profile.handle}</span>
                        <span className="hcp-card-sep" aria-hidden="true">
                          •
                        </span>
                        <span className="hcp-card-focus">{profile.focus}</span>
                      </div>
                    </div>

                    <span className="hcp-card-action">
                      <span>Visit</span>
                      <MdArrowOutward className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet (<1025px): Pointer chain descending from Hero portrait before #about */}
      <div className="lg:hidden w-[var(--cWidth)] max-w-[540px] mx-auto pt-2 pb-4 px-2">
        <div className="flex flex-col items-center mb-3" aria-hidden="true">
          <div className="relative flex h-5 w-5 items-center justify-center rounded-full border border-[#22d3ee]/80 bg-[#090414]/90 shadow-[0_0_12px_rgba(34,211,238,0.6)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#22d3ee]" />
          </div>
          <div className="h-6 w-[2px] bg-gradient-to-b from-[#22d3ee] via-[#c2a4ff] to-transparent" />
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#67e8f9]">
            HERO // CODING PLATFORMS
          </span>
        </div>

        <div className="flex flex-col gap-2.5">
          {CODING_PROFILES.map((profile, idx) => (
            <motion.a
              key={profile.id}
              href={profile.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, x: -18, y: 12 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.42, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              style={{ '--plat-accent': profile.accent } as React.CSSProperties}
              className="hcp-card !h-auto !py-2.5 !px-3.5"
            >
              <span className="hcp-card-logo !h-10 !w-10">
                <BrandIcon name={profile.id} className="h-5 w-5 shrink-0" />
              </span>
              <div className="hcp-card-body">
                <div className="hcp-card-top">
                  <span className="hcp-card-name !text-sm">{profile.name}</span>
                  <span className="hcp-card-tag">{profile.codeTag}</span>
                </div>
                <div className="hcp-card-sub">
                  <span className="hcp-card-handle">@{profile.handle}</span>
                </div>
              </div>
              <MdArrowOutward className="h-4 w-4 text-[#c2a4ff] shrink-0" />
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Landing;
