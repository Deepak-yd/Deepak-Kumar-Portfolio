import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Cloud,
  Copy,
  Database,
  ExternalLink,
  Shield,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import {
  BADGE_WALLET,
  CERTIFICATIONS,
  CertificationItem,
  COURSEWORK,
  PROFILE,
  VisualBadgeItem,
} from '../data/resume';
import { useSmoothScroll } from './SmoothScrollContext';

gsap.registerPlugin(ScrollTrigger);

const CERT_CATEGORIES = [
  'All',
  'Cloud & AI',
  'Backend & DB',
  'Web & Git',
  'Security & Data',
  'Achievements',
] as const;

const AWS_DOMAINS = [
  { label: 'Cloud Concepts', pct: 24, color: 'from-[#c2a4ff] to-[#7f40ff]' },
  { label: 'Security & Compliance', pct: 30, color: 'from-[#fb8dff] to-[#c2a4ff]' },
  { label: 'Cloud Technology & Services', pct: 34, color: 'from-[#22d3ee] to-[#7f40ff]' },
  { label: 'Billing, Pricing & Support', pct: 12, color: 'from-[#34d399] to-[#c2a4ff]' },
];

const ISSUERS = [
  'AWS Training & Certification',
  'MongoDB Inc.',
  'Cisco Networking Academy',
  'Meta',
  'IBM Skills Network',
  'Microsoft Azure',
  'DataCamp',
  'EduSkills & AICTE',
  'Cambridge English',
];

function BadgeVisual({ badge, large = false }: { badge: VisualBadgeItem; large?: boolean }) {
  if (badge.imagePath) {
    return (
      <img
        src={badge.imagePath}
        alt={badge.title}
        loading="lazy"
        className="h-full w-full object-contain drop-shadow-[0_10px_24px_rgba(194,164,255,0.35)]"
      />
    );
  }

  const sizeClass = large ? 'h-16 w-16' : 'h-10 w-10';
  if (badge.emblem === 'aws') {
    return (
      <div className="flex flex-col items-center justify-center gap-1 text-[#ff9900]">
        <Cloud className={sizeClass} />
        <span className="font-mono text-[10px] font-bold tracking-wider text-white">AWS 981</span>
      </div>
    );
  }
  if (badge.emblem === 'mongodb') {
    return (
      <div className="flex flex-col items-center justify-center gap-1 text-[#47a248]">
        <Database className={sizeClass} />
        <span className="font-mono text-[10px] font-bold tracking-wider text-white">MongoDB</span>
      </div>
    );
  }
  return (
    <div className="flex flex-col items-center justify-center gap-1 text-[#22d3ee]">
      <Shield className={sizeClass} />
      <span className="font-mono text-[10px] font-bold tracking-wider text-white">CYBER</span>
    </div>
  );
}

