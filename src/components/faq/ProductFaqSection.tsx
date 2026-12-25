'use client';

import { useMemo } from 'react';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';
import { getFaqsForProduct, type FAQItem } from '@/data/faq-data';
import Link from 'next/link';
import { ArrowRight, HelpCircle } from 'lucide-react';

export function ProductFaqSection({
  productSlug,
  productTitle,
}: {
  productSlug: string;
  productTitle: string;
}) {
  const faqs: FAQItem[] = useMemo(
    () => getFaqsForProduct(productSlug),
    [productSlug]
  );

  // Structured Data for Visible Product FAQs
  const faqPageSchema = useMemo(
    () => ({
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
    }),
    [faqs]
  );

  if (!faqs || faqs.length === 0) return null;

  return (
    <section
      id="product-faqs"
      className="border-t border-[#111111]/15 bg-[#FFFFFF] py-14 sm:py-18 lg:py-20"
      aria-labelledby="product-faqs-heading"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
      />

      <div className="site-container max-w-4xl">
        {/* Section Heading */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#FF000F] mb-2">
            <HelpCircle size={13} className="text-[#FF000F]" />
            <span>Product FAQs</span>
          </div>
          <h2
            id="product-faqs-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#111111]"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#111111]/75 max-w-xl mx-auto">
            Technical specifications, application guidance, and operating information for Pavitra {productTitle}.
          </p>
        </div>

        {/* 5 Product-Specific FAQs in Accessible Accordion */}
        <Accordion type="single" collapsible defaultValue={faqs[0]?.id} className="space-y-3.5">
          {faqs.map((faq, idx) => (
            <AccordionItem
              key={faq.id}
              value={faq.id}
              className="rounded-lg border border-[#111111]/15 bg-white px-5 sm:px-6 shadow-xs hover:border-[#111111]/40 transition-colors"
            >
              <AccordionTrigger className="py-4 sm:py-5 text-left text-base sm:text-lg font-bold text-[#111111] hover:no-underline group">
                <div className="flex items-start gap-3 pr-4 text-left">
                  <span className="shrink-0 mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#111111] text-xs font-extrabold text-[#FF000F]">
                    {idx + 1}
                  </span>
                  <span className="group-hover:text-[#111111]/80 transition-colors leading-snug">
                    {faq.question}
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-5 pt-1 text-sm sm:text-base leading-relaxed text-[#111111]/80 border-t border-[#111111]/10 mt-1 pl-9">
                <p>{faq.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Link to Central FAQ Hub */}
        <div className="mt-8 text-center">
          <Link
            href="/faqs/"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#111111] hover:underline transition-colors"
          >
            <span>View All Industrial Motor FAQs</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
