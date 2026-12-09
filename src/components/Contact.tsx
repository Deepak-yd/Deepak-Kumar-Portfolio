import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Mail, Phone, Send, Sparkles, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { MdArrowOutward, MdCopyright } from 'react-icons/md';
import { PROFILE } from '../data/resume';
import { useSmoothScroll } from './SmoothScrollContext';
import { SpatialChassis, SpotlightCard } from './ui/SpatialContainer';
import './styles/Contact.css';

const TOPICS = ['SWE Internship', 'New Graduate Role', 'Backend / Cloud Project', 'Say Hello'] as const;

const Contact = () => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [composerOpen, setComposerOpen] = useState(false);
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>('SWE Internship');
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const { pauseScroll, resumeScroll } = useSmoothScroll();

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
    await navigator.clipboard.writeText(val).catch(() => {});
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
      <footer className="contact-section section-container" id="contact">
        <SpatialChassis tone="violet" innerClassName="sm:p-8">
          <div className="mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/[0.1] pb-6">
            <div>
              <span className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#c2a4ff]">
                07 / Comms Console
              </span>
              <h3 className="mt-2">Let&apos;s Connect</h3>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] text-[#eae5ec]/90">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                {PROFILE.availability}
              </span>
              <button
                type="button"
                onClick={() => setComposerOpen(true)}
                data-cursor="disable"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#c2a4ff] px-4 py-1.5 text-xs font-semibold text-[#0b080c] transition hover:brightness-110"
              >
                <Sparkles className="h-3.5 w-3.5" /> Quick Message Pop-Up
              </button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Exact Resume Contact Channels */}
            <div className="space-y-4 lg:col-span-5">
              <SpotlightCard tone="cyan" innerClassName="p-4 sm:p-5 space-y-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#38bdf8] flex items-center gap-1.5">
                    <Mail className="h-3 w-3" /> Email Address
                  </p>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      data-cursor="disable"
                      className="truncate text-sm font-medium text-[#eae5ec] hover:text-[#38bdf8]"
                    >
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={() => copyValue(PROFILE.email, 'email')}
                      aria-label="Copy email"
                      data-cursor="disable"
                      className="liquid-glass-pill flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#c2a4ff] hover:border-[#c2a4ff]"
                    >
                      {copiedField === 'email' ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="border-t border-white/[0.08] pt-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#c2a4ff] flex items-center gap-1.5">
                    <Phone className="h-3 w-3" /> Phone Number
                  </p>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <a
                      href={`tel:${PROFILE.phone}`}
                      data-cursor="disable"
                      className="truncate text-sm font-medium text-[#eae5ec] hover:text-[#38bdf8]"
                    >
                      {PROFILE.phone}
                    </a>
                    <button
                      type="button"
                      onClick={() => copyValue(PROFILE.phone, 'phone')}
                      aria-label="Copy phone"
                      data-cursor="disable"
                      className="liquid-glass-pill flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#c2a4ff] hover:border-[#c2a4ff]"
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

              <div className="grid grid-cols-2 gap-3">
                <SpotlightCard
                  tone="violet"
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  innerClassName="flex items-center justify-between px-4 py-3 text-xs sm:text-sm font-medium"
                  className="hover:-translate-y-0.5"
                >
                  <span>GitHub</span>
                  <MdArrowOutward className="text-[#c2a4ff]" />
                </SpotlightCard>
                <SpotlightCard
                  tone="cyan"
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  innerClassName="flex items-center justify-between px-4 py-3 text-xs sm:text-sm font-medium"
                  className="hover:-translate-y-0.5"
                >
                  <span>LinkedIn</span>
                  <MdArrowOutward className="text-[#38bdf8]" />
                </SpotlightCard>
              </div>
            </div>

            {/* Inline Recessed Message Composer */}
            <div className="lg:col-span-7">
              <SpotlightCard tone="violet" showCorners={true} innerClassName="p-4 sm:p-6">
                <form onSubmit={handleSend} className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map((item) => {
                      const selected = topic === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setTopic(item)}
                          className={`relative rounded-full px-3 py-1 font-mono text-[10.5px] transition ${
                            selected
                              ? 'text-[#0b080c]'
                              : 'liquid-glass-pill text-[#eae5ec]/75 hover:border-[#c2a4ff]'
                          }`}
                        >
                          {selected && (
                            <motion.span
                              layoutId="contact-topic-pill"
                              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                              className="absolute inset-0 rounded-full bg-[#c2a4ff]"
                            />
                          )}
                          <span className={`relative z-10 ${selected ? 'font-semibold' : ''}`}>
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
                      className="w-full rounded-xl border border-white/15 bg-black/45 px-4 py-2.5 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-[#c2a4ff]"
                    />
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="Your Email"
                      className="w-full rounded-xl border border-white/15 bg-black/45 px-4 py-2.5 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-[#c2a4ff]"
                    />
                  </div>

                  <textarea
                    rows={3}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder={`Write a message regarding ${topic}...`}
                    className="w-full rounded-xl border border-white/15 bg-black/45 px-4 py-2.5 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-[#c2a4ff]"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="submit"
                      data-cursor="disable"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#c2a4ff] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0b080c] transition hover:brightness-110"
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

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-white/[0.08] pt-5 text-xs text-[#eae5ec]/65 text-center sm:text-left">
            <p>
              Designed &amp; Engineered by{' '}
              <span className="text-[#c2a4ff] font-medium">{PROFILE.name}</span>
            </p>
            <p className="inline-flex items-center gap-1 font-mono">
              <MdCopyright /> {new Date().getFullYear()} · All Rights Reserved
            </p>
          </div>
        </SpatialChassis>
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
                        className={`rounded-full px-3 py-1 font-mono text-[11px] transition ${
                          selected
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
