import { ScrollReveal, type ScrollRevealVariant } from './ScrollReveal';

export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  subtitle: string;
  organization: string;
  badge?: string;
}

interface TimelineProps {
  items: TimelineItem[];
  compact?: boolean;
  revealVariant?: ScrollRevealVariant;
}

export function Timeline({ items, compact = false, revealVariant }: TimelineProps) {
  return (
    <ol
      className={`relative border-l border-border ${
        compact ? 'space-y-2 pl-5' : 'space-y-3 pl-6'
      }`}
    >
      {items.map((item, idx) => {
        const card = (
          <div
            className={`editorial-card bg-white/90 ${
              compact ? 'px-3.5 py-2' : 'p-3.5 sm:p-4'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`font-semibold uppercase tracking-wider text-text/72 tabular-nums ${
                  compact ? 'text-[11px]' : 'text-xs'
                }`}
              >
                {item.period}
              </span>
              {item.badge && (
                <span
                  className={`rounded-full border border-border bg-light-blue font-semibold text-text ${
                    compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-0.5 text-[11px]'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </div>
            <h3
              className={`font-serif-editorial text-text ${
                compact
                  ? 'mt-0.5 text-lg leading-tight sm:text-xl'
                  : 'mt-1.5 text-xl sm:text-2xl'
              }`}
            >
              {item.title}
            </h3>
            <p
              className={`font-medium text-text/88 ${
                compact ? 'mt-0.5 text-xs' : 'mt-1 text-sm'
              }`}
            >
              {item.subtitle}
            </p>
            <p className={`text-text/72 ${compact ? 'text-[11px]' : 'mt-0.5 text-xs'}`}>
              {item.organization}
            </p>
          </div>
        );

        return (
          <li key={item.id} className="relative">
            <span
              aria-hidden="true"
              className={`absolute rounded-full border-2 border-primary bg-white ${
                compact ? '-left-[25px] top-1.5 h-2 w-2' : '-left-[29px] top-1.5 h-2.5 w-2.5'
              }`}
            />
            {revealVariant ? (
              <ScrollReveal variant={revealVariant} delayMs={idx * 110}>
                {card}
              </ScrollReveal>
            ) : (
              card
            )}
          </li>
        );
      })}
    </ol>
  );
}
