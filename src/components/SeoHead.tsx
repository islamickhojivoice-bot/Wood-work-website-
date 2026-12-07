import { useEffect } from 'react';
import { BUSINESS } from '../data/business';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FaqSchemaItem {
  question: string;
  answer: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  serviceName?: string;
  breadcrumbs?: BreadcrumbItem[];
  faqs?: FaqSchemaItem[];
  ogImage?: string;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  canonicalPath,
  serviceName,
  breadcrumbs,
  faqs,
  ogImage,
}: SeoHeadProps) {
  useEffect(() => {
    const origin =
      typeof window !== 'undefined' && window.location.origin.startsWith('http')
        ? window.location.origin
        : BUSINESS.siteUrl;
    const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
    const canonicalUrl = `${origin}${normalizedPath}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', BUSINESS.name);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    if (ogImage) {
      const absoluteImg = ogImage.startsWith('http') ? ogImage : `${origin}${ogImage}`;
      upsertMeta('property', 'og:image', absoluteImg);
      upsertMeta('name', 'twitter:image', absoluteImg);
    }

    let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // Optional Google Search Console verification via env var
    const gscToken = import.meta.env.VITE_GSC_VERIFICATION;
    if (gscToken) {
      upsertMeta('name', 'google-site-verification', gscToken);
    }

    // Optional Google Analytics 4 injection only when configured
    const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID;
    if (gaId && !document.getElementById('pw-ga-script')) {
      const script = document.createElement('script');
      script.id = 'pw-ga-script';
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
      document.head.appendChild(script);

      const inline = document.createElement('script');
      inline.id = 'pw-ga-inline';
      inline.textContent = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`;
      document.head.appendChild(inline);
    }

    // Dynamic JSON-LD structured data
    const schemas: Record<string, unknown>[] = [
      {
        '@context': 'https://schema.org',
        '@type': 'HomeAndConstructionBusiness',
        name: BUSINESS.name,
        description: BUSINESS.tagline,
        email: BUSINESS.email,
        telephone: '+92-320-9839180',
        url: origin,
        areaServed: BUSINESS.primaryAreas.map((city) => ({
          '@type': 'City',
          name: city,
        })),
      },
    ];

    if (serviceName) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: serviceName,
        description,
        serviceType: serviceName,
        provider: {
          '@type': 'HomeAndConstructionBusiness',
          name: BUSINESS.name,
          telephone: '+92-320-9839180',
          email: BUSINESS.email,
        },
        areaServed: BUSINESS.primaryAreas.map((city) => ({
          '@type': 'City',
          name: city,
        })),
        url: canonicalUrl,
      });
    }

    if (breadcrumbs && breadcrumbs.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
          item: `${origin}${crumb.path}`,
        })),
      });
    }

    if (faqs && faqs.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    const existingJsonLd = document.getElementById('pw-dynamic-jsonld');
    if (existingJsonLd) {
      existingJsonLd.remove();
    }
    const ldScript = document.createElement('script');
    ldScript.id = 'pw-dynamic-jsonld';
    ldScript.type = 'application/ld+json';
    ldScript.textContent = JSON.stringify(schemas);
    document.head.appendChild(ldScript);
  }, [title, description, canonicalPath, serviceName, breadcrumbs, faqs, ogImage]);

  return null;
}
