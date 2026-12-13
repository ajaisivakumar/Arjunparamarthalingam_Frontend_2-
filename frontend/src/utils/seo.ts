import { useEffect } from 'react';

interface SEOOptions {
  title: string;
  description: string;
  path?: string;
  noindex?: boolean;
}

const SITE_ORIGIN = 'https://arjunucev.com';

function setMeta(selector: string, attribute: 'name' | 'property', value: string, content: string) {
  let element = document.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, value);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function setLink(rel: string, href: string) {
  let element = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

export function useRouteSEO({ title, description, path = '/', noindex = false }: SEOOptions) {
  useEffect(() => {
    const fullTitle = `${title} | Dr. Arjun Paramarthalingam`;
    const canonicalUrl = `${SITE_ORIGIN}${path === '/' ? '/' : path.replace(/\/+$/, '')}`;
    const ogImage = `${SITE_ORIGIN}/images/branding/dr-arjun-logo.png`;

    document.title = fullTitle;
    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[name="robots"]', 'name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
    setLink('canonical', canonicalUrl);

    setMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
    setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'Dr. Arjun Paramarthalingam');
    setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMeta('meta[property="og:image"]', 'property', 'og:image', ogImage);
    setMeta('meta[property="og:locale"]', 'property', 'og:locale', 'en_IN');

    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);

    const existingBreadcrumb = document.querySelector('[data-seo-breadcrumb]');
    if (existingBreadcrumb) existingBreadcrumb.remove();

    if (!noindex) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-breadcrumb', 'true');
      const names = path === '/' ? [] : path.split('/').filter(Boolean);
      const itemListElement = [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
        ...names.map((name, index) => {
          const urlPath = `/${names.slice(0, index + 1).join('/')}`;
          return {
            '@type': 'ListItem',
            position: index + 2,
            name: name.replace(/-/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()),
            item: `${SITE_ORIGIN}${urlPath}`,
          };
        }),
      ];
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement,
      });
      document.head.appendChild(script);
    }
  }, [title, description, path, noindex]);
}
