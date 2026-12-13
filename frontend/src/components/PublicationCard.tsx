import { useState } from 'react';
import { Check, Copy, ExternalLink, FileText, Quote } from 'lucide-react';
import type { PortfolioRecord, PublicationData } from '../data/types';
import { formatApaCitation, formatBibtex } from '../utils/formatters';

interface PublicationCardProps {
  record: PortfolioRecord<PublicationData>;
  compact?: boolean;
}

const CATEGORY_LABELS: Record<string, string> = {
  journal: 'Journal / Patent',
  'international-conference': 'International Conference',
  'national-conference': 'National Conference',
};

export function PublicationCard({ record, compact = false }: PublicationCardProps) {
  const pub = record.data;
  const [citeOpen, setCiteOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [copiedMode, setCopiedMode] = useState<'apa' | 'bib' | null>(null);

  const linkUrl = pub.doi || pub.url || '';
  const isPatent = pub.recordType && pub.recordType !== 'Publication';

  const copyText = async (text: string, mode: 'apa' | 'bib') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMode(mode);
      window.setTimeout(() => setCopiedMode(null), 2000);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <article
      className={`editorial-card flex flex-col bg-white ${
        compact ? 'p-3.5' : 'p-5 sm:p-6'
      }`}
    >
      <div className={compact ? 'space-y-1.5' : 'space-y-3'}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-border bg-light-blue px-2.5 py-0.5 text-[11px] font-semibold text-text">
              {isPatent ? pub.recordType : CATEGORY_LABELS[pub.category] || 'Publication'}
            </span>
            {pub.sourceNo && (
              <span className="text-[11px] font-medium text-text/72 tabular-nums">
                #{pub.sourceNo}
              </span>
            )}
          </div>
          {pub.date && (
            <span className="text-xs font-medium text-text/72 tabular-nums">
              {pub.date}
            </span>
          )}
        </div>

        <h3
          className={`font-serif-editorial leading-snug text-text ${
            compact ? 'line-clamp-2 text-base sm:text-lg' : 'text-xl sm:text-2xl'
          }`}
        >
          {pub.title || record.title}
        </h3>

        {pub.authors && (
          <p
            className={`leading-relaxed text-text/72 ${
              compact ? 'line-clamp-1 text-xs' : 'text-xs sm:text-sm'
            }`}
          >
            {pub.authors}
          </p>
        )}

        {pub.venue && (
          <p
            className={`font-medium text-text/88 ${
              compact ? 'line-clamp-1 text-xs' : 'text-xs sm:text-sm'
            }`}
          >
            {pub.venue}
          </p>
        )}
      </div>

      <div
        className={`space-y-3 border-t border-border ${
          compact ? 'mt-2 pt-2' : 'mt-5 pt-3.5'
        }`}
      >
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCiteOpen((v) => !v)}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-1.5 text-xs font-semibold text-text transition hover:bg-primary-hover/20"
          >
            <Quote className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Cite</span>
          </button>

          {linkUrl && (
            <a
              href={linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-primary-dark px-3 py-1.5 text-xs font-semibold text-text transition hover:opacity-90"
            >
              <span>{pub.doi ? 'DOI' : 'Link'}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}

          <button
            type="button"
            onClick={() => setDetailsOpen((v) => !v)}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-text/72 transition hover:border-accent hover:text-primary-dark"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{detailsOpen ? 'Hide Details' : 'Details'}</span>
          </button>
        </div>

        {detailsOpen && (
          <div className="space-y-1 rounded-lg border border-border bg-light-blue p-3 text-xs text-text">
            {pub.organizer && <p><span className="font-semibold">Organizer / Publisher:</span> {pub.organizer}</p>}
            {pub.volume && <p><span className="font-semibold">Volume / Issue:</span> {pub.volume}</p>}
            {pub.pages && <p><span className="font-semibold">Pages:</span> {pub.pages}</p>}
            {pub.isbn && <p><span className="font-semibold">ISBN / Application No.:</span> {pub.isbn}</p>}
            {pub.rawText && <p className="pt-1 text-text/72">{pub.rawText}</p>}
          </div>
        )}

        {citeOpen && (
          <div className="space-y-2.5 rounded-lg border border-border bg-light-blue p-3 text-xs">
            <div>
              <div className="mb-1 flex items-center justify-between">
                <span className="font-semibold uppercase tracking-wider text-text/72">APA Format</span>
                <button
                  type="button"
                  onClick={() => copyText(formatApaCitation(pub), 'apa')}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-text hover:underline"
                >
                  {copiedMode === 'apa' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span>{copiedMode === 'apa' ? 'Copied' : 'Copy APA'}</span>
                </button>
              </div>
              <p className="rounded border border-border bg-white p-2 text-text">
                {formatApaCitation(pub)}
              </p>
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between">
                <span className="font-semibold uppercase tracking-wider text-text/72">BibTeX</span>
                <button
                  type="button"
                  onClick={() => copyText(formatBibtex(pub), 'bib')}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-text hover:underline"
                >
                  {copiedMode === 'bib' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span>{copiedMode === 'bib' ? 'Copied' : 'Copy BibTeX'}</span>
                </button>
              </div>
              <pre className="overflow-x-auto rounded border border-border bg-white p-2 font-sans text-[11px] text-text">
                {formatBibtex(pub)}
              </pre>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
