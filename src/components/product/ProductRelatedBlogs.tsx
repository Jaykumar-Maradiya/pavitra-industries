'use client';

import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { getBlogsForProduct, type BlogPost } from '@/data/blog-data';
import { img } from '@/data/site-data';

export function ProductRelatedBlogs({
  productSlug,
  productTitle,
}: {
  productSlug: string;
  productTitle: string;
}) {
  const blogs: BlogPost[] = getBlogsForProduct(productSlug);

  if (!blogs || blogs.length === 0) return null;

  return (
    <section
      id="product-related-blogs"
      className="border-t border-[#0F1E36]/15 bg-white py-14 sm:py-18 lg:py-20"
      aria-labelledby="product-related-blogs-heading"
    >
      <div className="site-container">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-[#0F1E36]/15 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0F1E36] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#D97706] mb-2">
              <BookOpen size={13} className="text-[#D97706]" />
              <span>Engineering Guides & Resources</span>
            </div>
            <h2
              id="product-related-blogs-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0F1E36]"
            >
              Related Technical Articles
            </h2>
            <p className="mt-1 text-sm text-[#0F1E36]/70">
              Deep-dive engineering articles, sizing guides, and technical insights related to {productTitle}.
            </p>
          </div>

          <Link
            href="/blog/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#0F1E36] hover:underline transition-colors shrink-0"
          >
            <span>View All Articles</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* 5 Related Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {blogs.map((blog, idx) => {
            const blogUrl = blog.isLegacy ? `/${blog.slug}/` : `/blog/${blog.slug}/`;
            return (
              <article
                key={blog.slug}
                className={`group flex flex-col justify-between rounded-lg border border-[#0F1E36]/15 bg-[#F8F9FA] shadow-xs hover:shadow-xl hover:border-[#0F1E36] transition-all duration-300 overflow-hidden ${
                  idx === 4 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  {/* Article Thumbnail */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-white border-b border-[#0F1E36]/10">
                    <Link href={blogUrl} className="block h-full w-full">
                      <img
                        src={img(blog.image)}
                        alt={blog.title}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </Link>
                    <span className="absolute top-3 left-3 bg-[#0F1E36]/90 backdrop-blur-xs text-[#D97706] text-[11px] font-semibold px-2.5 py-1 rounded-sm uppercase tracking-wider">
                      {blog.category}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 sm:p-6">
                    <div className="flex items-center gap-3 text-xs text-[#0F1E36]/60 mb-2 font-medium">
                      <span>{blog.publishedAt}</span>
                      <span>•</span>
                      <span>{blog.readTime}</span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-[#0F1E36] group-hover:text-[#0F1E36]/80 transition-colors line-clamp-2 leading-snug">
                      <Link href={blogUrl} className="hover:underline">
                        {blog.title}
                      </Link>
                    </h3>

                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-neutral-600 line-clamp-3">
                      {blog.excerpt}
                    </p>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0">
                  <Link
                    href={blogUrl}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0F1E36] group-hover:text-[#D97706] transition-colors"
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
