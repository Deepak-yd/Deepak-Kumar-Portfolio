import { AnimatePresence, motion, MotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Cloud,
  GraduationCap,
  Layers,
  MapPin,
  School,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { COURSEWORK, EDUCATION_ITEMS, HIGHLIGHTS, PROFILE } from '../data/resume';
import { useSmoothScroll } from './SmoothScrollContext';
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

  const activeDossier = dossierTopic ? DOSSIER_SECTIONS[dossierTopic] : null;

  return (
    <>
      <section ref={sectionRef} className="about-section" id="about">
        <div className="about-me liquid-glass rounded-3xl p-5 sm:p-6 lg:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#c2a4ff]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
              01 / About Me
            </span>

            <button
              type="button"
              onClick={() => setDossierTopic('University · 2024–2028')}
              data-cursor="disable"
              className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-semibold text-[#eae5ec] transition hover:border-[#c2a4ff] hover:text-[#c2a4ff]"
            >
              <Sparkles className="h-3 w-3 text-[#c2a4ff]" />
              Profile Pop-Up
            </button>
          </div>

          <h3 className="title !mt-3">About Me</h3>

          <p className="about-lead mt-2.5 font-medium text-[#eae5ec]">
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

          <p className="mt-2.5 text-xs sm:text-[13px] text-[#c2a4ff]/90 leading-relaxed">
            {PROFILE.schoolSummary}
          </p>

          <motion.div
            aria-hidden="true"
            style={shouldReduceMotion ? undefined : { scaleX: dividerScaleX }}
            className="mt-4 h-[1.5px] w-full origin-left rounded-full bg-gradient-to-r from-[#c2a4ff] via-[#38bdf8] to-transparent"
          />

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <motion.button
                  key={item.label}
                  type="button"
                  onClick={() => setDossierTopic(item.label)}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  data-cursor="disable"
                  className="liquid-glass-card group text-left rounded-xl px-3.5 py-2.5 hover:-translate-y-0.5"
                >
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#c2a4ff]">
                      {item.label}
                    </span>
                    <Icon className="h-3.5 w-3.5 text-[#c2a4ff]/75 group-hover:text-[#38bdf8] transition-colors" />
                  </div>
                  <div className="relative z-10 mt-1 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#eae5ec] truncate">
                      {item.value}
                    </span>
                    <ArrowUpRight className="h-3 w-3 shrink-0 text-white/40 group-hover:text-[#c2a4ff] transition-colors" />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Progressive Disclosure About Pop-Up Modal */}
      <AnimatePresence>
        {dossierTopic && activeDossier && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDossierTopic(null)}
            className="fixed inset-0 z-[10000] flex items-end sm:items-center justify-center bg-black/75 p-0 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              data-lenis-prevent
              initial={{ y: 36, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 30, opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 340, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass-modal max-h-[88dvh] w-full max-w-xl overflow-y-auto rounded-t-3xl sm:rounded-3xl p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#c2a4ff]">
                    <MapPin className="h-3 w-3" />
                    {PROFILE.location}
                  </span>
                  <h3 className="mt-3 text-lg sm:text-xl font-semibold text-[#eae5ec]">
                    {activeDossier.headline}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDossierTopic(null)}
                  aria-label="Close dossier modal"
                  className="liquid-glass-pill flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#eae5ec] hover:border-[#c2a4ff]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="no-scrollbar mt-4 flex items-center gap-2 overflow-x-auto pb-1">
                {HIGHLIGHTS.map((item) => {
                  const selected = item.label === dossierTopic;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setDossierTopic(item.label)}
                      className={`shrink-0 rounded-full px-3 py-1 font-mono text-[11px] transition ${
                        selected
                          ? 'bg-[#c2a4ff] font-semibold text-[#0b080c]'
                          : 'border border-white/15 bg-white/[0.04] text-[#eae5ec]/75 hover:border-[#c2a4ff]/60'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <ul className="mt-5 space-y-2.5">
                {activeDossier.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs sm:text-sm text-[#eae5ec]/85"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {COURSEWORK.slice(0, 6).map((course) => (
                  <span
                    key={course}
                    className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-[#c2a4ff]"
                  >
                    {course}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const target = activeDossier.ctaHref;
                    setDossierTopic(null);
                    window.setTimeout(() => scrollTo(target), 160);
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#c2a4ff] px-5 py-3 text-xs sm:text-sm font-semibold text-[#0b080c] transition hover:brightness-110"
                >
                  {activeDossier.ctaLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default About;
