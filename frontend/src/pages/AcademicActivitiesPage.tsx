import { CountUpNumber } from '../components/CountUpNumber';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionBackground } from '../components/SectionBackground';
import { SectionHeading } from '../components/SectionHeading';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useRouteSEO } from '../utils/seo';

export function AcademicActivitiesPage() {
  const { records, counts } = usePortfolioData();

  useRouteSEO({
    title: 'Seminars, Guest Lectures & Academic Activities',
    description: `${counts.seminars} seminars and guest lectures and ${counts.evaluations} national evaluation roles.`,
    path: '/academic-activities',
  });

  return (
    <SectionBackground images={[]} className="pt-4 pb-10 sm:py-12">
      <div className="mx-auto max-w-7xl space-y-5 px-4 sm:space-y-14 sm:px-6 lg:px-8">
        <ScrollReveal variant="fade-down">
          <SectionHeading
            index="09"
            eyebrow="Lectures & National Evaluations"
            title="Seminars, Guest Lectures &"
            italicAccent="Academic Service"
          />
        </ScrollReveal>

        <section className="space-y-4">
          <ScrollReveal variant="slide-left">
            <h3 className="font-serif-editorial text-2xl text-text sm:text-3xl">
              National Competition &amp; Evaluation Service (<CountUpNumber value={counts.evaluations} />)
            </h3>
          </ScrollReveal>
          <div className="grid gap-4 md:grid-cols-2">
            {records.evaluations.map((ev, idx) => (
              <ScrollReveal
                key={ev.id}
                variant={idx % 2 === 0 ? 'slide-left' : 'slide-right'}
                delayMs={idx * 100}
              >
                <article className="editorial-card h-full bg-white/90 p-5">
                  <div className="flex items-center justify-between text-xs font-semibold text-text/72">
                    <span>EVALUATOR #{ev.data.sourceNo || idx + 1}</span>
                    <span>{ev.data.monthYear}</span>
                  </div>
                  <h4 className="mt-1.5 font-serif-editorial text-2xl text-text">
                    {ev.data.event}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-text/88">{ev.data.role}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <ScrollReveal variant="zoom-rise">
            <h3 className="font-serif-editorial text-2xl text-text sm:text-3xl">
              Seminars &amp; Guest Lectures Presented (<CountUpNumber value={counts.seminars} />)
            </h3>
          </ScrollReveal>
          <div className="grid gap-4 md:grid-cols-2">
            {records.seminars.map((sem, idx) => (
              <ScrollReveal key={sem.id} variant="drift-diagonal" delayMs={(idx % 2) * 90}>
                <article className="editorial-card flex h-full flex-col justify-between bg-white/90 p-5">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-semibold text-text/72">
                      <span>TALK #{sem.data.sourceNo || idx + 1}</span>
                      <span>{sem.data.date}</span>
                    </div>
                    <h4 className="font-serif-editorial text-xl text-text">
                      {sem.data.title}
                    </h4>
                    <p className="text-xs leading-relaxed text-text/72">{sem.data.venue}</p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </section>
      </div>
    </SectionBackground>
  );
}
