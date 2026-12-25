'use client';

import { useState, useMemo, useRef } from 'react';
import Link from 'next/link';
import { Search, BookOpen, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { BlogCard, type BlogPostItem } from './BlogCard';
import { blogCategories } from '@/data/blog-data';

const ITEMS_PER_PAGE = 10;

export function BlogGrid({ posts }: { posts: BlogPostItem[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const gridTopRef = useRef<HTMLDivElement | null>(null);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === 'All' || post.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        (post.category && post.category.toLowerCase().includes(q))
      );
    });
  }, [posts, selectedCategory, searchQuery]);

  const totalPages = Math.ceil(filteredPosts.length / ITEMS_PER_PAGE);

  const paginatedPosts = useMemo(() => {
    if (filteredPosts.length <= ITEMS_PER_PAGE) {
      return filteredPosts;
    }
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredPosts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredPosts, currentPage]);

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
    if (typeof window !== 'undefined' && gridTopRef.current) {
      if (typeof window.scrollTo === 'function') {
        const yOffset = -80;
        const y = gridTopRef.current.getBoundingClientRect().top + (window.pageYOffset || 0) + yOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20 border-b border-neutral-200">
      <div className="site-container" ref={gridTopRef}>
        {/* Introductory Paragraph */}
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0F1E36] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#D97706] mb-3">
            <BookOpen size={13} className="text-[#D97706]" />
            <span>Industrial Knowledge Base</span>
          </div>
          <p className="text-base sm:text-lg text-neutral-700 leading-relaxed">
            Welcome to the Pavitra Industries Technical Journal. Browse authoritative guides, calculation methods, maintenance standards, and engineering insights on Three Phase Induction Motors, Unbalance Vibratory Motors, Brake Motors, and custom industrial drives manufactured in Ahmedabad, India.
          </p>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="mb-10 space-y-5">
          {/* Search Box */}
          <div className="relative max-w-lg">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search articles by keyword, motor type, or application..."
              aria-label="Search articles"
              className="w-full rounded-lg border border-neutral-300 bg-neutral-50/50 py-3 pl-10 pr-4 text-xs sm:text-sm text-neutral-900 placeholder-neutral-400 focus:border-black focus:bg-white focus:outline-none focus:ring-1 focus:ring-black transition-all shadow-xs"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-xs text-neutral-400 hover:text-neutral-700"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleCategoryChange('All')}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                selectedCategory === 'All'
                  ? 'bg-[#0F1E36] text-[#D97706] shadow-xs'
                  : 'bg-[#F8F9FA] text-[#0F1E36] hover:bg-[#0F1E36]/10'
              }`}
            >
              All Articles ({posts.length})
            </button>
            {blogCategories.map((cat) => {
              const count = posts.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    selectedCategory === cat
                      ? 'bg-[#0F1E36] text-[#D97706] shadow-xs'
                      : 'bg-[#F8F9FA] text-[#0F1E36] hover:bg-[#0F1E36]/10'
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          {/* Results count & page indicator */}
          <div className="flex items-center justify-between text-xs text-neutral-500 pt-1" data-testid="blog-results-count">
            <span>
              Showing{' '}
              <strong className="text-black font-semibold">
                {filteredPosts.length > 0 ? (currentPage - 1) * ITEMS_PER_PAGE + 1 : 0}
              </strong>
              –
              <strong className="text-black font-semibold">
                {Math.min(currentPage * ITEMS_PER_PAGE, filteredPosts.length)}
              </strong>{' '}
              of <strong className="text-black font-semibold">{filteredPosts.length}</strong> articles
              {totalPages > 1 ? ` (Page ${currentPage} of ${totalPages})` : ''}
            </span>
          </div>
        </div>

        {/* 3-Column Blog Cards Grid */}
        {filteredPosts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {paginatedPosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>

            {/* Pagination Controls - only rendered if filtered articles > 10 */}
            {totalPages > 1 && (
              <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-neutral-200 pt-6">
                <div className="text-xs sm:text-sm text-neutral-600" data-testid="blog-page-indicator">
                  Showing page <strong className="font-semibold text-neutral-900">{currentPage}</strong> of{' '}
                  <strong className="font-semibold text-neutral-900">{totalPages}</strong>
                </div>

                <nav aria-label="Blog articles pagination" className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    aria-label="Previous page"
                    data-testid="blog-pagination-prev"
                    className="inline-flex items-center gap-1 rounded-md border border-neutral-300 bg-white px-3 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronLeft size={14} />
                    <span>Previous</span>
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      type="button"
                      onClick={() => handlePageChange(page)}
                      aria-current={currentPage === page ? 'page' : undefined}
                      aria-label={`Page ${page}`}
                      data-testid={`blog-pagination-page-${page}`}
                      className={`min-w-[36px] h-9 rounded-md text-xs font-semibold transition-colors ${
                        currentPage === page
                          ? 'bg-[#0F1E36] text-[#D97706] shadow-xs'
                          : 'border border-[#0F1E36]/20 bg-white text-[#0F1E36] hover:bg-[#F8F9FA]'
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    aria-label="Next page"
                    data-testid="blog-pagination-next"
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
            <p className="text-base font-bold text-neutral-800">No articles found</p>
            <p className="mt-1 text-xs sm:text-sm text-neutral-500">
              Try adjusting your search query or selecting a different category.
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
              Reset Filters
            </button>
          </div>
        )}

        {/* Bottom Technical Consultation Banner */}
        <div className="mt-16 rounded-xl border border-[#0F1E36]/15 bg-[#F8F9FA] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-lg font-bold text-[#0F1E36]">
              Need Engineering Consultation or Custom Motor Sizing?
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[#0F1E36]/75 max-w-xl">
              Our factory engineers assist OEMs and plant managers across India with centrifugal force sizing, VFD duty specifications, and custom mounting drawings.
            </p>
          </div>
          <div className="flex shrink-0 gap-3">
            <Link
              href="/contact-us/"
              className="inline-flex items-center justify-center rounded-md bg-[#0F1E36] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#D97706] hover:bg-[#D97706] hover:text-[#0F1E36] transition-colors shadow-xs"
            >
              Get in Touch
            </Link>
            <Link
              href="/faqs/"
              className="inline-flex items-center justify-center rounded-md border border-[#0F1E36]/25 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0F1E36] hover:bg-[#0F1E36] hover:text-[#F8F9FA] transition-colors"
            >
              Browse FAQs
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
