import { ContactForm } from './ContactForm';
import { ScrollReveal } from './ScrollReveal';
import { SectionBackground } from './SectionBackground';
import { SectionHeading } from './SectionHeading';
import { usePortfolioData } from '../hooks/usePortfolioData';

interface ContactConnectSectionProps {
  indexLabel?: string;
  className?: string;
}

export function ContactConnectSection({
  indexLabel = '13',
  className = 'border-t-[4px] border-primary py-8 sm:py-10 lg:py-5',
}: ContactConnectSectionProps) {
  const { siteContent } = usePortfolioData();

  const emails = (siteContent.contact_emails || 'arjun_ucev@ymail.com, arjun@aucev.edu.in')
    .split(',')
    .map((e) => e.trim())
    .filter(Boolean);

  const phones = (siteContent.contact_phones || '9486638720, 8072609898')
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <SectionBackground images={[]} fullViewport="exact" className={className}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="fade-down">
          <SectionHeading
            index={indexLabel}
            eyebrow="Correspondence & Collaboration"
            title={siteContent.contact_section_title || 'Connect & Collaborate'}
            subtitle={siteContent.contact_section_subtitle}
            compact
          />
        </ScrollReveal>

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <ScrollReveal variant="slide-left" delayMs={80} className="flex">
            <div className="editorial-card flex w-full flex-col justify-between p-5 sm:p-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text/72">
                  Official Office &amp; Contact
                </p>
                <h3 className="font-serif-editorial text-2xl text-text">
                  {siteContent.profile_institution || 'University College of Engineering Villupuram'}
                </h3>
                <p className="text-sm leading-relaxed text-text/88">
                  {siteContent.contact_address}
                </p>

                <div className="space-y-1.5 border-t border-border pt-3 text-sm text-text">
                  <p>
                    <span className="font-semibold text-text/72">Email: </span>
                    {emails.map((email, idx) => (
                      <span key={email}>
                        {idx > 0 && ', '}
                        <a href={`mailto:${email}`} className="hover:underline">
                          {email}
                        </a>
                      </span>
                    ))}
                  </p>
                  <p>
                    <span className="font-semibold text-text/72">Phone: </span>
                    {phones.map((phone, idx) => (
                      <span key={phone}>
                        {idx > 0 && ', '}
                        <a
                          href={`tel:+91${phone.replace(/\D/g, '')}`}
                          className="hover:underline"
                        >
                          {phone}
                        </a>
                      </span>
                    ))}
                  </p>
                  <p>
                    <span className="font-semibold text-text/72">AU Faculty ID: </span>
                    {siteContent.au_faculty_id} ·{' '}
                    <span className="font-semibold text-text/72">Supervisor No: </span>
                    {siteContent.au_supervisor_no}
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="slide-right" delayMs={160}>
            <ContactForm compact />
          </ScrollReveal>
        </div>
      </div>
    </SectionBackground>
  );
}
