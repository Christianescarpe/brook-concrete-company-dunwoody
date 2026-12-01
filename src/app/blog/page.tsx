import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Phone, HardHat } from 'lucide-react';
import { BLOGS_LIST, COMPANY_INFO } from '@/data/siteData';
import { getImageForSlug } from '@/data/imageMap';
import { JsonLd, buildWebPageSchema } from '@/components/StructuredData';

export const metadata: Metadata = {
  title: 'Concrete Guides & Articles in Dunwoody, GA',
  description: 'Practical concrete guides, driveway and patio cost breakdowns, curing timelines, and slab thickness advice from Brook Concrete Company in Dunwoody, GA.',
  alternates: {
    canonical: 'https://www.concretecontractordunwoody.site/blog/',
  },
  openGraph: {
    title: 'Concrete Guides & Articles in Dunwoody, GA',
    description: 'Practical concrete guides, driveway and patio cost breakdowns, curing timelines, and slab thickness advice from Brook Concrete Company in Dunwoody, GA.',
    url: 'https://www.concretecontractordunwoody.site/blog/',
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
      name: 'Blog',
      item: 'https://www.concretecontractordunwoody.site/blog/',
    },
  ],
};

const webPageSchema = buildWebPageSchema({
  url: 'https://www.concretecontractordunwoody.site/blog/',
  name: 'Concrete Guides & Articles in Dunwoody, GA',
  description: 'Practical concrete guides, driveway and patio cost breakdowns, curing timelines, and slab thickness advice from Brook Concrete Company in Dunwoody, GA.',
});

export default function BlogHubPage() {
  return (
    <div className="bg-[#fbfcfd]">
      <JsonLd schema={[breadcrumbSchema, webPageSchema]} />
      {/* Banner with Worker Silhouette */}
      <section className="relative bg-[#222933] text-white py-14 md:py-20 border-b border-gray-800 overflow-hidden">
        <div className="absolute right-0 bottom-0 w-80 md:w-96 h-[300px] opacity-15 pointer-events-none hidden md:block z-0 text-white select-none" aria-hidden="true">
          <Image
            src="/images/footer-worker.svg"
            alt=""
            fill
            sizes="384px"
            className="object-contain object-bottom"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 text-amber-400 font-extrabold text-xs uppercase tracking-widest mb-2">
                <HardHat className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Brook Concrete Company</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase mb-4">
                Concrete Blog &amp; Knowledge Base
              </h1>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                Dunwoody, GA Concrete Articles, Cost Guides &amp; Engineering Tips
              </p>
            </div>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-400 font-medium shrink-0">
              <Link href="/" className="hover:text-amber-400 transition-colors">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="text-amber-400 font-bold">Blog</span>
            </nav>
          </div>
        </div>
      </section>

      {/* Blog Cards Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOGS_LIST.map((post) => {
            const img = getImageForSlug(post.urlSlug);
            return (
              <article
                key={post.urlSlug}
                className="bg-white rounded overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200 group flex flex-col"
              >
                <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={img}
                    alt={post.pageTitle}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>

                <div className="p-6 flex-grow flex flex-col">
                  <h2 className="text-base font-bold text-slate-900 group-hover:text-amber-600 transition-colors mb-3 leading-snug">
                    <Link href={post.urlSlug}>
                      {post.pageTitle}
                    </Link>
                  </h2>

                  <p className="text-xs text-slate-600 leading-relaxed mb-6 flex-grow line-clamp-3">
                    {post.metaDescription}
                  </p>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      href={post.urlSlug}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 group-hover:text-amber-700"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* CTA Phone Strip */}
        <div className="mt-16 bg-[#222933] text-white rounded p-8 flex flex-col md:flex-row items-center justify-between gap-6 border-t-4 border-amber-500">
          <div>
            <div className="text-xl font-black uppercase text-white mb-1">
              Brook Concrete Company
            </div>
            <p className="text-sm text-gray-300">
              {COMPANY_INFO.address}
            </p>
          </div>
          <a
            href={`tel:${COMPANY_INFO.phoneRaw}`}
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-3.5 rounded text-xs uppercase tracking-wider shrink-0 transition-colors pulse-phone"
          >
            <Phone className="w-4 h-4 fill-current" />
            <span>Call {COMPANY_INFO.phoneDisplay}</span>
          </a>
        </div>
      </section>
    </div>
  );
}
