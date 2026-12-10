import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export type AssembleDirection =
  | 'top'
  | 'bottom'
  | 'left'
  | 'right'
  | 'tl'
  | 'tr'
  | 'bl'
  | 'br'
  | 'depth';

const OFFSET_MAP: Record<
  AssembleDirection,
  { x: number; y: number; rx: number; ry: number; rz: number; scale: number }
> = {
  top: { x: 0, y: -38, rx: 10, ry: 0, rz: 0, scale: 0.9 },
  bottom: { x: 0, y: 42, rx: -8, ry: 0, rz: 0, scale: 0.9 },
  left: { x: -54, y: 10, rx: 0, ry: 12, rz: -2, scale: 0.9 },
  right: { x: 54, y: 10, rx: 0, ry: -12, rz: 2, scale: 0.9 },
  tl: { x: -48, y: -34, rx: 10, ry: 10, rz: -3, scale: 0.86 },
  tr: { x: 48, y: -34, rx: 10, ry: -10, rz: 3, scale: 0.86 },
  bl: { x: -48, y: 36, rx: -8, ry: 10, rz: -2, scale: 0.86 },
  br: { x: 48, y: 36, rx: -8, ry: -10, rz: 2, scale: 0.86 },
  depth: { x: 0, y: 28, rx: 14, ry: 0, rz: 0, scale: 0.84 },
};

const CYCLIC_DIRS: AssembleDirection[] = ['tl', 'tr', 'bl', 'br', 'left', 'right'];

let batchedRefreshTimer = 0;

/**
 * Coalesces multiple component ScrollTrigger.refresh() bursts into one clean pass.
 */
export function scheduleScrollRefresh(delayMs = 90) {
  window.clearTimeout(batchedRefreshTimer);
  batchedRefreshTimer = window.setTimeout(() => {
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  }, delayMs);
}

export interface ScrollAssembleOptions {
  idPrefix: string;
  trigger?: HTMLElement | null;
  perElement?: boolean;
  start?: string;
  end?: string;
  scrub?: number | boolean;
  continuousScrub?: boolean;
  delay?: number;
  stagger?: number;
  refreshPriority?: number;
  spread?: number;
}

/**
 * Animates every `[data-assemble]` element inside `root` from scattered 3D offsets
 * into crisp full formation right after the section/page transitions into view.
 */
export function bindScrollAssemble(root: HTMLElement, opts: ScrollAssembleOptions) {
  const nodes = gsap.utils.toArray<HTMLElement>('[data-assemble]', root);
  if (!nodes.length) return;

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
  const spread = (opts.spread ?? 1) * (isMobile ? 0.52 : 1);
  const useScrub = Boolean(opts.continuousScrub && opts.scrub);
  const baseDelay = opts.delay ?? 0.14;
  const stepStagger = opts.stagger ?? 0.055;

  if (useScrub) {
    nodes.forEach((node, idx) => {
      const raw = node.dataset.assemble as AssembleDirection | '' | undefined;
      const dir: AssembleDirection =
        raw && raw in OFFSET_MAP ? raw : CYCLIC_DIRS[idx % CYCLIC_DIRS.length];
      const preset = OFFSET_MAP[dir];
      const triggerEl = opts.perElement ? node : opts.trigger ?? root;

      gsap.fromTo(
        node,
        {
          x: preset.x * spread,
          y: preset.y * spread,
          rotateX: preset.rx,
          rotateY: preset.ry,
          rotateZ: preset.rz,
          scale: preset.scale,
          opacity: 0.25,
        },
        {
          x: 0,
          y: 0,
          rotateX: 0,
          rotateY: 0,
          rotateZ: 0,
          scale: 1,
          opacity: 1,
          ease: 'power3.out',
          transformPerspective: 1000,
          scrollTrigger: {
            id: `${opts.idPrefix}-${idx}`,
            trigger: triggerEl,
            start: opts.start ?? (opts.perElement ? 'top 95%' : 'top 92%'),
            end: opts.end ?? (opts.perElement ? 'top 74%' : 'top 58%'),
            scrub: opts.scrub ?? 0.38,
            refreshPriority: opts.refreshPriority,
            invalidateOnRefresh: true,
          },
        }
      );
    });
    return;
  }

  // Triggered staggered post-transition content reveal: guarantees 100% visibility once arrived
  nodes.forEach((node, idx) => {
    const raw = node.dataset.assemble as AssembleDirection | '' | undefined;
    const dir: AssembleDirection =
      raw && raw in OFFSET_MAP ? raw : CYCLIC_DIRS[idx % CYCLIC_DIRS.length];
    const preset = OFFSET_MAP[dir];
    const triggerEl = opts.perElement ? node : opts.trigger ?? root;

    gsap.fromTo(
      node,
      {
        x: preset.x * spread,
        y: preset.y * spread,
        rotateX: preset.rx,
        rotateY: preset.ry,
        rotateZ: preset.rz,
        scale: preset.scale,
        opacity: 0,
      },
      {
        x: 0,
        y: 0,
        rotateX: 0,
        rotateY: 0,
        rotateZ: 0,
        scale: 1,
        opacity: 1,
        duration: 0.54,
        delay: opts.perElement ? 0.06 : baseDelay + idx * stepStagger,
        ease: 'power3.out',
        transformPerspective: 1000,
        clearProps: 'transform',
        scrollTrigger: {
          id: `${opts.idPrefix}-${idx}`,
          trigger: triggerEl,
          start: opts.perElement ? 'top 94%' : opts.start ?? 'top 88%',
          toggleActions: 'play none none reverse',
          refreshPriority: opts.refreshPriority,
          invalidateOnRefresh: true,
        },
      }
    );
  });
}
