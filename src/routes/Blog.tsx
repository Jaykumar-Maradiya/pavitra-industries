'use client';

import { Seo } from '@/components/Seo';
import { Shell } from '@/components/Shell';
import { BlogHero, BlogGrid, type BlogPostItem } from '@/components/blog';
import { allBlogPosts } from '@/data/blog-data';
import { SITE_NAME, getAbsoluteUrl } from '@/config/site';

const posts: BlogPostItem[] = allBlogPosts.map((post, idx) => ({
  slug: post.isLegacy ? `/${post.slug}/` : `/blog/${post.slug}/`,
  title: post.title,
  excerpt: post.excerpt,
  image: post.image,
  category: post.category,
  publishedAt: post.publishedAt,
  readTime: post.readTime,
  index: idx,
}));

const blogListSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: `Technical Blog & Engineering Insights | ${SITE_NAME}`,
  description:
    'Engineering guides, calculations, and industry insights on vibratory motors, induction motors, and industrial applications from Pavitra Industries Ahmedabad.',
  url: getAbsoluteUrl('/blog/'),
  hasPart: posts.map((post) => ({
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    url: getAbsoluteUrl(post.slug),
  })),
};

export function Blog() {
  return (
    <>
      <Seo
        title="Technical Blog & Engineering Insights | Electric & Vibratory Motors"
        description="Explore technical articles and engineering guides from Pavitra Industries on unbalance vibratory motors, three-phase induction motors, brake motors, and industrial selection."
        canonicalPath="/blog/"
        jsonLd={blogListSchema}
      />
      <Shell>
        <main id="content">
          {/* Blog Hero Banner */}
          <BlogHero />

          {/* All Published Articles with Search & Category Filters */}
          <BlogGrid posts={posts} />
        </main>
      </Shell>
    </>
  );
}
