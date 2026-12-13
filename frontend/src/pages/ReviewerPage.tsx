import { ScrollReveal } from '../components/ScrollReveal';
import { SectionBackground } from '../components/SectionBackground';
import { SectionHeading } from '../components/SectionHeading';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useRouteSEO } from '../utils/seo';

export function ReviewerPage() {
  const { records, counts } = usePortfolioData();

  useRouteSEO({
    title: 'Journal & Conference Reviewer',
    description: `${counts.reviewerRoles} peer review roles across IEEE, Springer, Elsevier, IET, and PLOS.`,
    path: '/reviewer',
  });

  return (
    <SectionBackground images={[]} className="pt-4 pb-10 sm:py-12">
      <div className="mx-auto max-w-7xl space-y-4 px-4 sm:space-y-10 sm:px-6 lg:px-8">
        <ScrollReveal variant="fade-down">
          <SectionHeading
            index="12"
            eyebrow="Peer Review Service"
            title="Journal & Conference"
            italicAccent="Reviewer Roles"
            subtitle={`Serving as a peer reviewer across ${counts.reviewerRoles} international journals and academic book series.`}
          />
        </ScrollReveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {records.reviewer_roles.map((rec, idx) => (
            <ScrollReveal
              key={rec.id}
              variant="drift-diagonal"
              delayMs={(idx % 3) * 80}
              className="flex"
            >
              <article className="editorial-card flex w-full flex-col justify-between bg-white/90 p-5">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text/72 tabular-nums">
                    #{rec.data.sourceNo || idx + 1}
                  </span>
                  <h3 className="mt-1.5 font-serif-editorial text-xl text-text">
                    {rec.data.journalOrConference}
                  </h3>
                </div>
                <p className="mt-3 border-t border-border pt-2.5 text-xs font-semibold text-text/72">
                  Publisher: <span className="text-text">{rec.data.publisher}</span>
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </SectionBackground>
  );
}
