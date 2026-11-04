import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FaqPage } from '@/routes/FaqPage';
import { BlogDetailPage } from '@/routes/BlogDetailPage';
import { SiteRoute, SiteBlogDetailRoute } from '@/App';
import { findBlogPost } from '@/data/blog-data';

describe('routes / FaqPage and BlogDetailPage', () => {
  it('renders FaqPage route with hero and full question repository', () => {
    render(<FaqPage />);

    expect(screen.getByRole('heading', { name: /Frequently Asked Questions/i, level: 1 })).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/search motor specifications/i)).toBeInTheDocument();
    expect(screen.getByText(/Knowledge & Technical Support Hub/i)).toBeInTheDocument();
  });

  it('renders BlogDetailPage with title, table of contents, content blocks, FAQs, and related articles', () => {
    const post = findBlogPost('complete-guide-to-industrial-electric-motors')!;
    render(<BlogDetailPage post={post} />);

    expect(screen.getByRole('heading', { name: post.title, level: 1 })).toBeInTheDocument();
    expect(screen.getByText('Table of Contents')).toBeInTheDocument();
    expect(screen.getAllByText('What is an Industrial Electric Motor?').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Core Operating Principles & Electromagnetic Induction').length).toBeGreaterThan(0);
    expect(screen.getByText('Questions Related to this Guide')).toBeInTheDocument();
    expect(screen.getByText('Related Articles & Guides')).toBeInTheDocument();
    expect(screen.getByTestId('article-back-blog').getAttribute('href')).toMatch(/^\/blog\/?$/);
  });

  it('SiteRoute renders FaqPage for slug="faqs"', () => {
    render(<SiteRoute slug="faqs" />);
    expect(screen.getByRole('heading', { name: /Frequently Asked Questions/i, level: 1 })).toBeInTheDocument();
  });

  it('SiteBlogDetailRoute renders blog detail page correctly', () => {
    render(<SiteBlogDetailRoute slug="understanding-ac-induction-motors" />);
    expect(screen.getByRole('heading', { name: /Understanding AC Induction Motors/i, level: 1 })).toBeInTheDocument();
  });
});
