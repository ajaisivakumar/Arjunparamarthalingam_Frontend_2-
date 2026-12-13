import { ScrollReveal } from '../components/ScrollReveal';
import { SectionBackground } from '../components/SectionBackground';
import { SectionHeading } from '../components/SectionHeading';
import { Timeline } from '../components/Timeline';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useRouteSEO } from '../utils/seo';

export function ExperiencePage() {
  const { records, counts } = usePortfolioData();

  useRouteSEO({
    title: 'Professional Experience',
    description: `Chronological teaching and research career (${counts.experience} appointments) of Dr. P. Arjun.`,
    path: '/experience',
  });

  return (
    <SectionBackground images={[]} className="pt-4 pb-10 sm:py-12">
      <div className="mx-auto max-w-5xl space-y-4 px-4 sm:space-y-10 sm:px-6 lg:px-8">
        <ScrollReveal variant="fade-down">
          <SectionHeading
            index="04"
            eyebrow="Academic Service"
            title="Teaching &"
            italicAccent="Progression"
            subtitle={`Over 19 years of continuous teaching and academic progression (${counts.experience} institutional appointments).`}
          />
        </ScrollReveal>

        <Timeline
          revealVariant="slide-right"
          items={records.experience.map((rec) => ({
            id: rec.id,
            period: `${rec.data.from} — ${rec.data.to}`,
            title: rec.data.designation,
            subtitle: rec.data.institution,
            organization: rec.data.university,
            badge: rec.data.to === 'Till Date' ? 'Current' : undefined,
          }))}
        />
      </div>
    </SectionBackground>
  );
}
