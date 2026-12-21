import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, Mail, Phone, Send } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { MdArrowOutward, MdCopyright } from 'react-icons/md';
import { PROFILE } from '../data/resume';
import { useSmoothScroll } from './SmoothScrollContext';
import { SpaceModalShell } from './ui/SpaceModalShell';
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
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (composerOpen) pauseScroll();
    else resumeScroll();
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
      <footer className="contact-section" id="contact">
        <div className="section-container">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/12 pb-10"
          >
            <div>
              <span className="stage-eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                09 · Contact
              </span>
              <h2 className="contact-heading grad-contact mt-4">
                LET&apos;S BUILD<br />TOGETHER
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.03] px-4 py-2 font-mono text-[10.5px] text-zinc-200">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Open to Internships &amp; SWE Roles
              </span>
              <button
                type="button"
                onClick={() => setComposerOpen(true)}
                data-cursor="disable"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#07080a] transition hover:bg-zinc-200"
              >
                <Mail className="h-3.5 w-3.5" /> Quick Message
              </button>
            </div>
          </motion.div>

          <div className="grid gap-8 py-12 lg:grid-cols-12">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.56, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 space-y-4"
            >
              <div className="rounded-2xl border border-white/10 bg-[#0b0c0f] p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400 flex items-center gap-1.5">
                  <Mail className="h-3 w-3" /> Email
                </p>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="truncate text-sm font-medium text-white hover:text-zinc-300"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => copyValue(PROFILE.email, 'email')}
                    aria-label="Copy email"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/14 text-zinc-300 hover:border-white/40 hover:text-white"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0b0c0f] p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400 flex items-center gap-1.5">
                  <Phone className="h-3 w-3" /> Phone
                </p>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="truncate text-sm font-medium text-white hover:text-zinc-300"
                  >
                    {PROFILE.phone}
                  </a>
                  <button
                    type="button"
                    onClick={() => copyValue(PROFILE.phone, 'phone')}
                    aria-label="Copy phone"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/14 text-zinc-300 hover:border-white/40 hover:text-white"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0b0c0f] px-4 py-3.5 font-mono text-xs text-zinc-100 transition hover:border-white/35 hover:text-white"
                >
                  <span>GitHub</span>
                  <MdArrowOutward />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0b0c0f] px-4 py-3.5 font-mono text-xs text-zinc-100 transition hover:border-white/35 hover:text-white"
                >
                  <span>LinkedIn</span>
                  <MdArrowOutward />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.58, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <form
                onSubmit={handleSend}
                className="rounded-2xl border border-white/10 bg-[#0b0c0f] p-5 sm:p-7 space-y-4"
              >
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((item) => {
                    const selected = topic === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`rounded-full px-3.5 py-1.5 font-mono text-[10.5px] transition ${
                          selected
                            ? 'bg-white text-[#07080a] font-bold'
                            : 'border border-white/14 text-zinc-300 hover:border-white/40 hover:text-white'
                        }`}
                      >
                        {item}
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
                    className="w-full rounded-xl border border-white/12 bg-black/50 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-white/45"
                  />
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="Your Email"
                    className="w-full rounded-xl border border-white/12 bg-black/50 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-white/45"
                  />
                </div>

                <textarea
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder={`Write a message regarding ${topic}...`}
                  className="w-full rounded-xl border border-white/12 bg-black/50 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-white/45"
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    data-cursor="disable"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#07080a] transition hover:bg-zinc-200"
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
            </motion.div>
          </div>

          <div className="contact-signature" aria-hidden="true">
            <span className="contact-signature-text grad-signature">DEEPAK</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-white/10 pt-6 pb-8 text-xs text-zinc-500 text-center sm:text-left">
            <p>
              Designed &amp; Engineered by <span className="text-white font-medium">{PROFILE.name}</span>
            </p>
            <p className="inline-flex items-center gap-1 font-mono">
              <MdCopyright /> {new Date().getFullYear()} · All Rights Reserved
            </p>
          </div>
        </div>
      </footer>

      <SpaceModalShell
        open={composerOpen}
        onClose={() => setComposerOpen(false)}
        tone="cyan"
        maxWidthClass="max-w-lg"
        eyebrow="Direct Message"
        title="Message Deepak Kumar"
        subtitle={PROFILE.email}
      >
        <form onSubmit={handleSend} className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {TOPICS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTopic(item)}
                className={`rounded-full px-3 py-1 font-mono text-[10.5px] transition ${
                  topic === item
                    ? 'bg-white text-[#07080a] font-bold'
                    : 'border border-white/14 text-zinc-300'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <input
            type="text"
            required
            value={formState.name}
            onChange={(e) => setFormState({ ...formState, name: e.target.value })}
            placeholder="Your Name"
            className="w-full rounded-xl border border-white/12 bg-black/50 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-white/45"
          />
          <input
            type="email"
            required
            value={formState.email}
            onChange={(e) => setFormState({ ...formState, email: e.target.value })}
            placeholder="Your Email"
            className="w-full rounded-xl border border-white/12 bg-black/50 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-white/45"
          />
          <textarea
            rows={4}
            required
            value={formState.message}
            onChange={(e) => setFormState({ ...formState, message: e.target.value })}
            placeholder="Your message..."
            className="w-full rounded-xl border border-white/12 bg-black/50 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-white/45"
          />
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#07080a] hover:bg-zinc-200"
          >
            <Send className="h-3.5 w-3.5" /> Launch Email
          </button>
        </form>
      </SpaceModalShell>

      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-20 left-1/2 z-[10100] -translate-x-1/2 rounded-full border border-white/20 bg-[#111216]/95 px-4 py-2 font-mono text-xs text-white shadow-2xl"
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Contact;
