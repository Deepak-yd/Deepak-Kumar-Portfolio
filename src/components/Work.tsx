import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CheckCircle2, ExternalLink, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { PROJECTS, ProjectItem } from '../data/resume';
import { useSmoothScroll } from './SmoothScrollContext';
import WorkImage from './WorkImage';
import './styles/Work.css';

gsap.registerPlugin(ScrollTrigger);

const Work = () => {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const { pauseScroll, resumeScroll } = useSmoothScroll();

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
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1025px)', () => {
      const boxes = document.getElementsByClassName('work-box');
      const workContainer = document.querySelector('.work-container');
      if (!boxes.length || !workContainer) return;

      const rectLeft = workContainer.getBoundingClientRect().left;
      const rect = boxes[0].getBoundingClientRect();
      const parentWidth = boxes[0].parentElement?.getBoundingClientRect().width || window.innerWidth;
      const padding = parseInt(window.getComputedStyle(boxes[0]).padding, 10) / 2 || 25;
      const translateX = Math.max(
        rect.width * boxes.length - (rectLeft + parentWidth) + padding,
        400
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
      <div ref={sectionRef} className="work-section" id="work">
        <div className="work-container section-container">
          <div className="pt-16 sm:pt-20">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#c2a4ff]">
              04 / Featured Work
            </p>
            <h2 className="!mt-2">
              My <span>Work</span>
            </h2>
          </div>
          <div className="work-flex">
            {PROJECTS.map((project, index) => (
              <div className="work-box" key={project.id}>
                <div className="work-info">
                  <div className="work-title">
                    <h3>{index + 1 < 10 ? `0${index + 1}` : index + 1}</h3>

                    <div>
                      <h4>{project.title}</h4>
                      <p>{project.category}</p>
                    </div>
                  </div>
                  <h4>Tools &amp; Architecture</h4>
                  <p>{project.stack.join(', ')}</p>
                </div>

                <WorkImage
                  title={project.title}
                  category={project.category}
                  badge={project.badge}
                  stack={project.stack}
                  link={project.liveUrl || project.githubUrl}
                  accentFrom={project.accentFrom}
                  accentTo={project.accentTo}
                  onInspect={() => setActiveProject(project)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Project Architecture Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[10000] flex items-end sm:items-center justify-center bg-black/80 p-0 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              data-lenis-prevent
              initial={{ y: 48, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 48, opacity: 0, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl sm:rounded-3xl border border-[#363636] bg-[#0b080c] p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#363636] pb-4">
                <div>
                  <span className="inline-flex items-center rounded-full border border-[#c2a4ff]/40 bg-[#c2a4ff]/10 px-3 py-1 font-mono text-[11px] text-[#c2a4ff]">
                    {activeProject.category} · {activeProject.badge}
                  </span>
                  <h3 className="mt-3 text-xl sm:text-2xl font-semibold text-[#eae5ec]">
                    {activeProject.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#eae5ec]/70">{activeProject.subtitle}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close modal"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#363636] hover:border-[#c2a4ff]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 space-y-6">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#c2a4ff] mb-2.5">
                    Key Implementation Highlights
                  </h4>
                  <ul className="space-y-2.5">
                    {activeProject.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#eae5ec]/80">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#c2a4ff]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#c2a4ff] mb-2.5">
                    System Flow
                  </h4>
                  <div className="space-y-2">
                    {activeProject.architecture.map((layer, idx) => (
                      <div
                        key={layer}
                        className="flex items-center gap-3 rounded-xl border border-[#363636] bg-white/[0.02] px-3.5 py-2.5 text-xs sm:text-sm text-[#eae5ec]/85"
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
                      className="rounded-full border border-[#363636] bg-white/[0.03] px-3 py-1 font-mono text-xs text-[#c2a4ff]"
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
                    className="inline-flex flex-1 min-w-[160px] items-center justify-center gap-2 rounded-xl bg-[#c2a4ff] px-5 py-3 text-sm font-semibold text-[#0b080c]"
                  >
                    View Repository
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#c2a4ff]/50 bg-[#c2a4ff]/10 px-5 py-3 text-sm font-semibold text-[#c2a4ff]"
                    >
                      Open Live Site
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                  {activeProject.articleUrl && (
                    <a
                      href={activeProject.articleUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#363636] px-5 py-3 text-sm font-semibold text-[#eae5ec]"
                    >
                      Read Article
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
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
