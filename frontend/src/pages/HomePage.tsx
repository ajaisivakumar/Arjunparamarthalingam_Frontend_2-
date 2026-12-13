import { ArrowRight, ExternalLink } from 'lucide-react';
import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AchievementCard } from '../components/AchievementCard';
import { ContactConnectSection } from '../components/ContactConnectSection';
import { CountUpNumber } from '../components/CountUpNumber';
import { JourneyExperienceSection } from '../components/JourneyExperienceSection';
import { PublicationCard } from '../components/PublicationCard';
import { ResearchFrontiersSection } from '../components/ResearchFrontiersSection';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionBackground } from '../components/SectionBackground';
import { SectionHeading } from '../components/SectionHeading';
import { StickyRevealSection } from '../components/StickyRevealSection';
import { getAssetsByCategory } from '../data/assetLibrary';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { HeroSection } from '../sections/HeroSection';
import { useRouteSEO } from '../utils/seo';

export function HomePage() {
  const { siteContent, records, counts } = usePortfolioData();
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [hash]);

  useRouteSEO({
    title: 'Arjun UCEV | Dr. Arjun Paramarthalingam',
    description: `Official academic portfolio of Dr. Arjun Paramarthalingam (Arjun UCEV), Assistant Professor in CSE at Anna University constituent University College of Engineering Villupuram. Research, publications, projects and achievements.`,
    path: '/',
  });

  const stats = [
    {
      label: 'Teaching & Research Career',
      numericValue: new Date().getFullYear() - 2007,
      suffix: '+',
      note: 'Since 04.07.2007 (VMKV Salem & UCE Villupuram since 20.08.2008)',
    },
    {
      label: 'Publications & Patents',
      numericValue: counts.publicationsTotal,
      suffix: '',
      note: `${counts.nationalConferences} National Conf. + ${counts.internationalConferences} Intl. Conf. + ${counts.journalsAndPatents} Journals & Patents`,
    },
    {
      label: 'FDPs, STTPs & Workshops',
      numericValue: counts.workshopsAttended + counts.workshopsOrganized,
      suffix: '',
      note: `${counts.workshopsAttended} Attended + ${counts.workshopsOrganized} Organized`,
    },
    {
      label: 'Institutional Roles',
      numericValue: counts.responsibilities,
      suffix: '',
      note: 'HOD i/c, IQAC Coordinator, Naan Mudhalvan SPOC, BoS Coordinator & more',
    },
    {
      label: 'Funded Research Grants',
      numericValue: counts.fundedProjects,
      suffix: '',
      note: 'Rs. 25,93,500 (CMRG251058) + Rs. 10,000 (TNSDC AU-Niral Thiruvizha)',
    },
    {
      label: 'Subjects & Labs Handled',
      numericValue: counts.subjects,
      suffix: '',
      note: 'CSE, IT, MBA (Part-Time), Naan Mudhalvan & Honours/Open Electives',
    },
  ];

  const featuredJournals = records.publications
    .filter((p) => p.data.category === 'journal' && p.data.recordType === 'Publication')
    .slice(-4)
    .reverse();

  const topAchievements = [...records.achievements]
    .sort((a, b) => (b.data.year || 0) - (a.data.year || 0))
    .slice(0, 3);

  const focalFor = (path: string, orientation?: 'portrait' | 'landscape' | 'square') => {
    if (path.includes('research-publication-documentation')) return 'object-[center_12%] lg:object-top';
    if (path.includes('conference-paper')) return 'object-[28%_18%] lg:object-center';
    if (path.includes('award-felicitation')) return 'object-[46%_14%] lg:object-top';
    if (path.includes('conference-award')) return 'object-[68%_14%] lg:object-top';
    if (path.includes('naan-mudhalvan')) return 'object-[35%_14%] lg:object-top';
    if (path.includes('hands-on-seminar')) return 'object-[center_35%] lg:object-center';
    if (path.includes('faculty-development-workshop')) return 'object-[70%_25%] lg:object-center';
    if (path.includes('neutral-books-reference-stack') || path.includes('academic-reading-templates')) {
      return 'object-[50%_76%]';
    }
    if (path.includes('computing-lab')) return 'object-[50%_60%]';
    if (path.includes('algorithm-research-study') || path.includes('university-library-research')) {
      return 'object-center';
    }
    if (path.includes('academic-event-faculty-engagement')) return 'object-[50%_20%]';
    return orientation === 'portrait' ? 'object-top' : 'object-center';
  };

  const toBg = (category: string) =>
    getAssetsByCategory(category).map((a) => ({
      src: a.path,
      mobileSrc: a.mobilePath,
      orientation: a.orientation,
      objectPosition: focalFor(a.path, a.orientation),
    }));

  const overviewAndOtherBg = getAssetsByCategory('other')
    .filter((a) => a.id === 'other/neutral-books-reference-stack.webp')
    .map((a) => ({
      src: a.path,
      orientation: a.orientation,
      objectPosition: focalFor(a.path, a.orientation),
    }));
  const publicationsBg = toBg('publications');
  const achievementsBg = toBg('achievements');
  const workshopAndRespBg = [...toBg('workshops'), ...toBg('responsibilities')];
  const profilesBg = getAssetsByCategory('other')
    .filter((a) =>
      ['other/algorithm-research-study.webp', 'other/university-library-research.webp'].includes(a.id)
    )
    .map((a) => ({
      src: a.path,
      orientation: a.orientation,
      objectPosition: focalFor(a.path, a.orientation),
    }));

  return (
    <div>
      <HeroSection />

      {/* Section 03 / 04: Verified Career Architecture */}
      <SectionBackground
        images={overviewAndOtherBg}
        stickyBackground
        fullViewport="exact"
        className="border-t-[4px] border-primary py-8 sm:py-10 lg:py-4"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="fade-down">
            <SectionHeading
              index="03 / 04"
              eyebrow="Academic Overview"
              title={siteContent.overview_title || 'Verified Career Architecture'}
              subtitle={siteContent.overview_subtitle}
              compact
            />
          </ScrollReveal>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {stats.map((stat, idx) => (
              <ScrollReveal key={stat.label} variant="zoom-rise" delayMs={idx * 85}>
                <div className="editorial-card h-full bg-white/90 p-4 sm:p-5">
                  <p className="font-serif-editorial text-4xl font-semibold text-primary-dark tabular-nums">
                    <CountUpNumber
                      value={stat.numericValue}
                      suffix={stat.suffix}
                      delayMs={idx * 85}
                    />
                  </p>
                  <h3 className="mt-1.5 text-sm font-semibold text-text sm:text-base">
                    {stat.label}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-text/72">{stat.note}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </SectionBackground>

      {/* Section 05 & 06: Academic Journey & Professional Experience */}
      <JourneyExperienceSection />

      {/* Section 07: Research Areas */}
      <ResearchFrontiersSection />

      {/* Section 08: Featured Publications */}
      <StickyRevealSection
        images={publicationsBg}
        borderClassName="border-t-[4px] border-primary"
      >
        {(revealed) => (
          <>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div
                className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  revealed ? 'translate-x-0 opacity-100' : '-translate-x-6 opacity-0'
                }`}
              >
                <SectionHeading
                  index="08"
                  eyebrow="Scholarly Repository"
                  title="Featured"
                  italicAccent="Publications"
                  subtitle={`Showing ${featuredJournals.length} recent journal articles out of ${counts.publicationsTotal} complete conference, journal, and patent records.`}
                  compact
                />
              </div>
              <div
                className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  revealed ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'
                }`}
              >
                <Link
                  to="/publications"
                  className="mb-3.5 inline-flex min-h-[38px] items-center gap-2 rounded-full bg-primary-dark px-5 py-2 text-xs font-semibold text-text transition hover:opacity-90 sm:text-sm"
                >
                  <span>
                    Open Full <CountUpNumber value={counts.publicationsTotal} trigger={revealed} />
                    -Record Archive
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid items-start gap-3 lg:grid-cols-2">
              {featuredJournals.map((pub, idx) => (
                <div
                  key={pub.id}
                  style={{ transitionDelay: revealed ? `${Math.floor(idx / 2) * 110 + 80}ms` : '0ms' }}
                  className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    revealed
                      ? 'translate-x-0 opacity-100'
                      : idx % 2 === 0
                        ? '-translate-x-6 opacity-0'
                        : 'translate-x-6 opacity-0'
                  }`}
                >
                  <PublicationCard record={pub} compact />
                </div>
              ))}
            </div>
          </>
        )}
      </StickyRevealSection>

      {/* Section 09: Achievements Showcase */}
      <StickyRevealSection
        images={achievementsBg}
        tint="icy"
        borderClassName="border-t-[4px] border-primary"
      >
        {(revealed) => (
          <>
            <div
              className={`flex flex-wrap items-end justify-between gap-4 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                revealed ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
              }`}
            >
              <SectionHeading
                index="09"
                eyebrow="Awards & Distinctions"
                title={siteContent.achievements_section_title || 'Exhibition of Achievements'}
                subtitle={siteContent.achievements_section_subtitle}
                compact
              />
              <Link
                to="/achievements"
                className="mb-3.5 inline-flex min-h-[40px] items-center gap-2 rounded-full border border-primary bg-white px-5 py-2 text-xs font-semibold text-text transition hover:bg-light-blue hover:text-primary-dark sm:text-sm"
              >
                <span>
                  Enter Full Achievements Gallery (
                  <CountUpNumber value={counts.achievements} trigger={revealed} />)
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {topAchievements.map((ach, idx) => (
                <div
                  key={ach.id}
                  style={{ transitionDelay: revealed ? `${idx * 120 + 60}ms` : '0ms' }}
                  className={`flex transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    revealed ? 'translate-y-0 opacity-100' : 'translate-y-7 opacity-0'
                  }`}
                >
                  <AchievementCard record={ach} index={idx} compact />
                </div>
              ))}
            </div>
          </>
        )}
      </StickyRevealSection>

      {/* Section 10 & 11: Workshops & Institutional Responsibilities */}
      <StickyRevealSection
        images={workshopAndRespBg}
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
                index="10 / 11"
                eyebrow="Training & Governance"
                title="Workshops &"
                italicAccent="Responsibilities"
                compact
              />
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div
                style={{ transitionDelay: revealed ? '80ms' : '0ms' }}
                className={`flex transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  revealed ? 'translate-x-0 opacity-100' : '-translate-x-7 opacity-0'
                }`}
              >
                <div className="editorial-card flex w-full flex-col justify-between bg-white/90 p-5 sm:p-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text/72">
                      FDP · STTP · Workshops
                    </p>
                    <h3 className="mt-2 font-serif-editorial text-3xl text-text">
                      <CountUpNumber value={counts.workshopsAttended} trigger={revealed} /> Attended
                      {' · '}
                      <CountUpNumber
                        value={counts.workshopsOrganized}
                        delayMs={140}
                        trigger={revealed}
                      />{' '}
                      Organized
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-text/72">
                      {siteContent.workshops_section_subtitle}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      to="/workshops"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-primary-dark px-4 py-2 text-xs font-semibold text-text"
                    >
                      <span>Browse Workshops Archive</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      to="/academic-activities"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-border px-4 py-2 text-xs font-semibold text-text hover:bg-primary-hover/16"
                    >
                      <span>
                        <CountUpNumber value={counts.seminars} trigger={revealed} /> Seminars &amp;{' '}
                        <CountUpNumber value={counts.evaluations} trigger={revealed} /> Evaluations
                      </span>
                    </Link>
                  </div>
                </div>
              </div>

              <div
                style={{ transitionDelay: revealed ? '150ms' : '0ms' }}
                className={`flex transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  revealed ? 'translate-x-0 opacity-100' : 'translate-x-7 opacity-0'
                }`}
              >
                <div className="editorial-card flex w-full flex-col justify-between bg-white/90 p-5 sm:p-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text/72">
                      Institutional Leadership
                    </p>
                    <h3 className="mt-2 font-serif-editorial text-3xl text-text">
                      <CountUpNumber value={counts.responsibilities} trigger={revealed} />{' '}
                      Governance &amp; Coordination Roles
                    </h3>
                    <ul className="mt-4 grid gap-1.5 text-xs text-text/72 sm:grid-cols-2">
                      {records.responsibilities.slice(0, 8).map((role) => (
                        <li key={role.id} className="truncate text-text/88">
                          • {role.data.roleTitle || role.title}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-5">
                    <Link
                      to="/responsibilities"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-border bg-light-blue px-4 py-2 text-xs font-semibold text-text hover:bg-primary hover:text-text"
                    >
                      <span>
                        Inspect All <CountUpNumber value={counts.responsibilities} trigger={revealed} />{' '}
                        Institutional Roles
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </StickyRevealSection>

      {/* Section 12: Research Profiles */}
      <SectionBackground
        id="research-profiles"
        images={profilesBg}
        tint="snow"
        stickyBackground
        imageOpacity={0.92}
        imageClassName="brightness-[1.08] contrast-[1.06] saturate-[1.06]"
        fullViewport="exact"
        className="scroll-mt-16 border-t-[4px] border-primary py-8 sm:py-10 lg:py-4"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="zoom-rise">
            <SectionHeading
              index="12"
              eyebrow="Global Academic Identifiers"
              title={
                <>
                  <CountUpNumber value={counts.researchProfiles} /> Research
                </>
              }
              italicAccent="Profiles"
              compact
            />
          </ScrollReveal>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5">
            {records.research_profiles.map((prof, idx) => (
              <ScrollReveal key={prof.id} variant="pop-in" delayMs={idx * 45}>
                <a
                  href={prof.data.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-card flex items-center justify-between gap-2 bg-white/90 p-3 text-xs font-medium text-text sm:p-4 sm:text-sm"
                >
                  <span className="truncate">{prof.data.organization}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-text/72" aria-hidden="true" />
                </a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </SectionBackground>

      {/* Section 13: Correspondence */}
      <ContactConnectSection indexLabel="13" />
    </div>
  );
}
