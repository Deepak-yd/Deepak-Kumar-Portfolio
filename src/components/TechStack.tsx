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
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  FolderGit2,
  Gamepad2,
  Layers,
  Play,
  RotateCcw,
  Sparkles,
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
import { HeroStageRail, HeroStageRow } from './ui/HeroPointerStage';
import { SpaceModalShell } from './ui/SpaceModalShell';
import { SpatialChassis, SpatialTone, SpotlightCard } from './ui/SpatialContainer';
import { bindScrollAssemble, scheduleScrollRefresh } from './utils/scrollAssemble';

type GameEngineMode = 'stack' | 'gravity';
type BubbleFilter = 'all' | 'languages' | 'frameworks' | 'db-cloud' | 'tools';
type StackTierId = 'frontend' | 'backend' | 'data' | 'cloud';

interface StackTierSpec {
  id: StackTierId;
  order: number;
  label: string;
  accent: string;
  slotHint: string;
}

const STACK_TIERS: StackTierSpec[] = [
  { id: 'frontend', order: 4, label: 'L4 · UI / Interface', accent: '#22d3ee', slotHint: 'Client Rendering Layer' },
  { id: 'backend', order: 3, label: 'L3 · Service & API', accent: '#818cf8', slotHint: 'Business Logic & Auth' },
  { id: 'data', order: 2, label: 'L2 · Data Engine', accent: '#c2a4ff', slotHint: 'Relational & Vector Store' },
  { id: 'cloud', order: 1, label: 'L1 · Cloud & Infra', accent: '#34d399', slotHint: 'Container & Host Base' },
];

interface StackModule {
  label: string;
  tier: StackTierId;
  accent: string;
  role: string;
}

const STACK_PALETTE: StackModule[] = [
  { label: 'React.js', tier: 'frontend', accent: '#61DAFB', role: 'Component SPA' },
  { label: 'TypeScript', tier: 'frontend', accent: '#60A5FA', role: 'Typed UI Contracts' },
  { label: 'Tailwind CSS', tier: 'frontend', accent: '#22D3EE', role: 'Design System' },
  { label: 'Spring Boot', tier: 'backend', accent: '#6DB33F', role: 'Enterprise REST' },
  { label: 'Java', tier: 'backend', accent: '#F89820', role: 'Core Services' },
  { label: 'Python', tier: 'backend', accent: '#FFD43B', role: 'FastAPI & RAG AI' },
  { label: 'PostgreSQL', tier: 'data', accent: '#38BDF8', role: 'ACID & pgvector' },
  { label: 'MySQL', tier: 'data', accent: '#F29111', role: 'Relational Store' },
  { label: 'SQL', tier: 'data', accent: '#C2A4FF', role: 'Query Engine' },
  { label: 'AWS', tier: 'cloud', accent: '#FF9900', role: 'Cloud Foundation' },
  { label: 'Docker', tier: 'cloud', accent: '#2496ED', role: 'Container Runtime' },
  { label: 'Linux', tier: 'cloud', accent: '#34D399', role: 'Server OS' },
];

interface StackMission {
  id: string;
  level: string;
  title: string;
  projectMatch: string;
  subtitle: string;
  required: Record<StackTierId, string>;
}

const STACK_MISSIONS: StackMission[] = [
  {
    id: 'erp',
    level: 'LVL 01 // FULL-STACK',
    title: 'College ERP Platform',
    projectMatch: 'College ERP Management System',
    subtitle: 'Assemble the 4-tier architecture from Cloud base up to React UI.',
    required: {
      cloud: 'AWS',
      data: 'PostgreSQL',
      backend: 'Spring Boot',
      frontend: 'React.js',
    },
  },
  {
    id: 'rag',
    level: 'LVL 02 // AI & RAG',
    title: 'DocuVault Intelligence',
    projectMatch: 'DocuVault AI (Role-Aware Enterprise RAG & Document Intelligence Platform)',
    subtitle: 'Connect containerized hybrid RAG backend with TypeScript UI.',
    required: {
      cloud: 'Docker',
      data: 'PostgreSQL',
      backend: 'Python',
      frontend: 'TypeScript',
    },
  },
  {
    id: 'prohire',
    level: 'LVL 03 // CLOUD SERVICE',
    title: 'ProHire Scalable Core',
    projectMatch: 'ProHire',
    subtitle: 'Lock Java services over MySQL & Linux with styled frontend.',
    required: {
      cloud: 'Linux',
      data: 'MySQL',
      backend: 'Java',
      frontend: 'Tailwind CSS',
    },
  },
];

