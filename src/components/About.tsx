import { AnimatePresence, motion, MotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  GitBranch,
  GraduationCap,
  Layers,
  MapPin,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { HIGHLIGHTS, PROFILE, SKILL_GROUPS } from '../data/resume';
import { useSmoothScroll } from './SmoothScrollContext';
import './styles/About.css';

const ABOUT_TEXT =
  'Computer Science undergraduate at K L University (7.89 CGPA) and AWS Certified Cloud Practitioner (981/1000) engineering scalable full-stack platforms, cloud governance systems, and interactive AI experiences.';

const ICONS = [Award, GraduationCap, Layers, GitBranch];

const DOSSIER_DETAILS: Record<
  string,
  { headline: string; points: string[]; ctaLabel: string; ctaHref: string }
> = {
  'AWS Certified': {
    headline: 'AWS Certified Cloud Practitioner · Score 981 / 1000',
    points: [
      'Validated across Cloud Concepts, Security & Compliance, Core AWS Services, and Billing Optimization.',
      'Scored 981/1000 on CLF-C02 with active credential valid Jul 2026 – Jul 2029.',
      'Applied cloud governance principles in Azure Automanage Policy Automation and AWS workloads.',
    ],
    ctaLabel: 'Inspect Credentials',
    ctaHref: '#credentials',
  },
  'B.Tech CSE': {
    headline: 'K L University · Computer Science & Engineering (2024–2028)',
    points: [
      'Maintaining a strong 7.89 CGPA across Core CS: Data Structures, Algorithms, OS, DBMS & Networks.',
      'Team Leader at KL eSports Club—managing event strategy, logistics, and cross-functional teams.',
      'Completed 120h APSCHE Ethical Hacking & AICTE Data Science Virtual Internships.',
    ],
    ctaLabel: 'View Timeline',
    ctaHref: '#journey',
  },
  'Core Stack': {
    headline: 'End-to-End Full-Stack & Cloud Architecture',
    points: [
      'Frontend: React 18/19, Next.js, TypeScript, Tailwind CSS, Three.js, Framer Motion & GSAP.',
      'Backend: Java 17, Spring Boot 3, Spring Security (JWT), Node.js, Express & Socket.io.',
      'Data & Infra: PostgreSQL, MySQL 8, MongoDB, Docker, Kubernetes, Terraform, AWS & Azure.',
    ],
    ctaLabel: 'See Capabilities',
    ctaHref: '#what-i-do',
  },
  'GitHub & Live': {
    headline: 'Production Deployments & Open Engineering Work',
    points: [
      'Live Vercel deployments including Zippy Quick-Commerce, ProHire Hiring Platform, and Madhur Sweets.',
      'Enterprise-style role-based ERP + LMS (Nexus Hub) powered by Spring Boot 3 & MySQL 8.',
      'HackerRank Orchestrate AI Agent participant (Rank #1286 out of 1,773 builders).',
    ],
    ctaLabel: 'Explore Featured Work',
    ctaHref: '#work',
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
  const opacity = useTransform(progress, range, [0.72, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.28em]">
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

  const dividerScaleX = useTransform(scrollYProgress, [0, 1], [0.08, 1]);
  const words = ABOUT_TEXT.split(' ');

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

  const activeDossier = dossierTopic ? DOSSIER_DETAILS[dossierTopic] : null;

  return (
    <>
      <section ref={sectionRef} className="about-section" id="about">
        <div className="about-me liquid-glass rounded-3xl p-5 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <span className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#c2a4ff]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
              01 / Profile &amp; Focus
            </span>

            <button
              type="button"
              onClick={() => setDossierTopic('AWS Certified')}
              data-cursor="disable"
              className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-semibold text-[#eae5ec] transition hover:border-[#c2a4ff] hover:text-[#c2a4ff]"
            >
              <Sparkles className="h-3 w-3 text-[#c2a4ff]" />
              Quick Dossier
            </button>
          </div>

          <h3 className="title !mt-4">About Me</h3>

          <p className="about-lead mt-4 font-semibold text-[#eae5ec]">
            {shouldReduceMotion
              ? ABOUT_TEXT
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

          <motion.div
            aria-hidden="true"
            style={shouldReduceMotion ? undefined : { scaleX: dividerScaleX }}
            className="mt-6 h-[2px] w-full origin-left rounded-full bg-gradient-to-r from-[#c2a4ff] via-[#38bdf8] to-transparent"
          />

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <motion.button
                  key={item.label}
                  type="button"
                  onClick={() => setDossierTopic(item.label)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  data-cursor="disable"
                  className="liquid-glass-card group text-left rounded-2xl px-4 py-3.5 hover:-translate-y-0.5"
                >
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#c2a4ff]">
                      {item.label}
                    </span>
                    <Icon className="h-3.5 w-3.5 text-[#c2a4ff]/75 group-hover:text-[#38bdf8] transition-colors" />
                  </div>
                  <div className="relative z-10 mt-1.5 flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-semibold text-[#eae5ec]">
                      {item.value}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-white/40 group-hover:text-[#c2a4ff] transition-colors" />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Liquid-Glass Dossier Pop-Up Modal */}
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
              initial={{ y: 40, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 36, opacity: 0, scale: 0.96 }}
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

              {/* Quick Topic Switcher Pills */}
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

              <ul className="mt-5 space-y-3">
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
                {SKILL_GROUPS.slice(0, 4)
                  .flatMap((g) => g.items.slice(0, 3))
                  .map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-[#c2a4ff]"
                    >
                      {skill}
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
