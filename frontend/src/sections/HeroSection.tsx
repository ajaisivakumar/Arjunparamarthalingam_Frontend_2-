import { Link } from 'react-router-dom';
import { ArrowRight, Download, GraduationCap, Linkedin, Mail, User } from 'lucide-react';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { hideFailedImage, showLoadedImage } from '../utils/imageFallback';

const HERO_DESK_IMAGE = '/images/overview/campus-overview-desktop.webp';
const HERO_MOBILE_IMAGE = '/images/overview/campus-overview-mobile.jpg';

const MOBILE_INTRO =
  'I’m Dr. Arjun Paramarthalingam, Assistant Professor (Selection Grade) at University College of Engineering Villupuram, Anna University. For 19+ years, I’ve taught and researched image processing, computer vision, medical imaging, IoT, and AI. I hold a Highly Commended Ph.D., two Indian patents, and a Rs. 25,93,500 CMRG grant, and have served in academic leadership roles. My honors include three Best Paper Awards and the IIT Bombay Certificate of Excellence.';

export function HeroSection() {
  const { siteContent, records, counts } = usePortfolioData();

  const greeting = siteContent.hero_greeting || 'Hello, I am Arjun 👋';
  const p1 = siteContent.hero_intro_p1 || '';
  const p2 = siteContent.hero_intro_p2 || '';
  const p3 = siteContent.hero_intro_p3 || '';
  const emails = (siteContent.contact_emails || 'arjun_ucev@ymail.com')
    .split(',')
    .map((e) => e.trim())
    .filter(Boolean);

  const findProfileUrl = (keyword: string) =>
    records.research_profiles.find((p) =>
      p.data.organization?.toLowerCase().includes(keyword.toLowerCase())
    )?.data.url;

  const scholarUrl = findProfileUrl('scholar');
  const linkedinUrl = findProfileUrl('linkedin');

  return (
    <section
      className="relative flex min-h-[calc(100dvh-4rem)] flex-col justify-end overflow-hidden bg-white pt-3 pb-0 sm:pt-4 sm:pb-0 lg:h-[calc(100dvh-4rem)] lg:justify-center lg:pb-4"
    >
      {/* Keep the existing campus photograph, fading it into the clean page background. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden"
      >
        <picture className="contents">
          <source media="(max-width: 1023px)" srcSet={HERO_MOBILE_IMAGE} />
          <img
            src={HERO_DESK_IMAGE}
            alt=""
            loading="eager"
            decoding="async"
            onError={(event) => hideFailedImage(event.currentTarget)}
            onLoad={(event) => showLoadedImage(event.currentTarget)}
            className="hero-desk-fade h-[50dvh] min-h-[300px] max-h-[450px] w-full object-cover object-top opacity-95 lg:h-full lg:max-h-none lg:w-[60%] lg:object-top lg:opacity-95"
          />
        </picture>
      </div>

      <div className="relative z-10 w-full">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:pr-10">
          <div className="grid items-center gap-6 lg:grid-cols-[0.88fr_1.12fr]">
            {/* Left Open Window so Dr. Arjun in the Overview background photograph stays clearly visible */}
            <div className="hidden lg:block" aria-hidden="true" />

            {/* Right Editorial Biography Column (no box/card frame) */}
            <div className="space-y-3.5 pt-[35dvh] pb-4 sm:space-y-5 sm:pt-[38dvh] sm:pb-4 lg:py-2 lg:pl-2">
              <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                <h1 className="font-serif-editorial text-[clamp(1.65rem,6.5vw,2.65rem)] font-semibold tracking-tight text-text lg:whitespace-nowrap lg:text-[clamp(1.75rem,3.1vw,3.25rem)]">
                  {greeting}
                </h1>

                <div className="flex shrink-0 items-center gap-2">
                  {linkedinUrl && (
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="LinkedIn"
                      aria-label="LinkedIn Profile"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary-dark text-text transition hover:opacity-85"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                  )}
                  {scholarUrl && (
                    <a
                      href={scholarUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Google Scholar"
                      aria-label="Google Scholar Profile"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary-dark text-text transition hover:opacity-85"
                    >
                      <GraduationCap className="h-4 w-4" />
                    </a>
                  )}
                  <a
                    href={`mailto:${emails[0]}`}
                    title={emails[0]}
                    aria-label="Email Dr. P. Arjun"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary-dark text-text transition hover:opacity-85"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </div>
              </div>

            <div className="text-sm font-normal leading-[1.6] text-text/92 sm:text-[15.5px]">
              {(p1 || p2 || p3) && <p className="lg:hidden">{MOBILE_INTRO}</p>}
              <div className="hidden space-y-3.5 lg:block">
                {p1 && <p>{p1}</p>}
                {p2 && <p>{p2}</p>}
                {p3 && <p>{p3}</p>}
              </div>
            </div>

            <div className="pt-0.5 sm:pt-1">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-3">
                <Link
                  to="/about"
                  className="inline-flex min-h-[32px] items-center gap-1 rounded-full bg-primary-dark px-2.5 py-1 text-[10.5px] font-semibold whitespace-nowrap text-text transition hover:opacity-90 min-[375px]:text-[11px] sm:min-h-[42px] sm:gap-1.5 sm:px-5 sm:py-2 sm:text-sm"
                >
                  <User className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                  <span>View Profile</span>
                </Link>
                <Link
                  to="/publications"
                  className="inline-flex min-h-[32px] items-center gap-1 rounded-full border border-primary bg-white px-2.5 py-1 text-[10.5px] font-semibold whitespace-nowrap text-primary-dark transition hover:bg-light-blue min-[375px]:text-[11px] sm:min-h-[42px] sm:gap-1.5 sm:px-5 sm:py-2 sm:text-sm"
                >
                  <span>Explore Research ({counts.publicationsTotal})</span>
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </Link>
                <a
                  href="/docs/Dr_P_Arjun_Complete_Biodata.docx"
                  download
                  className="inline-flex min-h-[32px] items-center gap-1 rounded-full border border-primary bg-light-blue px-2.5 py-1 text-[10.5px] font-medium whitespace-nowrap text-text transition hover:border-primary-dark hover:text-primary-dark min-[375px]:text-[11px] sm:min-h-[42px] sm:gap-1.5 sm:px-5 sm:py-2 sm:text-sm"
                >
                  <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
