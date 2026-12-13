import { ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { hideFailedImage, showLoadedImage } from '../utils/imageFallback';

export function Footer() {
  const { siteContent, records, counts } = usePortfolioData();

  const name = siteContent.profile_name || 'Dr. P. ARJUN';
  const designation = siteContent.profile_designation || 'Assistant Professor (Sl. Gr.)';
  const department = siteContent.profile_department || 'Department of Computer Science and Engineering';
  const tagline =
    siteContent.footer_tagline ||
    'University College of Engineering Villupuram (A constituent college of Anna University Chennai), Villupuram – 605 103, Tamil Nadu, India.';
  const copyrightText = (siteContent.footer_copyright || 'Dr. Arjun Paramarthalingam')
    .replace(/All factual data sourced from official biodata dossier\.?/i, '')
    .trim()
    .replace(/\.$/, '');
  const auId = siteContent.au_faculty_id || '924007';
  const supNo = siteContent.au_supervisor_no || '3740010';
  const emails = (siteContent.contact_emails || 'arjun_ucev@ymail.com, arjun@aucev.edu.in')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const topProfiles = records.research_profiles.slice(0, 5);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-auto border-t-[4px] border-accent bg-text pt-10 pb-5 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 space-y-4 md:col-span-2">
            <div className="flex items-center gap-3.5">
              <picture className="shrink-0">
                <source srcSet="/images/branding/anna-university-emblem.webp" type="image/webp" />
                <img
                  src="/images/branding/anna-university-emblem.png"
                  alt="Anna University Emblem"
                  width={161}
                  height={165}
                  loading="lazy"
                  onError={(event) => hideFailedImage(event.currentTarget)}
                  onLoad={(event) => showLoadedImage(event.currentTarget)}
                  className="h-12 w-12 shrink-0 rounded-lg border border-white/20 bg-white object-contain p-1"
                />
              </picture>
              <div className="min-w-0">
                <p className="font-serif-editorial text-2xl text-white">{name}</p>
                <p className="text-sm text-white/75">
                  {designation}, {department}
                </p>
              </div>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-white/75">{tagline}</p>
            <div className="text-xs font-medium text-white/75">
              AU Faculty ID: {auId} · AU Supervisor Recognition No: {supNo}
            </div>
          </div>

          <div className="space-y-2.5 text-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Archive Sections
            </p>
            <ul className="space-y-1.5 text-white/80">
              <li>
                <Link to="/about" className="text-primary hover:text-accent">
                  About &amp; Subjects ({counts.subjects})
                </Link>
              </li>
              <li>
                <Link to="/education" className="text-primary hover:text-accent">
                  Academic Qualifications ({counts.qualifications})
                </Link>
              </li>
              <li>
                <Link to="/experience" className="text-primary hover:text-accent">
                  Experience ({counts.experience})
                </Link>
              </li>
              <li>
                <Link to="/publications" className="text-primary hover:text-accent">
                  Publications ({counts.publicationsTotal})
                </Link>
              </li>
              <li>
                <Link to="/achievements" className="text-primary hover:text-accent">
                  Achievements ({counts.achievements})
                </Link>
              </li>
              <li>
                <Link to="/workshops" className="text-primary hover:text-accent">
                  FDPs &amp; Workshops ({counts.workshopsAttended + counts.workshopsOrganized})
                </Link>
              </li>
              <li>
                <Link to="/responsibilities" className="text-primary hover:text-accent">
                  Responsibilities ({counts.responsibilities})
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 text-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Research &amp; Contact
            </p>
            <ul className="space-y-1.5 text-white/80">
              {topProfiles.map((p) => (
                <li key={p.id}>
                  <a
                    href={p.data.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-accent"
                  >
                    {p.data.organization}
                  </a>
                </li>
              ))}
              {emails.map((email) => (
                <li key={email} className="pt-1">
                  <a href={`mailto:${email}`} className="break-all font-medium text-primary hover:text-accent hover:underline sm:break-normal">
                    {email}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-3 border-t border-white/20 pt-4">
          <p className="text-xs text-white/70">
            © {new Date().getFullYear()} {copyrightText}
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-primary transition hover:text-accent"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>(top)</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
