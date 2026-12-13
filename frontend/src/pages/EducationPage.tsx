import { ScrollReveal } from '../components/ScrollReveal';
import { SectionBackground } from '../components/SectionBackground';
import { SectionHeading } from '../components/SectionHeading';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useRouteSEO } from '../utils/seo';

export function EducationPage() {
  const { siteContent, records, counts } = usePortfolioData();

  useRouteSEO({
    title: 'Academic Qualifications',
    description: `Academic degrees (${counts.qualifications}) and Ph.D. research details of Dr. P. Arjun.`,
    path: '/education',
  });

  return (
    <SectionBackground images={[]} className="pt-4 pb-10 sm:py-12">
      <div className="mx-auto max-w-7xl space-y-4 px-4 sm:space-y-10 sm:px-6 lg:px-8">
        <ScrollReveal variant="fade-down">
          <SectionHeading
            index="03"
            eyebrow="Academic Pedigree"
            title="Qualifications &"
            italicAccent="Doctoral Research"
            subtitle={`Complete educational trajectory (${counts.qualifications} records) from SSLC through Ph.D.`}
          />
        </ScrollReveal>

        <ScrollReveal variant="zoom-rise" delayMs={80}>
          <div className="editorial-surface-icy space-y-2 bg-white/90 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text/72">
              Ph.D. Dissertation Record
            </p>
            <h3 className="font-serif-editorial text-2xl text-text sm:text-3xl">
              {siteContent.phd_thesis_title}
            </h3>
            <p className="text-sm text-text/88">
              <span className="font-semibold">Supervisor:</span> {siteContent.phd_supervisor}
            </p>
            <p className="text-xs text-text/72">
              {siteContent.phd_university} · {siteContent.phd_area} · {siteContent.phd_joining_date} to{' '}
              {siteContent.phd_completion_date}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid gap-5 md:grid-cols-2">
          {records.qualifications.map((rec, idx) => {
            const q = rec.data;
            return (
              <ScrollReveal
                key={rec.id}
                variant={idx % 2 === 0 ? 'slide-left' : 'slide-right'}
                delayMs={(idx % 2) * 100}
                className="flex"
              >
                <article className="editorial-card flex w-full flex-col justify-between bg-white/92 p-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-primary-dark px-3 py-0.5 text-xs font-semibold text-text">
                        {q.degree}
                      </span>
                      <span className="text-xs font-medium text-text/72 tabular-nums">
                        {q.passingMonthYear}
                      </span>
                    </div>
                    <h3 className="font-serif-editorial text-2xl text-text">
                      {q.degree} — {q.specialization}
                    </h3>
                    <p className="text-sm font-medium text-text/88">{q.institution}</p>
                    <p className="text-xs text-text/72">{q.universityOrBoard}</p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-3 border-t border-border pt-3 text-xs text-text">
                    {q.percentage && q.percentage !== '-' && (
                      <span className="rounded bg-light-blue px-2.5 py-1 font-semibold">
                        Score: {q.percentage}%
                      </span>
                    )}
                    {q.classification && q.classification !== '-' && (
                      <span className="rounded bg-light-blue px-2.5 py-1 font-semibold">
                        {q.classification}
                      </span>
                    )}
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
