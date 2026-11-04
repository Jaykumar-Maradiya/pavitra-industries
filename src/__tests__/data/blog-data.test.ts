import { describe, it, expect } from 'vitest';
import {
  allBlogPosts,
  blogCategories,
  findBlogPost,
  getBlogsByCategory,
  getBlogsForProduct,
  getRelatedBlogsForPost,
  searchBlogPosts,
  productToBlogSlugsMap,
} from '@/data/blog-data';
import { products } from '@/data/site-data';

describe('data/blog-data', () => {
  it('contains at least 15 comprehensive technical articles', () => {
    expect(allBlogPosts.length).toBeGreaterThanOrEqual(15);
  });

  it('all blog posts have required metadata, content blocks, and table of contents', () => {
    allBlogPosts.forEach((post) => {
      expect(post.slug).toBeTruthy();
      expect(post.title).toBeTruthy();
      expect(post.metaTitle).toBeTruthy();
      expect(post.metaDescription).toBeTruthy();
      expect(post.excerpt).toBeTruthy();
      expect(blogCategories).toContain(post.category);
      expect(post.publishedAt).toBeTruthy();
      expect(post.readTime).toBeTruthy();
      expect(post.author).toBeTruthy();
      expect(post.image).toBeTruthy();
      expect(Array.isArray(post.blocks)).toBe(true);
      expect(post.blocks.length).toBeGreaterThan(0);
      expect(Array.isArray(post.tableOfContents)).toBe(true);
      expect(post.tableOfContents.length).toBeGreaterThan(0);
    });
  });

  it('contains articles across all 4 mandatory categories', () => {
    const categoriesInPosts = new Set(allBlogPosts.map((p) => p.category));
    expect(categoriesInPosts.has('Electric Motor Knowledge')).toBe(true);
    expect(categoriesInPosts.has('Vibratory Motor Knowledge')).toBe(true);
    expect(categoriesInPosts.has('Industrial Applications')).toBe(true);
    expect(categoriesInPosts.has('Buying & Technical Guides')).toBe(true);
  });

  it('every non-legacy article has exactly 5 mapped FAQs', () => {
    const newArticles = allBlogPosts.filter((p) => !p.isLegacy);
    newArticles.forEach((article) => {
      expect(article.faqIds).toBeDefined();
      expect(article.faqIds.length).toBe(5);
    });
  });

  it('every product in the products catalog has exactly 5 related blogs', () => {
    products.forEach((product) => {
      const related = getBlogsForProduct(product.slug);
      expect(related.length).toBe(5);
      related.forEach((blog) => {
        expect(blog.title).toBeTruthy();
        expect(blog.slug).toBeTruthy();
        expect(blog.image).toBeTruthy();
      });
    });
  });

  it('findBlogPost locates articles by slug', () => {
    const post = findBlogPost('complete-guide-to-industrial-electric-motors');
    expect(post).toBeDefined();
    expect(post?.title).toContain('Complete Guide to Industrial Electric Motors');
  });

  it('getRelatedBlogsForPost returns 5 distinct articles', () => {
    const post = allBlogPosts[0];
    const related = getRelatedBlogsForPost(post);
    expect(related.length).toBe(5);
    related.forEach((r) => {
      expect(r.slug).not.toBe(post.slug);
    });
  });

  it('searchBlogPosts filters accurately by query string', () => {
    const results = searchBlogPosts('vibrating screens');
    expect(results.length).toBeGreaterThan(0);
    results.forEach((r) => {
      const combined = `${r.title} ${r.excerpt} ${r.category}`.toLowerCase();
      expect(combined).toContain('vibrating screens');
    });
  });
});
