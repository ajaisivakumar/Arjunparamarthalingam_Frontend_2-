import { ContactConnectSection } from '../components/ContactConnectSection';
import { useRouteSEO } from '../utils/seo';

export function ContactPage() {
  useRouteSEO({
    title: 'Contact & Correspondence',
    description: 'Official institutional address, email addresses, and phone contact for Dr. P. Arjun.',
    path: '/contact',
  });

  return <ContactConnectSection indexLabel="16" className="pt-4 pb-8 sm:py-6" />;
}
