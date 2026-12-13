interface ResearchCardProps {
  index: number;
  title: string;
  summary: string;
  evidenceCount: string;
  compact?: boolean;
}

export function ResearchCard({
  index,
  title,
  summary,
  evidenceCount,
  compact = false,
}: ResearchCardProps) {
  return (
    <article
      className={`editorial-card flex flex-col justify-between bg-white/90 ${
        compact ? 'p-4 sm:p-5' : 'p-6'
      }`}
    >
      <div className={compact ? 'space-y-2' : 'space-y-3'}>
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-text/72 tabular-nums">
            AREA {String(index + 1).padStart(2, '0')}
          </span>
          <span className="rounded-full border border-border bg-light-blue px-2.5 py-0.5 text-[11px] font-medium text-text">
            {evidenceCount}
          </span>
        </div>

        <h3
          className={`font-serif-editorial leading-snug text-text ${
            compact ? 'text-xl' : 'text-2xl'
          }`}
        >
          {title}
        </h3>

        <p
          className={`leading-relaxed text-text/72 ${
            compact ? 'line-clamp-3 text-xs sm:text-[13px]' : 'text-sm'
          }`}
        >
          {summary}
        </p>
      </div>
    </article>
  );
}
