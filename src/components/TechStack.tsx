import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Matter from 'matter-js';
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  FolderGit2,
  Gamepad2,
  Magnet,
  RotateCcw,
  Target,
  X,
  Zap,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';

gsap.registerPlugin(ScrollTrigger);
import {
  CERTIFICATIONS,
  GAME_LANGUAGE_TOKENS,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/resume';
import { BrandIcon, getBrandMeta } from './BrandIcon';
import { useSmoothScroll } from './SmoothScrollContext';
import { SpatialChassis, SpatialTone, SpotlightCard } from './ui/SpatialContainer';
import { bindScrollAssemble } from './utils/scrollAssemble';

type ArenaMode = 'collect' | 'attract' | 'repel';
type BubbleFilter = 'all' | 'languages' | 'frameworks' | 'db-cloud' | 'tools';

interface MatterTokenEntry {
  id: string;
  label: string;
  accent: string;
  r: number;
  body: Matter.Body;
  cooldown: number;
  bounced: boolean;
}

const TOKEN_STATS: Record<string, { proficiency: string; role: string }> = {
  Java: { proficiency: '92% · Core OOP & Spring Boot', role: 'Backend & ERP APIs' },
  Python: { proficiency: '90% · FastAPI, RAG & AI/ML', role: 'AI & Automation' },
  C: { proficiency: '85% · Systems & DSA', role: 'Memory & Algorithms' },
  'C++': { proficiency: '88% · Competitive DSA', role: 'Problem Solving' },
  JavaScript: { proficiency: '90% · React & ES6+ UI', role: 'Full-Stack Web' },
  TypeScript: { proficiency: '88% · Type-Safe Frontend', role: 'UI Architecture' },
  SQL: { proficiency: '89% · PostgreSQL & MySQL', role: 'Relational Modeling' },
};

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

const ARENA_MODES: { id: ArenaMode; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'collect', label: 'Orbit & Catch', icon: Target },
  { id: 'attract', label: 'Magnet', icon: Magnet },
  { id: 'repel', label: 'Repel Pulse', icon: Zap },
];

