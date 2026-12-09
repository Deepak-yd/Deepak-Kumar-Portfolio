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
import { Award, BookOpen, CheckCircle2, Cloud, Database, ExternalLink, Shield, ShieldCheck, Sparkles, X } from 'lucide-react';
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

  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [14, -14]), { stiffness: 220, damping: 20 });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-14, 14]), { stiffness: 220, damping: 20 });

  const foilBg = useMotionTemplate`radial-gradient(240px circle at ${foilX}% ${foilY}%, rgba(194, 164, 255, 0.32), rgba(34, 211, 238, 0.14) 38%, transparent 72%)`;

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
        style={shouldReduceMotion ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        data-cursor="disable"
        className="group relative flex h-full cursor-pointer flex-col items-center justify-between overflow-hidden rounded-2xl border border-[#363636] bg-[#120d16]/85 p-4 text-center transition-colors duration-300 hover:border-[#c2a4ff]/70"
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{ background: foilBg, opacity: hovered ? 1 : 0 }}
        />

        <div
          style={{ transform: hovered && !shouldReduceMotion ? 'translateZ(34px) scale(1.06)' : 'translateZ(0px)' }}
          className="relative z-10 flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/10 p-2.5 transition-transform duration-300"
        >
          <BadgeVisual badge={badge} />
        </div>

        <div
          style={{ transform: hovered && !shouldReduceMotion ? 'translateZ(18px)' : 'translateZ(0px)' }}
          className="relative z-10 mt-3 space-y-1 transition-transform duration-300"
        >
          <p className="text-xs font-semibold leading-snug line-clamp-2 text-[#eae5ec]">
            {badge.title}
          </p>
          <p className="font-mono text-[10px] text-[#eae5ec]/55">{badge.issuer}</p>
        </div>

        <span className="relative z-10 mt-3 inline-flex items-center gap-1 rounded-full border border-[#c2a4ff]/30 bg-[#c2a4ff]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#c2a4ff]">
          {badge.verifyUrl ? (
            <>
              Verify <ExternalLink className="h-2.5 w-2.5" />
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

  useEffect(() => {
    if (activeBadge || activeCert) {
      pauseScroll();
    } else {
      resumeScroll();
    }
    return () => resumeScroll();
  }, [activeBadge, activeCert, pauseScroll, resumeScroll]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveBadge(null);
        setActiveCert(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // GSAP ScrollTrigger 3D wave reveal on Digital Badge Wallet
  useEffect(() => {
    if (shouldReduceMotion || !badgeGridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.badge-wave-item',
        { opacity: 0, y: 40, scale: 0.92 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: badgeGridRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, badgeGridRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  const circumference = 2 * Math.PI * 52;
  const scoreStrokeOffset = circumference * (1 - 981 / 1000);

  return (
    <section
      ref={sectionRef}
      id="credentials"
      className="section-container relative py-20 sm:py-28 space-y-12 overflow-hidden"
    >
      {/* Scroll-Linked Kinetic Issuer Ribbon */}
      <div className="overflow-hidden border-y border-[#363636]/70 py-3">
        <motion.div
          style={shouldReduceMotion ? undefined : { x: ribbonX }}
          className="flex w-max items-center gap-8 font-mono text-xs uppercase tracking-[0.22em] text-[#eae5ec]/55"
        >
          {[...ISSUERS, ...ISSUERS].map((issuer, idx) => (
            <span key={`${issuer}-${idx}`} className="inline-flex items-center gap-3 whitespace-nowrap">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c2a4ff]" />
              {issuer}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Header + Filter Pills */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#363636] pb-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#c2a4ff]">
            06 / Verified Credentials &amp; Digital Badges
          </p>
          <h2 className="mt-2 text-3xl sm:text-5xl font-medium tracking-tight">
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
                  active ? 'text-[#0b080c]' : 'border border-[#363636] text-[#eae5ec]/75 hover:border-[#c2a4ff]/60'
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

      {/* AWS 981 / 1000 Animated Scroll Spotlight */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-3xl border border-[#c2a4ff]/35 bg-gradient-to-br from-[#191124] via-[#0f0b14] to-[#0b080c] p-6 sm:p-8 shadow-[0_20px_60px_-20px_rgba(127,64,255,0.45)]"
      >
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="flex flex-col sm:flex-row items-center gap-6 lg:col-span-6">
            {/* Animated Circular Score Gauge */}
            <div className="relative flex h-32 w-32 shrink-0 items-center justify-center">
              <svg className="h-32 w-32 -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="rgba(194, 164, 255, 0.14)"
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

            <div className="text-center sm:text-left space-y-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c2a4ff]/40 bg-[#c2a4ff]/10 px-3 py-1 font-mono text-[11px] text-[#c2a4ff]">
                <Sparkles className="h-3.5 w-3.5" />
                AWS Certified · CLF-C02 · PASS
              </span>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#eae5ec]">
                AWS Certified Cloud Practitioner
              </h3>
              <p className="font-mono text-xs text-[#eae5ec]/65">
                Validation: 1107932495d947ffb1a727b049e3423d · Valid Jul 2026 – Jul 2029
              </p>
              <a
                href="https://aws.amazon.com/verification"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                className="inline-flex items-center gap-1.5 pt-1 font-mono text-xs font-semibold text-[#c2a4ff] hover:underline"
              >
                Verify Official AWS Record <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Animated Domain Competency Bars */}
          <div className="space-y-3 lg:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#eae5ec]/60">
              Exam Breakdown · Meets Competencies Across All 4 Domains
            </p>
            {AWS_DOMAINS.map((domain, idx) => (
              <div key={domain.label} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-[#eae5ec]/85">{domain.label}</span>
                  <span className="font-mono text-[#c2a4ff]">{domain.pct}% Weight</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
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
      <div
        ref={badgeGridRef}
        className="rounded-3xl border border-[#363636] bg-white/[0.02] p-5 sm:p-7"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-[#c2a4ff]" />
            <h3 className="text-lg sm:text-xl font-medium">
              3D Credly Digital Badge Wallet
            </h3>
          </div>
          <a
            href={PROFILE.credlyUrl}
            target="_blank"
            rel="noreferrer"
            data-cursor="disable"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#c2a4ff] hover:underline"
          >
            Credly Profile · Hover or Tap Badges <ExternalLink className="h-3.5 w-3.5" />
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

      {/* Scroll-Choreographed 16 Certifications Grid */}
      <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visibleCerts.map((cert, idx) => (
            <motion.div
              key={cert.id}
              layout
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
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
              className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-[#363636] bg-[#100c14]/80 p-5 transition hover:border-[#c2a4ff]/70 hover:shadow-[0_14px_34px_-18px_rgba(194,164,255,0.45)]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#c2a4ff]/30 bg-[#c2a4ff]/10 text-[#c2a4ff] transition-transform duration-300 group-hover:scale-110">
                    <Award className="h-4 w-4" />
                  </div>
                  <span className="rounded-full border border-[#c2a4ff]/35 bg-[#c2a4ff]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#c2a4ff]">
                    {cert.tag}
                  </span>
                </div>
                <h3 className="mt-3.5 text-base font-semibold leading-snug group-hover:text-[#c2a4ff] transition-colors">
                  {cert.title}
                </h3>
                <p className="mt-1 text-xs text-[#eae5ec]/70">{cert.issuer}</p>
                <p className="mt-2 font-mono text-[11px] text-[#eae5ec]/50">
                  Issued {cert.issued}
                  {cert.expires ? ` · Expires ${cert.expires}` : ''}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
                <span className="font-mono text-[10px] text-[#eae5ec]/45">
                  {cert.credentialId ? `ID: ${cert.credentialId}` : 'Verified Certificate'}
                </span>
                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#c2a4ff] hover:underline"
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
      <div className="rounded-3xl border border-[#363636] bg-white/[0.02] p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-5 w-5 text-[#c2a4ff]" />
            <h3 className="text-lg sm:text-xl font-medium">Relevant Coursework</h3>
          </div>
          <span className="font-mono text-xs text-[#eae5ec]/55">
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
              className="rounded-full border border-[#363636] bg-white/[0.02] px-3.5 py-1.5 text-xs sm:text-sm text-[#eae5ec]/85"
            >
              {course}
            </motion.span>
          ))}
        </motion.div>

        <button
          type="button"
          onClick={() => setShowAllCourses((prev) => !prev)}
          data-cursor="disable"
          className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#c2a4ff]/40 bg-[#c2a4ff]/10 px-4 py-1.5 text-xs font-medium text-[#c2a4ff] hover:bg-[#c2a4ff]/20"
        >
          {showAllCourses ? 'Show Fewer' : `Show All ${COURSEWORK.length} Subjects`}
        </button>
      </div>

      {/* Interactive Badge & Certificate Spotlight Modal */}
      <AnimatePresence>
        {(activeBadge || activeCert) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setActiveBadge(null);
              setActiveCert(null);
            }}
            className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              data-lenis-prevent
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl border border-[#c2a4ff]/45 bg-[#0b080c] p-6 sm:p-7 shadow-[0_25px_80px_-15px_rgba(127,64,255,0.55)]"
            >
              <button
                type="button"
                onClick={() => {
                  setActiveBadge(null);
                  setActiveCert(null);
                }}
                aria-label="Close credential spotlight"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border border-[#363636] hover:border-[#c2a4ff]"
              >
                <X className="h-4 w-4" />
              </button>

              {activeBadge && (
                <div className="flex flex-col items-center text-center">
                  <div className="flex h-40 w-40 items-center justify-center rounded-2xl bg-white/[0.04] border border-white/10 p-4">
                    <BadgeVisual badge={activeBadge} large />
                  </div>
                  <span className="mt-4 rounded-full border border-[#c2a4ff]/40 bg-[#c2a4ff]/10 px-3 py-1 font-mono text-[11px] text-[#c2a4ff]">
                    {activeBadge.subtitle}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-[#eae5ec]">
                    {activeBadge.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#eae5ec]/70">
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
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#c2a4ff]/40 bg-[#c2a4ff]/10 text-[#c2a4ff]">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-[#c2a4ff]/40 bg-[#c2a4ff]/10 px-3 py-1 font-mono text-[11px] text-[#c2a4ff]">
                      {activeCert.tag}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-[#eae5ec]">{activeCert.title}</h3>
                    <p className="mt-1 text-sm text-[#eae5ec]/75">{activeCert.issuer}</p>
                  </div>

                  <div className="space-y-2 rounded-2xl border border-[#363636] bg-white/[0.02] p-4 font-mono text-xs">
                    <p className="text-[#eae5ec]/80">Issued: {activeCert.issued}</p>
                    {activeCert.expires && (
                      <p className="text-[#eae5ec]/80">Expires: {activeCert.expires}</p>
                    )}
                    {activeCert.scoreBadge && (
                      <p className="text-[#c2a4ff] font-semibold">{activeCert.scoreBadge}</p>
                    )}
                    {activeCert.credentialId && (
                      <p className="break-all text-[#eae5ec]/65">
                        Credential ID: {activeCert.credentialId}
                      </p>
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
