import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { usePortfolioData } from '../hooks/usePortfolioData';

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const { siteContent } = usePortfolioData();
  const emails = (siteContent.contact_emails || 'arjun_ucev@ymail.com, arjun@aucev.edu.in')
    .split(',')
    .map((e) => e.trim())
    .filter(Boolean);

  const [targetEmail, setTargetEmail] = useState(emails[0] || 'arjun_ucev@ymail.com');
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const formattedDraft = `To: ${targetEmail}\nFrom: ${name || '[Your Name]'} (${senderEmail || '[Your Email]'})\nSubject: ${subject || 'Academic Inquiry'}\n\n${message}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const mailtoSubject = encodeURIComponent(subject || 'Academic Correspondence');
    const mailtoBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\n\n${message}`
    );
    window.location.href = `mailto:${targetEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;
  };

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(formattedDraft);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`editorial-card bg-white/90 ${
        compact ? 'space-y-2.5 p-4 sm:p-5' : 'space-y-4 p-6 sm:p-7'
      }`}
    >
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-text/72">
          Direct Correspondence
        </p>
        <h3
          className={`mt-0.5 font-serif-editorial text-text ${
            compact ? 'text-xl sm:text-2xl' : 'text-2xl'
          }`}
        >
          Compose Academic Inquiry
        </h3>
      </div>

      <div className="space-y-1">
        <label htmlFor="target-email" className="block text-xs font-semibold text-text">
          Target Email Address
        </label>
        <select
          id="target-email"
          value={targetEmail}
          onChange={(e) => setTargetEmail(e.target.value)}
          className={`w-full rounded-lg border border-border bg-white px-3 text-sm text-text ${
            compact ? 'py-1.5' : 'py-2.5'
          }`}
        >
          {emails.map((em) => (
            <option key={em} value={em}>
              {em}
            </option>
          ))}
        </select>
      </div>

      <div className={compact ? 'grid gap-2.5 sm:grid-cols-2' : 'grid gap-4 sm:grid-cols-2'}>
        <div className="space-y-1">
          <label htmlFor="sender-name" className="block text-xs font-semibold text-text">
            Your Name
          </label>
          <input
            id="sender-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Dr. / Prof. / Scholar Name"
            className={`w-full rounded-lg border border-border bg-white px-3 text-sm text-text placeholder:text-text/55 ${
              compact ? 'py-1.5' : 'py-2.5'
            }`}
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="sender-email" className="block text-xs font-semibold text-text">
            Your Email
          </label>
          <input
            id="sender-email"
            type="email"
            required
            value={senderEmail}
            onChange={(e) => setSenderEmail(e.target.value)}
            placeholder="name@institution.edu"
            className={`w-full rounded-lg border border-border bg-white px-3 text-sm text-text placeholder:text-text/55 ${
              compact ? 'py-1.5' : 'py-2.5'
            }`}
          />
        </div>
      </div>

      <div className="space-y-1">
        <label htmlFor="inquiry-subject" className="block text-xs font-semibold text-text">
          Subject
        </label>
        <input
          id="inquiry-subject"
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Research Collaboration / Ph.D. Supervision / Invited Talk"
          className={`w-full rounded-lg border border-border bg-white px-3 text-sm text-text placeholder:text-text/55 ${
            compact ? 'py-1.5' : 'py-2.5'
          }`}
        />
      </div>

      <div className="space-y-1">
        <label htmlFor="inquiry-message" className="block text-xs font-semibold text-text">
          Message
        </label>
        <textarea
          id="inquiry-message"
          required
          rows={compact ? 2 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your academic message..."
          className={`w-full rounded-lg border border-border bg-white px-3 text-sm text-text placeholder:text-text/55 ${
            compact ? 'py-1.5' : 'py-2.5'
          }`}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-0.5">
        <button
          type="submit"
          className={`inline-flex items-center gap-2 rounded-full bg-primary-dark px-5 font-semibold text-text transition hover:opacity-90 ${
            compact ? 'min-h-[38px] py-2 text-xs sm:text-sm' : 'min-h-[44px] py-2.5 text-sm'
          }`}
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          <span>Open in Email Client</span>
        </button>

        <button
          type="button"
          onClick={handleCopyDraft}
          className={`inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 font-semibold text-text transition hover:bg-primary-hover/20 ${
            compact ? 'min-h-[38px] py-2 text-xs sm:text-sm' : 'min-h-[44px] py-2.5 text-sm'
          }`}
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          <span>{copied ? 'Draft Copied' : 'Copy Message Draft'}</span>
        </button>
      </div>
    </form>
  );
}
