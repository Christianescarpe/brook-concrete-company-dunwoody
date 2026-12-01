import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getPageBySlug, LOCATIONS_LIST } from '@/data/siteData';
import { getImageForSlug } from '@/data/imageMap';
import LocationPageTemplate from '@/components/LocationPageTemplate';
import { JsonLd, extractFaqsFromHtml, buildWebPageSchema, buildFaqSchema } from '@/components/StructuredData';

interface LocationPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return LOCATIONS_LIST.map((loc) => ({
    slug: loc.urlSlug.replace('/service-areas/', '').replace(/\/$/, ''),
  }));
}

export function generateMetadata({ params }: LocationPageProps): Metadata {
  const slug = `/service-areas/${params.slug}/`;
  const page = getPageBySlug(slug);

  if (!page) {
    return { title: 'Service Area Not Found' };
  }

  const canonicalUrl = `https://www.concretecontractordunwoody.site/service-areas/${params.slug}/`;

  return {
    title: page.seoTitle,
    description: page.metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: page.seoTitle,
      description: page.metaDescription,
      url: canonicalUrl,
      type: 'website',
      images: [{ url: getImageForSlug(slug) }],
    },
  };
}

export default function LocationPage({ params }: LocationPageProps) {
  const slug = `/service-areas/${params.slug}/`;
  const page = getPageBySlug(slug);

  if (!page) {
    notFound();
  }

  const canonicalUrl = `https://www.concretecontractordunwoody.site/service-areas/${params.slug}/`;
  const heroImage = getImageForSlug(slug);
  const faqs = extractFaqsFromHtml(page.htmlContent);

  const cityLabel = page.pageTitle.replace(/^Concrete Contractor in\s+/i, '').trim();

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
      {
        '@type': 'ListItem',
        position: 3,
        name: cityLabel,
        item: canonicalUrl,
      },
    ],
  };

  const serviceAreaSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${canonicalUrl}#service`,
    name: `Concrete Contracting Services in ${cityLabel}`,
    serviceType: 'Concrete Contractor',
    description: page.metaDescription,
    url: canonicalUrl,
    provider: {
      '@id': 'https://www.concretecontractordunwoody.site/#business',
    },
    areaServed: {
      '@type': 'City',
      name: cityLabel.replace(/,\s*GA$/i, ''),
      containedInPlace: {
        '@type': 'State',
        name: 'Georgia',
      },
    },
  };

  const webPageSchema = buildWebPageSchema({
    url: canonicalUrl,
    name: page.seoTitle,
    description: page.metaDescription,
  });

  const faqSchema = buildFaqSchema(faqs);

  return (
    <>
      <JsonLd schema={[breadcrumbSchema, webPageSchema, serviceAreaSchema]} />
      {faqSchema && <JsonLd schema={faqSchema} />}
      <LocationPageTemplate
        page={page}
        heroImage={heroImage}
      />
    </>
  );
}
