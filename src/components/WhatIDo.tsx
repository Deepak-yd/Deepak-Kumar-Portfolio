import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { useState } from 'react';
import { SKILL_GROUPS, WHAT_I_DO_ROLES } from '../data/resume';
import { BrandIcon, getBrandMeta } from './BrandIcon';
import { useSmoothScroll } from './SmoothScrollContext';
import './styles/WhatIDo.css';

interface EngineerLogoNode {
  id: string;
  label: string;
  slug: string;
  x: number; // in 1000x540 viewBox
  y: number;
  path: string; // curved cubic Bezier flowing into ENGINEER.
  delay: number;
}

const ENGINEER_NODES: EngineerLogoNode[] = [
  // Top Arc (7 logos)
  { id: 'Java', label: 'Java', slug: 'java', x: 74, y: 118, path: 'M 74 118 C 74 214, 152 146, 194 226', delay: 0.0 },
  { id: 'C', label: 'C', slug: 'c', x: 214, y: 66, path: 'M 214 66 C 214 158, 274 132, 290 222', delay: 0.08 },
  { id: 'C++', label: 'C++', slug: 'cpp', x: 356, y: 100, path: 'M 356 100 C 356 168, 386 154, 398 222', delay: 0.14 },
  { id: 'Python', label: 'Python', slug: 'python', x: 500, y: 58, path: 'M 500 58 C 538 118, 462 152, 500 220', delay: 0.2 },
  { id: 'JavaScript', label: 'JS', slug: 'js', x: 644, y: 100, path: 'M 644 100 C 644 168, 614 154, 602 222', delay: 0.16 },
  { id: 'TypeScript', label: 'TS', slug: 'ts', x: 786, y: 66, path: 'M 786 66 C 786 158, 726 132, 710 222', delay: 0.1 },
  { id: 'AWS', label: 'AWS', slug: 'aws', x: 926, y: 118, path: 'M 926 118 C 926 214, 848 146, 806 226', delay: 0.04 },

  // Bottom Arc (7 logos)
  { id: 'React.js', label: 'React', slug: 'react', x: 74, y: 422, path: 'M 74 422 C 74 326, 152 394, 194 314', delay: 0.06 },
  { id: 'Spring Boot', label: 'Spring', slug: 'spring', x: 214, y: 474, path: 'M 214 474 C 214 382, 274 408, 290 318', delay: 0.12 },
  { id: 'PostgreSQL', label: 'PGSQL', slug: 'pgsql', x: 356, y: 440, path: 'M 356 440 C 356 372, 386 386, 398 318', delay: 0.18 },
  { id: 'MySQL', label: 'MySQL', slug: 'mysql', x: 500, y: 482, path: 'M 500 482 C 462 422, 538 388, 500 320', delay: 0.24 },
  { id: 'Docker', label: 'Docker', slug: 'docker', x: 644, y: 440, path: 'M 644 440 C 644 372, 614 386, 602 318', delay: 0.18 },
  { id: 'Linux', label: 'Linux', slug: 'linux', x: 786, y: 474, path: 'M 786 474 C 786 382, 726 408, 710 318', delay: 0.12 },
  { id: 'Git', label: 'Git', slug: 'git', x: 926, y: 422, path: 'M 926 422 C 926 326, 848 394, 806 314', delay: 0.06 },
];

interface AccordionRow {
  id: string;
  index: string;
  title: string;
  summary: string;
  tags: string[];
}

const CAPABILITY_ROWS: AccordionRow[] = [
  ...WHAT_I_DO_ROLES.map((r, i) => ({
    id: r.id,
    index: `0${i + 1}`,
    title: r.title,
    summary: r.summary,
    tags: r.tags,
  })),
  ...SKILL_GROUPS.filter((g) => g.id === 'db-cloud' || g.id === 'tools').map((g, i) => ({
    id: g.id,
    index: `0${WHAT_I_DO_ROLES.length + i + 1}`,
    title: g.id === 'db-cloud' ? 'Data & Cloud Persistence' : 'Tools & Engineering Workflow',
    summary: g.summary,
    tags: g.items,
  })),
];

