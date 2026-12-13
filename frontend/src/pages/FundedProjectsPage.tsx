import { ScrollReveal } from '../components/ScrollReveal';
import { SectionBackground } from '../components/SectionBackground';
import { SectionHeading } from '../components/SectionHeading';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useRouteSEO } from '../utils/seo';

export function FundedProjectsPage() {
  const { records, counts } = usePortfolioData();

  useRouteSEO({
    title: 'Funded Research Projects',
    description: `${counts.fundedProjects} sponsored research and innovation grants led by Dr. P. Arjun.`,
    path: '/funded-projects',
  });

  return (
    <SectionBackground images={[]} className="pt-4 pb-10 sm:py-12">
      <div className="mx-auto max-w-5xl space-y-4 px-4 sm:space-y-10 sm:px-6 lg:px-8">
        <ScrollReveal variant="fade-down">
          <SectionHeading
            index="13"
            eyebrow="Sponsored R&D"
            title="Funded"
            italicAccent="Projects"
            subtitle={`Externally funded research grants and innovation initiatives (${counts.fundedProjects} records).`}
          />
        </ScrollReveal>

        <div className="space-y-6">
          {records.funded_projects.map((rec, idx) => {
            const p = rec.data;
            return (
              <ScrollReveal
                key={rec.id}
                variant={idx % 2 === 0 ? 'slide-left' : 'slide-right'}
                delayMs={idx * 120}
              >
                <article className="editorial-card space-y-4 bg-white/90 p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-text/72">
                      PROJECT #{p.sourceNo || idx + 1}
                    </span>
                    <span className="rounded-full bg-primary-dark px-3 py-0.5 text-xs font-semibold text-text">
                      {p.fundingAgency}
                    </span>
                  </div>

                  <h3 className="font-serif-editorial text-2xl text-text sm:text-3xl">
                    {p.projectName}
                  </h3>

                  <div className="grid gap-4 border-t border-border pt-4 text-xs sm:grid-cols-3">
                    <div>
                      <p className="font-semibold text-text/72">Investigator / Students</p>
                      <p className="mt-1 text-sm font-medium text-text">
                        {p.investigatorsOrStudents}
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-text/72">Grant Amount</p>
                      <p className="mt-1 text-sm font-semibold text-text">{p.amount}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-text/72">Duration</p>
                      <p className="mt-1 text-sm font-medium text-text">{p.duration}</p>
                    </div>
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
