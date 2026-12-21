import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from '../context/ThemeProvider';
import { useSmoothScroll } from './SmoothScrollContext';

export function PageTransitionVeil() {
  const { transitionEvent } = useSmoothScroll();
  const { theme } = useTheme();
  const isLight = theme === 'light';

  return (
    <AnimatePresence>
      {transitionEvent && (
        <motion.div
          key={transitionEvent.seq}
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0] }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.44, times: [0, 0.22, 0.68, 1], ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-0 z-[94] overflow-hidden"
        >
          <motion.div
            initial={{ y: transitionEvent.dir > 0 ? '40%' : '-40%', opacity: 0 }}
            animate={{ y: transitionEvent.dir > 0 ? '-14%' : '14%', opacity: [0, 0.52, 0] }}
            transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 will-change-transform"
            style={{
              background: isLight
                ? 'radial-gradient(ellipse 85% 55% at 50% 50%, rgba(37,99,235,0.06) 0%, rgba(250,249,246,0.82) 100%)'
                : 'radial-gradient(ellipse 85% 55% at 50% 50%, rgba(255,255,255,0.06) 0%, rgba(7,8,10,0.68) 100%)',
            }}
          />

          <motion.div
            initial={{ top: transitionEvent.dir > 0 ? '96%' : '4%', opacity: 0.2 }}
            animate={{ top: transitionEvent.dir > 0 ? '4%' : '96%', opacity: [0.2, 0.9, 0] }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 right-0 h-px -translate-y-1/2"
            style={{
              background: isLight
                ? 'linear-gradient(90deg, transparent 0%, rgba(37,99,235,0.62) 50%, transparent 100%)'
                : 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.85) 50%, transparent 100%)',
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: transitionEvent.dir > 0 ? 14 : -14 }}
            animate={{ opacity: [0, 1, 1, 0], y: 0 }}
            transition={{ duration: 0.44, times: [0, 0.22, 0.7, 1], ease: [0.22, 1, 0.36, 1] }}
            className={`absolute left-1/2 top-20 sm:top-24 -translate-x-1/2 flex items-center gap-2.5 rounded-full border px-4 py-1.5 ${
              isLight
                ? 'border-slate-900/15 bg-white/95 shadow-[0_12px_32px_rgba(15,23,42,0.16)]'
                : 'border-white/20 bg-[#0b0c0f]/95 shadow-[0_12px_36px_rgba(0,0,0,0.85)]'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span
              className={`font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase ${
                isLight ? 'text-slate-900' : 'text-white'
              }`}
            >
              {transitionEvent.label}
            </span>
            <span className={isLight ? 'text-slate-300' : 'text-white/25'}>|</span>
            <span
              className={`font-mono text-[10px] tracking-[0.14em] uppercase ${
                isLight ? 'text-slate-500' : 'text-zinc-400'
              }`}
            >
              {transitionEvent.short}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
