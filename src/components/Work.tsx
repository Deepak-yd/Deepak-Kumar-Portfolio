import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { PROJECTS, ProjectItem } from '../data/resume';
import { useSmoothScroll } from './SmoothScrollContext';
import WorkImage from './WorkImage';
import './styles/Work.css';

gsap.registerPlugin(ScrollTrigger);

const Work = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const { pauseScroll, resumeScroll } = useSmoothScroll();

  const activeProject: ProjectItem | null =
    activeIndex !== null ? PROJECTS[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeProject) {
      pauseScroll();
    } else {
      resumeScroll();
    }
    return () => resumeScroll();
  }, [activeProject, pauseScroll, resumeScroll]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (activeIndex !== null && e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % PROJECTS.length));
      } else if (activeIndex !== null && e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + PROJECTS.length) % PROJECTS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1025px)', () => {
      const boxes = document.getElementsByClassName('work-box');
      const workContainer = document.querySelector('.work-container');
      if (!boxes.length || !workContainer) return;

      const rectLeft = workContainer.getBoundingClientRect().left;
      const rect = boxes[0].getBoundingClientRect();
      const parentWidth =
        boxes[0].parentElement?.getBoundingClientRect().width || window.innerWidth;
      const padding = parseInt(window.getComputedStyle(boxes[0]).padding, 10) / 2 || 24;
      const translateX = Math.max(
        rect.width * boxes.length - (rectLeft + parentWidth) + padding,
        420
      );

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: '.work-section',
          start: 'top top',
          end: `+=${translateX}`,
          scrub: true,
          pin: true,
          id: 'work',
          invalidateOnRefresh: true,
        },
      });

      timeline.to('.work-flex', {
        x: -translateX,
        ease: 'none',
      });

      return () => {
        timeline.kill();
        ScrollTrigger.getById('work')?.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <>
      <section ref={sectionRef} className="work-section" id="work">
        <div className="work-container section-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-14 sm:pt-16 pb-6">
            <div>
              <span className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#c2a4ff]">
                <Layers className="h-3 w-3" />
                04 / Featured Engineering
              </span>
              <h2 className="!mt-3">
                Selected <span>Work</span>
              </h2>
            </div>

            <div className="liquid-glass-pill inline-flex w-fit items-center gap-2.5 rounded-full px-4 py-1.5 font-mono text-[11px] text-[#eae5ec]/80">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              {PROJECTS.length} Production &amp; Cloud Systems · Tap Any Card to Inspect
            </div>
          </div>

          <div className="work-flex">
            {PROJECTS.map((project, index) => (
              <div className="work-box" key={project.id}>
                <div className="work-info liquid-glass rounded-2xl p-5">
                  <div className="work-title">
                    <h3>{index + 1 < 10 ? `0${index + 1}` : index + 1}</h3>

                    <div>
                      <h4>{project.title}</h4>
                      <p>{project.category}</p>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-[#eae5ec]/75 leading-relaxed">
                    {project.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 5).map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-[#c2a4ff]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <WorkImage
                  title={project.title}
                  category={project.category}
                  badge={project.badge}
                  stack={project.stack}
                  link={project.liveUrl || project.githubUrl}
                  accentFrom={project.accentFrom}
                  accentTo={project.accentTo}
                  onInspect={() => setActiveIndex(index)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Liquid-Glass Project Case-Study Pop-Up Modal */}
      <AnimatePresence>
        {activeProject && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[10000] flex items-end sm:items-center justify-center bg-black/75 p-0 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              data-lenis-prevent
              initial={{ y: 48, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 48, opacity: 0, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass-modal max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl sm:rounded-3xl p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-4">
                <div>
                  <span className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] text-[#c2a4ff]">
                    0{activeIndex + 1} · {activeProject.category} · {activeProject.badge}
                  </span>
                  <h3 className="mt-3 text-xl sm:text-2xl font-semibold text-[#eae5ec]">
                    {activeProject.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#eae5ec]/70">
                    {activeProject.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close modal"
                  className="liquid-glass-pill flex h-10 w-10 shrink-0 items-center justify-center rounded-xl hover:border-[#c2a4ff]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 space-y-6">
                <p className="text-sm text-[#eae5ec]/80 leading-relaxed">
                  {activeProject.summary}
                </p>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#c2a4ff] mb-2.5">
                    Key Implementation Highlights
                  </h4>
                  <ul className="space-y-2.5">
                    {activeProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#eae5ec]/85"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#c2a4ff] mb-2.5">
                    System Architecture Flow
                  </h4>
                  <div className="space-y-2">
                    {activeProject.architecture.map((layer, idx) => (
                      <div
                        key={layer}
                        className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs sm:text-sm text-[#eae5ec]/85"
                      >
                        <span className="font-mono text-xs text-[#c2a4ff]">0{idx + 1}</span>
                        <span>{layer}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-xs text-[#c2a4ff]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 min-w-[150px] items-center justify-center gap-2 rounded-xl bg-[#c2a4ff] px-5 py-3 text-xs sm:text-sm font-semibold text-[#0b080c] transition hover:brightness-110"
                  >
                    View Repository
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="liquid-glass-pill inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs sm:text-sm font-semibold text-[#38bdf8]"
                    >
                      Live Site
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                  {activeProject.articleUrl && (
                    <a
                      href={activeProject.articleUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="liquid-glass-pill inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs sm:text-sm font-semibold text-[#eae5ec]"
                    >
                      Article
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>

                {/* Next / Previous Project Switcher inside Pop-Up */}
                <div className="flex items-center justify-between border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex - 1 + PROJECTS.length) % PROJECTS.length)
                    }
                    className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs text-[#eae5ec]/85 hover:border-[#c2a4ff]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" /> Prev
                  </button>
                  <span className="font-mono text-[11px] text-[#eae5ec]/55">
                    Project {activeIndex + 1} / {PROJECTS.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 1) % PROJECTS.length)}
                    className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs text-[#eae5ec]/85 hover:border-[#c2a4ff]"
                  >
                    Next <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Work;
