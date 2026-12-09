import { ArrowUpRight } from 'lucide-react';
import { BrandIcon } from './BrandIcon';

interface WorkImageProps {
  index: number;
  title: string;
  subtitle: string;
  category: string;
  badge: string;
  isFlagship?: boolean;
  isDeckActive?: boolean;
  summary: string;
  stack: string[];
  link: string;
  accentFrom: string;
  accentTo: string;
  onInspect: () => void;
}

const WorkImage = ({
  index,
  title,
  subtitle,
  category,
  badge,
  isFlagship,
  isDeckActive = true,
  summary,
  stack,
  link,
  accentFrom,
  accentTo,
  onInspect,
}: WorkImageProps) => {
  return (
    <div
      onClick={onInspect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onInspect();
      }}
      data-cursor="disable"
      style={{
        backgroundColor: 'rgba(14, 10, 22, 0.94)',
        backdropFilter: 'blur(18px) saturate(140%)',
      }}
      className={`liquid-glass-card group relative flex h-full w-full cursor-pointer flex-col justify-between rounded-3xl bg-gradient-to-br ${accentFrom} ${accentTo} p-6 sm:p-7 transition-all duration-300 ${
        isDeckActive
          ? 'border-[#c2a4ff]/50 shadow-[0_24px_60px_-16px_rgba(194,164,255,0.42)] hover:-translate-y-1'
          : 'border-white/10 opacity-90'
      }`}
    >
      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-semibold text-[#c2a4ff]">
            0{index + 1} · {category}
          </span>
          <span
            className={`liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] ${
              isFlagship ? 'border-[#c2a4ff]/60 text-[#c2a4ff] font-semibold' : 'text-white/90'
            }`}
          >
            {isFlagship && <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8] animate-pulse" />}
            {badge}
          </span>
        </div>

        <h3 className="mt-4 text-xl sm:text-2xl font-semibold text-white leading-snug group-hover:text-[#c2a4ff] transition-colors">
          {title}
        </h3>
        <p className="mt-1 font-mono text-[11px] text-[#eae5ec]/65">{subtitle}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {stack.map((tech) => (
            <span
              key={tech}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] transition-all duration-300 ${
                isDeckActive
                  ? 'border-[#c2a4ff]/40 bg-black/45 text-white shadow-[0_0_14px_-4px_rgba(194,164,255,0.5)]'
                  : 'border-white/15 bg-black/30 text-white/75'
              }`}
            >
              <BrandIcon name={tech} className="h-3 w-3 shrink-0" />
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Progressive Disclosure Summary & Action Row */}
      <div className="relative z-10 mt-5 space-y-3">
        <div
          className={`overflow-hidden transition-all duration-300 ${
            isDeckActive
              ? 'max-h-24 opacity-95'
              : 'max-h-0 opacity-0 group-hover:max-h-28 group-hover:opacity-100'
          }`}
        >
          <p className="rounded-xl border border-white/12 bg-black/50 px-3.5 py-2.5 text-xs text-[#eae5ec]/85 leading-relaxed line-clamp-2 sm:line-clamp-3">
            {summary}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-3.5 text-xs">
          <span className="liquid-glass-pill rounded-full px-3 py-1 font-mono text-[10.5px] text-[#c2a4ff] group-hover:border-[#c2a4ff]">
            Hover preview · Click architecture
          </span>
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            aria-label={`GitHub repository for ${title}`}
            data-cursor="disable"
            className="liquid-glass-pill flex h-9 w-9 items-center justify-center rounded-full text-white transition hover:border-[#c2a4ff] hover:text-[#c2a4ff]"
          >
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default WorkImage;
