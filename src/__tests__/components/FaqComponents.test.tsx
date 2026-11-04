import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FaqHero } from '@/components/faq/FaqHero';
import { FaqAccordion } from '@/components/faq/FaqAccordion';
import { ProductFaqSection } from '@/components/faq/ProductFaqSection';
import { ProductRelatedBlogs } from '@/components/product/ProductRelatedBlogs';
import { BlogGrid } from '@/components/blog/BlogGrid';
import { allBlogPosts } from '@/data/blog-data';

describe('components/faq & related additions', () => {
  describe('FaqHero', () => {
    it('renders hero title and breadcrumbs', () => {
      render(<FaqHero />);
      expect(screen.getByRole('heading', { name: /Frequently Asked Questions/i })).toBeInTheDocument();
      expect(screen.getByText('Knowledge & Technical Support Hub')).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /home/i })).toHaveAttribute('href', '/');
    });
  });

  describe('FaqAccordion', () => {
    it('renders search input, category filter buttons, and questions', () => {
      render(<FaqAccordion />);

      expect(screen.getByPlaceholderText(/search motor specifications/i)).toBeInTheDocument();
      expect(screen.getByTestId('faq-category-btn-All')).toBeInTheDocument();
      expect(screen.getByTestId('faq-category-btn-General Electric Motors')).toBeInTheDocument();
      expect(screen.getByTestId('faq-category-btn-Vibratory Motors')).toBeInTheDocument();
    });

    it('filters questions when a category button is clicked', () => {
      render(<FaqAccordion />);

      const vibroBtn = screen.getByTestId('faq-category-btn-Vibratory Motors');
      fireEvent.click(vibroBtn);

      expect(screen.getByText(/What is an industrial vibratory motor/i)).toBeInTheDocument();
    });

    it('filters questions by keyword search', () => {
      render(<FaqAccordion />);

      const input = screen.getByPlaceholderText(/search motor specifications/i);
      fireEvent.change(input, { target: { value: 'insulation class' } });

      expect(screen.getByText(/What is the significance of motor insulation class/i)).toBeInTheDocument();
      // Pagination should not be present when results <= 10
      expect(screen.queryByTestId('faq-pagination-next')).not.toBeInTheDocument();
    });

    it('paginates questions to 10 per page and navigates with pagination controls', () => {
      render(<FaqAccordion />);

      // Verify page 1 shows 10 questions and indicator shows "Showing 1–10 of X questions"
      expect(screen.getByTestId('faq-results-count')).toHaveTextContent(/1–10 of \d+ questions/i);
      expect(screen.getByTestId('faq-pagination-next')).toBeInTheDocument();
      expect(screen.getByTestId('faq-pagination-prev')).toBeDisabled();

      // Click next page
      const nextBtn = screen.getByTestId('faq-pagination-next');
      fireEvent.click(nextBtn);

      // Verify page 2 is active
      expect(screen.getByTestId('faq-results-count')).toHaveTextContent(/11–20 of \d+ questions/i);
      expect(screen.getByTestId('faq-pagination-prev')).not.toBeDisabled();
    });
  });

  describe('ProductFaqSection', () => {
    it('renders exactly 5 product-specific FAQs with accordion', () => {
      render(
        <ProductFaqSection
          productSlug="three-phase-induction-motor"
          productTitle="Three Phase AC Induction Motor"
        />
      );

      expect(screen.getByRole('heading', { name: /Frequently Asked Questions/i })).toBeInTheDocument();
      expect(screen.getByText(/What is the power range and standard voltage/i)).toBeInTheDocument();
      expect(screen.getByText(/Which mounting configurations are available/i)).toBeInTheDocument();
      expect(screen.getByText(/What efficiency classes do Pavitra Three Phase/i)).toBeInTheDocument();
      expect(screen.getByText(/What is the difference between synchronous speed and rated RPM/i)).toBeInTheDocument();
      expect(screen.getByText(/What routine maintenance is required for three-phase/i)).toBeInTheDocument();
    });
  });

  describe('ProductRelatedBlogs', () => {
    it('renders exactly 5 related technical articles for the product', () => {
      render(
        <ProductRelatedBlogs
          productSlug="three-phase-induction-motor"
          productTitle="Three Phase AC Induction Motor"
        />
      );

      expect(screen.getByRole('heading', { name: /Related Technical Articles/i })).toBeInTheDocument();
      expect(screen.getAllByText(/Read Full Guide/i).length).toBe(5);
    });
  });

  describe('BlogGrid Pagination', () => {
    const posts = allBlogPosts.map((post, idx) => ({
      slug: post.isLegacy ? `/${post.slug}/` : `/blog/${post.slug}/`,
      title: post.title,
      excerpt: post.excerpt,
      image: post.image,
      category: post.category,
      publishedAt: post.publishedAt,
      readTime: post.readTime,
      index: idx,
    }));

    it('paginates blog posts to 10 per page when total posts > 10', () => {
      render(<BlogGrid posts={posts} />);

      // Shows 1-10 of 18 on page 1
      expect(screen.getByTestId('blog-results-count')).toHaveTextContent(/1–10 of 18 articles/i);
      expect(screen.getByTestId('blog-pagination-next')).toBeInTheDocument();
      expect(screen.getByTestId('blog-pagination-prev')).toBeDisabled();

      // Navigate to page 2
      fireEvent.click(screen.getByTestId('blog-pagination-next'));
      expect(screen.getByTestId('blog-results-count')).toHaveTextContent(/11–18 of 18 articles/i);
      expect(screen.getByTestId('blog-pagination-prev')).not.toBeDisabled();
    });

    it('hides pagination when filtered posts <= 10', () => {
      render(<BlogGrid posts={posts} />);

      // Filter by Electric Motor Knowledge (which has 4 posts)
      const electricBtn = screen.getByRole('button', { name: /Electric Motor Knowledge/i });
      fireEvent.click(electricBtn);

      expect(screen.getByTestId('blog-results-count')).toHaveTextContent(/1–4 of 4 articles/i);
      expect(screen.queryByTestId('blog-pagination-next')).not.toBeInTheDocument();
    });
  });
});
