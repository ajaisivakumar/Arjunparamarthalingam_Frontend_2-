import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { CountUpNumber } from '../components/CountUpNumber';
import { PublicationCard } from '../components/PublicationCard';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionBackground } from '../components/SectionBackground';
import { SectionHeading } from '../components/SectionHeading';
import type { PublicationCategory } from '../data/types';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useRouteSEO } from '../utils/seo';

interface PublicationsPageProps {
  initialCategory?: 'all' | PublicationCategory;
}

export function PublicationsPage({ initialCategory = 'all' }: PublicationsPageProps) {
  const { siteContent, records, counts } = usePortfolioData();
  const [queryText, setQueryText] = useState('');
  const [authorQuery, setAuthorQuery] = useState('');
  const [yearFilter, setYearFilter] = useState('all');

  const titleByCat: Record<string, string> = {
    all: 'Publications & Patents Archive',
    journal: 'Journal Publications & Patents',
    'international-conference': 'International Conference Publications',
    'national-conference': 'National Conference Publications',
  };

  useRouteSEO({
    title: titleByCat[initialCategory] || 'Publications Archive',
    description: `Scholarly repository with ${counts.publicationsTotal} publications and patents by Dr. P. Arjun.`,
    path: initialCategory === 'all' ? '/publications' : `/publications/${initialCategory}`,
  });

  const baseList = useMemo(() => {
    if (initialCategory === 'all') return records.publications;
    return records.publications.filter((p) => p.data.category === initialCategory);
  }, [records.publications, initialCategory]);

  const years = useMemo(() => {
    const ys = new Set<number>();
    for (const p of baseList) {
      if (typeof p.data.year === 'number') ys.add(p.data.year);
    }
    return [...ys].sort((a, b) => b - a);
  }, [baseList]);

  const filtered = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    const aq = authorQuery.trim().toLowerCase();

    return baseList.filter((rec) => {
      const p = rec.data;
      if (yearFilter !== 'all' && String(p.year || '') !== yearFilter) return false;
      if (aq && !(p.authors || '').toLowerCase().includes(aq)) return false;
      if (q) {
        const hay = `${p.title} ${p.venue} ${p.isbn || ''} ${p.doi || ''} ${p.organizer || ''} ${p.rawText || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [baseList, queryText, authorQuery, yearFilter]);

  const categoryTabs = [
    { label: 'All Records', count: counts.publicationsTotal, to: '/publications', key: 'all' },
    { label: 'Journals & Patents', count: counts.journalsAndPatents, to: '/publications/journals', key: 'journal' },
    {
      label: 'International Conferences',
      count: counts.internationalConferences,
      to: '/publications/international-conferences',
      key: 'international-conference',
    },
    {
      label: 'National Conferences',
      count: counts.nationalConferences,
      to: '/publications/national-conferences',
      key: 'national-conference',
    },
  ];

  return (
    <SectionBackground images={[]} className="pt-4 pb-10 sm:py-12">
      <div className="mx-auto max-w-7xl space-y-4 px-4 sm:space-y-10 sm:px-6 lg:px-8">
        <ScrollReveal variant="fade-down">
          <SectionHeading
            index="06"
            eyebrow="Scholarly Repository"
            title={titleByCat[initialCategory] || siteContent.publications_section_title || 'Publications & Patents Archive'}
            subtitle={siteContent.publications_section_subtitle}
          />
        </ScrollReveal>

        {/* Category Filter Links */}
        <ScrollReveal variant="zoom-rise" delayMs={80}>
          <div className="flex flex-wrap gap-2">
            {categoryTabs.map((tab) => {
              const active = tab.key === initialCategory;
              return (
                <Link
                  key={tab.key}
                  to={tab.to}
                  className={`inline-flex min-h-[40px] items-center rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'border-primary bg-primary-dark text-text'
                      : 'border-border bg-white text-text hover:bg-primary-hover/20'
                  }`}
                >
                  {tab.label} (<CountUpNumber value={tab.count} />)
                </Link>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Filter Bar */}
        <div className="editorial-surface-icy grid gap-3 bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative lg:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text/72" />
            <input
              type="search"
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              placeholder="Search Title, Venue, ISBN or DOI..."
              aria-label="Search Title, Venue, ISBN or DOI"
              className="w-full rounded-lg border border-border bg-white py-2.5 pl-9 pr-3 text-sm text-text placeholder:text-text/55"
            />
          </div>

          <input
            type="search"
            value={authorQuery}
            onChange={(e) => setAuthorQuery(e.target.value)}
            placeholder="Filter by Author..."
            aria-label="Filter by Author"
            className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-text placeholder:text-text/55"
          />

          <select
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value)}
            aria-label="Filter by Year"
            className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-text"
          >
            <option value="all">All Years ({baseList.length})</option>
            {years.map((y) => (
              <option key={y} value={String(y)}>
                {y}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-text/72">
          <span>
            Showing <CountUpNumber value={filtered.length} /> of{' '}
            <CountUpNumber value={baseList.length} /> records
          </span>
          {(queryText || authorQuery || yearFilter !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setQueryText('');
                setAuthorQuery('');
                setYearFilter('all');
              }}
              className="font-semibold text-text hover:underline"
            >
              Reset Filters
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="editorial-card bg-white p-8 text-center text-sm text-text/72">
            No publications matched your search criteria. Try clearing your filters.
          </div>
        ) : (
          <div className="grid items-start gap-5 lg:grid-cols-2">
            {filtered.map((rec, idx) => (
              <ScrollReveal
                key={rec.id}
                variant={idx % 2 === 0 ? 'slide-left' : 'slide-right'}
                delayMs={(idx % 2) * 90}
              >
                <PublicationCard record={rec} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </SectionBackground>
  );
}
