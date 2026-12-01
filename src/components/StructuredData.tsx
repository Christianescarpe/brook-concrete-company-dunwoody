import React from 'react';

export function extractFaqsFromHtml(html: string): Array<{ question: string; answer: string }> {
  if (!html) return [];
  const faqMatch = html.match(/<h2[^>]*>(?:Frequently Asked Questions|FAQ)[^<]*<\/h2>([\s\S]*?)(?:<h2|$)/i);
  if (!faqMatch) return [];
  const faqSection = faqMatch[1];
  const items: Array<{ question: string; answer: string }> = [];
  const qRegex = /<h3[^>]*>(.*?)<\/h3>\s*<p[^>]*>([\s\S]*?)<\/p>/gi;
  let m;
  while ((m = qRegex.exec(faqSection)) !== null) {
    const q = m[1].replace(/<[^>]+>/g, '').trim();
    const a = m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    if (q && a) {
      items.push({ question: q, answer: a });
    }
  }
  return items;
}

export function buildWebPageSchema({
  url,
  name,
  description,
}: {
  url: string;
  name: string;
  description: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: 'en-US',
    isPartOf: {
      '@id': 'https://www.concretecontractordunwoody.site/#website',
    },
    about: {
      '@id': 'https://www.concretecontractordunwoody.site/#business',
    },
  };
}

export function buildFaqSchema(faqs: Array<{ question: string; answer: string }>) {
  if (!faqs || faqs.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };
}

export function JsonLd({ schema }: { schema: Record<string, any> | Array<Record<string, any>> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://www.concretecontractordunwoody.site/#organization',
  name: 'Brook Concrete Company',
  url: 'https://www.concretecontractordunwoody.site/',
  telephone: '+1-770-764-2908',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '1936 Cotillion Dr',
    addressLocality: 'Dunwoody',
    addressRegion: 'GA',
    postalCode: '30338',
    addressCountry: 'US',
  },
};

export const BASE_BUSINESS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'GeneralContractor', 'HomeAndConstructionBusiness'],
  '@id': 'https://www.concretecontractordunwoody.site/#business',
  name: 'Brook Concrete Company',
  legalName: 'Brook Concrete Company',
  url: 'https://www.concretecontractordunwoody.site/',
  telephone: '+1-770-764-2908',
  priceRange: '$$',
  image: 'https://www.concretecontractordunwoody.site/images/hero-1.webp',
  parentOrganization: {
    '@id': 'https://www.concretecontractordunwoody.site/#organization',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: '1936 Cotillion Dr',
    addressLocality: 'Dunwoody',
    addressRegion: 'GA',
    postalCode: '30338',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 33.9220096,
    longitude: -84.3081191,
  },
  areaServed: [
    { '@type': 'City', name: 'Dunwoody', containedInPlace: { '@type': 'State', name: 'Georgia' } },
    { '@type': 'City', name: 'Sandy Springs', containedInPlace: { '@type': 'State', name: 'Georgia' } },
    { '@type': 'City', name: 'Brookhaven', containedInPlace: { '@type': 'State', name: 'Georgia' } },
    { '@type': 'City', name: 'Chamblee', containedInPlace: { '@type': 'State', name: 'Georgia' } },
    { '@type': 'City', name: 'Doraville', containedInPlace: { '@type': 'State', name: 'Georgia' } },
    { '@type': 'City', name: 'Peachtree Corners', containedInPlace: { '@type': 'State', name: 'Georgia' } },
    { '@type': 'City', name: 'Norcross', containedInPlace: { '@type': 'State', name: 'Georgia' } },
    { '@type': 'City', name: 'Roswell', containedInPlace: { '@type': 'State', name: 'Georgia' } },
    { '@type': 'City', name: 'Johns Creek', containedInPlace: { '@type': 'State', name: 'Georgia' } },
  ],
};

export const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://www.concretecontractordunwoody.site/#website',
  url: 'https://www.concretecontractordunwoody.site/',
  name: 'Brook Concrete Company',
  inLanguage: 'en-US',
  publisher: {
    '@id': 'https://www.concretecontractordunwoody.site/#business',
  },
};
