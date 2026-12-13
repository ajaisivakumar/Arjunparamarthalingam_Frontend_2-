import { Award } from 'lucide-react';
import type { AchievementData, PortfolioRecord } from '../data/types';

interface AchievementCardProps {
  record: PortfolioRecord<AchievementData>;
  index?: number;
  compact?: boolean;
}

export function AchievementCard({ record, index, compact = false }: AchievementCardProps) {
  const ach = record.data;

  return (
    <article
      className={`editorial-card flex flex-col justify-between bg-white/90 ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      }`}
    >
      <div className={compact ? 'space-y-2' : 'space-y-3'}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-light-blue px-2.5 py-0.5 text-[11px] font-semibold text-text">
            <Award className="h-3 w-3" aria-hidden="true" />
            <span>{ach.category}</span>
          </span>
          <span className="text-xs font-semibold text-text/72 tabular-nums">
            {ach.year || ''}
          </span>
        </div>

        <h3
          className={`font-serif-editorial leading-snug text-text ${
            compact ? 'line-clamp-2 text-lg sm:text-xl' : 'text-xl sm:text-2xl'
          }`}
        >
          {ach.title || record.title}
        </h3>

        <p className="line-clamp-1 text-xs font-medium text-text/72">{ach.organization}</p>

        <p
          className={`leading-relaxed text-text/88 ${
            compact ? 'line-clamp-4 text-xs sm:text-[13px]' : 'text-sm'
          }`}
        >
          {ach.description}
        </p>

        {!compact && ach.subItems && ach.subItems.length > 0 && (
          <ul className="space-y-1.5 rounded-lg border border-border bg-light-blue p-3 text-xs text-text">
            {ach.subItems.map((sub, i) => (
              <li key={i}>• {sub}</li>
            ))}
          </ul>
        )}
      </div>

      <div
        className={`flex items-center justify-between border-t border-border text-[11px] font-medium text-text/72 ${
          compact ? 'mt-3 pt-2.5' : 'mt-4 pt-3'
        }`}
      >
        <span className="truncate">{ach.dateLabel}</span>
        {typeof index === 'number' && (
          <span className="shrink-0 tabular-nums">HONOUR {String(index + 1).padStart(2, '0')}</span>
        )}
      </div>
    </article>
  );
}
