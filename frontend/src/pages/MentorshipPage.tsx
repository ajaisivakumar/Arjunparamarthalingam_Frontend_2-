import { ScrollReveal } from '../components/ScrollReveal';
import { SectionBackground } from '../components/SectionBackground';
import { SectionHeading } from '../components/SectionHeading';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useRouteSEO } from '../utils/seo';

export function MentorshipPage() {
  const { records, counts } = usePortfolioData();

  useRouteSEO({
    title: 'Mentorship & Hackathon Guidance',
    description: `${counts.mentorship} mentorship engagements, IBM PBL, and MSME Idea Hackathon expert committee roles.`,
    path: '/mentorship',
  });

  return (
    <SectionBackground images={[]} className="pt-4 pb-10 sm:py-12">
      <div className="mx-auto max-w-7xl space-y-5 px-4 sm:space-y-12 sm:px-6 lg:px-8">
        <ScrollReveal variant="fade-down">
          <SectionHeading
            index="10"
            eyebrow="Student & Startup Guidance"
            title="Mentorship &"
            italicAccent="Expert Committees"
            subtitle={`Guiding student teams, hackathons, and entrepreneurship incubation (${counts.mentorship} records).`}
          />
        </ScrollReveal>

        <div className="grid gap-5 md:grid-cols-2">
          {records.mentorship.map((rec, idx) => (
            <ScrollReveal key={rec.id} variant="zoom-rise" delayMs={(idx % 2) * 100}>
              <article className="editorial-card h-full space-y-2 bg-white/90 p-6">
                <div className="flex items-center justify-between text-xs font-semibold text-text/72">
                  <span>MENTORSHIP #{rec.data.sourceNo || idx + 1}</span>
                  <span>{rec.data.duration}</span>
                </div>
                <h3 className="font-serif-editorial text-2xl text-text">
                  {rec.data.title}
                </h3>
                <p className="text-sm font-medium text-text/72">{rec.data.organization}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </SectionBackground>
  );
}
