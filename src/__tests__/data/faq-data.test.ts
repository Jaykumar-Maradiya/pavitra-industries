import { describe, it, expect } from 'vitest';
import {
  allFaqs,
  faqCategories,
  getFaqsByCategory,
  getFaqsForProduct,
  getFaqsForBlog,
  searchFaqs,
} from '@/data/faq-data';
import { products } from '@/data/site-data';

describe('data/faq-data', () => {
  it('contains comprehensive FAQ repository', () => {
    expect(allFaqs.length).toBeGreaterThan(80);
  });

  it('every FAQ has required properties and valid non-empty fields', () => {
    allFaqs.forEach((faq) => {
      expect(faq.id).toBeTruthy();
      expect(faq.question).toBeTruthy();
      expect(faq.question.endsWith('?')).toBe(true);
      expect(faq.answer).toBeTruthy();
      expect(faq.answer.length).toBeGreaterThan(20);
      expect(faqCategories).toContain(faq.category);
    });
  });

  it('contains all 4 required categories', () => {
    const categoriesInRepo = new Set(allFaqs.map((f) => f.category));
    expect(categoriesInRepo.has('General Electric Motors')).toBe(true);
    expect(categoriesInRepo.has('Vibratory Motors')).toBe(true);
    expect(categoriesInRepo.has('Product-Specific')).toBe(true);
    expect(categoriesInRepo.has('Buying & Maintenance')).toBe(true);
  });

  it('every applicable product in products catalog has exactly 5 dedicated FAQs', () => {
    products.forEach((product) => {
      const productFaqs = getFaqsForProduct(product.slug);
      expect(productFaqs.length).toBe(5);
      productFaqs.forEach((faq) => {
        expect(faq.question).toBeTruthy();
        expect(faq.answer).toBeTruthy();
      });
    });
  });

  it('getFaqsByCategory returns filtered subset correctly', () => {
    const general = getFaqsByCategory('General Electric Motors');
    expect(general.length).toBeGreaterThan(5);
    general.forEach((f) => expect(f.category).toBe('General Electric Motors'));

    const vibro = getFaqsByCategory('Vibratory Motors');
    expect(vibro.length).toBeGreaterThan(5);
    vibro.forEach((f) => expect(f.category).toBe('Vibratory Motors'));
  });

  it('searchFaqs filters questions accurately by keyword', () => {
    const results = searchFaqs('centrifugal force');
    expect(results.length).toBeGreaterThan(0);
    results.forEach((r) => {
      const text = `${r.question} ${r.answer} ${r.category}`.toLowerCase();
      expect(text).toContain('centrifugal force');
    });
  });

  it('searchFaqs filters questions by category and keyword combined', () => {
    const results = searchFaqs('bearing', 'Vibratory Motors');
    expect(results.length).toBeGreaterThan(0);
    results.forEach((r) => {
      expect(r.category).toBe('Vibratory Motors');
    });
  });
});
