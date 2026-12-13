import { ScrollReveal } from '../components/ScrollReveal';
import { SectionBackground } from '../components/SectionBackground';
import { SectionHeading } from '../components/SectionHeading';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useRouteSEO } from '../utils/seo';

export function MembershipsPage() {
  const { records, counts } = usePortfolioData();

  useRouteSEO({
    title: 'Professional Body Memberships',
    description: `${counts.memberships} professional society memberships held by Dr. P. Arjun.`,
    path: '/memberships',
  });

  return (
    <SectionBackground images={[]} className="pt-4 pb-10 sm:py-12">
      <div className="mx-auto max-w-6xl space-y-4 px-4 sm:space-y-10 sm:px-6 lg:px-8">
        <ScrollReveal variant="fade-down">
          <SectionHeading
            index="11"
            eyebrow="Affiliations"
            title="Professional Body"
            italicAccent="Memberships"
            subtitle={`Memberships across ${counts.memberships} national and international engineering societies.`}
          />
        </ScrollReveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {records.memberships.map((rec, idx) => (
            <ScrollReveal
              key={rec.id}
              variant="pop-in"
              delayMs={(idx % 3) * 90}
              className="flex"
            >
              <article className="editorial-card flex w-full flex-col justify-between bg-white/90 p-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-primary-dark px-3 py-0.5 text-xs font-semibold text-text">
                      {rec.data.body}
                    </span>
                    <span className="text-xs font-medium text-text/72">#{idx + 1}</span>
                  </div>
                  <h3 className="font-serif-editorial text-2xl text-text">
                    {rec.data.fullName}
                  </h3>
                </div>
                <div className="mt-4 border-t border-border pt-3 text-xs font-semibold text-text/72">
                  Membership ID: <span className="text-text">{rec.data.membershipId}</span>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </SectionBackground>
  );
}
