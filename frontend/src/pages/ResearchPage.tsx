import { ResearchCard } from '../components/ResearchCard';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionBackground } from '../components/SectionBackground';
import { SectionHeading } from '../components/SectionHeading';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useRouteSEO } from '../utils/seo';

export function ResearchPage() {
  const { siteContent, records } = usePortfolioData();

  useRouteSEO({
    title: 'Core Research Frontiers',
    description: 'Core research areas, computer vision, medical imaging, IoT, and academic investigation domains.',
    path: '/research',
  });

  return (
    <SectionBackground images={[]} className="pt-4 pb-10 sm:py-10">
      <div className="mx-auto max-w-7xl space-y-4 px-4 sm:space-y-8 sm:px-6 lg:px-8">
        <ScrollReveal variant="fade-down">
          <SectionHeading
            index="05"
            eyebrow="Research Architecture"
            title={siteContent.research_section_title || 'Domains of Investigation'}
            subtitle={siteContent.research_section_subtitle}
          />
        </ScrollReveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {records.research_areas.map((dom, idx) => (
            <ScrollReveal
              key={dom.id}
              variant={idx % 2 === 0 ? 'zoom-rise' : 'drift-diagonal'}
              delayMs={(idx % 3) * 100}
              className="flex"
            >
              <ResearchCard
                index={idx}
                title={dom.data.title || dom.title}
                summary={dom.data.summary}
                evidenceCount={dom.data.evidenceCount}
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </SectionBackground>
  );
}
