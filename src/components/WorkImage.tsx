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
      tone={isFlagship ? 'indigo' : featured ? 'cyan' : 'emerald'}
      variant="blueprint"
      showCorners={true}
      active={isFocused}
      onClick={onInspect}
      className="h-full w-full hover:-translate-y-0.5"
      innerClassName="flex h-full flex-col justify-between p-5 sm:p-7"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cyan-200/10 pb-3.5">
          <div className="flex items-center gap-2">
            <span className="rounded-md border border-slate-700/80 bg-slate-900/90 px-2 py-0.5 font-mono text-[10px] font-bold text-[#67e8f9]">
              0{index + 1}
            </span>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-300">
              {category}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex -space-x-1.5">
              {stack.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-700 bg-slate-950"
                >
                  <BrandIcon name={tech} className="h-3.5 w-3.5" />
                </span>
              ))}
            </div>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                isFlagship
                  ? 'border-indigo-400/50 bg-indigo-500/15 font-semibold text-indigo-200'
                  : 'border-cyan-400/25 bg-cyan-400/10 text-cyan-200'
              }`}
            >
              {isFlagship && <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />}
              {badge}
            </span>
          </div>
        </div>

        <h3 className="mt-4 text-lg sm:text-2xl font-bold text-slate-50 leading-snug group-hover:text-[#67e8f9] transition-colors">
          {title}
        </h3>
        <p className="mt-1 font-mono text-[11px] font-medium text-[#34d399]">{subtitle}</p>

        <p className="mt-3 text-xs sm:text-[13.5px] text-slate-300/85 leading-relaxed line-clamp-3">
          {summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {stack.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/70 bg-slate-950/80 px-2.5 py-1 font-mono text-[10.5px] text-slate-200"
            >
              <BrandIcon name={tech} className="h-3.5 w-3.5 shrink-0" />
              {tech}
            </span>
          ))}
        </div>

        {architecturePreview && architecturePreview.length > 0 && (
          <div className="mt-4 hidden sm:grid grid-cols-1 md:grid-cols-3 gap-2">
            {architecturePreview.slice(0, 3).map((layer, lIdx) => (
              <div
                key={layer}
                className="work-arch-chip flex items-start gap-2 rounded-xl border border-cyan-300/12 bg-slate-900/60 px-2.5 py-2 text-[10.5px] text-slate-300"
              >
                <span className="font-mono text-[10px] font-bold text-[#22d3ee]">
                  L{lIdx + 1}
                </span>
                <span className="line-clamp-2 leading-snug">{layer}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Direct Recruiter Actions Row */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-cyan-200/10 pt-3.5 text-xs">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#67e8f9] group-hover:text-white transition-colors">
          Inspect System Architecture <ArrowUpRight className="h-3.5 w-3.5" />
        </span>

        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open live app for ${title}`}
              data-cursor="disable"
              className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/40 bg-emerald-400/10 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-emerald-300 transition hover:bg-emerald-400/20"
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
            className="inline-flex items-center gap-1 rounded-lg border border-slate-600/60 bg-slate-900/80 px-2.5 py-1 font-mono text-[10.5px] text-slate-200 transition hover:border-[#22d3ee] hover:text-white"
          >
            <FolderGit2 className="h-3 w-3" /> Repo
          </a>
        </div>
      </div>
    </SpotlightCard>
  );
};

export default WorkImage;
