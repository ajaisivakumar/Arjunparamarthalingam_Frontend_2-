import { useMemo, useState } from 'react';
import { AchievementCard } from '../components/AchievementCard';
import { CountUpNumber } from '../components/CountUpNumber';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionBackground } from '../components/SectionBackground';
import { SectionHeading } from '../components/SectionHeading';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useRouteSEO } from '../utils/seo';

export function AchievementsPage() {
  const { siteContent, records, counts } = usePortfolioData();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  useRouteSEO({
    title: 'Achievements & Honours',
    description: `Exhibition of ${counts.achievements} awards, patents, and academic milestones of Dr. P. Arjun.`,
    path: '/achievements',
  });

  const categories = useMemo(() => {
    const cats = new Set<string>(['All']);
    for (const a of records.achievements) {
      if (a.data.category) cats.add(a.data.category);
    }
    return [...cats];
  }, [records.achievements]);

  const filtered = useMemo(() => {
    const list =
      selectedCategory === 'All'
        ? records.achievements
        : records.achievements.filter((a) => a.data.category === selectedCategory);
    return [...list].sort((a, b) => (b.data.year || 0) - (a.data.year || 0));
  }, [records.achievements, selectedCategory]);

  const bestPaperCount = records.achievements.filter(
    (a) => a.data.category === 'Best Paper Awards'
  ).length;
  const patentCount = records.publications.filter(
    (p) => p.data.recordType && p.data.recordType !== 'Publication'
  ).length;
  const teachingCount = records.achievements.filter(
    (a) => a.data.category === 'Teaching Achievements'
  ).length;

  return (
    <SectionBackground images={[]} className="pt-4 pb-10 sm:py-12">
      <div className="mx-auto max-w-7xl space-y-4 px-4 sm:space-y-10 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            index="07"
            eyebrow="Honours & Milestones"
            title={siteContent.achievements_section_title || 'Exhibition of Achievements'}
            subtitle={siteContent.achievements_section_subtitle}
          />
        </ScrollReveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <ScrollReveal delayMs={0}>
            <div className="editorial-card h-full bg-white/90 p-5">
              <p className="font-serif-editorial text-4xl text-text tabular-nums">
                <CountUpNumber value={bestPaperCount} delayMs={50} />
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-text/72">
                Best Paper Awards
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delayMs={90}>
            <div className="editorial-card h-full bg-white/90 p-5">
              <p className="font-serif-editorial text-4xl text-text tabular-nums">
                <CountUpNumber value={100} suffix="%" delayMs={120} />
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-text/72">
                {teachingCount} Pass-Percentage Honours
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delayMs={180}>
            <div className="editorial-card h-full bg-white/90 p-5">
              <p className="font-serif-editorial text-4xl text-text tabular-nums">
                <CountUpNumber value={patentCount} delayMs={180} />
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-text/72">
                Published Indian Patents
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delayMs={270}>
            <div className="editorial-card h-full bg-white/90 p-5">
              <p className="font-serif-editorial text-4xl text-text tabular-nums">
                <CountUpNumber value={counts.achievements} delayMs={240} />
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-text/72">
                Total Verified Milestones
              </p>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal delayMs={100}>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = cat === selectedCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'border-primary bg-primary-dark text-text'
                      : 'border-border bg-white/92 text-text hover:bg-primary-hover/20'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((ach, idx) => (
            <ScrollReveal
              key={`${selectedCategory}-${ach.id}`}
              delayMs={(idx % 3) * 110}
              className="flex"
            >
              <AchievementCard record={ach} index={idx} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </SectionBackground>
  );
}
