import React, { useState } from 'react';
import { MdArrowOutward, MdCheck, MdContentCopy, MdCopyright, MdSend } from 'react-icons/md';
import { PROFILE } from '../data/resume';
import './styles/Contact.css';

const Contact = () => {
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  async function copy(val: string, field: 'email' | 'phone') {
    await navigator.clipboard.writeText(val).catch(() => {});
    setCopied(field);
    window.setTimeout(() => setCopied(null), 1800);
  }

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
    window.setTimeout(() => setSent(false), 3200);
  }

  return (
    <footer className="contact-section section-container" id="contact">
      <div className="rounded-3xl border border-[#363636] bg-gradient-to-br from-[#160f20]/85 via-[#0e0a13]/90 to-[#0b080c] p-6 sm:p-10 backdrop-blur-xl shadow-[0_24px_70px_-24px_rgba(127,64,255,0.3)]">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#363636] pb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#c2a4ff]">
              07 / Let&apos;s Connect
            </p>
            <h3 className="mt-1">Contact</h3>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#c2a4ff]/35 bg-[#c2a4ff]/10 px-4 py-1.5 font-mono text-xs text-[#c2a4ff]">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            {PROFILE.availability}
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Channels + Social */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#363636] bg-white/[0.02] p-4 space-y-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#eae5ec]/50">
                  Email
                </p>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    data-cursor="disable"
                    className="truncate text-sm font-medium text-[#eae5ec] hover:text-[#c2a4ff]"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => copy(PROFILE.email, 'email')}
                    aria-label="Copy email"
                    data-cursor="disable"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#363636] text-[#c2a4ff] hover:border-[#c2a4ff]"
                  >
                    {copied === 'email' ? <MdCheck /> : <MdContentCopy />}
                  </button>
                </div>
              </div>

              <div className="border-t border-white/[0.06] pt-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#eae5ec]/50">
                  Phone
                </p>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <a
                    href={`tel:${PROFILE.phone}`}
                    data-cursor="disable"
                    className="truncate text-sm font-medium text-[#eae5ec] hover:text-[#c2a4ff]"
                  >
                    {PROFILE.phone}
                  </a>
                  <button
                    type="button"
                    onClick={() => copy(PROFILE.phone, 'phone')}
                    aria-label="Copy phone"
                    data-cursor="disable"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#363636] text-[#c2a4ff] hover:border-[#c2a4ff]"
                  >
                    {copied === 'phone' ? <MdCheck /> : <MdContentCopy />}
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                className="flex items-center justify-between rounded-xl border border-[#363636] bg-white/[0.02] px-3.5 py-2.5 text-xs sm:text-sm font-medium transition hover:border-[#c2a4ff]"
              >
                Github <MdArrowOutward className="text-[#c2a4ff]" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                className="flex items-center justify-between rounded-xl border border-[#363636] bg-white/[0.02] px-3.5 py-2.5 text-xs sm:text-sm font-medium transition hover:border-[#c2a4ff]"
              >
                LinkedIn <MdArrowOutward className="text-[#c2a4ff]" />
              </a>
              <a
                href={PROFILE.credlyUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                className="flex items-center justify-between rounded-xl border border-[#363636] bg-white/[0.02] px-3.5 py-2.5 text-xs sm:text-sm font-medium transition hover:border-[#c2a4ff]"
              >
                Credly <MdArrowOutward className="text-[#c2a4ff]" />
              </a>
            </div>
          </div>

          {/* Direct Message Card */}
          <form
            onSubmit={handleSend}
            className="space-y-3.5 rounded-2xl border border-[#363636] bg-white/[0.02] p-5 lg:col-span-7"
          >
            <div className="grid gap-3.5 sm:grid-cols-2">
              <input
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                placeholder="Your Name"
                className="w-full rounded-xl border border-[#363636] bg-[#0b080c]/80 px-4 py-2.5 text-sm outline-none transition focus:border-[#c2a4ff]"
              />
              <input
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                placeholder="Your Email"
                className="w-full rounded-xl border border-[#363636] bg-[#0b080c]/80 px-4 py-2.5 text-sm outline-none transition focus:border-[#c2a4ff]"
              />
            </div>
            <textarea
              rows={3}
              required
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              placeholder="Write a quick message regarding internships, projects, or roles..."
              className="w-full rounded-xl border border-[#363636] bg-[#0b080c]/80 px-4 py-2.5 text-sm outline-none transition focus:border-[#c2a4ff]"
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                data-cursor="disable"
                className="inline-flex items-center gap-2 rounded-xl bg-[#c2a4ff] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0b080c] transition hover:brightness-110"
              >
                <MdSend /> Send Message
              </button>
              {sent && (
                <span className="font-mono text-xs text-emerald-400">
                  Mail client opened with your message!
                </span>
              )}
            </div>
          </form>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-[#363636]/70 pt-5 text-xs text-[#eae5ec]/60">
          <p>
            Designed and Developed by <span className="text-[#c2a4ff] font-medium">{PROFILE.name}</span>
          </p>
          <p className="inline-flex items-center gap-1 font-mono">
            <MdCopyright /> {new Date().getFullYear()} · All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
