import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Command,
  Compass,
  Copy,
  FolderGit2,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { PROFILE, PROJECTS } from '../data/resume';
import { useSmoothScroll } from './SmoothScrollContext';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function CommandPalette({ open, onClose, theme, onToggleTheme }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { scrollTo, pauseScroll, resumeScroll } = useSmoothScroll();

  useEffect(() => {
    if (open) {
      pauseScroll();
      setQuery('');
    } else {
      resumeScroll();
    }
    return () => resumeScroll();
  }, [open, pauseScroll, resumeScroll]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const commands = useMemo(() => {
    const sections = [
      { id: 'sec-top', group: 'Navigation', label: 'Jump to Hero / Landing', hint: '#landingDiv', action: () => scrollTo('#landingDiv') },
      { id: 'sec-about', group: 'Navigation', label: 'Jump to About Me', hint: '#about', action: () => scrollTo('#about') },
      { id: 'sec-education', group: 'Navigation', label: 'Jump to Education', hint: '#education', action: () => scrollTo('#education') },
      { id: 'sec-what', group: 'Navigation', label: 'Jump to What I Do', hint: '#what-i-do', action: () => scrollTo('#what-i-do') },
      { id: 'sec-projects', group: 'Navigation', label: 'Jump to My Work / Projects', hint: '#work', action: () => scrollTo('#work') },
      { id: 'sec-leadership', group: 'Navigation', label: 'Jump to Leadership Experience', hint: '#leadership', action: () => scrollTo('#leadership') },
      { id: 'sec-skills', group: 'Navigation', label: 'Jump to 3D Techstack', hint: '#skills', action: () => scrollTo('#skills') },
      { id: 'sec-arcade', group: 'Navigation', label: 'Play Dev Arcade (Logo Games)', hint: '#arcade', action: () => scrollTo('#arcade') },
      { id: 'sec-credentials', group: 'Navigation', label: 'Jump to Badges & Certifications', hint: '#credentials', action: () => scrollTo('#credentials') },
      { id: 'sec-contact', group: 'Navigation', label: 'Jump to Contact', hint: '#contact', action: () => scrollTo('#contact') },
    ];

    const projectItems = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects & Repos',
      label: p.title,
      hint: p.liveUrl ? 'Live + Repo' : 'GitHub Repo',
      action: () => window.open(p.liveUrl || p.githubUrl, '_blank', 'noopener,noreferrer'),
    }));

    const quickActions = [
      {
        id: 'act-resume-pdf',
        group: 'Quick Actions',
        label: 'Download Resume PDF (Deepak_Kumar_Resume.pdf)',
        hint: 'PDF',
        action: () => {
          const link = document.createElement('a');
          link.href = '/Deepak_Kumar_Resume.pdf';
          link.download = 'Deepak_Kumar_Resume.pdf';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        },
      },
      {
        id: 'act-theme',
        group: 'Quick Actions',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Theme`,
        hint: 'Theme',
        action: () => onToggleTheme(),
      },
      {
        id: 'act-email',
        group: 'Quick Actions',
        label: `Copy Email (${PROFILE.email})`,
        hint: copiedEmail ? 'Copied!' : 'Copy',
        action: async () => {
          await navigator.clipboard.writeText(PROFILE.email).catch(() => {});
          setCopiedEmail(true);
          setTimeout(() => setCopiedEmail(false), 1800);
        },
      },
      {
        id: 'act-github',
        group: 'Quick Actions',
        label: 'Open GitHub Profile (Deepak-yd)',
        hint: 'External',
        action: () => window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-linkedin',
        group: 'Quick Actions',
        label: 'Open LinkedIn Profile',
        hint: 'External',
        action: () => window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer'),
      },
    ];

    const codingItems = [
      {
        id: 'cp-leetcode',
        group: 'Quick Actions',
        label: 'Open LeetCode Profile (klu2400031114)',
        hint: 'LeetCode',
        action: () => window.open('https://leetcode.com/u/klu2400031114/', '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'cp-codechef',
        group: 'Quick Actions',
        label: 'Open CodeChef Profile (kl2400031114)',
        hint: 'CodeChef',
        action: () => window.open('https://www.codechef.com/users/kl2400031114', '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'cp-codeforces',
        group: 'Quick Actions',
        label: 'Open Codeforces Profile (_Deepak_kr_yadav)',
        hint: 'Codeforces',
        action: () => window.open('https://codeforces.com/profile/_Deepak_kr_yadav', '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'cp-hackerrank',
        group: 'Quick Actions',
        label: 'Open HackerRank Profile (h2400031114)',
        hint: 'HackerRank',
        action: () => window.open('https://www.hackerrank.com/profile/h2400031114', '_blank', 'noopener,noreferrer'),
      },
    ];

    const all = [...quickActions, ...codingItems, ...sections, ...projectItems];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [query, theme, copiedEmail, onToggleTheme, scrollTo]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[10040] flex items-start justify-center bg-[#02050d]/80 px-4 pt-20 sm:pt-28 backdrop-blur-lg"
        >
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="space-tech-modal relative w-full max-w-xl overflow-hidden rounded-2xl border border-cyan-300/30 shadow-[0_30px_90px_-15px_rgba(0,0,0,0.95),0_0_48px_-16px_rgba(34,211,238,0.28)]"
          >
            <div className="flex items-center gap-3 border-b border-cyan-200/15 bg-slate-950/65 px-4 py-3.5">
              <Search className="h-4 w-4 text-[#22d3ee] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections, projects, GitHub repos, or telemetry actions..."
                className="w-full bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 transition hover:border-[#22d3ee] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[60dvh] overflow-y-auto p-2 space-y-1">
              {commands.length === 0 ? (
                <p className="py-8 text-center text-xs text-[var(--text-muted)]">
                  No matching commands found.
                </p>
              ) : (
                commands.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      item.action();
                      if (item.id !== 'act-email') onClose();
                    }}
                    className="flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm transition hover:bg-cyan-400/10"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {item.group === 'Navigation' ? (
                        <Compass className="h-4 w-4 shrink-0 text-cyan-400" />
                      ) : item.group === 'Projects & Repos' ? (
                        <FolderGit2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      ) : item.id === 'act-theme' ? (
                        theme === 'dark' ? (
                          <Sun className="h-4 w-4 shrink-0 text-amber-300" />
                        ) : (
                          <Moon className="h-4 w-4 shrink-0 text-indigo-500" />
                        )
                      ) : item.id === 'act-email' ? (
                        copiedEmail ? (
                          <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                        ) : (
                          <Copy className="h-4 w-4 shrink-0 text-cyan-400" />
                        )
                      ) : (
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-cyan-400" />
                      )}
                      <span className="truncate font-medium">{item.label}</span>
                    </div>

                    <span className="shrink-0 rounded-md border border-[var(--border-subtle)] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                      {item.hint}
                    </span>
                  </button>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-cyan-200/12 bg-slate-950/60 px-4 py-2 font-mono text-[10px] text-slate-400">
              <span className="inline-flex items-center gap-1.5 text-[#67e8f9]">
                <Command className="h-3 w-3" /> ORBITAL // QUICK NAVIGATOR
              </span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
