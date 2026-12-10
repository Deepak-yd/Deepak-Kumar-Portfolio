import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Copy, Mail, Phone, Send, X } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { MdArrowOutward, MdCopyright } from 'react-icons/md';
import { PROFILE } from '../data/resume';
import { useSmoothScroll } from './SmoothScrollContext';
import { SpatialChassis, SpotlightCard } from './ui/SpatialContainer';
import { bindScrollAssemble } from './utils/scrollAssemble';
import './styles/Contact.css';

gsap.registerPlugin(ScrollTrigger);

const TOPICS = ['SWE Internship', 'New Graduate Role', 'Backend / Cloud Project', 'Say Hello'] as const;

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const chassisWrapRef = useRef<HTMLDivElement>(null);
  const vortexCanvasRef = useRef<HTMLCanvasElement>(null);

  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [composerOpen, setComposerOpen] = useState(false);
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>('SWE Internship');
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { pauseScroll, resumeScroll } = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    const chassis = chassisWrapRef.current;
    if (!section || !chassis || shouldReduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        chassis,
        { y: 42, scale: 0.95, opacity: 0.2 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            id: 'contact-cosmic-pull',
            trigger: section,
            start: 'top 92%',
            end: 'top 48%',
            scrub: 0.5,
            refreshPriority: 1,
            invalidateOnRefresh: true,
          },
        }
      );

      bindScrollAssemble(chassis, {
        idPrefix: 'contact-asm',
        trigger: section,
        start: 'top 90%',
        end: 'top 44%',
        scrub: 0.55,
        refreshPriority: 1,
      });
    }, section);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  // Ambient 60FPS Particle Vortex orbiting softly around the Contact form
  useEffect(() => {
    const section = sectionRef.current;
    const canvas = vortexCanvasRef.current;
    if (!section || !canvas || shouldReduceMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = section.clientWidth || 800;
    let h = section.clientHeight || 520;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = section.clientWidth || 800;
      h = section.clientHeight || 520;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const palette = ['#c2a4ff', '#38bdf8', '#a855f7', '#eae5ec'];
    const particles = Array.from({ length: 58 }, (_, i) => ({
      angle: (i / 58) * Math.PI * 2 + Math.random() * 0.4,
      radius: 0.22 + Math.random() * 0.72,
      speed: 0.0028 + Math.random() * 0.0038,
      pull: 0.00045 + Math.random() * 0.00055,
      size: 1.1 + Math.random() * 1.9,
      color: palette[i % palette.length],
    }));

    let visible = false;
    const visObserver = new IntersectionObserver(
      (entries) => {
        visible = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.04 }
    );
    visObserver.observe(section);

    let rafId = 0;
    const tick = () => {
      rafId = window.requestAnimationFrame(tick);
      if (document.hidden || !visible) return;

      ctx.clearRect(0, 0, w, h);
      const cx = w * 0.5;
      const cy = h * 0.5;
      const maxR = Math.max(w, h) * 0.56;

      particles.forEach((pt) => {
        pt.angle += pt.speed + (1 - pt.radius) * 0.0035;
        pt.radius -= pt.pull;
        if (pt.radius < 0.1) {
          pt.radius = 0.85 + Math.random() * 0.14;
        }
        const px = cx + Math.cos(pt.angle) * pt.radius * maxR;
        const py = cy + Math.sin(pt.angle) * pt.radius * maxR * 0.58;
        ctx.fillStyle = pt.color;
        ctx.globalAlpha = Math.sin(pt.radius * Math.PI) * 0.58;
        ctx.beginPath();
        ctx.arc(px, py, pt.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    };
    rafId = window.requestAnimationFrame(tick);

    window.addEventListener('resize', resize);
    return () => {
      window.cancelAnimationFrame(rafId);
      visObserver.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (composerOpen) {
      pauseScroll();
    } else {
      resumeScroll();
    }
    return () => resumeScroll();
  }, [composerOpen, pauseScroll, resumeScroll]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setComposerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  async function copyValue(val: string, field: 'email' | 'phone') {
    await navigator.clipboard.writeText(val).catch(() => { });
    setCopiedField(field);
    setToastMsg(`Copied ${field}: ${val}`);
    window.setTimeout(() => setCopiedField(null), 1800);
    window.setTimeout(() => setToastMsg(null), 2400);
  }

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[${topic}] Portfolio Inquiry from ${formState.name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Topic: ${topic}\nName: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setToastMsg('Opening mail client with your inquiry...');
    window.setTimeout(() => setSent(false), 3200);
    window.setTimeout(() => setToastMsg(null), 3200);
  }

  return (
    <>
      <footer ref={sectionRef} className="contact-section section-container relative overflow-x-clip" id="contact">
        <canvas
          ref={vortexCanvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-85"
        />
        <div ref={chassisWrapRef} className="relative z-10 will-change-transform">
          <SpatialChassis tone="indigo" variant="blueprint" innerClassName="sm:p-8">
          <div className="mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-cyan-200/12 pb-6">
            <div data-assemble="tl">
              <span className="stage-eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                07 · Recruiter &amp; Hiring Connect
              </span>
              <h3 className="mt-3 text-slate-50">
                Get in <span className="stage-heading-gradient">Touch</span>
              </h3>
            </div>

            <div data-assemble="tr" className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1.5 font-mono text-[11px] font-medium text-emerald-200">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                {PROFILE.availability}
              </span>
              <button
                type="button"
                onClick={() => setComposerOpen(true)}
                data-cursor="disable"
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#22d3ee] to-[#818cf8] px-4 py-2 text-xs font-bold text-[#050914] transition hover:brightness-110"
              >
                <Mail className="h-3.5 w-3.5" /> Direct Inquiry Modal
              </button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12" style={{ perspective: 1050 }}>
            {/* Exact Resume Contact Channels */}
            <div className="space-y-4 lg:col-span-5">
              <div data-assemble="left">
                <SpotlightCard tone="cyan" variant="blueprint" showCorners={true} innerClassName="p-4 sm:p-5 space-y-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#22d3ee] flex items-center gap-1.5">
                    <Mail className="h-3 w-3" /> Email Address
                  </p>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      data-cursor="disable"
                      className="truncate text-sm font-medium text-slate-100 hover:text-[#22d3ee]"
                    >
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={() => copyValue(PROFILE.email, 'email')}
                      aria-label="Copy email"
                      data-cursor="disable"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-300/25 bg-slate-900/80 text-[#22d3ee] hover:border-[#22d3ee]"
                    >
                      {copiedField === 'email' ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="border-t border-cyan-200/10 pt-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#818cf8] flex items-center gap-1.5">
                    <Phone className="h-3 w-3" /> Phone Number
                  </p>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <a
                      href={`tel:${PROFILE.phone}`}
                      data-cursor="disable"
                      className="truncate text-sm font-medium text-slate-100 hover:text-[#22d3ee]"
                    >
                      {PROFILE.phone}
                    </a>
                    <button
                      type="button"
                      onClick={() => copyValue(PROFILE.phone, 'phone')}
                      aria-label="Copy phone"
                      data-cursor="disable"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-indigo-400/25 bg-slate-900/80 text-[#818cf8] hover:border-[#22d3ee] hover:text-[#22d3ee]"
                    >
                      {copiedField === 'phone' ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>
                </SpotlightCard>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div data-assemble="bl">
                  <SpotlightCard
                    tone="indigo"
                    variant="blueprint"
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    innerClassName="flex items-center justify-between px-4 py-3 text-xs sm:text-sm font-semibold text-slate-100"
                    className="h-full hover:-translate-y-0.5"
                  >
                    <span>GitHub</span>
                    <MdArrowOutward className="text-[#818cf8]" />
                  </SpotlightCard>
                </div>
                <div data-assemble="bottom">
                  <SpotlightCard
                    tone="cyan"
                    variant="blueprint"
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    innerClassName="flex items-center justify-between px-4 py-3 text-xs sm:text-sm font-semibold text-slate-100"
                    className="h-full hover:-translate-y-0.5"
                  >
                    <span>LinkedIn</span>
                    <MdArrowOutward className="text-[#22d3ee]" />
                  </SpotlightCard>
                </div>
              </div>
            </div>

            {/* Inline Recessed Message Composer */}
            <div data-assemble="right" className="lg:col-span-7">
              <SpotlightCard tone="indigo" variant="blueprint" showCorners={true} innerClassName="p-4 sm:p-6">
                <form onSubmit={handleSend} className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map((item) => {
                      const selected = topic === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setTopic(item)}
                          className={`relative rounded-xl px-3 py-1 font-mono text-[10.5px] transition ${selected
                            ? 'text-[#050914]'
                            : 'border border-cyan-200/15 bg-slate-950/75 text-slate-300 hover:border-[#22d3ee]/50 hover:text-white'
                            }`}
                        >
                          {selected && (
                            <motion.span
                              layoutId="contact-topic-pill"
                              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                              className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#22d3ee] to-[#818cf8]"
                            />
                          )}
                          <span className={`relative z-10 ${selected ? 'font-bold' : ''}`}>
                            {item}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Your Name"
                      className="w-full rounded-xl border border-slate-700/75 bg-slate-950/80 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-[#22d3ee]"
                    />
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="Your Email"
                      className="w-full rounded-xl border border-slate-700/75 bg-slate-950/80 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-[#22d3ee]"
                    />
                  </div>

                  <textarea
                    rows={3}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder={`Write a message regarding ${topic}...`}
                    className="w-full rounded-xl border border-slate-700/75 bg-slate-950/80 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-[#22d3ee]"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="submit"
                      data-cursor="disable"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#22d3ee] to-[#818cf8] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#050914] transition hover:brightness-110"
                    >
                      <Send className="h-3.5 w-3.5" /> Send Message
                    </button>
                    {sent && (
                      <span className="font-mono text-xs text-emerald-400">
                        Mail client launched!
                      </span>
                    )}
                  </div>
                </form>
              </SpotlightCard>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-cyan-200/10 pt-5 text-xs text-slate-400 text-center sm:text-left">
            <p>
              Designed &amp; Engineered by{' '}
              <span className="text-[#67e8f9] font-semibold">{PROFILE.name}</span>
            </p>
            <p className="inline-flex items-center gap-1 font-mono">
              <MdCopyright /> {new Date().getFullYear()} · All Rights Reserved
            </p>
          </div>
        </SpatialChassis>
        </div>
      </footer>

      {/* Quick Message Composer Pop-Up Modal */}
      <AnimatePresence>
        {composerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setComposerOpen(false)}
            className="fixed inset-0 z-[10000] flex items-end sm:items-center justify-center bg-black/75 p-0 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              data-lenis-prevent
              initial={{ y: 40, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 32, opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 330, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass-modal w-full max-w-lg rounded-t-3xl sm:rounded-3xl p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-4">
                <div>
                  <span className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#c2a4ff]">
                    <Mail className="h-3 w-3" /> Direct Dispatch
                  </span>
                  <h3 className="mt-2.5 text-xl font-semibold text-[#eae5ec]">
                    Message Deepak Kumar
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setComposerOpen(false)}
                  aria-label="Close message popup"
                  className="liquid-glass-pill flex h-9 w-9 items-center justify-center rounded-xl hover:border-[#c2a4ff]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleSend} className="mt-5 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {TOPICS.map((item) => {
                    const selected = topic === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`rounded-full px-3 py-1 font-mono text-[11px] transition ${selected
                          ? 'bg-[#c2a4ff] font-semibold text-[#0b080c]'
                          : 'liquid-glass-pill text-[#eae5ec]/80'
                          }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>

                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="Your Name"
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#c2a4ff]"
                />
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="Your Email"
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#c2a4ff]"
                />
                <textarea
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder={`Share details about ${topic}...`}
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#c2a4ff]"
                />

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#c2a4ff] px-5 py-3 text-sm font-semibold text-[#0b080c] transition hover:brightness-110"
                >
                  <Send className="h-4 w-4" /> Send Inquiry Now
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Liquid-Glass Toast Pop-Up */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            className="liquid-glass-pill fixed bottom-6 left-1/2 z-[10001] -translate-x-1/2 rounded-full px-4 py-2 font-mono text-xs text-[#eae5ec] shadow-[0_12px_32px_rgba(0,0,0,0.6)]"
          >
            <span className="inline-flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              {toastMsg}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Contact;