interface MatterTokenEntry {
  id: string;
  label: string;
  accent: string;
  r: number;
  body: Matter.Body;
}

const TechStack = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const matrixRef = useRef<HTMLDivElement>(null);
  const arenaRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokenRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const [skillsTab, setSkillsTab] = useState<'all' | 'playground' | 'matrix'>('all');
  const [gameMode, setGameMode] = useState<GameEngineMode>('stack');
  const [missionIdx, setMissionIdx] = useState(0);
  const [slots, setSlots] = useState<Partial<Record<StackTierId, string>>>({});
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [feedback, setFeedback] = useState<{ text: string; ok: boolean } | null>(null);
  const [shakeTier, setShakeTier] = useState<string | null>(null);

  const resetPulseRef = useRef(0);
  const [bubbleFilter, setBubbleFilter] = useState<BubbleFilter>('all');
  const [hoveredSkill, setHoveredSkill] = useState<{ label: string; group: string } | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const shouldReduceMotion = useReducedMotion();
  const { pauseScroll, resumeScroll, scrollTo } = useSmoothScroll();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 90%', 'start 36%'],
  });
  const dividerScaleX = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  const currentMission = STACK_MISSIONS[missionIdx % STACK_MISSIONS.length];
  const filledCount = STACK_TIERS.filter((t) => Boolean(slots[t.id])).length;
  const syncPct = Math.round((filledCount / STACK_TIERS.length) * 100);
  const missionComplete = filledCount === STACK_TIERS.length;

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
          refreshPriority: 3,
        });
      }

      if ((skillsTab === 'all' || skillsTab === 'matrix') && matrixRef.current) {
        gsap.fromTo(
          '.skill-chip-pill',
          { y: 10, opacity: 0.35, scale: 0.94 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.38,
            ease: 'power2.out',
            stagger: { each: 0.01, from: 'start' },
            clearProps: 'transform,opacity',
            scrollTrigger: {
              id: 'skills-chips-cascade',
              trigger: matrixRef.current,
              start: 'top 95%',
              once: true,
              refreshPriority: 3,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    }, sectionRef);

    scheduleScrollRefresh(80);

    return () => {
      ctx.revert();
    };
  }, [shouldReduceMotion, skillsTab, bubbleFilter]);

  // Mode 2: Matter.js Gravity Stacker Arena (runs only when gameMode === 'gravity')
  useEffect(() => {
    if (skillsTab === 'matrix' || gameMode !== 'gravity') return;
    const arena = arenaRef.current;
    const canvas = canvasRef.current;
    if (!arena || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = arena.clientWidth || 640;
    let height = arena.clientHeight || 310;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const isMobile = width < 640;
    const tokenRadius = isMobile ? 27 : 33;

    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 1.05, scale: 0.001 },
    });

    const wallThick = 80;
    const wallOpts: Matter.IChamferableBodyDefinition = {
      isStatic: true,
      restitution: 0.65,
      friction: 0.12,
    };

    const floorWall = Matter.Bodies.rectangle(width / 2, height + wallThick / 2, width + 200, wallThick, wallOpts);
    const leftWall = Matter.Bodies.rectangle(-wallThick / 2, height / 2, wallThick, height * 3, wallOpts);
    const rightWall = Matter.Bodies.rectangle(width + wallThick / 2, height / 2, wallThick, height * 3, wallOpts);

    // Dual staggered physics stack ledges for orbital piling
    const shelfLeft = Matter.Bodies.rectangle(width * 0.32, height * 0.66, width * 0.28, 10, {
      ...wallOpts,
      angle: 0.08,
    });
    const shelfRight = Matter.Bodies.rectangle(width * 0.68, height * 0.5, width * 0.28, 10, {
      ...wallOpts,
      angle: -0.08,
    });

    Matter.Composite.add(engine.world, [floorWall, leftWall, rightWall, shelfLeft, shelfRight]);

    const tokens: MatterTokenEntry[] = GAME_LANGUAGE_TOKENS.map((t, i) => {
      const cols = GAME_LANGUAGE_TOKENS.length;
      const startX = ((i + 0.75) / (cols + 0.5)) * width;
      const startY = -tokenRadius * 1.8 - (i % 3) * 30;
      const body = Matter.Bodies.circle(startX, startY, tokenRadius, {
        restitution: 0.72,
        friction: 0.05,
        frictionAir: 0.015,
        density: 0.0022,
      });
      return { id: t.id, label: t.label, accent: t.accent, r: tokenRadius, body };
    });

    Matter.Composite.add(engine.world, tokens.map((t) => t.body));

    const syncSize = () => {
      width = arena.clientWidth || 640;
      height = arena.clientHeight || 310;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      Matter.Body.setPosition(floorWall, { x: width / 2, y: height + wallThick / 2 });
      Matter.Body.setPosition(leftWall, { x: -wallThick / 2, y: height / 2 });
      Matter.Body.setPosition(rightWall, { x: width + wallThick / 2, y: height / 2 });
      Matter.Body.setPosition(shelfLeft, { x: width * 0.32, y: height * 0.66 });
      Matter.Body.setPosition(shelfRight, { x: width * 0.68, y: height * 0.5 });
    };
    syncSize();

    const pointer = { x: -999, y: -999, active: false };
    let lastReset = resetPulseRef.current;

    const onMove = (e: PointerEvent) => {
      const rect = arena.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };

    arena.addEventListener('pointermove', onMove, { passive: true });
    arena.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', syncSize);

    let isVisible = false;
    const visObserver = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.06 }
    );
    visObserver.observe(arena);

    let rafId = 0;
    const step = () => {
      rafId = window.requestAnimationFrame(step);
      if (document.hidden || !isVisible) return;

      if (resetPulseRef.current !== lastReset) {
        lastReset = resetPulseRef.current;
        tokens.forEach((tk, i) => {
          const cols = tokens.length;
          Matter.Body.setPosition(tk.body, {
            x: ((i + 0.75) / (cols + 0.5)) * width,
            y: -tk.r * 1.8 - (i % 3) * 28,
          });
          Matter.Body.setVelocity(tk.body, { x: (Math.random() - 0.5) * 3.2, y: 1 });
        });
      }

      if (pointer.active) {
        for (let i = 0; i < tokens.length; i++) {
          const tk = tokens[i];
          const dx = pointer.x - tk.body.position.x;
          const dy = pointer.y - tk.body.position.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 8 && dist < 165) {
            const lift = ((165 - dist) / 165) * 0.0024;
            Matter.Body.applyForce(tk.body, tk.body.position, {
              x: (dx / dist) * lift,
              y: (dy / dist) * lift - 0.0008,
            });
          }
        }
      }

      Matter.Engine.update(engine, 1000 / 60);
      ctx.clearRect(0, 0, width, height);

      // Draw glowing stack shelves
      [
        { b: shelfLeft, col: '#22d3ee', w: width * 0.28 },
        { b: shelfRight, col: '#c2a4ff', w: width * 0.28 },
      ].forEach((sh) => {
        ctx.save();
        ctx.translate(sh.b.position.x, sh.b.position.y);
        ctx.rotate(sh.b.angle);
        ctx.strokeStyle = sh.col;
        ctx.lineWidth = 3;
        ctx.shadowColor = sh.col;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.moveTo(-sh.w / 2, 0);
        ctx.lineTo(sh.w / 2, 0);
        ctx.stroke();
        ctx.restore();
      });

      for (let i = 0; i < tokens.length; i++) {
        const tk = tokens[i];
        const domEl = tokenRefs.current[tk.id];
        if (domEl) {
          domEl.style.transform = `translate3d(${tk.body.position.x - tk.r}px, ${tk.body.position.y - tk.r}px, 0)`;
        }
      }
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      visObserver.disconnect();
      arena.removeEventListener('pointermove', onMove);
      arena.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', syncSize);
      Matter.Composite.clear(engine.world, false);
      Matter.Engine.clear(engine);
    };
  }, [gameMode, skillsTab]);

  function handleStackModuleClick(mod: StackModule) {
    if (missionComplete) return;
    const expectedLabel = currentMission.required[mod.tier];
    const alreadyFilled = slots[mod.tier];

    if (alreadyFilled === expectedLabel) {
      setFeedback({ text: `${mod.tier.toUpperCase()} already locked with ${expectedLabel}.`, ok: true });
      return;
    }

    if (mod.label === expectedLabel) {
      const nextSlots = { ...slots, [mod.tier]: mod.label };
      const nextStreak = streak + 1;
      const bonus = Object.keys(nextSlots).length === 4 ? 150 : 0;
      setSlots(nextSlots);
      setStreak(nextStreak);
      setScore((prev) => prev + 100 + nextStreak * 20 + bonus);
      setFeedback({
        text:
          Object.keys(nextSlots).length === 4
            ? `Stack Complete! ${currentMission.title} locked at 100%.`
            : `Locked ${mod.label} into ${mod.tier.toUpperCase()} tier (+${100 + nextStreak * 20} pts)`,
        ok: true,
      });
    } else {
      setStreak(0);
      setShakeTier(mod.label);
      window.setTimeout(() => setShakeTier(null), 420);
      setFeedback({
        text: `Mission requires ${expectedLabel} for ${mod.tier.toUpperCase()} tier (picked ${mod.label}).`,
        ok: false,
      });
    }
  }

  function handleAutoAssembleMission() {
    setSlots(currentMission.required);
    setScore((prev) => prev + 250);
    setStreak((prev) => prev + 1);
    setFeedback({ text: `Auto-assembled ${currentMission.title} stack!`, ok: true });
  }

  function handleNextMission() {
    setMissionIdx((prev) => (prev + 1) % STACK_MISSIONS.length);
    setSlots({});
    setFeedback(null);
  }

  function handleResetStack() {
    setSlots({});
    setFeedback(null);
  }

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
        'Core technology exercised across full-stack engineering, backend systems, and coding platforms.',
      projects: relatedProjects,
      certs: relatedCerts,
    };
  }, [selectedSkill]);

  const visibleGroups =
    bubbleFilter === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === bubbleFilter);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="section-container border-t border-white/[0.08] py-20 sm:py-28 space-y-6 overflow-x-clip"
    >
      <SpatialChassis tone="violet" innerClassName="space-y-6">
        {/* Clean Header + View Tabs */}
        <div
          ref={headerRef}
          className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/12 pb-6"
        >
          <div data-assemble="tl">
            <span className="stage-eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              07 · Interactive Stack &amp; Matrix
            </span>
            <h2 className="grad-skills mt-4 text-3xl sm:text-5xl font-extrabold uppercase tracking-[-0.04em]">
              Technical Skills
            </h2>
          </div>

          <div
            data-assemble="tr"
            className="flex items-center gap-1 rounded-full border border-white/14 bg-black/50 p-1 w-fit"
          >
            {[
              { id: 'all' as const, label: 'Stack + Matrix' },
              { id: 'playground' as const, label: 'Stack Game' },
              { id: 'matrix' as const, label: 'Matrix Only' },
            ].map((tab) => {
              const active = skillsTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSkillsTab(tab.id)}
                  data-cursor="disable"
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[10.5px] transition ${
                    active
                      ? 'bg-white font-bold text-[#07080a]'
                      : 'text-zinc-300 hover:text-white'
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
            className="pointer-events-none absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-white/70 via-white/30 to-transparent"
          />
        </div>

        {/* Advance Stack-Type Interactive Game */}
        {(skillsTab === 'all' || skillsTab === 'playground') && (
          <div className="space-y-4">
            {/* Game Controls & Telemetry HUD */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setGameMode('stack')}
                  data-cursor="disable"
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-mono text-[11px] transition ${
                    gameMode === 'stack'
                      ? 'bg-gradient-to-r from-[#22d3ee] to-[#818cf8] font-bold text-[#050914]'
                      : 'border border-cyan-200/20 bg-slate-950/80 text-slate-200 hover:border-[#22d3ee]/60 hover:text-white'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" /> Stack Advance Builder
                </button>

                <button
                  type="button"
                  onClick={() => setGameMode('gravity')}
                  data-cursor="disable"
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-mono text-[11px] transition ${
                    gameMode === 'gravity'
                      ? 'bg-gradient-to-r from-[#22d3ee] to-[#818cf8] font-bold text-[#050914]'
                      : 'border border-cyan-200/20 bg-slate-950/80 text-slate-200 hover:border-[#22d3ee]/60 hover:text-white'
                  }`}
                >
                  <Zap className="h-3.5 w-3.5" /> Gravity Stacker
                </button>

                {gameMode === 'stack' ? (
                  <>
                    <button
                      type="button"
                      onClick={handleAutoAssembleMission}
                      data-cursor="disable"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-400/10 px-3 py-1.5 font-mono text-[11px] font-semibold text-emerald-300 transition hover:bg-emerald-400/20"
                    >
                      <Play className="h-3 w-3" /> Auto Stack
                    </button>
                    <button
                      type="button"
                      onClick={handleResetStack}
                      data-cursor="disable"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/40 px-3 py-1.5 font-mono text-[11px] text-slate-200 transition hover:border-[#22d3ee]"
                    >
                      <RotateCcw className="h-3 w-3" /> Clear
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      resetPulseRef.current += 1;
                    }}
                    data-cursor="disable"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/40 px-3.5 py-1.5 font-mono text-[11px] text-[#38bdf8] transition hover:border-[#38bdf8]"
                  >
                    <RotateCcw className="h-3 w-3" /> Re-Drop Tokens
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3.5 font-mono text-[11px]">
                <span className="text-slate-200">
                  SCORE <strong className="ml-1 text-[#c2a4ff] text-xs">{score}</strong>
                </span>
                <span className="text-slate-200">
                  STREAK <strong className="ml-1 text-[#38bdf8] text-xs">{streak}x</strong>
                </span>
                <span className="text-slate-200">
                  STACK{' '}
                  <strong className="ml-1 text-emerald-300 text-xs">{syncPct}%</strong>
                </span>
              </div>
            </div>

            {gameMode === 'stack' ? (
              <div className="rounded-2xl border border-cyan-300/25 bg-[radial-gradient(ellipse_at_top_right,rgba(34,211,238,0.12)_0%,rgba(7,12,26,0.98)_70%)] p-4 sm:p-5 space-y-4">
                {/* Mission Selector & Feedback */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-cyan-200/15 pb-3.5">
                  <div>
                    <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#67e8f9]">
                      {currentMission.level}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">
                      Mission: {currentMission.title}
                    </h3>
                    <p className="text-xs text-slate-300">{currentMission.subtitle}</p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {STACK_MISSIONS.map((m, i) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          setMissionIdx(i);
                          setSlots({});
                          setFeedback(null);
                        }}
                        data-cursor="disable"
                        className={`rounded-lg px-2.5 py-1 font-mono text-[10px] transition ${
                          missionIdx === i
                            ? 'border border-[#22d3ee]/70 bg-[#22d3ee]/20 font-bold text-[#67e8f9]'
                            : 'border border-slate-700 bg-slate-900/80 text-slate-300 hover:border-slate-500'
                        }`}
                      >
                        LVL 0{i + 1}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Live Stack Tower + Module Dock Grid */}
                <div className="grid gap-4 lg:grid-cols-12 items-start">
                  {/* Left: 4-Layer Architecture Stack Tower */}
                  <div className="lg:col-span-6 space-y-2 relative">
                    {STACK_TIERS.map((tier, tIdx) => {
                      const placed = slots[tier.id];
                      const expected = currentMission.required[tier.id];
                      const placedMeta = placed ? getBrandMeta(placed) : null;

                      return (
                        <div key={tier.id} className="relative">
                          {tIdx < STACK_TIERS.length - 1 && (
                            <div
                              aria-hidden="true"
                              className="mx-auto h-2 w-[2px] transition-colors duration-300"
                              style={{
                                backgroundColor: placed ? tier.accent : 'rgba(148,163,184,0.22)',
                                boxShadow: placed ? `0 0 10px ${tier.accent}` : 'none',
                              }}
                            />
                          )}

                          <div
                            style={{
                              borderColor: placed ? `${tier.accent}99` : 'rgba(148,163,184,0.24)',
                              boxShadow: placed ? `0 0 22px -10px ${tier.accent}` : 'none',
                            }}
                            className="relative flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 sm:gap-3 rounded-xl border bg-slate-950/90 px-3.5 py-2.5 transition-all"
                          >
                            <div className="min-w-0">
                              <span
                                style={{ color: tier.accent }}
                                className="font-mono text-[9.5px] font-bold tracking-[0.14em] uppercase"
                              >
                                {tier.label}
                              </span>
                              <p className="text-[11px] text-slate-300 truncate">
                                {placed ? tier.slotHint : `Target: ${expected}`}
                              </p>
                            </div>

                            {placed && placedMeta ? (
                              <motion.button
                                type="button"
                                initial={{ scale: 0.72, y: -14, opacity: 0 }}
                                animate={{ scale: 1, y: 0, opacity: 1 }}
                                transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                                onClick={() => setSelectedSkill(placed)}
                                className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold text-white shrink-0"
                                style={{
                                  borderColor: `${placedMeta.color}75`,
                                  backgroundColor: `${placedMeta.color}1c`,
                                }}
                              >
                                <BrandIcon name={placed} className="h-4 w-4 shrink-0" />
                                <span>{placed}</span>
                              </motion.button>
                            ) : (
                              <span className="rounded-lg border border-dashed border-slate-600/80 px-2.5 py-1 font-mono text-[10px] text-slate-400 shrink-0">
                                Empty Slot
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Right: Selectable Tech Module Dock */}
                  <div className="lg:col-span-6 space-y-3">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-300">
                      Tap matching tech module to stack layer:
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {STACK_PALETTE.map((mod) => {
                        const isUsed = slots[mod.tier] === mod.label;
                        const isShaking = shakeTier === mod.label;
                        return (
                          <motion.button
                            key={mod.label}
                            type="button"
                            animate={isShaking ? { x: [-5, 5, -4, 4, 0] } : { x: 0 }}
                            transition={{ duration: 0.35 }}
                            onClick={() => handleStackModuleClick(mod)}
                            disabled={isUsed}
                            data-cursor="disable"
                            style={{
                              borderColor: isUsed ? 'rgba(52,211,153,0.55)' : `${mod.accent}50`,
                            }}
                            className={`group flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition ${
                              isUsed
                                ? 'bg-emerald-500/12 opacity-60 cursor-default'
                                : 'bg-slate-900/90 hover:-translate-y-0.5 hover:bg-slate-800/95'
                            }`}
                          >
                            <BrandIcon name={mod.label} className="h-4 w-4 shrink-0" />
                            <div className="min-w-0">
                              <p className="truncate text-[11.5px] font-semibold text-white">
                                {mod.label}
                              </p>
                              <p className="truncate font-mono text-[9px] text-slate-300">
                                {mod.tier}
                              </p>
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>

                    {/* Feedback & Mission Advance Banner */}
                    <AnimatePresence mode="wait">
                      {missionComplete ? (
                        <motion.div
                          key="complete"
                          initial={{ opacity: 0, y: 10, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-xl border border-emerald-400/50 bg-emerald-500/14 p-3"
                        >
                          <div className="flex items-center gap-2 text-xs text-emerald-100">
                            <Sparkles className="h-4 w-4 text-emerald-300 shrink-0" />
                            <span>
                              <strong>100% Sync!</strong> Matches{' '}
                              <span className="text-white font-semibold">
                                {currentMission.projectMatch.split('(')[0].trim()}
                              </span>
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={handleNextMission}
                            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#22d3ee] to-emerald-400 px-3.5 py-1.5 font-mono text-[11px] font-bold text-[#050914] shrink-0"
                          >
                            Advance LVL <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </motion.div>
                      ) : feedback ? (
                        <motion.p
                          key={feedback.text}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`rounded-xl border px-3 py-2 font-mono text-[11px] ${
                            feedback.ok
                              ? 'border-cyan-400/35 bg-cyan-400/10 text-[#67e8f9]'
                              : 'border-amber-400/40 bg-amber-400/12 text-amber-200'
                          }`}
                        >
                          {feedback.text}
                        </motion.p>
                      ) : (
                        <p className="rounded-xl border border-slate-700/70 bg-slate-950/75 px-3 py-2 font-mono text-[10.5px] text-slate-300">
                          Match each highlighted layer target to unlock next architecture level.
                        </p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            ) : (
              <div
                ref={arenaRef}
                className="relative h-[280px] sm:h-[310px] w-full overflow-hidden rounded-2xl border border-cyan-300/25 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.14)_0%,rgba(6,11,22,0.98)_74%)] select-none"
              >
                <canvas ref={canvasRef} className="pointer-events-none absolute inset-0" />
                {GAME_LANGUAGE_TOKENS.map((tk) => (
                  <button
                    key={tk.id}
                    ref={(el) => {
                      tokenRefs.current[tk.id] = el;
                    }}
                    type="button"
                    onClick={() => setSelectedSkill(tk.label)}
                    data-cursor="disable"
                    title={`Click to view ${tk.label} projects`}
                    style={{
                      borderColor: `${tk.accent}88`,
                      boxShadow: `0 10px 24px -8px rgba(0,0,0,0.8), 0 0 18px -4px ${tk.accent}55`,
                    }}
                    className="liquid-glass-pill group absolute top-0 left-0 flex h-[54px] w-[54px] sm:h-[66px] sm:w-[66px] flex-col items-center justify-center gap-0.5 rounded-full transition-shadow duration-200 hover:z-20 hover:scale-110"
                  >
                    <BrandIcon name={tk.label} className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" />
                    <span className="font-mono text-[8.5px] sm:text-[9.5px] font-semibold text-white">
                      {tk.label}
                    </span>
                  </button>
                ))}
              </div>
            )}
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
                    className={`shrink-0 rounded-lg px-3 py-1.5 font-mono text-[11px] transition ${
                      active
                        ? 'border border-[#c2a4ff]/65 bg-[#c2a4ff]/20 font-semibold text-[#c2a4ff]'
                        : 'border border-white/18 bg-white/[0.04] text-slate-200 hover:border-white/35'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="min-h-[34px] flex items-center">
              {hoveredSkill ? (
                <div className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-black/55 px-3.5 py-1.5 font-mono text-[11px] text-white">
                  <BrandIcon name={hoveredSkill.label} className="h-3.5 w-3.5" />
                  <span className="font-semibold text-[#c2a4ff]">{hoveredSkill.label}</span>
                  <span className="text-white/40">·</span>
                  <span className="text-slate-200">{hoveredSkill.group}</span>
                  <span className="text-[#38bdf8]">(Click for project evidence)</span>
                </div>
              ) : (
                <p className="font-mono text-[11px] text-slate-300">
                  Hover any skill pill to inspect its category · Click to view matching project proof
                </p>
              )}
            </div>

            <HeroStageRail
              idPrefix="skills"
              kicker="STACK // MATRIX"
              triggerKey={bubbleFilter}
              motionMode="zoomburst"
              spineGradient="linear-gradient(180deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.25) 55%, rgba(255,255,255,0.12) 100%)"
            >
              {visibleGroups.map((group, gIdx) => {
                const tones: SpatialTone[] = ['cyan', 'indigo', 'emerald', 'amber'];
                const accents = ['#22d3ee', '#818cf8', '#34d399', '#fbbf24'];
                const tone = tones[gIdx % tones.length];
                const accent = accents[gIdx % accents.length];
                return (
                  <HeroStageRow key={group.id} accent={accent}>
                    <SpotlightCard
                      tone={tone}
                      variant="blueprint"
                      showCorners={true}
                      innerClassName="p-5 space-y-4"
                    >
                      <div className="flex items-center justify-between gap-2 border-b border-cyan-200/15 pb-3">
                        <p className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                          {group.label}
                        </p>
                        <span className="rounded-full border border-cyan-400/30 bg-cyan-400/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#67e8f9]">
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
                              className="inline-flex items-center gap-2 rounded-lg border border-slate-600/80 bg-slate-950/90 px-3 py-1.5 text-xs font-medium text-slate-100 transition-[transform,border-color,color,background-color] duration-150 hover:-translate-y-0.5 hover:border-[#22d3ee]/75 hover:text-white"
                            >
                              <BrandIcon name={item} className="h-4 w-4 shrink-0" />
                              <span>{item}</span>
                            </button>
                          </span>
                        ))}
                      </div>
                    </SpotlightCard>
                  </HeroStageRow>
                );
              })}
            </HeroStageRail>
          </div>
        )}
      </SpatialChassis>

      {/* Space-Tech Interactive Skill Proof Pop-Up Modal */}
      <SpaceModalShell
        open={Boolean(skillProof)}
        onClose={() => setSelectedSkill(null)}
        tone="cyan"
        maxWidthClass="max-w-lg"
        eyebrow={skillProof ? `SKILL_PROOF // ${skillProof.category}` : ''}
        title={skillProof?.title ?? ''}
        subtitle={skillProof?.description}
        closeLabel="Close skill modal"
        leadingIcon={
          skillProof ? <BrandIcon name={skillProof.title} className="h-6 w-6" /> : undefined
        }
      >
        {skillProof && (
          <div className="space-y-5">
            <div>
              <p className="mb-2.5 flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#67e8f9]">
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
                      className="space-telemetry-panel flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs sm:text-sm text-slate-100 transition hover:border-[#22d3ee]"
                    >
                      <span className="truncate font-medium">{p.title}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#22d3ee]" />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="space-telemetry-panel px-3.5 py-2.5 text-xs text-slate-200">
                  Used across university coursework, backend development workflows, and problem-solving platforms.
                </p>
              )}
            </div>

            {skillProof.certs.length > 0 && (
              <div>
                <p className="mb-2.5 flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-emerald-300">
                  <Award className="h-3.5 w-3.5" /> Supporting Certifications
                </p>
                <div className="space-y-2">
                  {skillProof.certs.map((c) => (
                    <div
                      key={c.id}
                      className="space-telemetry-panel flex items-center gap-2.5 px-3.5 py-2.5 text-xs text-slate-100"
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
                className="flex-1 rounded-xl bg-gradient-to-r from-[#22d3ee] to-[#818cf8] py-2.5 text-xs font-bold text-[#050914] transition hover:brightness-110"
              >
                Explore Projects
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedSkill(null);
                  window.setTimeout(() => scrollTo('#credentials'), 150);
                }}
                className="flex-1 rounded-xl border border-cyan-300/30 bg-slate-900 py-2.5 text-xs font-semibold text-slate-100 transition hover:border-[#22d3ee]"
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
