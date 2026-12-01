import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPageBySlug } from '@/data/siteData';
import { getImageForSlug } from '@/data/imageMap';
import LocationPageTemplate from '@/components/LocationPageTemplate';
import { JsonLd, extractFaqsFromHtml, buildWebPageSchema, buildFaqSchema } from '@/components/StructuredData';

export const metadata: Metadata = {
  title: 'Concrete Contractor Service Areas',
  description: 'Brook Concrete Company serves Dunwoody, Sandy Springs, Brookhaven, Chamblee, Doraville, Peachtree Corners, Norcross, Roswell, and Johns Creek, GA.',
  alternates: {
    canonical: 'https://www.concretecontractordunwoody.site/service-areas/',
  },
  openGraph: {
    title: 'Concrete Contractor Service Areas',
    description: 'Brook Concrete Company serves Dunwoody, Sandy Springs, Brookhaven, Chamblee, Doraville, Peachtree Corners, Norcross, Roswell, and Johns Creek, GA.',
    url: 'https://www.concretecontractordunwoody.site/service-areas/',
    type: 'website',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://www.concretecontractordunwoody.site/',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Service Areas',
      item: 'https://www.concretecontractordunwoody.site/service-areas/',
    },
  ],
};

export default function ServiceAreasHubPage() {
  const page = getPageBySlug('/service-areas/');

  if (!page) {
    notFound();
  }

  const heroImage = getImageForSlug('/service-areas/');
  const faqs = extractFaqsFromHtml(page.htmlContent);
  const faqSchema = buildFaqSchema(faqs);
  const webPageSchema = buildWebPageSchema({
    url: 'https://www.concretecontractordunwoody.site/service-areas/',
    name: 'Concrete Contractor Service Areas',
    description: 'Brook Concrete Company serves Dunwoody, Sandy Springs, Brookhaven, Chamblee, Doraville, Peachtree Corners, Norcross, Roswell, and Johns Creek, GA.',
  });

  return (
    <>
      <JsonLd schema={[breadcrumbSchema, webPageSchema]} />
      {faqSchema && <JsonLd schema={faqSchema} />}
      <LocationPageTemplate
        page={page}
        heroImage={heroImage}
      />
    </>
  );
}
