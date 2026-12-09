import { motion, MotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Award, GitBranch, GraduationCap, Layers } from 'lucide-react';
import { useRef } from 'react';
import { HIGHLIGHTS } from '../data/resume';
import './styles/About.css';

const ABOUT_TEXT =
  'Computer Science undergraduate at K L University (7.89 CGPA) and AWS Certified Cloud Practitioner (981/1000) building scalable full-stack platforms with Java, Spring Boot, React.js, PostgreSQL, and MongoDB.';

const ICONS = [Award, GraduationCap, Layers, GitBranch];

function ScrubWord({
  word,
  range,
  progress,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, range, [0.68, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.28em]">
      {word}
    </motion.span>
  );
}

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 90%', 'start 38%'],
  });

  const dividerScaleX = useTransform(scrollYProgress, [0, 1], [0.08, 1]);
  const words = ABOUT_TEXT.split(' ');

  return (
    <div ref={sectionRef} className="about-section" id="about">
      <div className="about-me rounded-3xl border border-white/[0.08] bg-[#120d16]/70 p-6 sm:p-8 lg:p-10 backdrop-blur-xl shadow-[0_24px_70px_-24px_rgba(127,64,255,0.35)]">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#c2a4ff]/30 bg-[#c2a4ff]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#c2a4ff]">
          01 / Profile &amp; Focus
        </div>
        <h3 className="title !mt-0">About Me</h3>

        <p className="mt-4 text-xl sm:text-2xl lg:text-[1.65vw] lg:leading-[2.15vw] font-semibold tracking-wide text-[#eae5ec]">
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
          className="mt-6 h-[2px] w-full origin-left rounded-full bg-gradient-to-r from-[#c2a4ff] via-[#7f40ff] to-transparent"
        />

        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-xl">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group relative overflow-hidden rounded-2xl border border-[#363636] bg-[#0b080c]/85 px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c2a4ff]/65 hover:shadow-[0_12px_30px_-14px_rgba(194,164,255,0.45)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#c2a4ff]">
                    {item.label}
                  </p>
                  <Icon className="h-3.5 w-3.5 text-[#c2a4ff]/70 group-hover:text-[#c2a4ff] transition-colors" />
                </div>
                <p className="mt-1.5 text-xs sm:text-sm font-semibold text-[#eae5ec]">{item.value}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default About;
