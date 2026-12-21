import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Bug,
  ChevronLeft,
  ChevronRight,
  Code2,
  Gamepad2,
  Grid2x2,
  Pause,
  Play,
  RotateCcw,
  Shield,
  Sparkles,
  Timer,
  Trophy,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { BrandIcon } from './BrandIcon';
import './styles/ArcadeGame.css';

type ArcadeMode = 'catch' | 'match' | 'rush';
type PlayStatus = 'idle' | 'playing' | 'paused' | 'over';
type MatchDifficulty = 6 | 8 | 10;
type CatchKind = 'logo' | 'bug' | 'shield' | 'fever';

interface LogoEntry {
  name: string;
  label: string;
  color: string;
  fact: string;
}

const LOGO_POOL: LogoEntry[] = [
  { name: 'Java', label: 'Java', color: '#F89820', fact: 'Enterprise JVM & Spring services' },
  { name: 'Python', label: 'Python', color: '#FFD43B', fact: 'FastAPI backends & RAG AI pipelines' },
  { name: 'C++', label: 'C++', color: '#38BDF8', fact: 'High-speed algorithms & systems' },
  { name: 'C', label: 'C', color: '#659AD2', fact: 'Foundational memory & OS logic' },
  { name: 'JavaScript', label: 'JavaScript', color: '#F7DF1E', fact: 'Interactive web runtime' },
  { name: 'TypeScript', label: 'TypeScript', color: '#60A5FA', fact: 'Typed full-stack contracts' },
  { name: 'React.js', label: 'React', color: '#61DAFB', fact: 'Component-driven UI library' },
  { name: 'Spring Boot', label: 'Spring Boot', color: '#6DB33F', fact: 'Production Java REST microservices' },
  { name: 'PostgreSQL', label: 'PostgreSQL', color: '#60A5FA', fact: 'Relational & pgvector database' },
  { name: 'MySQL', label: 'MySQL', color: '#38BDF8', fact: 'Structured SQL data engine' },
  { name: 'AWS', label: 'AWS', color: '#FF9900', fact: 'Cloud infra — Certified 981/1000' },
  { name: 'Docker', label: 'Docker', color: '#38BDF8', fact: 'Portable container deployments' },
  { name: 'Linux', label: 'Linux', color: '#FACC15', fact: 'Production server operating system' },
  { name: 'Git', label: 'Git', color: '#F05032', fact: 'Distributed version control' },
  { name: 'FastAPI', label: 'FastAPI', color: '#2DD4BF', fact: 'Async Python API framework' },
  { name: 'Tailwind CSS', label: 'Tailwind', color: '#22D3EE', fact: 'Utility-first styling engine' },
  { name: 'HTML5', label: 'HTML5', color: '#F97316', fact: 'Semantic web document layer' },
  { name: 'CSS3', label: 'CSS3', color: '#60A5FA', fact: 'Modern layout & animations' },
];

const BEST_KEYS = {
  catch: 'deepak-arcade-catch-best-v1',
  match: 'deepak-arcade-match-best-v1',
  rush: 'deepak-arcade-rush-best-v1',
};

function readBest(key: string): number {
  try {
    return Math.max(0, Number(window.localStorage.getItem(key)) || 0);
  } catch {
    return 0;
  }
}

function saveBest(key: string, val: number) {
  try {
    window.localStorage.setItem(key, String(val));
  } catch {
  }
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function playTone(
  ctxRef: React.MutableRefObject<AudioContext | null>,
  muted: boolean,
  freq: number,
  duration = 0.08,
  type: OscillatorType = 'sine',
  gainPeak = 0.075
) {
  if (muted) return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!ctxRef.current) ctxRef.current = new AudioCtx();
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(gainPeak, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
  }
}

interface CatchEntity {
  id: number;
  kind: CatchKind;
  entry: LogoEntry;
  x: number;
  y: number;
  vy: number;
  rot: number;
  vrot: number;
}

interface CatchPopup {
  id: number;
  x: number;
  y: number;
  text: string;
  color: string;
}

interface MatchCard {
  id: string;
  entry: LogoEntry;
}

interface RushQuestion {
  target: LogoEntry;
  options: LogoEntry[];
}

function buildRushQuestion(prevName?: string): RushQuestion {
  const candidates = prevName ? LOGO_POOL.filter((l) => l.name !== prevName) : LOGO_POOL;
  const target = candidates[Math.floor(Math.random() * candidates.length)];
  const distractors = shuffle(LOGO_POOL.filter((l) => l.name !== target.name)).slice(0, 3);
  return { target, options: shuffle([target, ...distractors]) };
}

