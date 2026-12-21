import { AnimatePresence, motion } from 'framer-motion';
import { useSmoothScroll } from './SmoothScrollContext';

/**
 * Clean Editorial Matte Curtain Page Transition (echoing the smooth wipes in the reference video).
 */
export function PageTransitionVeil() {
  const { transitionEvent } = useSmoothScroll();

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
          {/* Minimal dark veil sweep */}
          <motion.div
            initial={{ y: transitionEvent.dir > 0 ? '40%' : '-40%', opacity: 0 }}
            animate={{ y: transitionEvent.dir > 0 ? '-14%' : '14%', opacity: [0, 0.52, 0] }}
            transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 will-change-transform"
            style={{
              background:
                'radial-gradient(ellipse 85% 55% at 50% 50%, rgba(255,255,255,0.06) 0%, rgba(7,8,10,0.68) 100%)',
            }}
          />

          {/* Razor-thin monochrome hairline sweep */}
          <motion.div
            initial={{ top: transitionEvent.dir > 0 ? '96%' : '4%', opacity: 0.2 }}
            animate={{ top: transitionEvent.dir > 0 ? '4%' : '96%', opacity: [0.2, 0.9, 0] }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 right-0 h-px -translate-y-1/2"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.85) 50%, transparent 100%)',
            }}
          />

          {/* Compact monochrome chapter label */}
          <motion.div
            initial={{ opacity: 0, y: transitionEvent.dir > 0 ? 14 : -14 }}
            animate={{ opacity: [0, 1, 1, 0], y: 0 }}
            transition={{ duration: 0.44, times: [0, 0.22, 0.7, 1], ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-20 sm:top-24 -translate-x-1/2 flex items-center gap-2.5 rounded-full border border-white/20 bg-[#0b0c0f]/95 px-4 py-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.85)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase text-white">
              {transitionEvent.label}
            </span>
            <span className="text-white/25">|</span>
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-zinc-400">
              {transitionEvent.short}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