function HolographicBadgeCard({
  badge,
  onSelect,
}: {
  badge: VisualBadgeItem;
  onSelect: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const foilX = useMotionValue(50);
  const foilY = useMotionValue(50);
  const [hovered, setHovered] = useState(false);

  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [14, -14]), {
    stiffness: 220,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-14, 14]), {
    stiffness: 220,
    damping: 20,
  });

  const foilBg = useMotionTemplate`radial-gradient(240px circle at ${foilX}% ${foilY}%, rgba(194, 164, 255, 0.34), rgba(34, 211, 238, 0.16) 38%, transparent 72%)`;

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (shouldReduceMotion || e.pointerType === 'touch' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
    foilX.set(((e.clientX - rect.left) / rect.width) * 100);
    foilY.set(((e.clientY - rect.top) / rect.height) * 100);
  }

  function onLeave() {
    px.set(0);
    py.set(0);
    setHovered(false);
  }

  return (
    <div style={{ perspective: 900 }} className="badge-wave-item">
      <motion.div
        ref={cardRef}
        onPointerMove={onMove}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={onLeave}
        onClick={onSelect}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') onSelect();
        }}
        style={
          shouldReduceMotion ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }
        }
        data-cursor="disable"
        className="liquid-glass-card group relative flex h-full cursor-pointer flex-col items-center justify-between rounded-2xl p-4 text-center"
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{ background: foilBg, opacity: hovered ? 1 : 0 }}
        />

        <div
          style={{
            transform:
              hovered && !shouldReduceMotion ? 'translateZ(34px) scale(1.06)' : 'translateZ(0px)',
          }}
          className="relative z-10 flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.04] p-2.5 transition-transform duration-300"
        >
          <BadgeVisual badge={badge} />
        </div>

        <div
          style={{
            transform: hovered && !shouldReduceMotion ? 'translateZ(18px)' : 'translateZ(0px)',
          }}
          className="relative z-10 mt-3 space-y-1 transition-transform duration-300"
        >
          <p className="text-xs font-semibold leading-snug line-clamp-2 text-[#eae5ec]">
            {badge.title}
          </p>
          <p className="font-mono text-[10px] text-[#eae5ec]/60">{badge.issuer}</p>
        </div>

        <span className="liquid-glass-pill relative z-10 mt-3 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] text-[#c2a4ff]">
          {badge.verifyUrl ? (
            <>
              Inspect <ExternalLink className="h-2.5 w-2.5" />
            </>
          ) : (
            badge.subtitle
          )}
        </span>
      </motion.div>
    </div>
  );
}

