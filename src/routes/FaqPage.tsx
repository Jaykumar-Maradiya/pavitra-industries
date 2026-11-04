'use client';

import { Seo } from '@/components/Seo';
import { Shell } from '@/components/Shell';
import { FaqHero, FaqAccordion } from '@/components/faq';
import { allFaqs } from '@/data/faq-data';
import { getAbsoluteUrl } from '@/config/site';

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: allFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: getAbsoluteUrl('/'),
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'FAQs',
      item: getAbsoluteUrl('/faqs/'),
    },
  ],
};

export function FaqPage() {
  return (
    <>
      <Seo
        title="Frequently Asked Questions (FAQs) | Electric & Vibratory Motors"
        description="Find comprehensive technical answers regarding industrial electric motors, unbalance vibratory motors, cooling tower motors, brake motors, selection, and maintenance from Pavitra Industries, Ahmedabad."
        canonicalPath="/faqs/"
        jsonLd={faqSchema}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Shell>
        <main id="content">
          <FaqHero />
          <FaqAccordion />
        </main>
      </Shell>
    </>
  );
}
