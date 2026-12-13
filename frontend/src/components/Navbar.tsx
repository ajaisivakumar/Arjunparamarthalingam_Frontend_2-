import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Grid, Menu, X } from 'lucide-react';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { hideFailedImage, showLoadedImage } from '../utils/imageFallback';

const PRIMARY_NAV = [
  { label: 'Overview', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Research', to: '/research' },
  { label: 'Publications', to: '/publications' },
  { label: 'Achievements', to: '/achievements' },
  { label: 'Workshops', to: '/workshops' },
  { label: 'Contact', to: '/contact' },
];

type MobileNavItem = { label: string; to: string };

const MOBILE_CONTEXT_GROUPS: Array<{
  match: string;
  items: [MobileNavItem, MobileNavItem, MobileNavItem, MobileNavItem];
}> = [
  {
    match: '/publications/journals',
    items: [
      { label: 'Journals', to: '/publications/journals' },
      { label: 'Intl. Conf.', to: '/publications/international-conferences' },
      { label: 'Natl. Conf.', to: '/publications/national-conferences' },
      { label: 'All', to: '/publications' },
    ],
  },
  {
    match: '/publications/international-conferences',
    items: [
      { label: 'Intl. Conf.', to: '/publications/international-conferences' },
      { label: 'Journals', to: '/publications/journals' },
      { label: 'Natl. Conf.', to: '/publications/national-conferences' },
      { label: 'All', to: '/publications' },
    ],
  },
  {
    match: '/publications/national-conferences',
    items: [
      { label: 'Natl. Conf.', to: '/publications/national-conferences' },
      { label: 'Journals', to: '/publications/journals' },
      { label: 'Intl. Conf.', to: '/publications/international-conferences' },
      { label: 'All', to: '/publications' },
    ],
  },
  {
    match: '/publications',
    items: [
      { label: 'Papers', to: '/publications' },
      { label: 'Journals', to: '/publications/journals' },
      { label: 'Intl. Conf.', to: '/publications/international-conferences' },
      { label: 'Natl. Conf.', to: '/publications/national-conferences' },
    ],
  },
  {
    match: '/research',
    items: [
      { label: 'Research', to: '/research' },
      { label: 'Projects', to: '/funded-projects' },
      { label: 'Papers', to: '/publications' },
      { label: 'Awards', to: '/achievements' },
    ],
  },
  {
    match: '/funded-projects',
    items: [
      { label: 'Projects', to: '/funded-projects' },
      { label: 'Research', to: '/research' },
      { label: 'Papers', to: '/publications' },
      { label: 'Awards', to: '/achievements' },
    ],
  },
  {
    match: '/education',
    items: [
      { label: 'Education', to: '/education' },
      { label: 'About', to: '/about' },
      { label: 'Experience', to: '/experience' },
      { label: 'Research', to: '/research' },
    ],
  },
  {
    match: '/experience',
    items: [
      { label: 'Experience', to: '/experience' },
      { label: 'About', to: '/about' },
      { label: 'Education', to: '/education' },
      { label: 'Roles', to: '/responsibilities' },
    ],
  },
  {
    match: '/about',
    items: [
      { label: 'About', to: '/about' },
      { label: 'Education', to: '/education' },
      { label: 'Experience', to: '/experience' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    match: '/achievements',
    items: [
      { label: 'Awards', to: '/achievements' },
      { label: 'Papers', to: '/publications' },
      { label: 'Research', to: '/research' },
      { label: 'Workshops', to: '/workshops' },
    ],
  },
  {
    match: '/workshops',
    items: [
      { label: 'Workshops', to: '/workshops' },
      { label: 'Activities', to: '/academic-activities' },
      { label: 'Roles', to: '/responsibilities' },
      { label: 'Awards', to: '/achievements' },
    ],
  },
  {
    match: '/academic-activities',
    items: [
      { label: 'Activities', to: '/academic-activities' },
      { label: 'Workshops', to: '/workshops' },
      { label: 'Roles', to: '/responsibilities' },
      { label: 'Mentors', to: '/mentorship' },
    ],
  },
  {
    match: '/responsibilities',
    items: [
      { label: 'Roles', to: '/responsibilities' },
      { label: 'Workshops', to: '/workshops' },
      { label: 'Activities', to: '/academic-activities' },
      { label: 'About', to: '/about' },
    ],
  },
  {
    match: '/mentorship',
    items: [
      { label: 'Mentors', to: '/mentorship' },
      { label: 'Activities', to: '/academic-activities' },
      { label: 'Workshops', to: '/workshops' },
      { label: 'Members', to: '/memberships' },
    ],
  },
  {
    match: '/memberships',
    items: [
      { label: 'Members', to: '/memberships' },
      { label: 'Reviewer', to: '/reviewer' },
      { label: 'Research', to: '/research' },
      { label: 'About', to: '/about' },
    ],
  },
  {
    match: '/reviewer',
    items: [
      { label: 'Reviewer', to: '/reviewer' },
      { label: 'Members', to: '/memberships' },
      { label: 'Papers', to: '/publications' },
      { label: 'Research', to: '/research' },
    ],
  },
  {
    match: '/contact',
    items: [
      { label: 'Contact', to: '/contact' },
      { label: 'Overview', to: '/' },
      { label: 'About', to: '/about' },
      { label: 'Research', to: '/research' },
    ],
  },
];

function getMobileSectionGroup(pathname: string) {
  const found = MOBILE_CONTEXT_GROUPS.find((entry) =>
    pathname === entry.match || pathname.startsWith(`${entry.match}/`)
  );
  return (
    found?.items ?? [
      { label: 'Overview', to: '/' },
      { label: 'About', to: '/about' },
      { label: 'Research', to: '/research' },
      { label: 'Papers', to: '/publications' },
    ]
  );
}

export function Navbar() {
  const { pathname, hash } = useLocation();
  const { siteContent, counts } = usePortfolioData();
  const [indexOpen, setIndexOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const displayName = siteContent.profile_name || 'Dr. P. ARJUN';
  const mobileGroup = getMobileSectionGroup(pathname);
  const handleHomeLogoClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const archiveGroups = [
    {
      title: 'Profile & Career',
      items: [
        { label: '01 · Homepage Exhibition', to: '/' },
        { label: `02 · About & ${counts.subjects || 34} Subjects`, to: '/about' },
        { label: `03 · Academic Qualifications (${counts.qualifications || 5})`, to: '/education' },
        { label: `04 · Professional Experience (${counts.experience || 4})`, to: '/experience' },
        { label: '05 · Contact & Correspondence', to: '/contact' },
      ],
    },
    {
      title: 'Research & Publications',
      items: [
        { label: `06 · Research Areas (${counts.researchAreas || 6})`, to: '/research' },
        { label: `07 · All Publications (${counts.publicationsTotal || 123})`, to: '/publications' },
        { label: `08 · Journals & Patents (${counts.journalsAndPatents || 48})`, to: '/publications/journals' },
        {
          label: `09 · International Conferences (${counts.internationalConferences || 55})`,
          to: '/publications/international-conferences',
        },
        {
          label: `10 · National Conferences (${counts.nationalConferences || 20})`,
          to: '/publications/national-conferences',
        },
        { label: `11 · Funded Projects (${counts.fundedProjects || 2})`, to: '/funded-projects' },
        { label: `12 · Research Profiles (${counts.researchProfiles || 13})`, to: '/#research-profiles' },
      ],
    },
    {
      title: 'Honours & Governance',
      items: [
        { label: `13 · Achievements Exhibition (${counts.achievements || 18})`, to: '/achievements' },
        {
          label: `14 · FDPs & Workshops (${(counts.workshopsAttended || 93) + (counts.workshopsOrganized || 43)})`,
          to: '/workshops',
        },
        {
          label: `15 · Seminars & Evaluations (${(counts.seminars || 24) + (counts.evaluations || 2)})`,
          to: '/academic-activities',
        },
        { label: `16 · Mentorship Details (${counts.mentorship || 7})`, to: '/mentorship' },
        { label: `17 · Professional Memberships (${counts.memberships || 5})`, to: '/memberships' },
        { label: `18 · Peer Reviewer Roles (${counts.reviewerRoles || 17})`, to: '/reviewer' },
        { label: `19 · Institutional Responsibilities (${counts.responsibilities || 44})`, to: '/responsibilities' },
      ],
    },
  ];

  useEffect(() => {
    setIndexOpen(false);
    setMobileOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIndexOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 24;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const floatingOval = scrolled && !mobileOpen && !indexOpen;

  return (
    <>
      <header
        className={`sticky top-0 z-40 h-16 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          floatingOval
            ? 'pointer-events-none border-b border-transparent bg-transparent pt-2.5'
            : 'border-b border-border bg-white'
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center px-2.5 transition-all duration-300 sm:px-6 lg:px-8 ${
            floatingOval
              ? 'h-13 justify-between gap-1.5 lg:justify-center lg:gap-3 xl:justify-between'
              : 'h-16 justify-between gap-1.5 sm:gap-3'
          }`}
        >
          {floatingOval && <div className="hidden xl:block xl:flex-1" aria-hidden="true" />}

          <Link
            to="/"
            onClick={handleHomeLogoClick}
            aria-label="Dr. P. Arjun Home"
            className="pointer-events-auto inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-white lg:hidden"
          >
            <img
              src="/images/branding/dr-arjun-logo.png"
              alt="Dr. P. Arjun Logo"
              width={512}
              height={512}
              onError={(event) => hideFailedImage(event.currentTarget)}
              onLoad={(event) => showLoadedImage(event.currentTarget)}
              className="h-7 w-7 rounded-full bg-white object-contain p-0.5"
            />
          </Link>

          <div className="flex min-w-0 flex-1 items-center gap-1.5 lg:contents">
            <div className="flex min-w-0 flex-1 lg:block lg:flex-none">
              <div
                className={`pointer-events-auto flex w-full min-w-0 items-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:w-auto lg:shrink-0 ${
                  floatingOval
                    ? 'gap-0.5 border border-dashed border-primary bg-white/94 px-1.5 py-1 shadow-[0_10px_28px_rgba(255,0,0,0.12)] sm:px-2 sm:py-1.5 lg:gap-3 lg:pl-2 lg:pr-3'
                    : 'gap-1 border border-transparent bg-transparent lg:gap-10'
                }`}
              >
                {/* Mobile-only contextual section links */}
                <div className="flex w-full min-w-0 items-center lg:hidden">
                  <nav
                    aria-label="Related sections"
                    className="flex min-w-0 flex-1 items-center justify-between gap-0.5 sm:gap-1"
                  >
                    {mobileGroup.map((item) => {
                      const active = pathname === item.to;
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          className={`shrink-0 whitespace-nowrap rounded-full px-1.5 py-1 text-[10px] font-semibold transition min-[360px]:px-2 min-[360px]:py-1.5 min-[360px]:text-[10.5px] sm:px-3 sm:text-xs ${
                            active
                              ? 'bg-primary-dark text-text'
                              : 'text-text/82 hover:bg-primary-hover/18 hover:text-primary-dark'
                          }`}
                        >
                          {item.label}
                        </Link>
                      );
                    })}
                  </nav>
                </div>

                {/* Desktop brand + all primary sections untouched */}
                <Link
                  to="/"
                  onClick={handleHomeLogoClick}
                  className="hidden min-w-0 items-center gap-2.5 lg:flex"
                >
                  <img
                    src="/images/branding/dr-arjun-logo.png"
                    alt="Dr. P. Arjun Logo"
                    width={512}
                    height={512}
                    onError={(event) => hideFailedImage(event.currentTarget)}
                    onLoad={(event) => showLoadedImage(event.currentTarget)}
                    className={`h-9 w-9 shrink-0 border border-border bg-white object-contain p-1 transition-all duration-300 ${
                      floatingOval ? 'rounded-full' : 'rounded-lg'
                    }`}
                  />
                  <span className="truncate text-sm font-semibold tracking-tight text-text">
                    {displayName}
                  </span>
                </Link>

                {floatingOval && (
                  <span
                    aria-hidden="true"
                    className="hidden h-5 w-px shrink-0 bg-light-blue lg:inline-block"
                  />
                )}

                <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
                  {PRIMARY_NAV.map((item) => {
                    const active =
                      item.to === '/'
                        ? pathname === '/'
                        : pathname === item.to || pathname.startsWith(`${item.to}/`);
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                          active
                            ? 'bg-primary-dark text-text'
                            : 'text-text/72 hover:bg-primary-hover/18 hover:text-primary-dark'
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>
              </div>
            </div>

            <div className={floatingOval ? 'flex items-center xl:flex-1 xl:justify-end' : 'flex items-center'}>
              <div
                className={`pointer-events-auto flex items-center gap-2 rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  floatingOval
                    ? 'border border-dashed border-accent bg-white/94 p-1 shadow-[0_10px_28px_rgba(255,0,0,0.12)]'
                    : 'border border-transparent bg-transparent'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setIndexOpen((v) => !v)}
                  aria-expanded={indexOpen}
                  aria-controls="archive-index-dialog"
                  className={`hidden items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold transition sm:inline-flex ${
                    floatingOval
                      ? 'min-h-[36px] text-primary-dark hover:bg-accent hover:text-text'
                      : 'min-h-[40px] border border-accent bg-white text-primary-dark hover:bg-accent hover:text-text'
                  }`}
                >
                  {indexOpen ? <X className="h-3.5 w-3.5" /> : <Grid className="h-3.5 w-3.5" />}
                  <span>Archive Index (19)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMobileOpen((v) => !v)}
                  aria-expanded={mobileOpen}
                  aria-controls="mobile-nav-drawer"
                  aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                  className={`inline-flex items-center justify-center text-text lg:hidden ${
                    floatingOval
                      ? 'h-9 w-9 rounded-full bg-primary-dark'
                      : 'h-10 w-10 rounded-lg border border-border bg-white'
                  }`}
                >
                  {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Desktop Archive Index Modal */}
      {indexOpen && (
        <div
          id="archive-index-dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Complete Portfolio Route Directory"
          className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-border bg-white px-4 py-8 sm:px-6 lg:py-10"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text/72">
                  Complete Dossier Sitemap
                </p>
                <h2 className="mt-1 font-serif-editorial text-3xl text-text">
                  All 19 Academic &amp; Research Routes
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIndexOpen(false)}
                className="min-h-[40px] rounded-full border border-border px-4 py-1.5 text-xs font-semibold text-text hover:bg-primary-hover/18"
              >
                Close [Esc]
              </button>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {archiveGroups.map((grp) => (
                <div key={grp.title} className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-text/72">
                    {grp.title}
                  </p>
                  <ul className="space-y-2">
                    {grp.items.map((item) => {
                      const active = item.to === '/#research-profiles'
                        ? pathname === '/' && hash === '#research-profiles'
                        : pathname === item.to;
                      return (
                        <li key={item.to}>
                          <Link
                            to={item.to}
                            className={`block rounded-lg border px-4 py-2.5 text-sm transition ${
                              active
                                ? 'border-primary bg-primary-dark font-semibold text-text'
                                : 'border-border bg-white text-text hover:border-accent hover:bg-primary-hover/16'
                            }`}
                          >
                            {item.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-border bg-white px-4 py-6 lg:hidden"
        >
          <div className="space-y-6 pb-12">
            <Link
              to="/"
              onClick={handleHomeLogoClick}
              className="flex items-center gap-2.5 border-b border-border pb-4"
            >
              <img
                src="/images/branding/dr-arjun-logo.png"
                alt="Dr. P. Arjun Logo"
                width={512}
                height={512}
                onError={(event) => hideFailedImage(event.currentTarget)}
                onLoad={(event) => showLoadedImage(event.currentTarget)}
                className="h-9 w-9 shrink-0 rounded-lg border border-border bg-white object-contain p-0.5"
              />
              <span className="text-sm font-semibold tracking-tight text-text">
                {displayName}
              </span>
            </Link>
            <div>
              <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-text/72">
                Primary Sections
              </p>
              <div className="grid grid-cols-2 gap-2">
                {PRIMARY_NAV.map((item) => {
                  const active =
                    item.to === '/'
                      ? pathname === '/'
                      : pathname === item.to || pathname.startsWith(`${item.to}/`);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`flex min-h-[44px] items-center rounded-lg border px-3 py-2 text-xs font-medium sm:px-3.5 sm:text-sm ${
                        active
                          ? 'border-primary bg-primary-dark text-text'
                          : 'border-border bg-light-blue text-text'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>

            {archiveGroups.map((grp) => (
              <div key={grp.title}>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-text/72">
                  {grp.title}
                </p>
                <ul className="space-y-1.5">
                  {grp.items.map((item) => {
                    const active = item.to === '/#research-profiles'
                      ? pathname === '/' && hash === '#research-profiles'
                      : pathname === item.to;
                    return (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          className={`flex min-h-[42px] items-center rounded-lg border px-3.5 py-2 text-sm ${
                            active
                              ? 'border-primary bg-primary-dark font-semibold text-text'
                              : 'border-border bg-white text-text'
                          }`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
