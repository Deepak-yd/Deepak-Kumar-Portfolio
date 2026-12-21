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
  top: { x: 0, y: -36, rx: 14, ry: 0, rz: 0, scale: 0.9 },
  bottom: { x: 0, y: 40, rx: -14, ry: 0, rz: 0, scale: 0.9 },
  left: { x: -24, y: 18, rx: 8, ry: 10, rz: 0, scale: 0.9 },
  right: { x: 24, y: 18, rx: 8, ry: -10, rz: 0, scale: 0.9 },
  tl: { x: 0, y: -26, rx: 14, ry: 6, rz: -1.5, scale: 0.88 },
  tr: { x: 0, y: 26, rx: -14, ry: -6, rz: 1.5, scale: 0.88 },
  bl: { x: 0, y: 34, rx: -12, ry: 8, rz: 0, scale: 0.88 },
  br: { x: 0, y: 34, rx: -12, ry: -8, rz: 0, scale: 0.88 },
  depth: { x: 0, y: 28, rx: 16, ry: 0, rz: 0, scale: 0.84 },
};

const CYCLIC_DIRS: AssembleDirection[] = ['depth', 'bottom', 'top', 'tl', 'tr', 'bl'];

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

  if (opts.continuousScrub && opts.scrub) {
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
            start: opts.start ?? (opts.perElement ? 'top 97%' : 'top 95%'),
            end: opts.end ?? (opts.perElement ? 'top 76%' : 'top 66%'),
            scrub: opts.scrub ?? 0.2,
            refreshPriority: opts.refreshPriority,
            invalidateOnRefresh: true,
          },
        }
      );
    });
    return;
  }

  // Tightly scrubbed sequence so every card finishes appearing promptly as section enters
  const tl = gsap.timeline({
    scrollTrigger: {
      id: `${opts.idPrefix}-seq`,
      trigger: opts.trigger ?? root,
      start: opts.start ?? 'top 96%',
      end: opts.end ?? 'top 68%',
      scrub: opts.scrub ?? 0.22,
      refreshPriority: opts.refreshPriority,
      invalidateOnRefresh: true,
    },
  });

  nodes.forEach((node, idx) => {
    const raw = node.dataset.assemble as AssembleDirection | '' | undefined;
    const dir: AssembleDirection =
      raw && raw in OFFSET_MAP ? raw : CYCLIC_DIRS[idx % CYCLIC_DIRS.length];
    const preset = OFFSET_MAP[dir];

    if (opts.perElement) {
      gsap.fromTo(
        node,
        {
          x: preset.x * spread,
          y: preset.y * spread,
          rotateX: preset.rx,
          rotateY: preset.ry,
          rotateZ: preset.rz,
          scale: preset.scale,
          opacity: 0.45,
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
            trigger: node,
            start: 'top 97%',
            end: 'top 75%',
            scrub: 0.22,
            refreshPriority: opts.refreshPriority,
            invalidateOnRefresh: true,
          },
        }
      );
      return;
    }

    tl.fromTo(
      node,
      {
        x: preset.x * spread,
        y: preset.y * spread,
        rotateX: preset.rx,
        rotateY: preset.ry,
        rotateZ: preset.rz,
        scale: preset.scale,
        opacity: 0.45,
      },
      {
        x: 0,
        y: 0,
        rotateX: 0,
        rotateY: 0,
        rotateZ: 0,
        scale: 1,
        opacity: 1,
        duration: 0.42,
        ease: 'power3.out',
        transformPerspective: 1000,
      },
      idx * 0.1
    );
  });
}
