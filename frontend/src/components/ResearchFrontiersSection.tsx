import { ResearchCard } from './ResearchCard';
import { SectionHeading } from './SectionHeading';
import { StickyRevealSection } from './StickyRevealSection';
import { getAssetsByCategory } from '../data/assetLibrary';
import { usePortfolioData } from '../hooks/usePortfolioData';

export function ResearchFrontiersSection() {
  const { siteContent, records } = usePortfolioData();

  const researchBg = getAssetsByCategory('research').map((a) => ({
    src: a.path,
    desktopSrc: a.path.endsWith('/research-presentation-feature.jpg')
      ? '/images/research/research-presentation-desktop.jpg'
      : undefined,
    mobileSrc: a.mobilePath,
    orientation: a.orientation,
    objectPosition: a.mobilePath
      ? 'object-[34%_22%] lg:object-top'
      : 'object-top',
  }));

  return (
    <StickyRevealSection
      images={researchBg}
      borderClassName="border-t-[4px] border-primary"
    >
      {(revealed) => (
        <>
          <div
            className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              revealed ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
            }`}
          >
            <SectionHeading
              index="07"
              eyebrow="Domains of Investigation"
              title={siteContent.research_section_title || 'Core Research Frontiers'}
              subtitle={siteContent.research_section_subtitle}
              compact
            />
          </div>

          <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
            {records.research_areas.map((dom, idx) => (
              <div
                key={dom.id}
                style={{
                  transitionDelay: revealed
                    ? `${(idx % 3) * 85 + Math.floor(idx / 3) * 140}ms`
                    : '0ms',
                }}
                className={`flex transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  revealed
                    ? 'scale-100 translate-y-0 opacity-100'
                    : 'scale-[0.92] translate-y-5 opacity-0'
                }`}
              >
                <ResearchCard
                  index={idx}
                  title={dom.data.title || dom.title}
                  summary={dom.data.summary}
                  evidenceCount={dom.data.evidenceCount}
                  compact
                />
              </div>
            ))}
          </div>
        </>
      )}
    </StickyRevealSection>
  );
}
