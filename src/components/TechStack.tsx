import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Award, CheckCircle2, FolderGit2, Layers } from 'lucide-react';
import { type CSSProperties, useEffect, useMemo, useState } from 'react';
import { CERTIFICATIONS, PROJECTS, SKILL_GROUPS } from '../data/resume';
import { BrandIcon, getBrandMeta } from './BrandIcon';
import { useSmoothScroll } from './SmoothScrollContext';
import { SpaceModalShell } from './ui/SpaceModalShell';
import './styles/TechStack.css';

const TOTAL_SKILLS = SKILL_GROUPS.reduce((sum, group) => sum + group.items.length, 0);

const DOMAIN_ACCENTS = ['#38bdf8', '#a78bfa', '#34d399', '#fbbf24'] as const;
const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function countMatchingProjects(skill: string): number {
  const lower = skill.toLowerCase();
  return PROJECTS.reduce((count, project) => {
    const hay = `${project.title} ${project.subtitle} ${project.stack.join(' ')} ${project.summary} ${project.highlights.join(' ')}`.toLowerCase();
    return count + (hay.includes(lower) || (lower === 'sql' && hay.includes('postgresql')) ? 1 : 0);
  }, 0);
}

const TechStack = () => {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { pauseScroll, resumeScroll, scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (selectedSkill) pauseScroll();
    else resumeScroll();
    return () => resumeScroll();
  }, [selectedSkill, pauseScroll, resumeScroll]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedSkill(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const projectCountMap = useMemo(() => {
    const map: Record<string, number> = {};
    SKILL_GROUPS.forEach((group) => {
      group.items.forEach((item) => {
        map[item] = countMatchingProjects(item);
      });
    });
    return map;
  }, []);

  const skillProof = useMemo(() => {
    if (!selectedSkill) return null;
    const lower = selectedSkill.toLowerCase();
    const matchedGroup = SKILL_GROUPS.find((g) =>
      g.items.some((item) => item.toLowerCase() === lower)
    );
    const meta = getBrandMeta(selectedSkill);

    const relatedProjects = PROJECTS.filter((p) => {
      const hay = `${p.title} ${p.subtitle} ${p.stack.join(' ')} ${p.summary} ${p.highlights.join(' ')}`.toLowerCase();
      return hay.includes(lower) || (lower === 'sql' && hay.includes('postgresql'));
    });

    const relatedCerts = CERTIFICATIONS.filter((c) => {
      const hay = `${c.title} ${c.issuer} ${c.skills.join(' ')}`.toLowerCase();
      return hay.includes(lower);
    });

    return {
      title: selectedSkill,
      accent: meta.color,
      category: matchedGroup?.label || 'Technical Skill',
      description:
        matchedGroup?.summary ||
        'Core technology applied across projects, backend services, and engineering coursework.',
      projects: relatedProjects,
      certs: relatedCerts,
    };
  }, [selectedSkill]);

  return (
    <section id="skills" className="skills-section">
      <div className="skills-ambient" aria-hidden="true">
        <span className="skills-glow" />
        <span className="skills-glow skills-glow--right" />
        <span className="skills-watermark">SKILLS</span>
      </div>

      <div className="section-container relative z-10 space-y-8 sm:space-y-10">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.56, ease: REVEAL_EASE }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <span className="stage-eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]" />
              07 · Technical Stack
            </span>
            <h2
              className="grad-skills mt-4 font-extrabold uppercase"
              style={{
                fontFamily: '"Syne", var(--font-display)',
                fontSize: 'var(--heading-size)',
                lineHeight: 'var(--heading-lh)',
                letterSpacing: 'var(--heading-track)',
              }}
            >
              Technical Skills
            </h2>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.06] px-4 py-1.5 font-mono text-[11px] text-emerald-200">
            <Layers className="h-3.5 w-3.5 text-emerald-400" />
            {TOTAL_SKILLS} Skills · {SKILL_GROUPS.length} Domains
          </span>
        </motion.div>

        <div className="skills-ledger">
          {SKILL_GROUPS.map((group, gIdx) => {
            const accent = DOMAIN_ACCENTS[gIdx % DOMAIN_ACCENTS.length];
            const rowStyle = { '--domain-accent': accent } as CSSProperties;

            return (
              <motion.div
                key={group.id}
                style={rowStyle}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, delay: gIdx * 0.05, ease: REVEAL_EASE }}
                className="skills-row"
              >
                <span className="skills-row-gleam" aria-hidden="true" />

                <div className="skills-row-meta">
                  <span className="skills-row-index">
                    <span className="skills-row-dot" aria-hidden="true" />
                    {String(gIdx + 1).padStart(2, '0')} · {group.items.length} Tools
                  </span>
                  <h3 className="skills-row-title">{group.label}</h3>
                  <p className="skills-row-summary">{group.summary}</p>
                </div>

                <div className="skills-tile-grid">
                  {group.items.map((item) => {
                    const meta = getBrandMeta(item);
                    const projectCount = projectCountMap[item] ?? 0;
                    const tileStyle = { '--skill-accent': meta.color } as CSSProperties;

                    return (
                      <button
                        key={item}
                        type="button"
                        data-skill={item.toLowerCase()}
                        style={tileStyle}
                        onClick={() => setSelectedSkill(item)}
                        data-cursor="disable"
                        aria-label={`${item}${
                          projectCount > 0
                            ? ` — used in ${projectCount} project${projectCount > 1 ? 's' : ''}`
                            : ''
                        }`}
                        className="skill-tile group"
                      >
                        <span className="skill-tile-icon" aria-hidden="true">
                          <BrandIcon name={item} className="h-[17px] w-[17px]" />
                        </span>
                        <span className="skill-tile-label">{item}</span>
                        {projectCount > 0 ? (
                          <span
                            className="skill-tile-badge"
                            title={`${projectCount} matching project${projectCount > 1 ? 's' : ''}`}
                          >
                            {projectCount}
                          </span>
                        ) : (
                          <span className="skill-tile-tail" aria-hidden="true">
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <SpaceModalShell
        open={Boolean(skillProof)}
        onClose={() => setSelectedSkill(null)}
        tone="cyan"
        maxWidthClass="max-w-lg"
        eyebrow={skillProof ? skillProof.category : ''}
        title={skillProof?.title ?? ''}
        subtitle={skillProof?.description}
        closeLabel="Close skill modal"
        leadingIcon={
          skillProof ? <BrandIcon name={skillProof.title} className="h-6 w-6" /> : undefined
        }
      >
        {skillProof && (
          <div className="space-y-4">
            <div>
              <p className="mb-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-sky-300">
                <FolderGit2 className="h-3.5 w-3.5" /> Applied In Projects ({skillProof.projects.length})
              </p>
              {skillProof.projects.length > 0 ? (
                <div className="space-y-2">
                  {skillProof.projects.map((p) => (
                    <a
                      key={p.id}
                      href={p.liveUrl || p.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-xs sm:text-sm text-zinc-100 transition hover:border-white/35"
                    >
                      <span className="truncate font-medium">{p.title}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-sky-300" />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs text-zinc-300">
                  Used across university coursework, backend development workflows, and problem-solving platforms.
                </p>
              )}
            </div>

            {skillProof.certs.length > 0 && (
              <div>
                <p className="mb-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                  <Award className="h-3.5 w-3.5" /> Supporting Certifications
                </p>
                <div className="space-y-2">
                  {skillProof.certs.map((c) => (
                    <div
                      key={c.id}
                      className="flex items-center gap-2.5 rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-xs text-zinc-100"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span className="truncate">{c.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setSelectedSkill(null);
                  window.setTimeout(() => scrollTo('#work'), 150);
                }}
                className="flex-1 rounded-full bg-white py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#07080a] transition hover:bg-zinc-200"
              >
                Explore Projects
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedSkill(null);
                  window.setTimeout(() => scrollTo('#credentials'), 150);
                }}
                className="flex-1 rounded-full border border-white/16 bg-white/[0.04] py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-zinc-200 transition hover:border-white/40"
              >
                Certifications
              </button>
            </div>
          </div>
        )}
      </SpaceModalShell>
    </section>
  );
};

export default TechStack;
