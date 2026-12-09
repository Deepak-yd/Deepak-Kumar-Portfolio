import { ArrowUpRight, Sparkles } from 'lucide-react';
import { BrandIcon } from './BrandIcon';
import { SpotlightCard } from './ui/SpatialContainer';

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
    <SpotlightCard
      tone={isFlagship ? 'violet' : index % 2 === 1 ? 'cyan' : 'violet'}
      active={isDeckActive}
      onClick={onInspect}
      className={`h-full w-full bg-gradient-to-br ${accentFrom} ${accentTo} ${
        isDeckActive ? 'hover:-translate-y-1' : 'opacity-90'
      }`}
      innerClassName="flex h-full flex-col justify-between p-4 sm:p-6"
    >
      {/* Top Console Header Strip */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#c2a4ff]">
              <Sparkles className="h-2.5 w-2.5 text-[#38bdf8]" />
              BUILD // 0{index + 1}
            </span>
            <span className="font-mono text-[10.5px] uppercase tracking-wider text-white/70">
              {category}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                isFlagship
                  ? 'border-[#c2a4ff]/60 bg-[#c2a4ff]/15 font-semibold text-[#c2a4ff]'
                  : 'border-white/15 bg-white/[0.04] text-white/85'
              }`}
            >
              {isFlagship && <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8] animate-pulse" />}
              {badge}
            </span>

            <a
              href={link}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`GitHub repository for ${title}`}
              data-cursor="disable"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white/80 transition hover:border-[#c2a4ff] hover:text-[#c2a4ff]"
            >
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Two-Pane Console Layout inside card */}
        <div className="mt-3.5 grid gap-4 md:grid-cols-12 md:items-start">
          <div className="md:col-span-7 space-y-2">
            <h3 className="text-lg sm:text-xl font-semibold text-white leading-snug group-hover:text-[#c2a4ff] transition-colors">
              {title}
            </h3>
            <p className="font-mono text-[11px] text-[#38bdf8]/90">{subtitle}</p>
            <p className="rounded-xl border border-white/[0.07] bg-black/40 px-3 py-2 text-xs text-[#eae5ec]/80 leading-relaxed line-clamp-2 sm:line-clamp-3">
              {summary}
            </p>
          </div>

          {/* Recessed Tech Matrix Bay */}
          <div className="md:col-span-5 rounded-2xl border border-white/[0.08] bg-black/45 p-3">
            <p className="mb-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#c2a4ff]/85">
              Core Stack Matrix
            </p>
            <div className="flex flex-wrap gap-1.5">
              {stack.map((tech) => (
                <span
                  key={tech}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10px] transition ${
                    isDeckActive
                      ? 'border-[#c2a4ff]/35 bg-white/[0.06] text-white'
                      : 'border-white/12 bg-black/30 text-white/75'
                  }`}
                >
                  <BrandIcon name={tech} className="h-3 w-3 shrink-0" />
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Prompt Footer */}
      <div className="mt-3 flex items-center justify-between border-t border-white/[0.08] pt-2.5 text-xs">
        <span className="font-mono text-[10.5px] text-[#eae5ec]/65">
          Interactive Breakdown · Problem / Solution / Repo
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[10.5px] font-semibold text-[#c2a4ff] group-hover:text-[#38bdf8] transition-colors">
          Inspect Architecture <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </SpotlightCard>
  );
};

export default WorkImage;
