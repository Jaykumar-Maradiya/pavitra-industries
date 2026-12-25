'use client';

import { useState, useMemo, useRef } from 'react';
import Link from 'next/link';
import { Search, ChevronDown, CheckCircle2, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';
import { allFaqs, faqCategories, type FAQCategory, type FAQItem } from '@/data/faq-data';

const ITEMS_PER_PAGE = 10;

function getPageNumbers(currentPage: number, totalPages: number): (number | string)[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, '...', totalPages];
  }
  if (currentPage >= totalPages - 3) {
    return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
  }
  return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
}

export function FaqAccordion() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const faqTopRef = useRef<HTMLDivElement | null>(null);

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allFaqs.filter((faq) => {
      const matchesCategory =
        selectedCategory === 'All' || faq.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        faq.question.toLowerCase().includes(q) ||
        faq.answer.toLowerCase().includes(q) ||
        faq.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const totalPages = Math.ceil(filteredFaqs.length / ITEMS_PER_PAGE);

  const paginatedFaqs = useMemo(() => {
    if (filteredFaqs.length <= ITEMS_PER_PAGE) {
      return filteredFaqs;
    }
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredFaqs.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredFaqs, currentPage]);

  const pageNumbers = useMemo(() => {
    return getPageNumbers(currentPage, totalPages);
  }, [currentPage, totalPages]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages || newPage === currentPage) return;
    setCurrentPage(newPage);
    if (typeof window !== 'undefined' && faqTopRef.current) {
      if (typeof window.scrollTo === 'function') {
        const yOffset = -80;
        const y = faqTopRef.current.getBoundingClientRect().top + (window.pageYOffset || 0) + yOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="site-container max-w-4xl" ref={faqTopRef}>
        {/* Search Bar & Category Filters */}
        <div className="mb-10 space-y-6">
          {/* Search Box */}
          <div className="relative">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search motor specifications, centrifugal force, troubleshooting..."
              aria-label="Search FAQs"
              className="w-full rounded-lg border border-neutral-300 bg-neutral-50/50 py-3.5 pl-12 pr-4 text-sm sm:text-base text-neutral-900 placeholder-neutral-400 focus:border-black focus:bg-white focus:outline-none focus:ring-1 focus:ring-black transition-all shadow-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-xs text-neutral-400 hover:text-neutral-700"
                aria-label="Clear search"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              data-testid="faq-category-btn-All"
              onClick={() => handleCategoryChange('All')}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                selectedCategory === 'All'
                  ? 'bg-[#111111] text-[#FF000F] shadow-sm'
                  : 'bg-[#FFFFFF] text-[#111111] hover:bg-[#111111]/10'
              }`}
            >
              All FAQs ({allFaqs.length})
            </button>
            {faqCategories.map((cat) => {
              const count = allFaqs.filter((f) => f.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  data-testid={`faq-category-btn-${cat}`}
                  onClick={() => handleCategoryChange(cat)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                    selectedCategory === cat
                      ? 'bg-[#111111] text-[#FF000F] shadow-sm'
                      : 'bg-[#FFFFFF] text-[#111111] hover:bg-[#111111]/10'
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          {/* Result Count Indicator */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs sm:text-sm text-neutral-500 border-b border-neutral-200 pb-3 gap-2" data-testid="faq-results-count">
            <span>
              Showing{' '}
              <strong className="text-black font-semibold">
                {filteredFaqs.length > 0 ? (currentPage - 1) * ITEMS_PER_PAGE + 1 : 0}
              </strong>
              –
              <strong className="text-black font-semibold">
                {Math.min(currentPage * ITEMS_PER_PAGE, filteredFaqs.length)}
              </strong>{' '}
              of <strong className="text-black font-semibold">{filteredFaqs.length}</strong> questions
              {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
              {searchQuery ? ` matching "${searchQuery}"` : ''}
              {totalPages > 1 ? ` (Page ${currentPage} of ${totalPages})` : ''}
            </span>
            {(selectedCategory !== 'All' || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                  setCurrentPage(1);
                }}
                className="text-xs text-[#111111] hover:text-[#FF000F] font-semibold hover:underline w-fit"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* FAQs Accordion */}
        {filteredFaqs.length > 0 ? (
          <>
            <Accordion type="multiple" className="space-y-4">
              {paginatedFaqs.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className="rounded-lg border border-neutral-200 bg-white px-5 sm:px-6 shadow-sm hover:border-neutral-300 transition-colors"
                >
                  <AccordionTrigger className="py-5 text-left text-base sm:text-lg font-bold text-neutral-900 hover:no-underline group">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 pr-4 text-left">
                      <span className="shrink-0 text-xs font-semibold uppercase tracking-wider text-[#111111] bg-[#FF000F]/50 border border-[#FF000F] px-2.5 py-0.5 rounded-full w-fit">
                        {faq.category}
                      </span>
                      <span className="group-hover:text-[#111111] group-hover:underline transition-colors">
                        {faq.question}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 pt-1 text-sm sm:text-base leading-relaxed text-neutral-600 border-t border-neutral-100 mt-1">
                    <p className="mt-2">{faq.answer}</p>

                    {/* Contextual Links */}
                    {(faq.productSlugs && faq.productSlugs.length > 0) && (
                      <div className="mt-4 flex flex-wrap items-center gap-2 pt-3 border-t border-neutral-100 text-xs">
                        <span className="font-semibold text-neutral-700">Related Products:</span>
                        {faq.productSlugs.map((slug) => (
                          <Link
                            key={slug}
                            href={`/${slug}/`}
                            className="inline-flex items-center gap-1 font-medium text-[#111111] hover:text-[#FF000F] bg-[#FFFFFF] px-2 py-0.5 rounded transition-colors"
                          >
                            <span>{slug.replace(/-/g, ' ')}</span>
                            <ArrowRight size={10} />
                          </Link>
                        ))}
                      </div>
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            {/* Pagination Controls - only rendered if questions > 10 */}
            {totalPages > 1 && (
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-neutral-200 pt-6">
                <div className="text-xs sm:text-sm text-neutral-600" data-testid="faq-page-indicator">
                  Showing page <strong className="font-semibold text-neutral-900">{currentPage}</strong> of{' '}
                  <strong className="font-semibold text-neutral-900">{totalPages}</strong>
                </div>

                <nav aria-label="FAQ pagination" className="flex items-center gap-1.5 flex-wrap justify-center">
                  <button
                    type="button"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    aria-label="Previous page"
                    data-testid="faq-pagination-prev"
                    className="inline-flex items-center gap-1 rounded-md border border-neutral-300 bg-white px-3 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronLeft size={14} />
                    <span>Previous</span>
                  </button>

                  {pageNumbers.map((p, idx) =>
                    p === '...' ? (
                      <span key={`ellipsis-${idx}`} className="px-2 text-xs text-neutral-400 select-none">
                        ...
                      </span>
                    ) : (
                      <button
                        key={`page-${p}`}
                        type="button"
                        onClick={() => handlePageChange(p as number)}
                        aria-current={currentPage === p ? 'page' : undefined}
                        aria-label={`Page ${p}`}
                        data-testid={`faq-pagination-page-${p}`}
                        className={`min-w-[36px] h-9 rounded-md text-xs font-semibold transition-colors ${
                          currentPage === p
                            ? 'bg-neutral-900 text-white shadow-xs'
                            : 'border border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-100'
                        }`}
                      >
                        {p}
                      </button>
                    )
                  )}

                  <button
                    type="button"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    aria-label="Next page"
                    data-testid="faq-pagination-next"
                    className="inline-flex items-center gap-1 rounded-md border border-neutral-300 bg-white px-3 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    <span>Next</span>
                    <ChevronRight size={14} />
                  </button>
                </nav>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16 border border-dashed border-neutral-300 rounded-lg bg-neutral-50">
            <p className="text-lg font-bold text-neutral-800">No matching questions found</p>
            <p className="mt-1 text-sm text-neutral-500">
              Try adjusting your search terms or selecting a different category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
                setCurrentPage(1);
              }}
              className="mt-4 inline-flex items-center justify-center rounded-md bg-black px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-neutral-800 transition-colors"
            >
              View All Questions
            </button>
          </div>
        )}

        {/* Bottom Quotation CTA */}
        <div className="mt-16 rounded-xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-neutral-900">
              Have a Specific Technical Question or Custom Requirement?
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-neutral-600 max-w-xl">
              Our engineering team in Ahmedabad is available to provide technical sizing, motor drawings, torque calculations, and fast quotations.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href="/contact-us/"
              className="inline-flex items-center justify-center rounded-md bg-[#111111] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] hover:bg-[#FF000F] hover:text-[#FFFFFF] transition-colors shadow-sm"
            >
              Contact Engineering
            </Link>
            <a
              href="tel:+919724925394"
              className="inline-flex items-center justify-center rounded-md border border-neutral-300 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-neutral-900 hover:bg-neutral-100 transition-colors"
            >
              Call +91 97249 25394
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
