import { PropsWithChildren } from 'react';
import { MdArrowDownward, MdArrowOutward, MdAutoAwesome, MdVerified } from 'react-icons/md';
import './styles/Landing.css';

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <div className="landing-section" id="landingDiv">
      <div className="landing-container">
        <div className="landing-intro">
          <a
            href="#credentials"
            data-cursor="disable"
            className="group mb-4 inline-flex items-center gap-2.5 rounded-full border border-[#c2a4ff]/45 bg-gradient-to-r from-[#1c1229]/90 via-[#130d1d]/90 to-[#0f1622]/90 px-4 py-1.5 backdrop-blur-xl shadow-[0_0_25px_-6px_rgba(194,164,255,0.55)] transition hover:border-[#c2a4ff]"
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
            <p className="font-mono text-[11px] sm:text-xs tracking-[0.14em] uppercase text-[#eae5ec]/70">
              B.Tech CSE · K L University
            </p>
          </div>
        </div>

        <div className="landing-info">
          <h3>A Creative</h3>
          <h2 className="landing-info-h2">
            <div className="landing-h2-1">Full-Stack</div>
            <div className="landing-h2-2">Cloud &amp; AI</div>
          </h2>
          <h2>
            <div className="landing-h2-info">Developer</div>
            <div className="landing-h2-info-1">Engineer</div>
          </h2>

          <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
            <a
              href="#work"
              data-cursor="disable"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#c2a4ff] px-5 py-2.5 text-xs font-semibold text-[#0b080c] shadow-[0_0_24px_-6px_rgba(194,164,255,0.65)] transition hover:brightness-110"
            >
              Explore Work <MdArrowDownward />
            </a>
            <a
              href="#credentials"
              data-cursor="disable"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#363636] bg-[#120d16]/80 px-4 py-2.5 text-xs font-medium text-[#eae5ec] backdrop-blur-md transition hover:border-[#c2a4ff]"
            >
              Certifications <MdArrowOutward className="text-[#c2a4ff]" />
            </a>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('deepak:reassemble'))}
              data-cursor="disable"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#c2a4ff]/40 bg-[#c2a4ff]/10 px-4 py-2.5 text-xs font-medium text-[#c2a4ff] backdrop-blur-md transition hover:bg-[#c2a4ff]/20"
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
