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
        className={`work-image-in group relative w-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br ${accentFrom} ${accentTo} p-5 cursor-pointer transition-all duration-300 hover:scale-[1.015] hover:border-[#c2a4ff]/55 hover:shadow-[0_18px_45px_-20px_rgba(194,164,255,0.45)]`}
        data-cursor="disable"
      >
        <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-wider text-[#c2a4ff]">
          <span>{category}</span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-2.5 py-0.5 text-[10px] text-white/90">
            {isLive && <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />}
            {badge}
          </span>
        </div>

        <h5 className="mt-4 text-lg sm:text-xl font-semibold text-white leading-snug group-hover:text-[#c2a4ff] transition-colors">
          {title}
        </h5>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/15 bg-black/35 px-2.5 py-0.5 font-mono text-[10px] text-white/80"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between text-xs text-white/70">
          <span className="font-mono">Click to inspect architecture</span>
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
