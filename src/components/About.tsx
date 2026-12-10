import { motion, MotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import {
  ArrowUpRight,
  CheckCircle2,
  Cloud,
  Download,
  GraduationCap,
  Layers,
  MapPin,
  School,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { COURSEWORK, EDUCATION_ITEMS, HIGHLIGHTS, PROFILE } from '../data/resume';
import { useSmoothScroll } from './SmoothScrollContext';
import { SpaceModalShell } from './ui/SpaceModalShell';
import { SpatialChassis, SpotlightCard } from './ui/SpatialContainer';
import { bindScrollAssemble } from './utils/scrollAssemble';
import './styles/About.css';

const ICONS = [GraduationCap, Layers, School, Cloud];

const DOSSIER_SECTIONS: Record<
  string,
  { headline: string; points: string[]; ctaLabel: string; ctaHref: string }
> = {
  'University · 2024–2028': {
    headline: `${PROFILE.degree} · ${PROFILE.university} (${PROFILE.degreePeriod})`,
    points: EDUCATION_ITEMS.map(
      (ed) =>
        `${ed.title} — ${ed.institution} (${ed.fields.location}, ${ed.duration})`
    ),
    ctaLabel: 'Jump to Leadership & Education',
    ctaHref: '#journey',
  },
  'Primary Engineering Stack': {
    headline: 'Full-Stack Engineering, Distributed Backends & AI Systems',
    points: [
      'REST APIs and microservices using Java, Spring Boot, Spring Security, JWT, and PostgreSQL.',
      'Responsive interfaces built in React.js, JavaScript, TypeScript, and Tailwind CSS.',
      'Cloud deployment & ML pipelines with AWS, Docker, Linux, and Python (FastAPI).',
    ],
    ctaLabel: 'Explore Featured Projects',
    ctaHref: '#work',
  },
  'Schooling Foundation': {
    headline: 'CBSE Secondary & Senior Secondary Education · Dhanbad',
    points: [
      'CBSE Class XII (Science & Mathematics) — Delhi Public School, Dhanbad (2024).',
      'CBSE Class X — Kids Garden Secondary School, Dhanbad (2022).',
    ],
    ctaLabel: 'View Education Details',
    ctaHref: '#journey',
  },
  'Role Focus': {
    headline: PROFILE.availability,
    points: [
      `Email: ${PROFILE.email} · Phone: ${PROFILE.phone}`,
      `GitHub: ${PROFILE.githubHandle}`,
      `LinkedIn: ${PROFILE.linkedinHandle}`,
    ],
    ctaLabel: 'Open Contact Section',
    ctaHref: '#contact',
  },
};

function ScrubWord({
  word,
  range,
  progress,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, range, [0.76, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em]">
      {word}
    </motion.span>
  );
}

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pointerNodeRef = useRef<HTMLDivElement>(null);
  const pointerLineRef = useRef<HTMLDivElement>(null);
  const [dossierTopic, setDossierTopic] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { pauseScroll, resumeScroll, scrollTo } = useSmoothScroll();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 90%', 'start 38%'],
  });

  const dividerScaleX = useTransform(scrollYProgress, [0, 1], [0.1, 1]);
  const words = PROFILE.summary.split(' ');

  useEffect(() => {
    if (dossierTopic) {
      pauseScroll();
    } else {
      resumeScroll();
    }
    return () => resumeScroll();
  }, [dossierTopic, pauseScroll, resumeScroll]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDossierTopic(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || shouldReduceMotion) return;

    const ctx = gsap.context(() => {
      if (pointerNodeRef.current) {
        gsap.fromTo(
          pointerNodeRef.current,
          { scale: 0.3, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            ease: 'back.out(1.6)',
            scrollTrigger: {
              id: 'about-hero-pointer-node',
              trigger: section,
              start: 'top 86%',
              end: 'top 38%',
              scrub: 0.5,
              refreshPriority: 11,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      if (pointerLineRef.current) {
        gsap.fromTo(
          pointerLineRef.current,
          { scaleX: 0, opacity: 0.25 },
          {
            scaleX: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              id: 'about-hero-pointer-line',
              trigger: section,
              start: 'top 86%',
              end: 'top 38%',
              scrub: 0.5,
              refreshPriority: 11,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      bindScrollAssemble(section, {
        idPrefix: 'about-asm',
        trigger: section,
        start: 'top 88%',
        end: 'top 36%',
        scrub: 0.5,
        refreshPriority: 11,
      });
    }, section);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  const activeDossier = dossierTopic ? DOSSIER_SECTIONS[dossierTopic] : null;

  return (
    <>
      <section ref={sectionRef} className="about-section overflow-x-clip" id="about">
        <div className="about-me relative">
          {/* Scroll-drawn telemetry callout pointing from About Me directly to the left-docked Hero */}
          <div
            aria-hidden="true"
            className="hidden lg:flex pointer-events-none absolute -left-24 xl:-left-32 top-1/2 -translate-y-1/2 items-center z-20"
          >
            <div ref={pointerNodeRef} className="relative flex items-center justify-center w-6 h-6 shrink-0">
              <span className="absolute inset-0 rounded-full border border-[#22d3ee]/60 animate-ping opacity-35" />
              <span className="relative flex items-center justify-center w-4 h-4 rounded-full bg-[#090414]/90 border border-[#22d3ee]/80 shadow-[0_0_14px_rgba(34,211,238,0.65)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee]" />
              </span>
              <span className="absolute -left-2 w-2 h-2 border-l-2 border-b-2 border-[#22d3ee] rotate-45" />
            </div>
            <div className="w-16 xl:w-24 flex flex-col gap-1 -ml-px">
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#22d3ee]/90 whitespace-nowrap pl-1.5">
                SUBJECT // HERO
              </span>
              <div
                ref={pointerLineRef}
                className="h-[2px] w-full origin-left bg-gradient-to-r from-[#22d3ee] via-[#c2a4ff] to-white/60 shadow-[0_0_12px_rgba(34,211,238,0.55)]"
              />
            </div>
          </div>

          <SpatialChassis tone="violet">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3.5">
              <span
                data-assemble="tl"
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#c2a4ff]"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Candidate Overview
              </span>

              <a
                data-assemble="tr"
                href="/Deepak_Kumar_Resume.pdf"
                download="Deepak_Kumar_Resume.pdf"
                data-cursor="disable"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-3 py-1.5 font-mono text-[11px] font-semibold text-white transition hover:border-[#c2a4ff]/60 hover:bg-[#c2a4ff]/15"
              >
                <Download className="h-3.5 w-3.5 text-[#c2a4ff]" />
                Resume PDF
              </a>
            </div>

            <div data-assemble="left" className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="title !m-0">About Me</h3>
              <span className="font-mono text-[11px] text-[#eae5ec]/70">
                Open to SWE Internships &amp; New Grad Roles
              </span>
            </div>

            <div data-assemble="right" className="mt-3.5 rounded-xl border border-white/[0.07] bg-black/30 p-4">
              <p className="about-lead font-medium text-[#eae5ec]">
                {shouldReduceMotion
                  ? PROFILE.summary
                  : words.map((word, idx) => {
                    const start = idx / words.length;
                    const end = Math.min(start + 1.8 / words.length, 1);
                    return (
                      <ScrubWord
                        key={`${word}-${idx}`}
                        word={word}
                        range={[start, end]}
                        progress={scrollYProgress}
                      />
                    );
                  })}
              </p>

              <p className="mt-2.5 border-t border-white/[0.07] pt-2.5 text-xs sm:text-[13px] text-[#c2a4ff]/90 leading-relaxed">
                {PROFILE.schoolSummary}
              </p>
            </div>

            <motion.div
              aria-hidden="true"
              style={shouldReduceMotion ? undefined : { scaleX: dividerScaleX }}
              className="mt-4 h-[1.5px] w-full origin-left rounded-full bg-gradient-to-r from-[#c2a4ff] via-[#38bdf8] to-transparent"
            />

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3" style={{ perspective: 1000 }}>
              {HIGHLIGHTS.map((item, idx) => {
                const Icon = ICONS[idx % ICONS.length];
                const tone = idx % 2 === 0 ? 'violet' : 'cyan';
                const dirs = ['tl', 'tr', 'bl', 'br'] as const;
                return (
                  <div key={item.label} data-assemble={dirs[idx % dirs.length]}>
                    <SpotlightCard
                      tone={tone}
                      onClick={() => setDossierTopic(item.label)}
                      innerClassName="px-3.5 py-3"
                      className="h-full hover:-translate-y-0.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#c2a4ff]">
                          {item.label}
                        </span>
                        <Icon className="h-3.5 w-3.5 text-[#c2a4ff]/80 group-hover:text-[#38bdf8] transition-colors" />
                      </div>
                      <div className="mt-1.5 flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#eae5ec] truncate">
                          {item.value}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-white/40 group-hover:text-[#c2a4ff] transition-colors" />
                      </div>
                    </SpotlightCard>
                  </div>
                );
              })}
            </div>
          </SpatialChassis>
        </div>
      </section>

      {/* Space-Tech Candidate Dossier Pop-Up Modal */}
      <SpaceModalShell
        open={Boolean(dossierTopic && activeDossier)}
        onClose={() => setDossierTopic(null)}
        tone="cyan"
        eyebrow={`DOSSIER_NODE // ${PROFILE.university}`}
        title={activeDossier?.headline ?? ''}
        subtitle={
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#67e8f9]">
            <MapPin className="h-3 w-3" /> {PROFILE.location}
          </span>
        }
        closeLabel="Close dossier modal"
        subHeader={
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
            {HIGHLIGHTS.map((item) => {
              const selected = item.label === dossierTopic;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setDossierTopic(item.label)}
                  className={`shrink-0 rounded-xl px-3 py-1 font-mono text-[11px] transition ${
                    selected
                      ? 'bg-gradient-to-r from-[#22d3ee] to-[#818cf8] font-bold text-[#050914]'
                      : 'border border-slate-700/80 bg-slate-900/80 text-slate-300 hover:border-[#22d3ee]/60 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        }
      >
        {activeDossier && (
          <>
            <ul className="space-y-2.5">
              {activeDossier.points.map((point) => (
                <li
                  key={point}
                  className="space-telemetry-panel flex items-start gap-2.5 px-4 py-3 text-xs sm:text-sm text-slate-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22d3ee]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5">
              {COURSEWORK.slice(0, 6).map((course) => (
                <span
                  key={course}
                  className="rounded-lg border border-cyan-300/20 bg-slate-900/85 px-2.5 py-1 font-mono text-[10px] text-[#67e8f9]"
                >
                  {course}
                </span>
              ))}
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => {
                  const target = activeDossier.ctaHref;
                  setDossierTopic(null);
                  window.setTimeout(() => scrollTo(target), 160);
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#22d3ee] to-[#818cf8] px-5 py-3 text-xs sm:text-sm font-bold text-[#050914] transition hover:brightness-110"
              >
                {activeDossier.ctaLabel}
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </>
        )}
      </SpaceModalShell>
    </>
  );
};

export default About;
