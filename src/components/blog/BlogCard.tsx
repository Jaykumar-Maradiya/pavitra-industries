'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Calendar, Clock, Tag } from 'lucide-react';
import { img } from '@/data/site-data';

export type BlogPostItem = {
  slug: string;
  title: string;
  excerpt: string;
  image?: string;
  index: number;
  category?: string;
  publishedAt?: string;
  readTime?: string;
};

export function BlogCard({ post }: { post: BlogPostItem }) {
  return (
    <motion.article
      className="group flex flex-col justify-between rounded-lg border border-[#0F1E36]/15 bg-white shadow-xs hover:shadow-xl hover:border-[#0F1E36] transition-all duration-300 overflow-hidden"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.45,
        delay: Math.min(post.index * 0.05, 0.3),
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -5, transition: { duration: 0.25 } }}
    >
      <div>
        {/* Featured Image Container */}
        {post.image ? (
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100 border-b border-neutral-200">
            <Link href={post.slug} className="block h-full w-full">
              <img
                src={img(post.image)}
                alt={post.title}
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </Link>
            {post.category && (
              <span className="absolute top-3 left-3 bg-[#0F1E36]/90 backdrop-blur-xs text-[#D97706] text-[10.5px] font-bold px-2.5 py-0.5 rounded-sm uppercase tracking-wider">
                {post.category}
              </span>
            )}
          </div>
        ) : (
          <div className="relative aspect-[16/10] w-full flex items-center justify-center bg-[#0F1E36] border-b border-[#0F1E36] text-[#F8F9FA] p-6">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D97706] text-[#0F1E36] mb-2 group-hover:scale-110 transition-transform">
                <BookOpen size={24} />
              </div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#D97706] font-semibold">
                Pavitra Journal • 0{post.index + 1}
              </span>
            </div>
          </div>
        )}

        {/* Card Body */}
        <div className="p-5 sm:p-6">
          {(post.publishedAt || post.readTime) && (
            <div className="flex items-center gap-2.5 text-xs text-neutral-500 mb-2 font-medium">
              {post.publishedAt && (
                <span className="inline-flex items-center gap-1">
                  <Calendar size={12} /> {post.publishedAt}
                </span>
              )}
              {post.publishedAt && post.readTime && <span>•</span>}
              {post.readTime && (
                <span className="inline-flex items-center gap-1">
                  <Clock size={12} /> {post.readTime}
                </span>
              )}
            </div>
          )}

          <h2 className="text-base sm:text-lg font-bold text-[#0F1E36] leading-snug group-hover:text-[#0F1E36]/80 transition-colors line-clamp-2">
            <Link href={post.slug} className="hover:underline">
              {post.title}
            </Link>
          </h2>

          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#0F1E36]/70 line-clamp-3">
            {post.excerpt}
          </p>
        </div>
      </div>

      {/* Card Footer / Action */}
      <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0">
        <Link
          href={post.slug}
          data-testid={`link-blog-post-${post.index}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0F1E36] group-hover:underline transition-colors"
        >
          <span>Read Full Article</span>
          <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.article>
  );
}
