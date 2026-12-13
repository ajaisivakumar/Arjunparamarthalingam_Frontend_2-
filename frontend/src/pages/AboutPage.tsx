import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CountUpNumber } from '../components/CountUpNumber';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionBackground } from '../components/SectionBackground';
import { SectionHeading } from '../components/SectionHeading';
import { SubjectLogoCard } from '../components/SubjectSymbol';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useRouteSEO } from '../utils/seo';
import { hideFailedImage, showLoadedImage } from '../utils/imageFallback';

export function AboutPage() {
  const { siteContent, records, counts } = usePortfolioData();

  useRouteSEO({
    title: 'About & Faculty Dossier',
    description: `Complete profile, Ph.D. registration, and ${counts.subjects} subjects handled by Dr. P. Arjun.`,
    path: '/about',
  });

  return (
    <div className="bg-white">
      {/* Section 01: Editorial Pure-White Split Showcase matching reference */}
      <section className="flex min-h-[calc(100dvh-4rem)] items-center bg-white py-6 sm:py-8">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-[48%_52%] lg:gap-0">
            {/* Left Studio Portrait + Bottom-Right White Quote Overlay */}
            <div className="relative overflow-hidden bg-white">
              <div className="aspect-[4/4.5] w-full sm:aspect-[4/3.9] lg:h-[calc(100dvh-9rem)] lg:max-h-[560px] lg:aspect-auto">
                <img
                  src="/images/about/faculty-profile-portrait.webp"
                  alt="Dr. P. Arjun — Assistant Professor (Selection Grade)"
                  width={551}
                  height={709}
                  onError={(event) => hideFailedImage(event.currentTarget)}
                  onLoad={(event) => showLoadedImage(event.currentTarget)}
                  className="h-full w-full object-contain object-bottom pt-3 mix-blend-multiply lg:pt-4 lg:pl-6 lg:object-[25%_top]"
                />
              </div>

              {/* Clean overlapping nameplate in bottom-right (centered on mobile) */}
              <div className="relative z-10 ml-auto w-full bg-white px-5 py-4 text-center sm:absolute sm:bottom-0 sm:right-0 sm:w-auto sm:min-w-[240px] sm:px-6 sm:py-4 sm:text-left">
                <p className="text-base font-semibold tracking-tight text-text">
                  {siteContent.profile_name || 'Dr. P. Arjun'}
                </p>
                <p className="mt-0.5 text-xs text-text/72">
                  {siteContent.profile_designation || 'Assistant Professor (Sl. Gr.)'} · CSE
                </p>
              </div>
            </div>

            {/* Right Clean Snow White Editorial Copy */}
            <div className="bg-white lg:py-8 lg:pl-14 xl:pl-16">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-text/72">
                01 · Faculty Dossier · {siteContent.profile_institution_parent || 'Anna University Chennai'}
              </p>

              <h1 className="mt-3 font-serif-editorial text-4xl leading-[1.1] tracking-tight text-text sm:text-5xl">
                {siteContent.about_title || 'Personal & Institutional Identity'}
              </h1>

              <div className="mt-5 space-y-4 text-sm leading-[1.7] text-text/72 sm:text-[15px]">
                <p>{siteContent.about_biography}</p>
                <p>
                  {siteContent.profile_name || 'Dr. P. Arjun'} ({siteContent.profile_full_name}) serves
                  in the {siteContent.profile_department} at {siteContent.profile_institution}. AU
                  Faculty ID: <span className="font-semibold text-text">{siteContent.au_faculty_id}</span>
                  {' · '}Supervisor Recognition No:{' '}
                  <span className="font-semibold text-text">{siteContent.au_supervisor_no}</span>.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#faculty-dossier"
                  className="inline-flex min-h-[44px] items-center justify-center bg-primary-dark px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-text transition hover:opacity-90"
                >
                  Faculty Dossier &amp; Ph.D.
                </a>
                <Link
                  to="/publications"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-border bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-text transition hover:border-primary"
                >
                  <span>
                    Publications (<CountUpNumber value={counts.publicationsTotal} />)
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Structured Institutional & Doctoral Registration Dossier */}
      <SectionBackground
        id="faculty-dossier"
        images={[]}
        className="border-t border-border pt-6 pb-10 sm:py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="fade-down">
            <SectionHeading
              index="01B"
              eyebrow="Institutional Record"
              title="Appointment & Doctoral"
              italicAccent="Registration"
            />
          </ScrollReveal>

          <div className="grid gap-6 lg:grid-cols-2">
            <ScrollReveal variant="slide-left" delayMs={80} className="flex">
              <div className="editorial-card w-full space-y-4 bg-white/92 p-6">
              <div className="flex items-center gap-3 border-b border-border pb-4">
                <img
                  src="/images/branding/anna-university-emblem.webp"
                  alt="Anna University Emblem"
                  width={161}
                  height={165}
                  onError={(event) => hideFailedImage(event.currentTarget)}
                  onLoad={(event) => showLoadedImage(event.currentTarget)}
                  className="h-12 w-12 shrink-0 rounded-lg border border-border bg-white object-contain p-1"
                />
                <div className="text-xs text-text/72">
                  <p className="font-semibold text-text">
                    AU Faculty ID: {siteContent.au_faculty_id} · Supervisor No: {siteContent.au_supervisor_no}
                  </p>
                  <p>Qualification: {siteContent.profile_qualification_summary}</p>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text/72">
                  Institutional Appointment
                </p>
                <h2 className="mt-1 font-serif-editorial text-3xl text-text">
                  {siteContent.profile_name} ({siteContent.profile_full_name})
                </h2>
                <p className="mt-1 text-sm font-medium text-text/90">
                  {siteContent.profile_designation} · {siteContent.profile_department}
                </p>
                <p className="text-sm text-text/72">
                  {siteContent.profile_institution} ({siteContent.profile_institution_parent})
                </p>
              </div>

              <div className="grid gap-3 border-t border-border pt-4 text-sm sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold text-text/72">Contact Address</p>
                  <p className="mt-1 text-text">{siteContent.contact_address}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-text/72">Email &amp; Phone</p>
                  <p className="mt-1 text-text">{siteContent.contact_emails}</p>
                  <p className="text-text/72">{siteContent.contact_phones}</p>
                </div>
              </div>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="slide-right" delayMs={150} className="flex">
              <div className="editorial-card flex w-full flex-col justify-between space-y-4 bg-white/92 p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text/72">
                  Doctoral Research Registration
                </p>
                <h2 className="mt-2 font-serif-editorial text-2xl text-text sm:text-3xl">
                  {siteContent.phd_thesis_title}
                </h2>
              </div>

              <dl className="grid gap-4 border-t border-border pt-4 text-xs sm:grid-cols-2">
                <div>
                  <dt className="font-semibold text-text/72">Supervisor</dt>
                  <dd className="mt-0.5 text-sm text-text">{siteContent.phd_supervisor}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-text/72">University &amp; Area</dt>
                  <dd className="mt-0.5 text-sm text-text">
                    {siteContent.phd_university} · {siteContent.phd_area}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-text/72">Date of Joining</dt>
                  <dd className="mt-0.5 text-sm text-text">{siteContent.phd_joining_date}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-text/72">Date of Completion</dt>
                  <dd className="mt-0.5 text-sm text-text">{siteContent.phd_completion_date}</dd>
                </div>
              </dl>
            </div>
            </ScrollReveal>
          </div>
        </div>
      </SectionBackground>

      <SectionBackground images={[]} className="border-t border-border pt-6 pb-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="zoom-rise">
            <SectionHeading
              index="02"
              eyebrow="Curriculum & Instruction"
              title={
                <>
                  <CountUpNumber value={counts.subjects} /> Subjects &amp; Labs
                </>
              }
              italicAccent="Handled"
            />
          </ScrollReveal>
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {records.subjects.map((sub, idx) => (
              <ScrollReveal key={sub.id} variant="pop-in" delayMs={(idx % 3) * 70}>
                <SubjectLogoCard
                  title={sub.data.courseName || sub.title}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </SectionBackground>
    </div>
  );
}