const WhatIDo = () => {
  const [openId, setOpenId] = useState<string | null>(CAPABILITY_ROWS[0].id);
  const shouldReduceMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();

  return (
    <section className="whatIDO" id="what-i-do">
      {/* Centered Monumental `ENGINEER.` Showcase Band matching reference video 00:07 */}
      <div className="engineer-band">
        <div className="engineer-radar" aria-hidden="true">
          <span className="engineer-ring engineer-ring--sm" />
          <span className="engineer-ring engineer-ring--md" />
          <span className="engineer-ring engineer-ring--lg" />
        </div>

        {/* Curved Programming Logo Pointers flowing into `ENGINEER.` (Desktop/Laptop) */}
        <div className="engineer-network hidden lg:block" aria-hidden="true">
          <svg
            viewBox="0 0 1000 540"
            preserveAspectRatio="none"
            className="engineer-pointer-svg"
          >
            <defs>
              {ENGINEER_NODES.map((node) => {
                const color = getBrandMeta(node.id).color;
                return (
                  <marker
                    key={`m-${node.slug}`}
                    id={`eng-arrow-${node.slug}`}
                    markerWidth="9"
                    markerHeight="9"
                    refX="7"
                    refY="4.5"
                    orient="auto"
                    markerUnits="strokeWidth"
                  >
                    <path
                      d="M 1 1 L 7.5 4.5 L 1 8"
                      fill="none"
                      stroke={color}
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </marker>
                );
              })}
            </defs>

            {ENGINEER_NODES.map((node) => {
              const color = getBrandMeta(node.id).color;
              const markerId = `url(#eng-arrow-${node.slug})`;
              return (
                <g key={`p-${node.id}`}>
                  {/* Subtle curved guide track */}
                  <motion.path
                    d={node.path}
                    fill="none"
                    stroke={color}
                    strokeOpacity="0.34"
                    strokeWidth="1.35"
                    strokeLinecap="round"
                    markerEnd={markerId}
                    initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.95, delay: node.delay, ease: [0.16, 1, 0.3, 1] }}
                  />
                  {/* Traveling energy pulse gliding along curve toward ENGINEER. */}
                  {!shouldReduceMotion && (
                    <path
                      d={node.path}
                      fill="none"
                      stroke={color}
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeDasharray="16 140"
                      className="engineer-flow-pulse"
                      style={{ color, animationDelay: `${node.delay * 2.2}s` }}
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {ENGINEER_NODES.map((node, idx) => {
            const color = getBrandMeta(node.id).color;
            return (
              <div
                key={node.id}
                className="engineer-node-anchor"
                style={{
                  left: `${(node.x / 1000) * 100}%`,
                  top: `${(node.y / 540) * 100}%`,
                }}
              >
                <motion.button
                  type="button"
                  onClick={() => scrollTo('#skills')}
                  data-cursor="disable"
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.7 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  animate={shouldReduceMotion ? undefined : { y: [0, idx % 2 === 0 ? -7 : 7, 0] }}
                  transition={{
                    opacity: { duration: 0.55, delay: node.delay },
                    scale: { duration: 0.55, delay: node.delay, ease: [0.16, 1, 0.3, 1] },
                    y: { duration: 4.2 + (idx % 4) * 0.45, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.12 }}
                  className="engineer-logo-chip group"
                  style={{
                    boxShadow: `inset 0 1px 0 rgba(255,255,255,0.2), 0 14px 32px -12px rgba(0,0,0,0.88), 0 0 22px -10px ${color}88`,
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="engineer-node-dot"
                    style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }}
                  />
                  <BrandIcon name={node.id} className="h-5 w-5" />
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-200 group-hover:text-white">
                    {node.label}
                  </span>
                </motion.button>
              </div>
            );
          })}
        </div>

        <div className="relative z-10 text-center px-4">
          {/* Compact Top Logos on Mobile/Tablet */}
          <div className="mb-6 flex lg:hidden flex-wrap justify-center gap-2">
            {ENGINEER_NODES.slice(0, 7).map((node) => (
              <button
                key={node.id}
                type="button"
                onClick={() => scrollTo('#skills')}
                className="engineer-logo-chip"
              >
                <BrandIcon name={node.id} className="h-4 w-4" />
                <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-zinc-200">
                  {node.label}
                </span>
              </button>
            ))}
          </div>

          <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-zinc-500">
            FULL-STACK · CLOUD · AI
          </span>
          <h2 className="engineer-wordmark grad-craft">ENGINEER.</h2>

          {/* Compact Bottom Logos on Mobile/Tablet */}
          <div className="mt-6 flex lg:hidden flex-wrap justify-center gap-2">
            {ENGINEER_NODES.slice(7).map((node) => (
              <button
                key={node.id}
                type="button"
                onClick={() => scrollTo('#skills')}
                className="engineer-logo-chip"
              >
                <BrandIcon name={node.id} className="h-4 w-4" />
                <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-zinc-200">
                  {node.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Full-Width Editorial Hairline Accordion List (`WHAT I CAN DO`) matching video 00:08–00:09 */}
      <div className="section-container craft-list-wrap">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8">
          <div>
            <span className="stage-eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              03 · Capabilities
            </span>
            <h2 className="craft-heading grad-craft mt-4">
              WHAT I<br />CAN DO
            </h2>
          </div>
        </div>

        <div className="craft-accordion">
          {CAPABILITY_ROWS.map((row) => {
            const isOpen = openId === row.id;
            return (
              <div key={row.id} className={`craft-row ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : row.id)}
                  aria-expanded={isOpen}
                  data-cursor="disable"
                  className="craft-row-trigger"
                >
                  <span className="craft-row-index">{row.index}</span>
                  <span className="craft-row-title">{row.title}</span>
                  <span className={`craft-row-icon ${isOpen ? 'is-open' : ''}`}>
                    <Plus className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="craft-row-panel">
                        <p className="text-sm text-zinc-300 leading-relaxed max-w-2xl">
                          {row.summary}
                        </p>
                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          {row.tags.map((tag) => (
                            <span key={tag} className="craft-tag">
                              <BrandIcon name={tag} className="h-3.5 w-3.5 opacity-85" />
                              {tag}
                            </span>
                          ))}
                          <button
                            type="button"
                            onClick={() => scrollTo('#work')}
                            className="ml-auto inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-white hover:text-zinc-300"
                          >
                            See Builds <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhatIDo;
