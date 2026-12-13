import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { CountUpNumber } from '../components/CountUpNumber';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionBackground } from '../components/SectionBackground';
import { SectionHeading } from '../components/SectionHeading';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useRouteSEO } from '../utils/seo';

export function ResponsibilitiesPage() {
  const { records, counts } = usePortfolioData();
  const [queryText, setQueryText] = useState('');

  useRouteSEO({
    title: 'Institutional Responsibilities',
    description: `${counts.responsibilities} academic, administrative, and governance responsibilities at UCE Villupuram.`,
    path: '/responsibilities',
  });

  const filtered = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    if (!q) return records.responsibilities;
    return records.responsibilities.filter((r) =>
      (r.data.roleTitle || r.title).toLowerCase().includes(q)
    );
  }, [records.responsibilities, queryText]);

  return (
    <SectionBackground images={[]} className="pt-4 pb-10 sm:py-12">
      <div className="mx-auto max-w-7xl space-y-4 px-4 sm:space-y-10 sm:px-6 lg:px-8">
        <ScrollReveal variant="fade-down">
          <SectionHeading
            index="14"
            eyebrow="Governance & Administration"
            title="Institutional"
            italicAccent="Responsibilities"
            subtitle={`Academic leadership, examination governance, accreditation, and student coordination (${counts.responsibilities} roles).`}
          />
        </ScrollReveal>

        <ScrollReveal variant="zoom-rise" delayMs={80}>
          <div className="editorial-surface-icy flex flex-wrap items-center justify-between gap-4 bg-white/88 p-4">
            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text/72" />
              <input
                type="search"
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
                placeholder={`Filter Responsibilities (${filtered.length} of ${counts.responsibilities})...`}
                aria-label="Filter Institutional Responsibilities"
                className="w-full rounded-lg border border-border bg-white py-2.5 pl-9 pr-3 text-sm text-text placeholder:text-text/55"
              />
            </div>
            <span className="text-xs font-semibold text-text/72 tabular-nums">
              Showing <CountUpNumber value={filtered.length} /> of{' '}
              <CountUpNumber value={counts.responsibilities} /> roles
            </span>
          </div>
        </ScrollReveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((rec, idx) => (
            <ScrollReveal
              key={rec.id}
              variant={idx % 2 === 0 ? 'zoom-rise' : 'pop-in'}
              delayMs={(idx % 3) * 70}
              className="flex"
            >
              <article className="editorial-card w-full bg-white/90 p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text/72 tabular-nums">
                  {rec.data.roleCode || `ROLE ${String(idx + 1).padStart(2, '0')}`}
                </p>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-text">
                  {rec.data.roleTitle || rec.title}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </SectionBackground>
  );
}