const CredentialsSection = () => {
  const [certCategory, setCertCategory] = useState<(typeof CERT_CATEGORIES)[number]>('All');
  const [showAllCourses, setShowAllCourses] = useState(false);
  const [activeBadge, setActiveBadge] = useState<VisualBadgeItem | null>(null);
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const [awsModalOpen, setAwsModalOpen] = useState(false);
  const [copiedId, setCopiedId] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const badgeGridRef = useRef<HTMLDivElement>(null);
  const { pauseScroll, resumeScroll } = useSmoothScroll();
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const ribbonX = useTransform(scrollYProgress, [0, 1], ['4%', '-18%']);

  const visibleCerts =
    certCategory === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.category === certCategory);

  const displayedCourses = showAllCourses ? COURSEWORK : COURSEWORK.slice(0, 9);
  const anyModalOpen = Boolean(activeBadge || activeCert || awsModalOpen);

  useEffect(() => {
    if (anyModalOpen) {
      pauseScroll();
    } else {
      resumeScroll();
    }
    return () => resumeScroll();
  }, [anyModalOpen, pauseScroll, resumeScroll]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveBadge(null);
        setActiveCert(null);
        setAwsModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion || !badgeGridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.badge-wave-item',
        { opacity: 0, y: 36, scale: 0.94 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.07,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: badgeGridRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, badgeGridRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  async function copyCredentialId(text: string) {
    await navigator.clipboard.writeText(text).catch(() => {});
    setCopiedId(true);
    window.setTimeout(() => setCopiedId(false), 1800);
  }

  const circumference = 2 * Math.PI * 52;
  const scoreStrokeOffset = circumference * (1 - 981 / 1000);

  return (
    <section
      ref={sectionRef}
      id="credentials"
      className="section-container relative py-16 sm:py-24 space-y-10 overflow-x-clip"
    >
      {/* Scroll-Linked Kinetic Issuer Ribbon */}
      <div className="liquid-glass-pill overflow-hidden rounded-full py-2.5 px-4">
        <motion.div
          style={shouldReduceMotion ? undefined : { x: ribbonX }}
          className="flex w-max items-center gap-8 font-mono text-[11px] uppercase tracking-[0.22em] text-[#eae5ec]/70"
        >
          {[...ISSUERS, ...ISSUERS].map((issuer, idx) => (
            <span
              key={`${issuer}-${idx}`}
              className="inline-flex items-center gap-3 whitespace-nowrap"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
              {issuer}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Header + Filter Pills */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 border-b border-white/10 pb-6">
        <div>
          <span className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#c2a4ff]">
            06 / Verified Credentials &amp; Digital Badges
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-medium tracking-tight">
            Certifications <span className="text-[#c2a4ff]">&amp;</span> Badges
          </h2>
        </div>

        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
          {CERT_CATEGORIES.map((category) => {
            const active = certCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setCertCategory(category)}
                data-cursor="disable"
                className={`relative shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'text-[#0b080c]'
                    : 'liquid-glass-pill text-[#eae5ec]/80 hover:border-[#c2a4ff]/60'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="cert-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#c2a4ff]"
                  />
                )}
                <span className={`relative z-10 ${active ? 'font-semibold text-[#0b080c]' : ''}`}>
                  {category}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Liquid-Glass AWS 981 / 1000 Animated Scroll Spotlight */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="liquid-glass rounded-3xl p-5 sm:p-8"
      >
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="flex flex-col sm:flex-row items-center gap-6 lg:col-span-6">
            <div className="relative flex h-28 w-28 sm:h-32 sm:w-32 shrink-0 items-center justify-center">
              <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.1)"
                  strokeWidth="8"
                />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="#c2a4ff"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  whileInView={{ strokeDashoffset: scoreStrokeOffset }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-bold tracking-tight text-white">981</span>
                <span className="font-mono text-[10px] text-[#c2a4ff]">/ 1000</span>
              </div>
            </div>

            <div className="text-center sm:text-left space-y-2.5">
              <span className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] text-[#c2a4ff]">
                <Sparkles className="h-3.5 w-3.5" />
                AWS Certified · CLF-C02 · PASS
              </span>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#eae5ec]">
                AWS Certified Cloud Practitioner
              </h3>
              <p className="font-mono text-[11px] text-[#eae5ec]/65 break-all sm:break-normal">
                ID: 1107932495d947ffb1a727b049e3423d · Valid Jul 2026 – Jul 2029
              </p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setAwsModalOpen(true)}
                  data-cursor="disable"
                  className="rounded-full bg-[#c2a4ff] px-4 py-1.5 font-mono text-xs font-semibold text-[#0b080c] transition hover:brightness-110"
                >
                  Open Score Pop-Up
                </button>
                <a
                  href="https://aws.amazon.com/verification"
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="disable"
                  className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs text-[#eae5ec] hover:border-[#c2a4ff]"
                >
                  Verify <ExternalLink className="h-3 w-3 text-[#c2a4ff]" />
                </a>
              </div>
            </div>
          </div>

          {/* Animated Domain Competency Bars */}
          <div className="space-y-3 lg:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#eae5ec]/65">
              Exam Breakdown · Meets Competencies Across All 4 Domains
            </p>
            {AWS_DOMAINS.map((domain, idx) => (
              <div key={domain.label} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-[#eae5ec]/90">{domain.label}</span>
                  <span className="font-mono text-[#c2a4ff]">{domain.pct}% Weight</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.08]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.min(domain.pct * 2.7, 100)}%` }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.9, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className={`h-full rounded-full bg-gradient-to-r ${domain.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* 3D Holographic Digital Badge Wallet */}
      <div ref={badgeGridRef} className="liquid-glass rounded-3xl p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-[#c2a4ff]" />
            <h3 className="text-lg sm:text-xl font-medium">3D Credly Digital Badge Wallet</h3>
          </div>
          <a
            href={PROFILE.credlyUrl}
            target="_blank"
            rel="noreferrer"
            data-cursor="disable"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#c2a4ff] hover:underline"
          >
            Credly Profile · Tap Badges for Pop-Up <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 sm:gap-4">
          {BADGE_WALLET.map((badge) => (
            <HolographicBadgeCard
              key={badge.id}
              badge={badge}
              onSelect={() => setActiveBadge(badge)}
            />
          ))}
        </div>
      </div>

      {/* Liquid-Glass Certifications Grid */}
      <motion.div layout className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visibleCerts.map((cert, idx) => (
            <motion.div
              key={cert.id}
              layout
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.25) }}
              whileHover={{ y: -4 }}
              onClick={() => setActiveCert(cert)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setActiveCert(cert);
              }}
              data-cursor="disable"
              className="liquid-glass-card group flex cursor-pointer flex-col justify-between rounded-2xl p-5"
            >
              <div className="relative z-10">
                <div className="flex items-start justify-between gap-3">
                  <div className="liquid-glass-pill flex h-9 w-9 items-center justify-center rounded-xl text-[#c2a4ff] transition-transform duration-300 group-hover:scale-110">
                    <Award className="h-4 w-4" />
                  </div>
                  <span className="liquid-glass-pill rounded-full px-2.5 py-0.5 font-mono text-[10px] text-[#c2a4ff]">
                    {cert.tag}
                  </span>
                </div>
                <h3 className="mt-3.5 text-base font-semibold leading-snug group-hover:text-[#c2a4ff] transition-colors">
                  {cert.title}
                </h3>
                <p className="mt-1 text-xs text-[#eae5ec]/75">{cert.issuer}</p>
                <p className="mt-2 font-mono text-[11px] text-[#eae5ec]/55">
                  Issued {cert.issued}
                  {cert.expires ? ` · Expires ${cert.expires}` : ''}
                </p>
              </div>

              <div className="relative z-10 mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="font-mono text-[10px] text-[#eae5ec]/55 truncate max-w-[175px]">
                  {cert.credentialId ? `ID: ${cert.credentialId}` : 'Tap for Pop-Up Details'}
                </span>
                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#38bdf8] hover:underline shrink-0"
                  >
                    Verify <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Relevant Coursework */}
      <div className="liquid-glass rounded-3xl p-5 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-5 w-5 text-[#c2a4ff]" />
            <h3 className="text-lg sm:text-xl font-medium">Relevant Coursework</h3>
          </div>
          <span className="font-mono text-xs text-[#eae5ec]/60">
            {COURSEWORK.length} Core CS &amp; Engineering Subjects
          </span>
        </div>

        <motion.div layout className="flex flex-wrap gap-2">
          {displayedCourses.map((course) => (
            <motion.span
              key={course}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              className="liquid-glass-pill rounded-full px-3.5 py-1.5 text-xs sm:text-sm text-[#eae5ec]/90"
            >
              {course}
            </motion.span>
          ))}
        </motion.div>

        <button
          type="button"
          onClick={() => setShowAllCourses((prev) => !prev)}
          data-cursor="disable"
          className="liquid-glass-pill mt-5 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium text-[#c2a4ff] hover:border-[#c2a4ff]"
        >
          {showAllCourses ? 'Show Fewer' : `Show All ${COURSEWORK.length} Subjects`}
        </button>
      </div>

      {/* Interactive Liquid-Glass Badge / Certificate / AWS Score Pop-Up Modal */}
      <AnimatePresence>
        {anyModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setActiveBadge(null);
              setActiveCert(null);
              setAwsModalOpen(false);
            }}
            className="fixed inset-0 z-[10000] flex items-end sm:items-center justify-center bg-black/75 p-0 sm:p-4 backdrop-blur-md"
          >
            <motion.div
              data-lenis-prevent
              initial={{ opacity: 0, scale: 0.92, y: 28 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass-modal relative w-full max-w-md max-h-[88dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl p-6 sm:p-7"
            >
              <button
                type="button"
                onClick={() => {
                  setActiveBadge(null);
                  setActiveCert(null);
                  setAwsModalOpen(false);
                }}
                aria-label="Close credential spotlight"
                className="liquid-glass-pill absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl hover:border-[#c2a4ff]"
              >
                <X className="h-4 w-4" />
              </button>

              {awsModalOpen && (
                <div className="space-y-4">
                  <span className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] text-[#c2a4ff]">
                    <Sparkles className="h-3.5 w-3.5" /> Official AWS Score Report
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-[#eae5ec]">
                      AWS Certified Cloud Practitioner
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[#38bdf8]">
                      Scaled Score: 981 / 1000 (Passing: 700)
                    </p>
                  </div>

                  <div className="space-y-2.5 rounded-2xl border border-white/12 bg-white/[0.03] p-4">
                    {AWS_DOMAINS.map((domain) => (
                      <div key={domain.label} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-[#eae5ec]/85">{domain.label}</span>
                          <span className="font-mono text-[#c2a4ff]">{domain.pct}%</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <div
                            style={{ width: `${Math.min(domain.pct * 2.7, 100)}%` }}
                            className={`h-full rounded-full bg-gradient-to-r ${domain.color}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 font-mono text-[11px]">
                    <span className="truncate text-[#eae5ec]/75">
                      1107932495d947ffb1a727b049e3423d
                    </span>
                    <button
                      type="button"
                      onClick={() => copyCredentialId('1107932495d947ffb1a727b049e3423d')}
                      className="inline-flex shrink-0 items-center gap-1 text-[#c2a4ff] hover:underline"
                    >
                      {copiedId ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      {copiedId ? 'Copied' : 'Copy'}
                    </button>
                  </div>

                  <a
                    href="https://aws.amazon.com/verification"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#c2a4ff] px-5 py-3 text-sm font-semibold text-[#0b080c]"
                  >
                    Verify on AWS Portal <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              )}

              {activeBadge && (
                <div className="flex flex-col items-center text-center">
                  <div className="liquid-glass-card flex h-36 w-36 items-center justify-center rounded-2xl p-4">
                    <BadgeVisual badge={activeBadge} large />
                  </div>
                  <span className="liquid-glass-pill mt-4 rounded-full px-3 py-1 font-mono text-[11px] text-[#c2a4ff]">
                    {activeBadge.subtitle}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-[#eae5ec]">
                    {activeBadge.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#eae5ec]/75">
                    {activeBadge.issuer} · Issued {activeBadge.issued}
                  </p>
                  {activeBadge.verifyUrl && (
                    <a
                      href={activeBadge.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#c2a4ff] px-5 py-3 text-sm font-semibold text-[#0b080c]"
                    >
                      Verify on Credly <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              )}

              {activeCert && (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="liquid-glass-pill flex h-11 w-11 items-center justify-center rounded-xl text-[#c2a4ff]">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <span className="liquid-glass-pill rounded-full px-3 py-1 font-mono text-[11px] text-[#c2a4ff]">
                      {activeCert.tag}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-[#eae5ec]">{activeCert.title}</h3>
                    <p className="mt-1 text-sm text-[#eae5ec]/75">{activeCert.issuer}</p>
                  </div>

                  <div className="space-y-2 rounded-2xl border border-white/12 bg-white/[0.03] p-4 font-mono text-xs">
                    <p className="text-[#eae5ec]/85">Issued: {activeCert.issued}</p>
                    {activeCert.expires && (
                      <p className="text-[#eae5ec]/85">Expires: {activeCert.expires}</p>
                    )}
                    {activeCert.scoreBadge && (
                      <p className="text-[#38bdf8] font-semibold">{activeCert.scoreBadge}</p>
                    )}
                    {activeCert.credentialId && (
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <span className="break-all text-[#eae5ec]/70">
                          ID: {activeCert.credentialId}
                        </span>
                        <button
                          type="button"
                          onClick={() => copyCredentialId(activeCert.credentialId!)}
                          className="inline-flex shrink-0 items-center gap-1 text-[#c2a4ff] hover:underline"
                        >
                          {copiedId ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                          {copiedId ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                    )}
                  </div>

                  {activeCert.verifyUrl && (
                    <a
                      href={activeCert.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#c2a4ff] px-5 py-3 text-sm font-semibold text-[#0b080c]"
                    >
                      Verify Official Credential <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default CredentialsSection;
