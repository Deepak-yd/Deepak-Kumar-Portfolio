import { AnimatePresence, motion } from 'framer-motion';
import { useSmoothScroll } from './SmoothScrollContext';

/**
 * Full-viewport Space-Tech Holo-Warp veil rendered briefly (~460ms) during
 * page-to-page transitions, right before the arriving section's content assembles.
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
          transition={{ duration: 0.46, times: [0, 0.2, 0.65, 1], ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-0 z-[94] overflow-hidden"
        >
          {/* Radial deep-space wash */}
          <motion.div
            initial={{
              y: transitionEvent.dir > 0 ? '35%' : '-35%',
              scale: 0.96,
              opacity: 0,
            }}
            animate={{
              y: transitionEvent.dir > 0 ? '-18%' : '18%',
              scale: 1.03,
              opacity: [0, 0.72, 0],
            }}
            transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 will-change-transform"
            style={{
              background:
                'radial-gradient(ellipse 80% 55% at 50% 50%, rgba(194,164,255,0.18) 0%, rgba(34,211,238,0.1) 42%, rgba(7,3,18,0.52) 100%)',
            }}
          />

          {/* Horizontal telemetry scanline sweep */}
          <motion.div
            initial={{
              top: transitionEvent.dir > 0 ? '96%' : '4%',
              opacity: 0.25,
            }}
            animate={{
              top: transitionEvent.dir > 0 ? '4%' : '96%',
              opacity: [0.25, 1, 0.9, 0],
            }}
            transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 right-0 h-[2px] -translate-y-1/2"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, #22d3ee 28%, #ffffff 50%, #c2a4ff 72%, transparent 100%)',
              boxShadow:
                '0 0 24px 3px rgba(34,211,238,0.65), 0 0 42px 6px rgba(194,164,255,0.45)',
            }}
          />

          {/* Compact chapter badge flashed cleanly during transition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: transitionEvent.dir > 0 ? 18 : -18 }}
            animate={{ opacity: [0, 1, 1, 0], scale: [0.92, 1, 1, 1.03], y: 0 }}
            transition={{ duration: 0.46, times: [0, 0.22, 0.7, 1], ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-20 sm:top-24 -translate-x-1/2 flex items-center gap-2.5 rounded-full border border-[#22d3ee]/45 bg-[#090416]/90 px-4 py-1.5 shadow-[0_0_30px_-6px_rgba(34,211,238,0.55)] backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-[#22d3ee] shadow-[0_0_10px_#22d3ee]" />
            <span className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-[#67e8f9]">
              {transitionEvent.label}
            </span>
            <span className="text-white/25">|</span>
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#eae5ec]/80">
              {transitionEvent.short}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
