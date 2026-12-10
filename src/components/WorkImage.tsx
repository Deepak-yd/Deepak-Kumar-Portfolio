import { ArrowUpRight, ExternalLink, FolderGit2 } from 'lucide-react';
import { BrandIcon } from './BrandIcon';
import { SpotlightCard } from './ui/SpatialContainer';

interface WorkImageProps {
  index: number;
  title: string;
  subtitle: string;
  category: string;
  badge: string;
  isFlagship?: boolean;
  summary: string;
  stack: string[];
  architecturePreview?: string[];
  githubUrl: string;
  liveUrl?: string;
  featured?: boolean;
  isFocused?: boolean;
  onInspect: () => void;
}

const WorkImage = ({
  index,
  title,
  subtitle,
  category,
  badge,
  isFlagship,
  summary,
  stack,
  architecturePreview,
  githubUrl,
  liveUrl,
  featured = false,
  isFocused = false,
  onInspect,
}: WorkImageProps) => {
  return (
    <SpotlightCard
      tone={isFlagship ? 'violet' : featured ? 'cyan' : 'violet'}
      active={isFocused}
      onClick={onInspect}
      className="h-full w-full hover:-translate-y-0.5"
      innerClassName="flex h-full flex-col justify-between p-5 sm:p-6"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#eae5ec]/65">
            0{index + 1} · {category}
          </span>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
              isFlagship
                ? 'border-[#c2a4ff]/50 bg-[#c2a4ff]/12 font-semibold text-[#c2a4ff]'
                : 'border-white/12 bg-white/[0.04] text-[#eae5ec]/85'
            }`}
          >
            {isFlagship && <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />}
            {badge}
          </span>
        </div>

        <h3 className="mt-4 text-lg sm:text-xl font-semibold text-white leading-snug group-hover:text-[#c2a4ff] transition-colors">
          {title}
        </h3>
        <p className="mt-1 font-mono text-[11px] text-[#38bdf8]/90">{subtitle}</p>

        <p className="mt-3 text-xs sm:text-[13.5px] text-[#eae5ec]/80 leading-relaxed line-clamp-3">
          {summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {stack.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-black/35 px-2.5 py-0.5 font-mono text-[10.5px] text-[#eae5ec]/90"
            >
              <BrandIcon name={tech} className="h-3 w-3 shrink-0" />
              {tech}
            </span>
          ))}
        </div>

        {architecturePreview && architecturePreview.length > 0 && (
          <div className="mt-3.5 hidden sm:grid grid-cols-1 md:grid-cols-3 gap-2">
            {architecturePreview.slice(0, 3).map((layer, lIdx) => (
              <div
                key={layer}
                className="work-arch-chip flex items-start gap-2 rounded-lg border border-white/[0.07] bg-white/[0.025] px-2.5 py-1.5 text-[10.5px] text-[#eae5ec]/75"
              >
                <span className="font-mono text-[10px] font-semibold text-[#38bdf8]">
                  0{lIdx + 1}
                </span>
                <span className="line-clamp-2 leading-snug">{layer}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Direct Recruiter Actions Row */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-3.5 text-xs">
        <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#c2a4ff] group-hover:text-white transition-colors">
          View Architecture &amp; Impact <ArrowUpRight className="h-3.5 w-3.5" />
        </span>

        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open live app for ${title}`}
              data-cursor="disable"
              className="inline-flex items-center gap-1 rounded-lg border border-[#38bdf8]/40 bg-[#38bdf8]/10 px-2.5 py-1 font-mono text-[10.5px] font-medium text-[#38bdf8] transition hover:bg-[#38bdf8]/20"
            >
              Live <ExternalLink className="h-3 w-3" />
            </a>
          )}
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`GitHub repository for ${title}`}
            data-cursor="disable"
            className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[10.5px] text-[#eae5ec]/85 transition hover:border-[#c2a4ff] hover:text-white"
          >
            <FolderGit2 className="h-3 w-3" /> Repo
          </a>
        </div>
      </div>
    </SpotlightCard>
  );
};

export default WorkImage;