const ArcadeGame = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const [mode, setMode] = useState<ArcadeMode>('catch');
  const [muted, setMuted] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      audioCtxRef.current?.close().catch(() => {});
    };
  }, []);

  const catchArenaRef = useRef<HTMLDivElement>(null);
  const catcherRef = useRef<HTMLDivElement>(null);
  const itemNodesRef = useRef<Map<number, HTMLDivElement>>(new Map());
  const nextUidRef = useRef(1);
  const nextPopupIdRef = useRef(1);

  const [catchStatus, setCatchStatus] = useState<PlayStatus>('idle');
  const [catchScore, setCatchScore] = useState(0);
  const [catchBest, setCatchBest] = useState(() => readBest(BEST_KEYS.catch));
  const [catchLives, setCatchLives] = useState(3);
  const [catchCombo, setCatchCombo] = useState(0);
  const [catchShield, setCatchShield] = useState(false);
  const [catchFever, setCatchFever] = useState(false);
  const [bonusTarget, setBonusTarget] = useState<LogoEntry>(LOGO_POOL[0]);
  const [catchItems, setCatchItems] = useState<CatchEntity[]>([]);
  const [catchPopups, setCatchPopups] = useState<CatchPopup[]>([]);

  const catchRef = useRef({
    status: 'idle' as PlayStatus,
    score: 0,
    best: readBest(BEST_KEYS.catch),
    lives: 3,
    combo: 0,
    shield: false,
    feverTimer: 0,
    bonusTimer: 10,
    bonusName: LOGO_POOL[0].name,
    spawnTimer: 0.35,
    elapsed: 0,
    w: 720,
    h: 490,
    paddleX: 360,
    paddleW: 112,
    pointerActive: false,
    pointerX: 360,
    keys: { left: false, right: false },
    entities: [] as CatchEntity[],
    muted: false,
  });

  useEffect(() => {
    catchRef.current.muted = muted;
  }, [muted]);

  useEffect(() => {
    catchRef.current.status = catchStatus;
  }, [catchStatus]);

  const addPopup = useCallback((x: number, y: number, text: string, color: string) => {
    const id = nextPopupIdRef.current++;
    setCatchPopups((prev) => [...prev.slice(-6), { id, x, y, text, color }]);
    window.setTimeout(() => {
      setCatchPopups((prev) => prev.filter((p) => p.id !== id));
    }, 740);
  }, []);

  const startCatch = useCallback(() => {
    const s = catchRef.current;
    const rect = catchArenaRef.current?.getBoundingClientRect();
    if (rect) {
      s.w = rect.width;
      s.h = rect.height;
    }
    s.paddleW = Math.min(134, Math.max(92, s.w * 0.19));
    s.paddleX = s.w / 2;
    s.score = 0;
    s.lives = 3;
    s.combo = 0;
    s.shield = false;
    s.feverTimer = 0;
    s.bonusTimer = 10;
    s.elapsed = 0;
    s.spawnTimer = 0.28;
    s.entities = [];
    const firstBonus = LOGO_POOL[Math.floor(Math.random() * 10)];
    s.bonusName = firstBonus.name;
    setBonusTarget(firstBonus);
    setCatchScore(0);
    setCatchLives(3);
    setCatchCombo(0);
    setCatchShield(false);
    setCatchFever(false);
    setCatchItems([]);
    setCatchPopups([]);
    itemNodesRef.current.clear();
    s.status = 'playing';
    setCatchStatus('playing');
    playTone(audioCtxRef, s.muted, 460, 0.1, 'triangle', 0.08);
  }, []);

  const toggleCatchPause = useCallback(() => {
    setCatchStatus((prev) => (prev === 'playing' ? 'paused' : prev === 'paused' ? 'playing' : prev));
  }, []);

  useEffect(() => {
    const arena = catchArenaRef.current;
    if (!arena) return;
    const sync = () => {
      const rect = arena.getBoundingClientRect();
      if (!rect.width) return;
      const s = catchRef.current;
      s.w = rect.width;
      s.h = rect.height;
      s.paddleW = Math.min(134, Math.max(92, s.w * 0.19));
      s.paddleX = Math.min(s.w - s.paddleW / 2 - 8, Math.max(s.paddleW / 2 + 8, s.paddleX));
      if (catcherRef.current) {
        catcherRef.current.style.width = `${s.paddleW}px`;
        catcherRef.current.style.transform = `translate3d(${s.paddleX - s.paddleW / 2}px, 0, 0)`;
      }
    };
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(arena);
    return () => ro.disconnect();
  }, [mode]);

  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && catchRef.current.status === 'playing') {
          setCatchStatus('paused');
        }
      },
      { threshold: 0.05 }
    );
    io.observe(sec);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      const s = catchRef.current;
      const key = e.key.toLowerCase();
      if (mode !== 'catch') return;
      if (key === 'arrowleft' || key === 'a') {
        s.keys.left = true;
        s.pointerActive = false;
        if (s.status === 'playing') e.preventDefault();
      } else if (key === 'arrowright' || key === 'd') {
        s.keys.right = true;
        s.pointerActive = false;
        if (s.status === 'playing') e.preventDefault();
      } else if ((key === ' ' || key === 'p') && (s.status === 'playing' || s.status === 'paused')) {
        e.preventDefault();
        toggleCatchPause();
      }
    };
    const onUp = (e: KeyboardEvent) => {
      const s = catchRef.current;
      const key = e.key.toLowerCase();
      if (key === 'arrowleft' || key === 'a') s.keys.left = false;
      if (key === 'arrowright' || key === 'd') s.keys.right = false;
    };
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
    };
  }, [mode, toggleCatchPause]);

  useEffect(() => {
    if (mode !== 'catch') return;
    let rafId = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      const s = catchRef.current;

      if (s.status === 'playing') {
        s.elapsed += dt;

        const kbSpeed = Math.max(480, s.w * 0.96);
        if (s.keys.left) s.paddleX -= kbSpeed * dt;
        if (s.keys.right) s.paddleX += kbSpeed * dt;
        if (s.pointerActive) {
          s.paddleX += (s.pointerX - s.paddleX) * Math.min(1, dt * 22);
        }
        const half = s.paddleW / 2;
        s.paddleX = Math.min(s.w - half - 8, Math.max(half + 8, s.paddleX));
        if (catcherRef.current) {
          catcherRef.current.style.width = `${s.paddleW}px`;
          catcherRef.current.style.transform = `translate3d(${s.paddleX - half}px, 0, 0)`;
        }

        if (s.feverTimer > 0) {
          s.feverTimer = Math.max(0, s.feverTimer - dt);
          if (s.feverTimer === 0) setCatchFever(false);
        }
        s.bonusTimer -= dt;
        if (s.bonusTimer <= 0) {
          s.bonusTimer = 11;
          const nextPool = LOGO_POOL.slice(0, 12).filter((l) => l.name !== s.bonusName);
          const pick = nextPool[Math.floor(Math.random() * nextPool.length)];
          s.bonusName = pick.name;
          setBonusTarget(pick);
        }

        s.spawnTimer -= dt;
        if (s.spawnTimer <= 0) {
          const speedBoost = Math.min(170, s.elapsed * 2.5);
          const interval = Math.max(0.42, 0.92 - s.elapsed * 0.008);
          s.spawnTimer = interval * (0.85 + Math.random() * 0.3);

          const roll = Math.random();
          let kind: CatchKind = 'logo';
          if (roll < 0.22 && s.elapsed > 2) kind = 'bug';
          else if (roll < 0.265) kind = 'shield';
          else if (roll < 0.3) kind = 'fever';

          let entry: LogoEntry;
          if (kind === 'logo' && Math.random() < 0.26) {
            entry = LOGO_POOL.find((l) => l.name === s.bonusName) || LOGO_POOL[0];
          } else {
            entry = LOGO_POOL[Math.floor(Math.random() * LOGO_POOL.length)];
          }

          const entity: CatchEntity = {
            id: nextUidRef.current++,
            kind,
            entry,
            x: 34 + Math.random() * Math.max(60, s.w - 68),
            y: -52,
            vy: (kind === 'bug' ? 168 : 138) + speedBoost + Math.random() * 48,
            rot: (Math.random() - 0.5) * 14,
            vrot: (Math.random() - 0.5) * 44,
          };
          s.entities.push(entity);
          setCatchItems([...s.entities]);
        }

        const catcherTop = s.h - 38;
        let dirty = false;

        for (let i = s.entities.length - 1; i >= 0; i--) {
          const ent = s.entities[i];
          ent.y += ent.vy * dt;
          ent.rot += ent.vrot * dt;

          const node = itemNodesRef.current.get(ent.id);
          if (node) {
            node.style.transform = `translate3d(${ent.x - 24}px, ${ent.y - 24}px, 0) rotate(${ent.rot.toFixed(1)}deg)`;
          }

          const hitY = ent.y + 22 >= catcherTop && ent.y - 18 <= catcherTop + 20;
          const hitX = Math.abs(ent.x - s.paddleX) <= half + 20;

          if (hitY && hitX) {
            dirty = true;
            s.entities.splice(i, 1);
            itemNodesRef.current.delete(ent.id);

            if (ent.kind === 'bug') {
              if (s.shield) {
                s.shield = false;
                setCatchShield(false);
                addPopup(ent.x, catcherTop - 22, 'BLOCKED!', '#34d399');
                playTone(audioCtxRef, s.muted, 520, 0.12, 'triangle', 0.08);
              } else {
                s.lives -= 1;
                s.combo = 0;
                setCatchLives(s.lives);
                setCatchCombo(0);
                addPopup(ent.x, catcherTop - 22, 'BUG HIT -1', '#fb7185');
                playTone(audioCtxRef, s.muted, 170, 0.22, 'sawtooth', 0.075);
                if (s.lives <= 0) {
                  s.status = 'over';
                  setCatchStatus('over');
                }
              }
            } else if (ent.kind === 'shield') {
              s.shield = true;
              setCatchShield(true);
              addPopup(ent.x, catcherTop - 22, 'SHIELD READY', '#34d399');
              playTone(audioCtxRef, s.muted, 660, 0.14, 'triangle', 0.085);
            } else if (ent.kind === 'fever') {
              s.feverTimer = 8;
              setCatchFever(true);
              addPopup(ent.x, catcherTop - 22, '2× FEVER!', '#fde047');
              playTone(audioCtxRef, s.muted, 780, 0.18, 'triangle', 0.09);
            } else {
              s.combo += 1;
              setCatchCombo(s.combo);
              const isBonus = ent.entry.name === s.bonusName;
              const base = isBonus ? 100 : 40;
              const mult = Math.min(4, 1 + Math.floor(s.combo / 4)) * (s.feverTimer > 0 ? 2 : 1);
              const pts = base * mult;
              s.score += pts;
              setCatchScore(s.score);
              if (s.score > s.best) {
                s.best = s.score;
                setCatchBest(s.score);
                saveBest(BEST_KEYS.catch, s.score);
              }
              addPopup(
                ent.x,
                catcherTop - 20,
                isBonus ? `★ +${pts}` : `+${pts}`,
                isBonus ? '#fde047' : ent.entry.color
              );
              playTone(
                audioCtxRef,
                s.muted,
                Math.min(920, (isBonus ? 520 : 380) + s.combo * 24),
                0.08,
                'sine',
                0.065
              );
            }
          } else if (ent.y > s.h + 44) {
            dirty = true;
            s.entities.splice(i, 1);
            itemNodesRef.current.delete(ent.id);
          }
        }

        if (dirty) setCatchItems([...s.entities]);
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [mode, addPopup]);

  const setCatchNudge = (dir: 'left' | 'right', active: boolean) => {
    catchRef.current.pointerActive = false;
    catchRef.current.keys[dir] = active;
  };

  const [matchDiff, setMatchDiff] = useState<MatchDifficulty>(8);
  const [matchDeck, setMatchDeck] = useState<MatchCard[]>([]);
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [matchedNames, setMatchedNames] = useState<string[]>([]);
  const [matchMoves, setMatchMoves] = useState(0);
  const [matchBestMoves, setMatchBestMoves] = useState(() => readBest(BEST_KEYS.match));
  const [matchTime, setMatchTime] = useState(0);
  const [matchStarted, setMatchStarted] = useState(false);
  const [matchWon, setMatchWon] = useState(false);
  const [matchFact, setMatchFact] = useState<string | null>(null);
  const matchLockRef = useRef(false);
  const matchTimerRef = useRef<number | null>(null);

  const resetMatch = useCallback((pairs: MatchDifficulty) => {
    if (matchTimerRef.current) window.clearTimeout(matchTimerRef.current);
    matchLockRef.current = false;
    const chosen = shuffle(LOGO_POOL).slice(0, pairs);
    const cards: MatchCard[] = shuffle(
      chosen.flatMap((entry) => [
        { id: `${entry.name}-a`, entry },
        { id: `${entry.name}-b`, entry },
      ])
    );
    setMatchDeck(cards);
    setFlippedIds([]);
    setMatchedNames([]);
    setMatchMoves(0);
    setMatchTime(0);
    setMatchStarted(false);
    setMatchWon(false);
    setMatchFact('Tap any two tiles to match identical programming logos.');
  }, []);

  useEffect(() => {
    resetMatch(matchDiff);
  }, [matchDiff, resetMatch]);

  useEffect(() => {
    if (mode !== 'match' || !matchStarted || matchWon) return;
    const id = window.setInterval(() => setMatchTime((t) => t + 1), 1000);
    return () => window.clearInterval(id);
  }, [mode, matchStarted, matchWon]);

  const handleMatchFlip = (card: MatchCard) => {
    if (matchLockRef.current || matchWon) return;
    if (flippedIds.includes(card.id) || matchedNames.includes(card.entry.name)) return;
    if (!matchStarted) setMatchStarted(true);

    playTone(audioCtxRef, muted, 440, 0.06, 'sine', 0.055);
    const nextFlipped = [...flippedIds, card.id];
    setFlippedIds(nextFlipped);

    if (nextFlipped.length === 2) {
      matchLockRef.current = true;
      const nextMoves = matchMoves + 1;
      setMatchMoves(nextMoves);
      const first = matchDeck.find((c) => c.id === nextFlipped[0]);
      if (first && first.entry.name === card.entry.name) {
        const nextMatched = [...matchedNames, card.entry.name];
        setMatchedNames(nextMatched);
        setFlippedIds([]);
        setMatchFact(`${card.entry.label} · ${card.entry.fact}`);
        playTone(audioCtxRef, muted, 680, 0.14, 'triangle', 0.085);
        matchLockRef.current = false;

        if (nextMatched.length === matchDiff) {
          setMatchWon(true);
          if (matchBestMoves === 0 || nextMoves < matchBestMoves) {
            setMatchBestMoves(nextMoves);
            saveBest(BEST_KEYS.match, nextMoves);
          }
          playTone(audioCtxRef, muted, 840, 0.24, 'triangle', 0.09);
        }
      } else {
        playTone(audioCtxRef, muted, 240, 0.1, 'sine', 0.05);
        matchTimerRef.current = window.setTimeout(() => {
          setFlippedIds([]);
          matchLockRef.current = false;
        }, 680);
      }
    }
  };

  const [rushStatus, setRushStatus] = useState<'idle' | 'playing' | 'over'>('idle');
  const [rushScore, setRushScore] = useState(0);
  const [rushBest, setRushBest] = useState(() => readBest(BEST_KEYS.rush));
  const [rushStreak, setRushStreak] = useState(0);
  const [rushTime, setRushTime] = useState(30);
  const [rushQ, setRushQ] = useState<RushQuestion>(() => buildRushQuestion());
  const [rushPicked, setRushPicked] = useState<string | null>(null);
  const rushNextTimerRef = useRef<number | null>(null);

  const startRush = useCallback(() => {
    if (rushNextTimerRef.current) window.clearTimeout(rushNextTimerRef.current);
    setRushScore(0);
    setRushStreak(0);
    setRushTime(30);
    setRushPicked(null);
    setRushQ(buildRushQuestion());
    setRushStatus('playing');
    playTone(audioCtxRef, muted, 480, 0.1, 'triangle', 0.08);
  }, [muted]);

  useEffect(() => {
    if (mode !== 'rush' || rushStatus !== 'playing') return;
    const id = window.setInterval(() => {
      setRushTime((t) => {
        if (t <= 1) {
          setRushStatus('over');
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [mode, rushStatus]);

  useEffect(() => {
    return () => {
      if (matchTimerRef.current) window.clearTimeout(matchTimerRef.current);
      if (rushNextTimerRef.current) window.clearTimeout(rushNextTimerRef.current);
    };
  }, []);

  const handleRushPick = (opt: LogoEntry) => {
    if (rushStatus !== 'playing' || rushPicked) return;
    setRushPicked(opt.name);
    const correct = opt.name === rushQ.target.name;

    if (correct) {
      const nextStreak = rushStreak + 1;
      const bonusTime = nextStreak % 5 === 0 ? 2 : 0;
      const pts = 100 * Math.min(4, 1 + Math.floor(nextStreak / 3));
      const nextScore = rushScore + pts;
      setRushStreak(nextStreak);
      setRushScore(nextScore);
      if (bonusTime) setRushTime((t) => t + bonusTime);
      if (nextScore > rushBest) {
        setRushBest(nextScore);
        saveBest(BEST_KEYS.rush, nextScore);
      }
      playTone(audioCtxRef, muted, Math.min(920, 480 + nextStreak * 36), 0.1, 'triangle', 0.08);
    } else {
      setRushStreak(0);
      playTone(audioCtxRef, muted, 190, 0.18, 'sawtooth', 0.065);
    }

    rushNextTimerRef.current = window.setTimeout(() => {
      setRushPicked(null);
      setRushQ(buildRushQuestion(rushQ.target.name));
    }, 280);
  };

  const switchMode = (next: ArcadeMode) => {
    if (mode === 'catch' && catchRef.current.status === 'playing') {
      setCatchStatus('paused');
    }
    setMode(next);
  };

  return (
    <section className="arcade-section" id="arcade" ref={sectionRef}>
      <div className="section-container">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.56, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-8"
        >
          <div>
            <span className="stage-eyebrow">
              <Gamepad2 className="h-3.5 w-3.5 text-sky-400" />
              08 · Dev Arcade
            </span>
            <h2 className="arcade-heading grad-arcade mt-4">LOGO GAMES</h2>
          </div>

          <div className="arcade-mode-tabs overflow-x-auto no-scrollbar max-w-full">
            <button
              type="button"
              onClick={() => switchMode('catch')}
              data-cursor="disable"
              className={`arcade-mode-tab ${mode === 'catch' ? 'is-active' : ''}`}
            >
              <Sparkles className="h-3.5 w-3.5" /> Catch
            </button>
            <button
              type="button"
              onClick={() => switchMode('match')}
              data-cursor="disable"
              className={`arcade-mode-tab ${mode === 'match' ? 'is-active' : ''}`}
            >
              <Grid2x2 className="h-3.5 w-3.5" /> Match
            </button>
            <button
              type="button"
              onClick={() => switchMode('rush')}
              data-cursor="disable"
              className={`arcade-mode-tab ${mode === 'rush' ? 'is-active' : ''}`}
            >
              <Zap className="h-3.5 w-3.5" /> Rush
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.62, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="arcade-shell"
        >
          {mode === 'catch' && (
            <>
              <div className="arcade-hud">
                <div className="arcade-stat-group">
                  <div className="arcade-stat">
                    <span className="arcade-stat-label">Score</span>
                    <span className="arcade-stat-value text-sky-300">{catchScore}</span>
                  </div>
                  <div className="arcade-stat">
                    <span className="arcade-stat-label">Best</span>
                    <span className="arcade-stat-value text-violet-300 inline-flex items-center gap-1">
                      <Trophy className="h-3 w-3 text-amber-300" />
                      {catchBest}
                    </span>
                  </div>
                  <div className="arcade-stat">
                    <span className="arcade-stat-label">Lives</span>
                    <span className="arcade-stat-value flex items-center gap-1 mt-1">
                      {Array.from({ length: 3 }).map((_, i) => (
                        <span
                          key={i}
                          className={`h-2 w-2 rounded-full transition ${
                            i < catchLives
                              ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]'
                              : 'bg-white/15'
                          }`}
                        />
                      ))}
                    </span>
                  </div>
                  <span className="catch-bonus-chip">
                    <BrandIcon name={bonusTarget.name} className="h-3.5 w-3.5" />
                    <span>2× {bonusTarget.label}</span>
                  </span>
                  {catchCombo >= 2 && (
                    <span className="catch-bonus-chip border-sky-400/40 bg-sky-400/10 text-sky-300">
                      ×{Math.min(4, 1 + Math.floor(catchCombo / 4))} Combo
                    </span>
                  )}
                  {catchShield && (
                    <span className="catch-bonus-chip border-emerald-400/45 bg-emerald-400/10 text-emerald-300">
                      <Shield className="h-3 w-3" /> Shield
                    </span>
                  )}
                  {catchFever && (
                    <span className="catch-bonus-chip border-amber-300/60 bg-amber-300/15 text-amber-200">
                      <Zap className="h-3 w-3" /> 2× Fever
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {(catchStatus === 'playing' || catchStatus === 'paused') && (
                    <button
                      type="button"
                      onClick={toggleCatchPause}
                      data-cursor="disable"
                      className="arcade-control-btn"
                    >
                      {catchStatus === 'paused' ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
                      {catchStatus === 'paused' ? 'Resume' : 'Pause'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={startCatch}
                    data-cursor="disable"
                    className="arcade-control-btn"
                  >
                    <RotateCcw className="h-3 w-3" /> Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    data-cursor="disable"
                    className="arcade-control-btn"
                    aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
                  >
                    {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>

              <div
                ref={catchArenaRef}
                className={`catch-arena ${catchStatus === 'playing' ? 'is-playing' : ''}`}
                data-cursor={catchStatus === 'playing' ? 'hide' : 'disable'}
                onPointerMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  catchRef.current.pointerActive = true;
                  catchRef.current.pointerX = e.clientX - rect.left;
                }}
                onPointerDown={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  catchRef.current.pointerActive = true;
                  catchRef.current.pointerX = e.clientX - rect.left;
                }}
              >
                {catchItems.map((ent) => {
                  const isBonus = ent.kind === 'logo' && ent.entry.name === bonusTarget.name;
                  return (
                    <div
                      key={ent.id}
                      ref={(el) => {
                        if (el) itemNodesRef.current.set(ent.id, el);
                        else itemNodesRef.current.delete(ent.id);
                      }}
                      className={`catch-item ${
                        ent.kind === 'bug'
                          ? 'is-bug'
                          : ent.kind === 'shield'
                            ? 'is-shield'
                            : ent.kind === 'fever'
                              ? 'is-fever'
                              : isBonus
                                ? 'is-bonus'
                                : ''
                      }`}
                      style={{
                        transform: `translate3d(${ent.x - 24}px, ${ent.y - 24}px, 0) rotate(${ent.rot.toFixed(1)}deg)`,
                        borderColor:
                          ent.kind === 'logo'
                            ? isBonus
                              ? '#fde047'
                              : `${ent.entry.color}66`
                            : undefined,
                        boxShadow:
                          ent.kind === 'logo'
                            ? isBonus
                              ? '0 0 24px rgba(250, 204, 21, 0.55)'
                              : `0 0 18px -6px ${ent.entry.color}99`
                            : undefined,
                      }}
                    >
                      {ent.kind === 'bug' ? (
                        <Bug className="h-6 w-6 text-rose-400" />
                      ) : ent.kind === 'shield' ? (
                        <Shield className="h-5 w-5 text-emerald-300" />
                      ) : ent.kind === 'fever' ? (
                        <Zap className="h-5 w-5 text-amber-300" />
                      ) : (
                        <BrandIcon name={ent.entry.name} className="h-6 w-6" />
                      )}
                    </div>
                  );
                })}

                {catchPopups.map((p) => (
                  <span
                    key={p.id}
                    className="catch-popup"
                    style={{ left: p.x, top: p.y, color: p.color }}
                  >
                    {p.text}
                  </span>
                ))}

                <div
                  ref={catcherRef}
                  className={`catch-catcher ${catchShield ? 'has-shield' : ''}`}
                />

                <AnimatePresence>
                  {catchStatus !== 'playing' && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="arcade-overlay"
                    >
                      {catchStatus === 'idle' && (
                        <>
                          <div className="mb-3 flex items-center gap-2.5">
                            {LOGO_POOL.slice(0, 5).map((l) => (
                              <span
                                key={l.name}
                                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04]"
                              >
                                <BrandIcon name={l.name} className="h-5 w-5" />
                              </span>
                            ))}
                          </div>
                          <h3 className="font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
                            Logo Catch
                          </h3>
                          <p className="mt-2 max-w-md text-xs sm:text-sm text-zinc-300">
                            Catch falling programming logos (golden highlight = 2× bonus) and dodge red bugs!
                          </p>
                          <button
                            type="button"
                            onClick={startCatch}
                            data-cursor="disable"
                            className="arcade-play-btn mt-6"
                          >
                            <Play className="h-3.5 w-3.5 fill-current" /> Play Now
                          </button>
                        </>
                      )}

                      {catchStatus === 'paused' && (
                        <>
                          <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-white">
                            Paused
                          </h3>
                          <div className="mt-5 flex flex-wrap justify-center gap-3">
                            <button
                              type="button"
                              onClick={toggleCatchPause}
                              data-cursor="disable"
                              className="arcade-play-btn"
                            >
                              <Play className="h-3.5 w-3.5 fill-current" /> Resume
                            </button>
                            <button
                              type="button"
                              onClick={startCatch}
                              data-cursor="disable"
                              className="arcade-control-btn px-5 py-2.5"
                            >
                              <RotateCcw className="h-3.5 w-3.5" /> Restart
                            </button>
                          </div>
                        </>
                      )}

                      {catchStatus === 'over' && (
                        <>
                          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-rose-300">
                            Out of Lives
                          </span>
                          <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold uppercase text-white">
                            Score: {catchScore}
                          </h3>
                          <p className="mt-1 font-mono text-xs text-zinc-300">
                            Best Score: <strong className="text-violet-300">{catchBest}</strong>
                          </p>
                          <button
                            type="button"
                            onClick={startCatch}
                            data-cursor="disable"
                            className="arcade-play-btn mt-6"
                          >
                            <RotateCcw className="h-3.5 w-3.5" /> Play Again
                          </button>
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="arcade-touch-pad lg:hidden">
                <button
                  type="button"
                  onPointerDown={() => setCatchNudge('left', true)}
                  onPointerUp={() => setCatchNudge('left', false)}
                  onPointerLeave={() => setCatchNudge('left', false)}
                  onPointerCancel={() => setCatchNudge('left', false)}
                  className="arcade-nudge-btn"
                >
                  <ChevronLeft className="h-4 w-4" /> Left
                </button>
                <button
                  type="button"
                  onPointerDown={() => setCatchNudge('right', true)}
                  onPointerUp={() => setCatchNudge('right', false)}
                  onPointerLeave={() => setCatchNudge('right', false)}
                  onPointerCancel={() => setCatchNudge('right', false)}
                  className="arcade-nudge-btn"
                >
                  Right <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="hidden lg:flex items-center justify-between border-t border-white/[0.08] px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                <span>Move: Mouse or ← / → / A / D</span>
                <span>Dodge Red Bugs · Catch Shields &amp; 2× Fever</span>
              </div>
            </>
          )}

          {mode === 'match' && (
            <>
              <div className="arcade-hud">
                <div className="arcade-stat-group">
                  <div className="arcade-stat">
                    <span className="arcade-stat-label">Moves</span>
                    <span className="arcade-stat-value text-sky-300">{matchMoves}</span>
                  </div>
                  <div className="arcade-stat">
                    <span className="arcade-stat-label">Best</span>
                    <span className="arcade-stat-value text-violet-300">
                      {matchBestMoves > 0 ? matchBestMoves : '—'}
                    </span>
                  </div>
                  <div className="arcade-stat">
                    <span className="arcade-stat-label">Pairs</span>
                    <span className="arcade-stat-value text-emerald-300">
                      {matchedNames.length}/{matchDiff}
                    </span>
                  </div>
                  <div className="arcade-stat">
                    <span className="arcade-stat-label">Time</span>
                    <span className="arcade-stat-value">{matchTime}s</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {([6, 8, 10] as MatchDifficulty[]).map((pairs) => (
                    <button
                      key={pairs}
                      type="button"
                      onClick={() => setMatchDiff(pairs)}
                      data-cursor="disable"
                      className={`arcade-control-btn px-2.5 py-1.5 ${
                        matchDiff === pairs ? 'is-active' : ''
                      }`}
                    >
                      {pairs === 6 ? 'Easy' : pairs === 8 ? 'Med' : 'Pro'}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => resetMatch(matchDiff)}
                    data-cursor="disable"
                    className="arcade-control-btn"
                  >
                    <RotateCcw className="h-3 w-3" /> Shuffle
                  </button>
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    data-cursor="disable"
                    className="arcade-control-btn"
                    aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
                  >
                    {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>

              <div className="match-stage">
                <div
                  className={`grid gap-2.5 sm:gap-3.5 mx-auto w-full ${
                    matchDiff === 6
                      ? 'grid-cols-3 sm:grid-cols-4 max-w-xl'
                      : matchDiff === 8
                        ? 'grid-cols-4 max-w-xl'
                        : 'grid-cols-4 sm:grid-cols-5 max-w-2xl'
                  }`}
                >
                  {matchDeck.map((card) => {
                    const isMatched = matchedNames.includes(card.entry.name);
                    const isFlipped = flippedIds.includes(card.id) || isMatched;
                    return (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => handleMatchFlip(card)}
                        data-cursor="disable"
                        aria-label={isFlipped ? card.entry.label : 'Flip card'}
                        className={`match-card ${isFlipped ? 'is-flipped' : ''} ${
                          isMatched ? 'is-matched' : ''
                        }`}
                      >
                        <div className="match-card-inner">
                          <div className="match-face match-front">
                            <Code2 className="h-5 w-5 sm:h-6 sm:w-6 opacity-60" />
                          </div>
                          <div
                            className="match-face match-back"
                            style={
                              {
                                '--match-glow': card.entry.color,
                                borderColor: isMatched
                                  ? `${card.entry.color}aa`
                                  : 'rgba(255,255,255,0.2)',
                              } as React.CSSProperties
                            }
                          >
                            <BrandIcon name={card.entry.name} className="h-7 w-7 sm:h-9 sm:w-9" />
                            <span className="font-mono text-[9px] sm:text-[10px] font-semibold text-zinc-200 truncate max-w-full">
                              {card.entry.label}
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-white/[0.08] pt-3 font-mono text-[10.5px] text-zinc-300">
                  <span className="text-center sm:text-left">
                    {matchWon
                      ? `Cleared in ${matchMoves} moves & ${matchTime}s!`
                      : matchFact}
                  </span>
                  {matchWon && (
                    <button
                      type="button"
                      onClick={() => resetMatch(matchDiff)}
                      data-cursor="disable"
                      className="arcade-play-btn py-2 px-4 text-[10.5px]"
                    >
                      <RotateCcw className="h-3 w-3" /> Play Again
                    </button>
                  )}
                </div>
              </div>
            </>
          )}

          {mode === 'rush' && (
            <>
              <div className="arcade-hud">
                <div className="arcade-stat-group">
                  <div className="arcade-stat">
                    <span className="arcade-stat-label">Score</span>
                    <span className="arcade-stat-value text-sky-300">{rushScore}</span>
                  </div>
                  <div className="arcade-stat">
                    <span className="arcade-stat-label">Best</span>
                    <span className="arcade-stat-value text-violet-300 inline-flex items-center gap-1">
                      <Trophy className="h-3 w-3 text-amber-300" />
                      {rushBest}
                    </span>
                  </div>
                  <div className="arcade-stat">
                    <span className="arcade-stat-label">Time</span>
                    <span
                      className={`arcade-stat-value inline-flex items-center gap-1 ${
                        rushTime <= 7 && rushStatus === 'playing' ? 'text-rose-400' : 'text-emerald-300'
                      }`}
                    >
                      <Timer className="h-3.5 w-3.5" />
                      {rushTime}s
                    </span>
                  </div>
                  {rushStreak >= 2 && (
                    <span className="catch-bonus-chip border-amber-300/50 bg-amber-300/10 text-amber-200">
                      {rushStreak} Streak · ×{Math.min(4, 1 + Math.floor(rushStreak / 3))}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={startRush}
                    data-cursor="disable"
                    className="arcade-control-btn"
                  >
                    <RotateCcw className="h-3 w-3" /> Restart
                  </button>
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    data-cursor="disable"
                    className="arcade-control-btn"
                    aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
                  >
                    {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>

              <div className="rush-stage">
                {rushStatus === 'playing' ? (
                  <>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                      Spot the programming logo · +2s every 5-streak
                    </span>

                    <motion.div
                      key={rushQ.target.name + rushScore}
                      initial={{ scale: 0.72, opacity: 0, rotate: -6 }}
                      animate={{ scale: 1, opacity: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                      className="rush-logo-pedestal"
                      style={
                        {
                          '--rush-color': `${rushQ.target.color}70`,
                          borderColor: `${rushQ.target.color}77`,
                        } as React.CSSProperties
                      }
                    >
                      <BrandIcon name={rushQ.target.name} className="h-14 w-14 sm:h-16 sm:w-16" />
                    </motion.div>

                    <div className="grid w-full max-w-md grid-cols-2 gap-3">
                      {rushQ.options.map((opt) => {
                        const isTarget = opt.name === rushQ.target.name;
                        const isPicked = rushPicked === opt.name;
                        const cls = rushPicked
                          ? isTarget
                            ? 'is-correct'
                            : isPicked
                              ? 'is-wrong'
                              : ''
                          : '';
                        return (
                          <button
                            key={opt.name}
                            type="button"
                            disabled={Boolean(rushPicked)}
                            onClick={() => handleRushPick(opt)}
                            data-cursor="disable"
                            className={`rush-option-btn ${cls}`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-2.5">
                      {LOGO_POOL.slice(5, 10).map((l) => (
                        <span
                          key={l.name}
                          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04]"
                        >
                          <BrandIcon name={l.name} className="h-5 w-5" />
                        </span>
                      ))}
                    </div>
                    <h3 className="font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
                      {rushStatus === 'over' ? `Final Score: ${rushScore}` : 'Logo Rush'}
                    </h3>
                    <p className="max-w-md text-center text-xs sm:text-sm text-zinc-300">
                      {rushStatus === 'over'
                        ? `Best score: ${rushBest}. Think you can beat it?`
                        : 'You have 30 seconds to name as many programming logos as possible. Hit 5 in a row for +2 bonus seconds!'}
                    </p>
                    <button
                      type="button"
                      onClick={startRush}
                      data-cursor="disable"
                      className="arcade-play-btn mt-2"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      {rushStatus === 'over' ? 'Play Again' : 'Start 30s Rush'}
                    </button>
                  </>
                )}
              </div>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default ArcadeGame;
