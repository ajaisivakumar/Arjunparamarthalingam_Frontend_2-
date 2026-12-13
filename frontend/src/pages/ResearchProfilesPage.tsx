import { ExternalLink } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionBackground } from '../components/SectionBackground';
import { SectionHeading } from '../components/SectionHeading';
import { getAssetsByCategory } from '../data/assetLibrary';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useRouteSEO } from '../utils/seo';

export function ResearchProfilesPage() {
  const { records, counts } = usePortfolioData();

  useRouteSEO({
    title: 'Research Profiles & Citations',
    description: `${counts.researchProfiles} verified academic and citation indexing profiles for Dr. P. Arjun.`,
    path: '/research-profiles',
  });

  const profilesBg = getAssetsByCategory('other')
    .filter((a) =>
      ['other/algorithm-research-study.webp', 'other/university-library-research.webp'].includes(a.id)
    )
    .map((a) => ({ src: a.path, orientation: a.orientation }));

  return (
    <SectionBackground images={profilesBg} className="py-12">
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="fade-down">
          <SectionHeading
            index="15"
            eyebrow="Global Indexing & Identifiers"
            title="Verified Research"
            italicAccent="Profiles"
            subtitle={`Direct links to ${counts.researchProfiles} scholarly indexing databases and academic networks.`}
          />
        </ScrollReveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {records.research_profiles.map((rec, idx) => (
            <ScrollReveal
              key={rec.id}
              variant="pop-in"
              delayMs={(idx % 3) * 75}
              className="flex"
            >
              <a
                href={rec.data.url}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-card flex w-full flex-col justify-between bg-white/90 p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-text/72 tabular-nums">
                    #{rec.data.sourceNo || idx + 1}
                  </span>
                  <ExternalLink className="h-4 w-4 text-text" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-serif-editorial text-2xl text-text">
                  {rec.data.organization}
                </h3>
                <p className="mt-2 truncate text-xs text-text/72">{rec.data.url}</p>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </SectionBackground>
  );
}
