import { MdArrowOutward } from 'react-icons/md';

interface WorkImageProps {
  title: string;
  category: string;
  badge: string;
  stack: string[];
  link: string;
  accentFrom: string;
  accentTo: string;
  onInspect: () => void;
}

const WorkImage = ({
  title,
  category,
  badge,
  stack,
  link,
  accentFrom,
  accentTo,
  onInspect,
}: WorkImageProps) => {
  const isLive = badge.toLowerCase().includes('live');

  return (
    <div className="work-image">
      <div
        onClick={onInspect}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') onInspect();
        }}
        className={`work-image-in liquid-glass-card group relative w-full rounded-2xl bg-gradient-to-br ${accentFrom} ${accentTo} p-5 cursor-pointer hover:-translate-y-1`}
        data-cursor="disable"
      >
        <div className="relative z-10 flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-wider text-[#c2a4ff]">
          <span>{category}</span>
          <span className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] text-white/95">
            {isLive && <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />}
            {badge}
          </span>
        </div>

        <h5 className="relative z-10 mt-4 text-lg sm:text-xl font-semibold text-white leading-snug group-hover:text-[#c2a4ff] transition-colors">
          {title}
        </h5>

        <div className="relative z-10 mt-4 flex flex-wrap gap-1.5">
          {stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/15 bg-black/30 px-2.5 py-0.5 font-mono text-[10px] text-white/85"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="relative z-10 mt-6 flex items-center justify-between text-xs text-white/80">
          <span className="liquid-glass-pill rounded-full px-3 py-1 font-mono text-[10.5px] text-[#c2a4ff]">
            Inspect Pop-Up
          </span>
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            aria-label={`Open ${title}`}
            className="work-link !static !opacity-100 !h-10 !w-10 !text-lg hover:!text-[#c2a4ff]"
            data-cursor="disable"
          >
            <MdArrowOutward />
          </a>
        </div>
      </div>
    </div>
  );
};

export default WorkImage;
