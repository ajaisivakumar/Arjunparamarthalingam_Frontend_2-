import type { ReactNode } from 'react';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: ReactNode;
  italicAccent?: string;
  subtitle?: ReactNode;
  compact?: boolean;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  italicAccent,
  subtitle,
  compact = false,
}: SectionHeadingProps) {
  return (
    <div
      className={`inline-block w-full max-w-3xl rounded-xl border border-border bg-white shadow-sm sm:w-auto ${
        compact
          ? 'mb-2.5 px-3.5 py-2 sm:mb-4 sm:px-4 sm:py-2'
          : 'mb-1.5 px-4 py-2 sm:mb-7 sm:px-5 sm:py-3'
      }`}
    >
      <div className="flex items-center gap-3">
        <span className="inline-flex items-center rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-bold tracking-[0.16em] text-text tabular-nums">
          {index}
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-dark">
          {eyebrow}
        </span>
      </div>

      <h2
        className={`font-serif-editorial font-semibold tracking-tight text-text ${
          compact
            ? 'mt-1 text-2xl sm:text-3xl lg:text-4xl'
            : 'mt-2 text-3xl sm:text-4xl lg:text-5xl'
        }`}
      >
        {title}{' '}
        {italicAccent && <span className="text-primary-dark">{italicAccent}</span>}
      </h2>

      {subtitle && (
        <p
          className={`leading-relaxed text-text/88 ${
            compact ? 'mt-1 text-xs sm:text-sm' : 'mt-2 text-sm sm:text-base'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