const TechStack = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const matrixRef = useRef<HTMLDivElement>(null);
  const arenaRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokenRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const [arenaMode, setArenaMode] = useState<ArenaMode>('collect');
  const arenaModeRef = useRef<ArenaMode>('collect');
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(1);
  const [targetIndex, setTargetIndex] = useState(0);
  const targetIndexRef = useRef(0);
  const [caughtIds, setCaughtIds] = useState<string[]>([]);
  const [hoveredToken, setHoveredToken] = useState<string | null>(null);
  const resetPulseRef = useRef(0);

  const [bubbleFilter, setBubbleFilter] = useState<BubbleFilter>('all');
  const [hoveredSkill, setHoveredSkill] = useState<{ label: string; group: string } | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [skillsTab, setSkillsTab] = useState<'all' | 'playground' | 'matrix'>('all');

  const shouldReduceMotion = useReducedMotion();
  const { pauseScroll, resumeScroll, scrollTo } = useSmoothScroll();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 90%', 'start 36%'],
  });
  const dividerScaleX = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  useEffect(() => {
    arenaModeRef.current = arenaMode;
  }, [arenaMode]);

  useEffect(() => {
    targetIndexRef.current = targetIndex;
  }, [targetIndex]);

  useEffect(() => {
    if (selectedSkill) {
      pauseScroll();
    } else {
      resumeScroll();
    }
    return () => resumeScroll();
  }, [selectedSkill, pauseScroll, resumeScroll]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedSkill(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        bindScrollAssemble(headerRef.current, {
          idPrefix: 'skills-head-asm',
          trigger: sectionRef.current,
          start: 'top 92%',
          end: 'top 48%',
          scrub: 0.45,
          refreshPriority: 3,
        });
      }

      if ((skillsTab === 'all' || skillsTab === 'matrix') && matrixRef.current) {
        const groupCards = gsap.utils.toArray<HTMLElement>('.skill-group-card');
        groupCards.forEach((card, gIdx) => {
          const isLeft = gIdx % 2 === 0;
          gsap.fromTo(
            card,
            {
              x: isLeft ? -42 : 42,
              y: 34,
              rotateX: 8,
              rotateY: isLeft ? 8 : -8,
              scale: 0.9,
              opacity: 0.16,
            },
            {
              x: 0,
              y: 0,
              rotateX: 0,
              rotateY: 0,
              scale: 1,
              opacity: 1,
              ease: 'power2.out',
              transformOrigin: 'center center',
              transformPerspective: 1050,
              scrollTrigger: {
                id: `skills-group-asm-${gIdx}`,
                trigger: card,
                start: 'top 95%',
                end: 'top 62%',
                scrub: 0.5,
                refreshPriority: 3,
                invalidateOnRefresh: true,
              },
            }
          );
        });

        gsap.fromTo(
          '.skill-chip-pill',
          { y: -14, opacity: 0, scale: 0.9 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.45,
            ease: 'back.out(1.4)',
            stagger: { each: 0.018, from: 'start' },
            clearProps: 'transform,opacity',
            scrollTrigger: {
              id: 'skills-chips-cascade',
              trigger: matrixRef.current,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
              refreshPriority: 3,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    }, sectionRef);

    const refreshRaf = window.requestAnimationFrame(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(refreshRaf);
      ctx.revert();
    };
  }, [shouldReduceMotion, skillsTab, bubbleFilter]);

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
      category: matchedGroup?.label || 'Programming Language',
      description:
        matchedGroup?.summary ||
        'Core programming language exercised across full-stack engineering, backend systems, and coding platforms.',
      projects: relatedProjects,
      certs: relatedCerts,
    };
  }, [selectedSkill]);

  // Matter.js 60FPS Gravity Drop & Magnetic Physics Engine
  useEffect(() => {
    if (skillsTab === 'matrix') return;
    const arena = arenaRef.current;
    const canvas = canvasRef.current;
    if (!arena || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = arena.clientWidth || 640;
    let height = arena.clientHeight || 340;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const isMobile = width < 640;
    const tokenRadius = isMobile ? 30 : 37;

    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 0, scale: 0.001 },
    });

    const wallThick = 80;
    const wallOpts: Matter.IChamferableBodyDefinition = {
      isStatic: true,
      restitution: 0.74,
      friction: 0.04,
    };

    const floorWall = Matter.Bodies.rectangle(width / 2, height + wallThick / 2, width + 200, wallThick, wallOpts);
    const leftWall = Matter.Bodies.rectangle(-wallThick / 2, height / 2, wallThick, height * 3, wallOpts);
    const rightWall = Matter.Bodies.rectangle(width + wallThick / 2, height / 2, wallThick, height * 3, wallOpts);
    const topWall = Matter.Bodies.rectangle(width / 2, -wallThick / 2, width + 200, wallThick, wallOpts);
    let ceilingAdded = shouldReduceMotion;

    const initialWalls = shouldReduceMotion
      ? [floorWall, leftWall, rightWall, topWall]
      : [floorWall, leftWall, rightWall];
    Matter.Composite.add(engine.world, initialWalls);

    const tokens: MatterTokenEntry[] = GAME_LANGUAGE_TOKENS.map((t, i) => {
      const cols = GAME_LANGUAGE_TOKENS.length;
      const startX = shouldReduceMotion
        ? width / 2 + Math.cos((i / cols) * Math.PI * 2) * Math.max(width * 0.25, 96)
        : ((i + 0.75) / (cols + 0.5)) * width;
      const startY = shouldReduceMotion
        ? height / 2 + Math.sin((i / cols) * Math.PI * 2) * Math.max(height * 0.25, 72)
        : -tokenRadius * 2.1 - (i % 3) * 28;

      const body = Matter.Bodies.circle(startX, startY, tokenRadius, {
        restitution: 0.76,
        friction: 0.015,
        frictionAir: 0.02,
        density: 0.0022,
      });

      return {
        id: t.id,
        label: t.label,
        accent: t.accent,
        r: tokenRadius,
        body,
        cooldown: 0,
        bounced: false,
      };
    });

    Matter.Composite.add(
      engine.world,
      tokens.map((t) => t.body)
    );

    const syncCanvasSize = () => {
      width = arena.clientWidth || 640;
      height = arena.clientHeight || 340;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      Matter.Body.setPosition(floorWall, { x: width / 2, y: height + wallThick / 2 });
      Matter.Body.setPosition(leftWall, { x: -wallThick / 2, y: height / 2 });
      Matter.Body.setPosition(rightWall, { x: width + wallThick / 2, y: height / 2 });
      Matter.Body.setPosition(topWall, { x: width / 2, y: -wallThick / 2 });
    };
    syncCanvasSize();

    const particles: BurstParticle[] = [];
    const pointer = { x: -999, y: -999, active: false };
    let lastReset = resetPulseRef.current;
    let comboResetTimer = 0;
    let dropStarted = shouldReduceMotion;
    let dropElapsed = shouldReduceMotion ? 999 : 0;

    const triggerGravityDrop = (spread = false) => {
      dropStarted = true;
      dropElapsed = 0;
      if (ceilingAdded) {
        Matter.Composite.remove(engine.world, topWall);
        ceilingAdded = false;
      }
      engine.gravity.y = 1.15;
      tokens.forEach((tk, i) => {
        const cols = tokens.length;
        const posX = spread
          ? ((i + 0.75) / (cols + 0.5)) * width
          : Math.min(Math.max(tk.body.position.x, tk.r + 12), width - tk.r - 12);
        const posY = -tk.r * 1.9 - (i % 3) * 32;
        Matter.Body.setPosition(tk.body, { x: posX, y: posY });
        Matter.Body.setVelocity(tk.body, { x: (Math.random() - 0.5) * 3.8, y: 0.8 + (i % 2) * 0.6 });
        tk.cooldown = 0;
        tk.bounced = false;
      });
    };

    const spawnBurst = (x: number, y: number, color: string, count = 16) => {
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + Math.random() * 0.35;
        const speed = 1.6 + Math.random() * 4.2;
        particles.push({
          x,
          y,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed,
          life: 1,
          maxLife: 24 + Math.random() * 14,
          color,
          size: 2.2 + Math.random() * 2.5,
        });
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = arena.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.x = -999;
      pointer.y = -999;
    };

    arena.addEventListener('pointermove', onPointerMove, { passive: true });
    arena.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('resize', syncCanvasSize);

    // Sync initial button transforms
    tokens.forEach((tk) => {
      const domEl = tokenRefs.current[tk.id];
      if (domEl) {
        domEl.style.transform = `translate3d(${tk.body.position.x - tk.r}px, ${tk.body.position.y - tk.r}px, 0)`;
      }
    });

    let isVisible = false;
    const visObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry || !entry.isIntersecting) {
          isVisible = false;
          return;
        }
        isVisible = true;
        if (!dropStarted && (entry.intersectionRatio >= 0.45 || entry.boundingClientRect.top < window.innerHeight * 0.65)) {
          triggerGravityDrop(false);
        }
      },
      { threshold: [0.05, 0.45, 0.55] }
    );
    visObserver.observe(arena);

    let rafId = 0;
    const step = () => {
      rafId = window.requestAnimationFrame(step);
      if (document.hidden || !isVisible) return;

      if (resetPulseRef.current !== lastReset) {
        lastReset = resetPulseRef.current;
        triggerGravityDrop(true);
        spawnBurst(width / 2, 24, '#c2a4ff', 22);
      }

      if (dropStarted) {
        dropElapsed += 1;
        if (!ceilingAdded && tokens.every((tk) => tk.body.position.y > tk.r + 12)) {
          Matter.Composite.add(engine.world, topWall);
          ceilingAdded = true;
        }
        if (dropElapsed > 125) {
          engine.gravity.y = Math.max(0, engine.gravity.y * 0.92);
        }
      }

      const mode = arenaModeRef.current;

      if (dropStarted && !shouldReduceMotion) {
        for (let i = 0; i < tokens.length; i++) {
          const tk = tokens[i];
          if (tk.cooldown > 0) tk.cooldown -= 1;

          const { x, y } = tk.body.position;
          if (!tk.bounced && y >= height - tk.r - 10 && tk.body.velocity.y > 1.8) {
            tk.bounced = true;
            spawnBurst(x, height - 10, tk.accent, 14);
          }

          // Floating equilibrium forces once gravity winds down
          if (dropElapsed > 125) {
            const cx = width / 2 - x;
            const cy = height / 2 - y;
            Matter.Body.applyForce(tk.body, tk.body.position, {
              x: cx * 0.0000018 + (-cy * 0.0000009),
              y: cy * 0.0000022 + (cx * 0.0000009),
            });
          }

          if (pointer.active) {
            const dx = pointer.x - x;
            const dy = pointer.y - y;
            const dist = Math.hypot(dx, dy);

            if (mode === 'attract' && dist > 8 && dist < 300) {
              Matter.Body.applyForce(tk.body, tk.body.position, {
                x: (dx / dist) * 0.0022,
                y: (dy / dist) * 0.0022,
              });
            } else if (mode === 'repel' && dist > 1 && dist < 190) {
              const mag = ((190 - dist) / 190) * 0.0065;
              Matter.Body.applyForce(tk.body, tk.body.position, {
                x: -(dx / dist) * mag,
                y: -(dy / dist) * mag,
              });
            } else if (mode === 'collect') {
              if (dist > 12 && dist < 180) {
                const nx = dx / dist;
                const ny = dy / dist;
                // Tangential orbit + gentle inward pull
                Matter.Body.applyForce(tk.body, tk.body.position, {
                  x: (-ny * 0.0014 + nx * 0.00075),
                  y: (nx * 0.0014 + ny * 0.00075),
                });
              }
              if (dist < tk.r + 14 && tk.cooldown === 0) {
                const isQuestTarget = i === targetIndexRef.current;
                const pts = isQuestTarget ? 25 : 10;
                tk.cooldown = 36;
                const esc = Math.random() * Math.PI * 2;
                Matter.Body.setVelocity(tk.body, {
                  x: Math.cos(esc) * 5.6,
                  y: Math.sin(esc) * 5.6,
                });

                spawnBurst(x, y, tk.accent, isQuestTarget ? 26 : 14);
                setScore((prev) => prev + pts);
                setCombo((prev) => (isQuestTarget ? Math.min(prev + 1, 8) : prev));
                setCaughtIds((prev) => (prev.includes(tk.id) ? prev : [...prev, tk.id]));
                if (isQuestTarget) {
                  setTargetIndex((prev) => (prev + 1) % GAME_LANGUAGE_TOKENS.length);
                }
                window.clearTimeout(comboResetTimer);
                comboResetTimer = window.setTimeout(() => setCombo(1), 4000);
              }
            }
          }
        }
      }

      Matter.Engine.update(engine, 1000 / 60);

      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.strokeStyle = 'rgba(194, 164, 255, 0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, Math.min(width, height) * 0.36, 0, Math.PI * 2);
      ctx.stroke();

      if (pointer.active) {
        const pg = ctx.createRadialGradient(pointer.x, pointer.y, 4, pointer.x, pointer.y, 95);
        pg.addColorStop(
          0,
          mode === 'repel' ? 'rgba(56, 189, 248, 0.25)' : 'rgba(194, 164, 255, 0.22)'
        );
        pg.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 95, 0, Math.PI * 2);
        ctx.fill();
      }

      // Dynamic network links between close physics tokens
      for (let i = 0; i < tokens.length; i++) {
        for (let j = i + 1; j < tokens.length; j++) {
          const ax = tokens[i].body.position.x;
          const ay = tokens[i].body.position.y;
          const bx = tokens[j].body.position.x;
          const by = tokens[j].body.position.y;
          const d = Math.hypot(bx - ax, by - ay);
          if (d < 210) {
            ctx.strokeStyle = `rgba(194, 164, 255, ${(1 - d / 210) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }
      }

      // Sync DOM bubbles from Matter bodies
      for (let i = 0; i < tokens.length; i++) {
        const tk = tokens[i];
        const domEl = tokenRefs.current[tk.id];
        if (domEl) {
          domEl.style.transform = `translate3d(${tk.body.position.x - tk.r}px, ${tk.body.position.y - tk.r}px, 0)`;
        }
      }

      // Burst particles
      for (let p = particles.length - 1; p >= 0; p--) {
        const pt = particles[p];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vx *= 0.94;
        pt.vy *= 0.94;
        pt.life += 1;
        ctx.fillStyle = pt.color;
        ctx.globalAlpha = Math.max(0, 1 - pt.life / pt.maxLife);
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
        if (pt.life >= pt.maxLife) particles.splice(p, 1);
      }
      ctx.globalAlpha = 1;
      ctx.restore();
    };

    rafId = window.requestAnimationFrame(step);

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      window.clearTimeout(refreshTimer);
      window.cancelAnimationFrame(rafId);
      visObserver.disconnect();
      window.clearTimeout(comboResetTimer);
      arena.removeEventListener('pointermove', onPointerMove);
      arena.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', syncCanvasSize);
      Matter.Composite.clear(engine.world, false);
      Matter.Engine.clear(engine);
    };
  }, [shouldReduceMotion, skillsTab]);

  const targetLang = GAME_LANGUAGE_TOKENS[targetIndex];
  const visibleGroups =
    bubbleFilter === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === bubbleFilter);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="section-container py-16 sm:py-24 space-y-6 overflow-x-clip"
    >
      <SpatialChassis tone="cyan" variant="blueprint" innerClassName="space-y-6">
        {/* Clean Recruiter Header + Mode Switcher */}
        <div
          ref={headerRef}
          className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-cyan-200/12 pb-5"
        >
          <div data-assemble="tl">
            <span className="stage-eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              05 · Capabilities &amp; Physics Arena
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-slate-50">
              Technical <span className="stage-heading-gradient">Skills</span>
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-300/80">
              Interactive Matter.js physics arena paired with a structured engineering matrix—click any badge for project evidence.
            </p>
          </div>

          <div
            data-assemble="tr"
            className="flex items-center gap-1.5 rounded-xl border border-cyan-200/15 bg-slate-950/75 p-1 w-fit"
          >
            {[
              { id: 'all' as const, label: 'Arena + Matrix' },
              { id: 'playground' as const, label: 'Physics Arena' },
              { id: 'matrix' as const, label: 'Matrix Only' },
            ].map((tab) => {
              const active = skillsTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSkillsTab(tab.id)}
                  data-cursor="disable"
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-[11px] transition ${active
                    ? 'bg-gradient-to-r from-[#22d3ee] to-[#34d399] font-bold text-[#050914]'
                    : 'text-slate-300 hover:text-white'
                    }`}
                >
                  {(tab.id === 'all' || tab.id === 'playground') && (
                    <Gamepad2 className="h-3.5 w-3.5" />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>

          <motion.div
            style={{ scaleX: dividerScaleX, transformOrigin: 'left center' }}
            className="pointer-events-none absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-[#22d3ee]/85 via-emerald-400/75 to-indigo-400/50"
          />
        </div>

        {(skillsTab === 'all' || skillsTab === 'playground') && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {ARENA_MODES.map((m) => {
                  const Icon = m.icon;
                  const active = arenaMode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setArenaMode(m.id)}
                      data-cursor="disable"
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-mono text-[11px] transition ${active
                        ? 'bg-gradient-to-r from-[#22d3ee] to-[#818cf8] font-bold text-[#050914]'
                        : 'border border-cyan-200/15 bg-slate-950/75 text-slate-300 hover:border-[#22d3ee]/60 hover:text-white'
                        }`}
                    >
                      <Icon className="h-3 w-3" />
                      {m.label}
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => {
                    resetPulseRef.current += 1;
                  }}
                  data-cursor="disable"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/35 px-3.5 py-1.5 font-mono text-[11px] text-[#38bdf8] transition hover:border-[#38bdf8]"
                >
                  <RotateCcw className="h-3 w-3" /> Gravity Drop
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 font-mono text-[11px]">
                <span className="text-[#eae5ec]/80">
                  SCORE <strong className="ml-1 text-[#c2a4ff] text-xs">{score}</strong>
                </span>
                <span className="text-[#eae5ec]/80">
                  COMBO <strong className="ml-1 text-[#38bdf8] text-xs">{combo}x</strong>
                </span>
                <span className="text-[#eae5ec]/80">
                  CAUGHT{' '}
                  <strong className="ml-1 text-emerald-300 text-xs">
                    {caughtIds.length}/{GAME_LANGUAGE_TOKENS.length}
                  </strong>
                </span>
                {arenaMode === 'collect' && targetLang && (
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.05] px-2.5 py-1">
                    Target: <BrandIcon name={targetLang.label} className="h-3.5 w-3.5" />
                    <strong className="text-white">{targetLang.label}</strong>
                  </span>
                )}
              </div>
            </div>

            <div className="min-h-[34px] flex items-center">
              {hoveredToken && TOKEN_STATS[hoveredToken] ? (
                <div className="inline-flex flex-wrap items-center gap-2 rounded-lg border border-[#c2a4ff]/35 bg-black/50 px-3.5 py-1.5 font-mono text-[11px] text-white">
                  <BrandIcon name={hoveredToken} className="h-3.5 w-3.5" />
                  <span className="font-semibold text-[#c2a4ff]">{hoveredToken}</span>
                  <span className="text-white/40">·</span>
                  <span className="text-emerald-300">{TOKEN_STATS[hoveredToken].proficiency}</span>
                  <span className="text-white/40">·</span>
                  <span className="text-[#38bdf8]">{TOKEN_STATS[hoveredToken].role}</span>
                </div>
              ) : (
                <p className="font-mono text-[11px] text-[#eae5ec]/55">
                  Matter.js Physics Arena · Hover any token for proficiency telemetry or click to view projects
                </p>
              )}
            </div>

            <div
              ref={arenaRef}
              className="relative h-[290px] sm:h-[330px] w-full overflow-hidden rounded-2xl border border-cyan-300/15 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.12)_0%,rgba(6,11,22,0.96)_74%)] select-none"
            >
              <canvas ref={canvasRef} className="pointer-events-none absolute inset-0" />

              {GAME_LANGUAGE_TOKENS.map((tk, idx) => {
                const isTarget = arenaMode === 'collect' && idx === targetIndex;
                const isCaught = caughtIds.includes(tk.id);
                return (
                  <button
                    key={tk.id}
                    ref={(el) => {
                      tokenRefs.current[tk.id] = el;
                    }}
                    type="button"
                    onMouseEnter={() => setHoveredToken(tk.label)}
                    onMouseLeave={() => setHoveredToken(null)}
                    onClick={() => setSelectedSkill(tk.label)}
                    data-cursor="disable"
                    title={`Click to view ${tk.label} projects`}
                    style={{
                      borderColor: isTarget ? tk.accent : `${tk.accent}66`,
                      boxShadow: isTarget
                        ? `0 0 28px ${tk.accent}88, inset 0 1px 0 rgba(255,255,255,0.35)`
                        : `0 10px 24px -8px rgba(0,0,0,0.8), 0 0 16px -4px ${tk.accent}44`,
                    }}
                    className="liquid-glass-pill group absolute top-0 left-0 flex h-[60px] w-[60px] sm:h-[74px] sm:w-[74px] flex-col items-center justify-center gap-1 rounded-full transition-shadow duration-200 hover:z-20 hover:scale-110"
                  >
                    {isTarget && (
                      <span
                        className="pointer-events-none absolute inset-[-5px] rounded-full border-2 border-dashed animate-spin"
                        style={{ borderColor: tk.accent, animationDuration: '6s' }}
                      />
                    )}
                    <BrandIcon name={tk.label} className="h-5 w-5 sm:h-7 sm:w-7 shrink-0" />
                    <span className="font-mono text-[9px] sm:text-[10px] font-semibold text-white">
                      {tk.label}
                    </span>
                    {isCaught && (
                      <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-[#0b080c]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {(skillsTab === 'all' || skillsTab === 'matrix') && (
          <div ref={matrixRef} className="space-y-5">
            {/* Core Summary Filter Strip */}
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
              {[
                { id: 'all' as const, label: 'All Domains' },
                { id: 'languages' as const, label: 'Languages' },
                { id: 'frameworks' as const, label: 'Frameworks & Web' },
                { id: 'db-cloud' as const, label: 'Databases & Cloud' },
                { id: 'tools' as const, label: 'Developer Tools' },
              ].map((tab) => {
                const active = bubbleFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setBubbleFilter(tab.id)}
                    data-cursor="disable"
                    className={`shrink-0 rounded-lg px-3 py-1.5 font-mono text-[11px] transition ${active
                      ? 'border border-[#c2a4ff]/60 bg-[#c2a4ff]/15 font-semibold text-[#c2a4ff]'
                      : 'border border-white/12 bg-white/[0.03] text-[#eae5ec]/75 hover:border-white/25'
                      }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="min-h-[34px] flex items-center">
              {hoveredSkill ? (
                <div className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-black/45 px-3.5 py-1.5 font-mono text-[11px] text-[#eae5ec]">
                  <BrandIcon name={hoveredSkill.label} className="h-3.5 w-3.5" />
                  <span className="font-semibold text-[#c2a4ff]">{hoveredSkill.label}</span>
                  <span className="text-white/40">·</span>
                  <span className="text-white/75">{hoveredSkill.group}</span>
                  <span className="text-[#38bdf8]">(Click for project evidence)</span>
                </div>
              ) : (
                <p className="font-mono text-[11px] text-[#eae5ec]/50">
                  Hover any skill pill to inspect its category · Click to view matching project proof
                </p>
              )}
            </div>

            <div className="grid gap-4 md:grid-cols-2" style={{ perspective: '1050px' }}>
              {visibleGroups.map((group, gIdx) => {
                const tones: SpatialTone[] = ['cyan', 'indigo', 'emerald', 'amber'];
                const tone = tones[gIdx % tones.length];
                return (
                  <div key={group.id} className="skill-group-card">
                    <SpotlightCard
                      tone={tone}
                      variant="blueprint"
                      showCorners={true}
                      innerClassName="p-5 space-y-4"
                    >
                      <div className="flex items-center justify-between gap-2 border-b border-cyan-200/10 pb-3">
                        <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-50">
                          {group.label}
                        </p>
                        <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#67e8f9]">
                          {group.items.length} Skills
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <span key={item} className="skill-chip-pill inline-flex">
                            <button
                              type="button"
                              onMouseEnter={() => setHoveredSkill({ label: item, group: group.label })}
                              onMouseLeave={() => setHoveredSkill(null)}
                              onClick={() => setSelectedSkill(item)}
                              data-cursor="disable"
                              className="inline-flex items-center gap-2 rounded-lg border border-slate-700/75 bg-slate-950/85 px-3 py-1.5 text-xs font-medium text-slate-100 transition-[transform,border-color,color,background-color] duration-150 hover:-translate-y-0.5 hover:border-[#22d3ee]/65 hover:text-white"
                            >
                              <BrandIcon name={item} className="h-4 w-4 shrink-0" />
                              <span>{item}</span>
                            </button>
                          </span>
                        ))}
                      </div>
                    </SpotlightCard>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </SpatialChassis>

      {/* Interactive Skill Pop-Up Modal */}
      <AnimatePresence>
        {skillProof && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedSkill(null)}
            className="fixed inset-0 z-[10000] flex items-end sm:items-center justify-center bg-black/75 p-0 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              data-lenis-prevent
              initial={{ y: 36, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 28, opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 330, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass-modal max-h-[88dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl sm:rounded-3xl p-6 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-4">
                <div className="flex items-start gap-3">
                  <div className="liquid-glass-pill flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl">
                    <BrandIcon name={skillProof.title} className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#c2a4ff]">
                      {skillProof.category}
                    </span>
                    <h3 className="mt-2 text-xl sm:text-2xl font-semibold text-white">
                      {skillProof.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#eae5ec]/70">{skillProof.description}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  aria-label="Close skill modal"
                  className="liquid-glass-pill flex h-9 w-9 shrink-0 items-center justify-center rounded-xl hover:border-[#c2a4ff]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-5">
                <div>
                  <p className="mb-2.5 flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#c2a4ff]">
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
                          className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs sm:text-sm text-[#eae5ec] transition hover:border-[#c2a4ff]"
                        >
                          <span className="truncate font-medium">{p.title}</span>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-[#38bdf8]" />
                        </a>
                      ))}
                    </div>
                  ) : (
                    <p className="rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-xs text-[#eae5ec]/65">
                      Used across university coursework, backend development workflows, and problem-solving platforms.
                    </p>
                  )}
                </div>

                {skillProof.certs.length > 0 && (
                  <div>
                    <p className="mb-2.5 flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#c2a4ff]">
                      <Award className="h-3.5 w-3.5" /> Supporting Certifications
                    </p>
                    <div className="space-y-2">
                      {skillProof.certs.map((c) => (
                        <div
                          key={c.id}
                          className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs text-[#eae5ec]/85"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#38bdf8]" />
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
                    className="flex-1 rounded-xl bg-[#c2a4ff] py-2.5 text-xs font-semibold text-[#0b080c] transition hover:brightness-110"
                  >
                    Explore Projects
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSkill(null);
                      window.setTimeout(() => scrollTo('#credentials'), 150);
                    }}
                    className="liquid-glass-pill flex-1 rounded-xl py-2.5 text-xs font-semibold text-[#eae5ec] transition hover:border-[#c2a4ff]"
                  >
                    Certifications
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default TechStack;
