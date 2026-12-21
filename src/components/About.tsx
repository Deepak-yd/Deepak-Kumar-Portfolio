import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Download,
  GraduationCap,
  School,
  Sparkles,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CODING_PROFILES, EDUCATION_ITEMS, HIGHLIGHTS, PROFILE } from '../data/resume';
import { BrandIcon } from './BrandIcon';
import { useSmoothScroll } from './SmoothScrollContext';
import { SpaceModalShell } from './ui/SpaceModalShell';
import './styles/About.css';

const MARQUEE_TECH = [
  'Java',
  'Spring Boot',
  'React.js',
  'PostgreSQL',
  'Python',
  'AWS',
  'Docker',
  'Linux',
  'MySQL',
  'TypeScript',
  'Tailwind CSS',
  'Git',
];

const QUICK_METRICS = [
  { label: 'Education', value: "CSE '28", hint: 'KL University' },
  { label: 'AWS Score', value: '981/1000', hint: 'Cloud Practitioner' },
  { label: 'Projects', value: '5+ Builds', hint: 'Full-Stack · AI · IoT' },
] as const;

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const INTRO_WORD = 'INTRO';
const INTRO_CENTER = (INTRO_WORD.length - 1) / 2;

const About = () => {
  const [dossierOpen, setDossierOpen] = useState(false);
  const introRef = useRef<HTMLHeadingElement>(null);
  const isIntroInView = useInView(introRef, { once: true, amount: 'some' });
  const shouldReduceMotion = useReducedMotion();
  const showIntro = isIntroInView || Boolean(shouldReduceMotion);
  const { pauseScroll, resumeScroll, scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (dossierOpen) pauseScroll();
    else resumeScroll();
    return () => resumeScroll();
  }, [dossierOpen, pauseScroll, resumeScroll]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDossierOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <section className="about-section" id="about">
        <div className="about-ambient-bg" aria-hidden="true">
          <span className="about-glow-orb about-glow-orb--left" />
          <span className="about-glow-orb about-glow-orb--right" />
          <span className="about-grid-overlay" />
        </div>

        <div className="section-container about-grid">
          <div className="about-portrait-stage" aria-hidden="true">
            <span className="about-stage-watermark">PROFILE</span>

            <div className="about-stage-halo">
              <span className="about-halo-glow" />
              <span className="about-halo-ring about-halo-ring--inner" />
              <span className="about-halo-ring about-halo-ring--outer" />
            </div>

            <span className="about-corner about-corner--tl" />
            <span className="about-corner about-corner--tr" />
            <span className="about-corner about-corner--bl" />
            <span className="about-corner about-corner--br" />

            <motion.div
              className="about-float-badge about-float-badge--tl"
              animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
              <span>AWS · 981/1000</span>
            </motion.div>

            <motion.div
              className="about-float-badge about-float-badge--tr"
              animate={shouldReduceMotion ? undefined : { y: [0, 9, 0] }}
              transition={{ duration: 5.0, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            >
              <Sparkles className="h-3 w-3 text-sky-300" />
              <span>KL Univ · CSE&apos;28</span>
            </motion.div>

            <motion.div
              className="about-float-badge about-float-badge--br"
              animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
              transition={{ duration: 4.7, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.9)]" />
              <span>Cloud · Full-Stack · AI</span>
            </motion.div>

            <img
              src="/images/deepak-hero-studio.png"
              alt="Deepak Kumar"
              className="about-stage-portrait select-none"
              draggable={false}
            />
          </div>

          <div className="about-me">
            <motion.span
              className="stage-eyebrow"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, ease: REVEAL_EASE }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-sky-300 shadow-[0_0_8px_rgba(125,211,252,0.85)]" />
              01 · Profile &amp; Summary
            </motion.span>

            <h2
              ref={introRef}
              className="about-heading grad-intro mt-3"
              aria-label={INTRO_WORD}
            >
              {INTRO_WORD.split('').map((char, idx) => (
                <motion.span
                  key={`${char}-${idx}`}
                  aria-hidden="true"
                  className="about-intro-char"
                  initial={
                    shouldReduceMotion
                      ? false
                      : {
                          opacity: 0,
                          x: (idx - INTRO_CENTER) * -26,
                          scaleX: 0.62,
                          scaleY: 0.88,
                        }
                  }
                  animate={
                    showIntro
                      ? { opacity: 1, x: 0, scaleX: 1, scaleY: 1 }
                      : {
                          opacity: 0,
                          x: (idx - INTRO_CENTER) * -26,
                          scaleX: 0.62,
                          scaleY: 0.88,
                        }
                  }
                  transition={{
                    duration: 0.85,
                    delay: 0.08 + Math.abs(idx - INTRO_CENTER) * 0.075,
                    ease: REVEAL_EASE,
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </h2>

            <motion.div
              className="about-summary-card mt-4"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.68, delay: 0.12, ease: REVEAL_EASE }}
            >
              <span className="about-card-gleam" aria-hidden="true" />
              <p className="about-copy">{PROFILE.summary}</p>

              <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
                {QUICK_METRICS.map((m) => (
                  <div key={m.label} className="about-metric-pill min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-400 truncate">
                      {m.label}
                    </span>
                    <span className="mt-1 block font-display text-[13px] sm:text-base font-bold tracking-tight text-white truncate">
                      {m.value}
                    </span>
                    <span className="hidden sm:block mt-0.5 text-[11px] leading-snug text-zinc-400 truncate">
                      {m.hint}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="about-meta-cards mt-4"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65, delay: 0.18, ease: REVEAL_EASE }}
            >
              <div className="about-meta-card">
                <div className="about-meta-icon">
                  <GraduationCap className="h-4 w-4 text-sky-300" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="about-meta-label">Education</span>
                  <p className="about-meta-val">
                    {PROFILE.degree} — {PROFILE.university} ({PROFILE.degreePeriod})
                  </p>
                </div>
              </div>

              <div className="about-meta-card">
                <div className="about-meta-icon">
                  <School className="h-4 w-4 text-violet-300" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="about-meta-label">Schooling</span>
                  <p className="about-meta-val">{PROFILE.schoolSummary}</p>
                </div>
              </div>

              <div className="about-meta-card">
                <div className="about-meta-icon">
                  <Award className="h-4 w-4 text-emerald-300" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="about-meta-label">Certifications</span>
                  <p className="about-meta-val">
                    AWS Certified Cloud Practitioner (981/1000), Cisco AI &amp; Cybersecurity, IBM Front-End, Cambridge Linguaskill (B1).
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6, delay: 0.24, ease: REVEAL_EASE }}
            >
              <button
                type="button"
                onClick={() => setDossierOpen(true)}
                data-cursor="disable"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#07080a] transition hover:bg-zinc-200 hover:-translate-y-0.5"
              >
                Read More <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              <a
                href="/Deepak_Kumar_Resume.pdf"
                download="Deepak_Kumar_Resume.pdf"
                data-cursor="disable"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-zinc-200 transition hover:border-white/50 hover:bg-white/[0.08] hover:text-white hover:-translate-y-0.5"
              >
                <Download className="h-3.5 w-3.5" /> Resume PDF
              </a>
              <button
                type="button"
                onClick={() => scrollTo('#work')}
                data-cursor="disable"
                className="inline-flex items-center gap-1.5 rounded-full px-2 py-2.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-zinc-400 transition hover:text-white"
              >
                View Work <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </motion.div>

            <div className="mt-6 flex flex-wrap gap-2 lg:hidden">
              {CODING_PROFILES.map((p) => (
                <a
                  key={p.id}
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-3 py-1.5 font-mono text-[10.5px] text-zinc-200"
                >
                  <BrandIcon name={p.id} className="h-3.5 w-3.5" />
                  {p.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="about-marquee-wrap" aria-label="Core technologies">
          <div className={shouldReduceMotion ? 'flex flex-wrap justify-center gap-8 px-4' : 'editorial-marquee-track'}>
            {[...MARQUEE_TECH, ...MARQUEE_TECH].map((tech, idx) => (
              <div key={`${tech}-${idx}`} className="about-marquee-item">
                <BrandIcon name={tech} className="h-4 w-4 opacity-85" />
                <span>{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SpaceModalShell
        open={dossierOpen}
        onClose={() => setDossierOpen(false)}
        eyebrow="Candidate Profile"
        title="Deepak Kumar — Academic & Engineering Summary"
        subtitle={`${PROFILE.university} · ${PROFILE.location}`}
        tone="cyan"
        maxWidthClass="max-w-xl"
      >
        <div className="space-y-4">
          <div className="grid gap-2.5 sm:grid-cols-2">
            {HIGHLIGHTS.map((item) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                  {item.label}
                </p>
                <p className="mt-1 text-sm font-semibold text-white">{item.value}</p>
                <p className="mt-0.5 text-xs text-zinc-400">{item.hint}</p>
              </motion.div>
            ))}
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
              Education Record
            </p>
            {EDUCATION_ITEMS.map((ed) => (
              <p key={ed.id} className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                <strong className="text-white">{ed.title}</strong> — {ed.institution} ({ed.duration})
              </p>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setDossierOpen(false);
              scrollTo('#work');
            }}
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#07080a] transition hover:bg-zinc-200"
          >
            Jump to Selected Work <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </SpaceModalShell>
    </>
  );
};

export default About;
