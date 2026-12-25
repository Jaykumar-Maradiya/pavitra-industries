'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  HelpCircle,
  Share2,
  Tag,
  User,
} from 'lucide-react';
import { Seo } from '@/components/Seo';
import { Shell } from '@/components/Shell';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';
import {
  type BlogPost,
  getRelatedBlogsForPost,
} from '@/data/blog-data';
import { allFaqs, type FAQItem } from '@/data/faq-data';
import { productBySlug, img } from '@/data/site-data';
import { SITE_NAME, SITE_URL, getAbsoluteUrl } from '@/config/site';

export function BlogDetailPage({ post }: { post: BlogPost }) {
  const relatedBlogs = useMemo(() => getRelatedBlogsForPost(post), [post]);

  // Retrieve the 5 FAQs mapped to this blog post
  const blogFaqs: FAQItem[] = useMemo(
    () =>
      (post.faqIds || [])
        .map((id) => allFaqs.find((f) => f.id === id))
        .filter((f): f is FAQItem => f !== undefined)
        .slice(0, 5),
    [post.faqIds]
  );

  // Structured Data Schemas
  const articleSchema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.metaDescription || post.excerpt,
      image: [getAbsoluteUrl(img(post.image))],
      datePublished: post.publishedAt,
      dateModified: post.publishedAt,
      author: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: SITE_URL,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_NAME,
        logo: {
          '@type': 'ImageObject',
          url: getAbsoluteUrl('/images/source/2025-05--pavitra-logo.png'),
        },
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': getAbsoluteUrl(`/blog/${post.slug}/`),
      },
    }),
    [post]
  );

  const breadcrumbSchema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: getAbsoluteUrl('/'),
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Blog',
          item: getAbsoluteUrl('/blog/'),
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: post.title,
          item: getAbsoluteUrl(`/blog/${post.slug}/`),
        },
      ],
    }),
    [post]
  );

  const faqPageSchema = useMemo(
    () =>
      blogFaqs.length > 0
        ? {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: blogFaqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          }
        : null,
    [blogFaqs]
  );

  return (
    <>
      <Seo
        title={post.metaTitle || post.title}
        description={post.metaDescription || post.excerpt}
        canonicalPath={`/blog/${post.slug}/`}
        jsonLd={articleSchema}
      />
      {/* Additional JSON-LD for Breadcrumbs & FAQPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqPageSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
        />
      )}

      <Shell>
        <main id="content" className="bg-white text-neutral-900">
          {/* 1. Header / Breadcrumbs Bar */}
          <section className="border-b border-neutral-200 bg-neutral-50/70 py-4">
            <div className="site-container">
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-neutral-500 font-medium">
                <Link href="/" className="hover:text-black transition-colors">Home</Link>
                <ChevronRight size={13} className="text-neutral-400" />
                <Link href="/blog/" className="hover:text-black transition-colors">Blog</Link>
                <ChevronRight size={13} className="text-neutral-400" />
                <span className="text-neutral-900 truncate max-w-[280px] sm:max-w-md font-semibold">
                  {post.title}
                </span>
              </nav>
            </div>
          </section>

          {/* 2. Article Hero Banner */}
          <section className="site-container max-w-4xl pt-10 sm:pt-14 pb-8">
            <div className="flex flex-wrap items-center gap-3 text-xs mb-4">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#111111] px-3 py-1 font-semibold uppercase tracking-wider text-[#FF000F]">
                <Tag size={12} />
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1 text-neutral-500 font-medium">
                <Calendar size={13} />
                {post.publishedAt}
              </span>
              <span className="text-neutral-300">•</span>
              <span className="inline-flex items-center gap-1 text-neutral-500 font-medium">
                <Clock size={13} />
                {post.readTime}
              </span>
              <span className="text-neutral-300">•</span>
              <span className="inline-flex items-center gap-1 text-neutral-500 font-medium">
                <User size={13} />
                {post.author}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-neutral-900 leading-tight">
              {post.title}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-neutral-600 leading-relaxed font-normal">
              {post.excerpt}
            </p>

            {/* Featured Image */}
            {post.image && (
              <div className="mt-8 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 shadow-sm aspect-[16/9]">
                <img
                  src={img(post.image)}
                  alt={post.title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
          </section>

          {/* 3. Main Content Grid (Content + Table of Contents) */}
          <div className="site-container max-w-4xl pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Left Column: Article Body */}
              <article className="lg:col-span-8 prose prose-neutral max-w-none">
                {/* Table of Contents Box (Mobile & Inline) */}
                {post.tableOfContents && post.tableOfContents.length > 0 && (
                  <div className="mb-10 rounded-lg border border-neutral-200 bg-neutral-50/80 p-5 sm:p-6 not-prose">
                    <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#111111] mb-3">
                      <BookOpen size={16} className="text-[#111111]" />
                      <span>Table of Contents</span>
                    </p>
                    <ol className="space-y-2 text-xs sm:text-sm text-[#111111]/75 list-decimal pl-5">
                      {post.tableOfContents.map((item) => (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            className="hover:text-[#111111] hover:underline font-medium transition-colors"
                          >
                            {item.title}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {/* Content Blocks */}
                {post.blocks.map((block, idx) => {
                  const blockId = post.tableOfContents?.[idx]?.id;
                  return (
                    <section key={idx} id={blockId} className="mb-10 scroll-mt-24 not-prose">
                      {block.heading && (
                        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-900 mb-4 pb-2 border-b border-neutral-200">
                          {block.heading}
                        </h2>
                      )}

                      {block.subheading && (
                        <h3 className="text-xl font-bold text-neutral-800 mb-3">
                          {block.subheading}
                        </h3>
                      )}

                      {block.callout && (
                        <div className="my-5 rounded-lg border-l-4 border-[#111111] bg-[#FF000F]/25 p-4 text-sm text-[#111111] font-medium leading-relaxed">
                          {block.callout}
                        </div>
                      )}

                      {block.paragraphs?.map((p, pIdx) => (
                        <p key={pIdx} className="text-sm sm:text-base leading-relaxed text-neutral-700 mt-4 first:mt-0 font-normal">
                          {p}
                        </p>
                      ))}

                      {block.items && (
                        <ul className="mt-5 space-y-2.5">
                          {block.items.map((item, iIdx) => (
                            <li key={iIdx} className="flex items-start gap-2.5 text-sm sm:text-base text-neutral-700 leading-relaxed">
                              <Check size={18} className="mt-0.5 shrink-0 text-[#111111] bg-[#FF000F] rounded-full p-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {block.specs && (
                        <div className="mt-6 overflow-x-auto rounded-lg border border-neutral-200">
                          <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="bg-neutral-100/90 text-neutral-800 border-b border-neutral-200 uppercase tracking-wider font-bold">
                              <tr>
                                <th className="px-4 py-3">Specification Parameter</th>
                                <th className="px-4 py-3">Engineering Details</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-200 bg-white">
                              {block.specs.map(([key, val], sIdx) => (
                                <tr key={sIdx} className="hover:bg-neutral-50/50 transition-colors">
                                  <td className="px-4 py-3 font-semibold text-neutral-900 w-2/5">
                                    {key}
                                  </td>
                                  <td className="px-4 py-3 text-neutral-700">
                                    {val}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </section>
                  );
                })}

                {/* Back to Blog link */}
                <div className="pt-6 not-prose border-t border-neutral-200">
                  <Link
                    href="/blog/"
                    data-testid="article-back-blog"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#111111] hover:underline transition-colors"
                  >
                    <span>Back to all blog articles</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </article>

              {/* Right Sidebar: Related Products & Author Box */}
              <aside className="lg:col-span-4 space-y-8">
                {/* Related Products Widget */}
                {post.relatedProductSlugs && post.relatedProductSlugs.length > 0 && (
                  <div className="rounded-lg border border-neutral-200 bg-neutral-50/60 p-5 shadow-xs">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-900 mb-4 pb-2 border-b border-neutral-200">
                      Featured Motor Products
                    </h3>
                    <div className="space-y-3.5">
                      {post.relatedProductSlugs.map((slug) => {
                        const product = productBySlug[slug];
                        if (!product) return null;
                        return (
                          <Link
                            key={slug}
                            href={`/${slug}/`}
                            className="group flex items-center gap-3 rounded-md bg-white p-2.5 border border-neutral-200 hover:border-black transition-all"
                          >
                            <img
                              src={img(product.image)}
                              alt={product.title}
                              className="h-12 w-12 object-cover rounded shrink-0 bg-neutral-100"
                            />
                            <div className="min-w-0 flex-1">
                              <h4 className="text-xs font-bold text-[#111111] group-hover:underline truncate transition-colors">
                                {product.title}
                              </h4>
                              <span className="text-[11px] font-semibold text-neutral-500 uppercase tracking-wider inline-flex items-center gap-1 mt-0.5">
                                View Specs <ArrowRight size={10} />
                              </span>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Factory Manufacturer Info Card */}
                <div className="rounded-lg border border-[#111111]/15 bg-[#FFFFFF] p-5 shadow-xs">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#111111]/75">
                    About Pavitra Industries
                  </span>
                  <h3 className="text-sm font-extrabold text-[#111111] mt-1">
                    Motor Manufacturer in Ahmedabad
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#111111]/75">
                    Pavitra Industries has manufactured high-performance industrial electric motors, unbalance vibratory motors, brake motors, and customized OEM motor solutions in Odhav GIDC, Ahmedabad since 2008.
                  </p>
                  <div className="mt-4 pt-3 border-t border-[#111111]/10 flex flex-col gap-2">
                    <Link
                      href="/contact-us/"
                      className="inline-flex items-center justify-center rounded bg-[#111111] py-2 text-xs font-bold uppercase tracking-wider text-[#FF000F] hover:bg-[#FF000F] hover:text-[#FFFFFF] transition-colors"
                    >
                      Request Quotation
                    </Link>
                    <a
                      href="tel:+919724925394"
                      className="inline-flex items-center justify-center rounded border border-neutral-300 py-2 text-xs font-bold uppercase tracking-wider text-neutral-800 hover:bg-neutral-50 transition-colors"
                    >
                      Call +91 97249 25394
                    </a>
                  </div>
                </div>
              </aside>
            </div>
          </div>

          {/* 4. Article-Specific 5 FAQs Section */}
          {blogFaqs.length > 0 && (
            <section id="frequently-asked-questions" className="border-t border-neutral-200 bg-neutral-50/70 py-14 sm:py-18">
              <div className="site-container max-w-4xl">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#FF000F] mb-2">
                    <HelpCircle size={13} className="text-[#FF000F]" />
                    <span>Frequently Asked Questions</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-900">
                    Questions Related to this Guide
                  </h2>
                </div>

                <Accordion type="single" collapsible defaultValue={blogFaqs[0]?.id} className="space-y-3">
                  {blogFaqs.map((faq, idx) => (
                    <AccordionItem
                      key={faq.id}
                      value={faq.id}
                      className="rounded-lg border border-neutral-200 bg-white px-5 sm:px-6 shadow-xs"
                    >
                      <AccordionTrigger className="py-4 text-left text-sm sm:text-base font-bold text-neutral-900 hover:no-underline group">
                        <div className="flex items-start gap-3 pr-4 text-left">
                          <span className="shrink-0 flex h-5 w-5 items-center justify-center rounded-full bg-neutral-100 text-xs font-bold text-neutral-700">
                            {idx + 1}
                          </span>
                          <span className="group-hover:text-[#111111]/80 transition-colors">
                            {faq.question}
                          </span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4 pt-1 text-xs sm:text-sm leading-relaxed text-neutral-600 border-t border-neutral-100 mt-1 pl-8">
                        <p>{faq.answer}</p>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </section>
          )}

          {/* 5. Related Articles Grid */}
          {relatedBlogs.length > 0 && (
            <section className="border-t border-neutral-200 bg-white py-14 sm:py-18">
              <div className="site-container max-w-5xl">
                <div className="flex items-center justify-between mb-8 pb-3 border-b border-neutral-200">
                  <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-neutral-900">
                    Related Articles & Guides
                  </h2>
                  <Link
                    href="/blog/"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#111111] hover:underline transition-colors"
                  >
                    <span>View all</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {relatedBlogs.slice(0, 3).map((rBlog) => {
                    const rUrl = rBlog.isLegacy ? `/${rBlog.slug}/` : `/blog/${rBlog.slug}/`;
                    return (
                      <article
                        key={rBlog.slug}
                        className="group flex flex-col justify-between rounded-lg border border-neutral-200 bg-white overflow-hidden shadow-xs hover:shadow-lg hover:border-black transition-all"
                      >
                        <div>
                          <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-100 border-b border-neutral-200">
                            <Link href={rUrl} className="block h-full w-full">
                              <img
                                src={img(rBlog.image)}
                                alt={rBlog.title}
                                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </Link>
                          </div>
                          <div className="p-4 sm:p-5">
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#111111]/70">
                              {rBlog.category}
                            </span>
                            <h3 className="text-sm sm:text-base font-bold text-[#111111] group-hover:underline transition-colors line-clamp-2 mt-1">
                              <Link href={rUrl}>
                                {rBlog.title}
                              </Link>
                            </h3>
                            <p className="mt-2 text-xs text-[#111111]/70 line-clamp-2">
                              {rBlog.excerpt}
                            </p>
                          </div>
                        </div>
                        <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0">
                          <Link
                            href={rUrl}
                            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#111111] group-hover:underline transition-colors"
                          >
                            <span>Read Guide</span>
                            <ArrowRight size={12} />
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {/* 6. Direct Enquiry CTA Banner */}
          <section className="bg-[#F5F5F5] text-[#111111] py-12 sm:py-16 border-t border-[#111111]/10">
            <div className="site-container max-w-4xl text-center">
              <span className="inline-block px-3 py-0.5 rounded-full bg-[#FF000F] text-xs font-bold uppercase tracking-widest text-[#FFFFFF]">
                Industrial Motor Quotation & Technical Support
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111]">
                Looking for Reliable Electric or Vibratory Motors?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#111111]/80 max-w-xl mx-auto">
                Connect with Pavitra Industries engineers for exact motor sizing, torque calculations, 3D CAD models, and rapid delivery quotations.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  href="/contact-us/"
                  className="rounded-md bg-[#FF000F] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] hover:bg-[#111111] hover:text-[#FFFFFF] transition-colors shadow-sm"
                >
                  Send Technical Enquiry
                </Link>
                <a
                  href="tel:+919724925394"
                  className="rounded-md border border-[#111111]/25 bg-[#FFFFFF] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#111111] hover:bg-[#FF000F] hover:border-[#FF000F] transition-colors"
                >
                  Call +91 97249 25394
                </a>
              </div>
            </div>
          </section>
        </main>
      </Shell>
    </>
  );
}
