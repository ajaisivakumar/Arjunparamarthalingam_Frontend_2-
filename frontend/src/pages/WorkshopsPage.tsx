import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { CountUpNumber } from '../components/CountUpNumber';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionBackground } from '../components/SectionBackground';
import { SectionHeading } from '../components/SectionHeading';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useRouteSEO } from '../utils/seo';

export function WorkshopsPage() {
  const { siteContent, records, counts } = usePortfolioData();
  const [tab, setTab] = useState<'attended' | 'organized'>('attended');
  const [queryText, setQueryText] = useState('');
  const [yearFilter, setYearFilter] = useState('all');

  useRouteSEO({
    title: 'FDPs, STTPs & Workshops',
    description: `${counts.workshopsAttended} attended and ${counts.workshopsOrganized} organized FDPs, STTPs, and workshops.`,
    path: '/workshops',
  });

  const activeList = tab === 'attended' ? records.workshops_attended : records.workshops_organized;

  const years = useMemo(() => {
    const ys = new Set<number>();
    for (const item of activeList) {
      if (typeof item.data.year === 'number') ys.add(item.data.year);
    }
    return [...ys].sort((a, b) => b - a);
  }, [activeList]);

  const filtered = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return activeList.filter((rec) => {
      const d = rec.data;
      if (yearFilter !== 'all' && String(d.year || '') !== yearFilter) return false;
      if (q) {
        const org = 'organization' in d ? d.organization : '';
        const hay = `${d.title} ${org} ${d.date}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [activeList, queryText, yearFilter]);

  return (
    <SectionBackground images={[]} className="pt-4 pb-10 sm:py-12">
      <div className="mx-auto max-w-7xl space-y-4 px-4 sm:space-y-10 sm:px-6 lg:px-8">
        <ScrollReveal variant="fade-down">
          <SectionHeading
            index="08"
            eyebrow="Continuous Professional Development"
            title={siteContent.workshops_section_title || 'FDP, STTP & Workshops Archive'}
            subtitle={siteContent.workshops_section_subtitle}
          />
        </ScrollReveal>

        <ScrollReveal variant="zoom-rise" delayMs={80}>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                setTab('attended');
                setYearFilter('all');
              }}
              className={`min-h-[42px] rounded-full border px-5 py-2 text-xs font-semibold transition ${
                tab === 'attended'
                  ? 'border-primary bg-primary-dark text-text'
                  : 'border-border bg-white/92 text-text hover:bg-primary-hover/20'
              }`}
            >
              Programs Attended (<CountUpNumber value={counts.workshopsAttended} />)
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('organized');
                setYearFilter('all');
              }}
              className={`min-h-[42px] rounded-full border px-5 py-2 text-xs font-semibold transition ${
                tab === 'organized'
                  ? 'border-primary bg-primary-dark text-text'
                  : 'border-border bg-white/92 text-text hover:bg-primary-hover/20'
              }`}
            >
              Programs Organized (<CountUpNumber value={counts.workshopsOrganized} />)
            </button>
          </div>
        </ScrollReveal>

        <div className="editorial-surface-icy grid gap-3 bg-white/88 p-4 sm:grid-cols-3">
          <div className="relative sm:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text/72" />
            <input
              type="search"
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              placeholder="Search program title or organization..."
              aria-label="Search workshops"
              className="w-full rounded-lg border border-border bg-white py-2.5 pl-9 pr-3 text-sm text-text placeholder:text-text/55"
            />
          </div>
          <select
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value)}
            aria-label="Filter workshops by year"
            className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-text"
          >
            <option value="all">All Years ({activeList.length})</option>
            {years.map((y) => (
              <option key={y} value={String(y)}>
                {y}
              </option>
            ))}
          </select>
        </div>

        <div className="grid items-start gap-4 md:grid-cols-2">
          {filtered.map((rec, idx) => {
            const d = rec.data;
            const org = 'organization' in d ? d.organization : '';
            const subPrograms = 'subPrograms' in d ? d.subPrograms : undefined;
            return (
              <ScrollReveal
                key={`${tab}-${rec.id}`}
                variant="drift-diagonal"
                delayMs={(idx % 2) * 80}
              >
                <article className="editorial-card flex flex-col justify-between bg-white/90 p-5">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-text/72">
                      <span className="tabular-nums">#{d.sourceNo || idx + 1}</span>
                      <span>{d.date}</span>
                    </div>
                    <h3 className="font-serif-editorial text-xl text-text">
                      {d.title || rec.title}
                    </h3>
                    {org && <p className="text-xs leading-relaxed text-text/72">{org}</p>}

                    {subPrograms && subPrograms.length > 0 && (
                      <ul className="mt-2 space-y-1 rounded-lg border border-border bg-light-blue p-3 text-xs text-text">
                        {subPrograms.map((sp, i) => (
                          <li key={i} className="flex flex-wrap justify-between gap-2">
                            <span>• {sp.title}</span>
                            <span className="text-text/72">{sp.date}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </SectionBackground>
  );
}
