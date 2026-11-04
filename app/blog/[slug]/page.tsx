import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteBlogDetailRoute } from '@/App';
import { allBlogPosts, findBlogPost } from '@/data/blog-data';
import { SITE_NAME, getAbsoluteUrl } from '@/config/site';

export function generateStaticParams() {
  return allBlogPosts
    .filter((p) => !p.isLegacy)
    .map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = findBlogPost(slug);
  if (!post) return {};

  const title = post.metaTitle || post.title;
  const description = post.metaDescription || post.excerpt;
  const url = getAbsoluteUrl(`/blog/${post.slug}/`);

  return {
    title,
    description,
    keywords: [
      'Electric Motor Manufacturer',
      'Vibratory Motor Manufacturer',
      'Industrial Motor Manufacturer',
      'Unbalance Motor',
      'Induction Motor',
      'Pavitra Industries Ahmedabad',
      post.category,
    ],
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      siteName: SITE_NAME,
      title,
      description,
      url,
      images: [
        {
          url: `/images/source/${post.image}`,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`/images/source/${post.image}`],
    },
  };
}

export default async function BlogDetailPageWrapper({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = findBlogPost(slug);
  if (!post || post.isLegacy) notFound();
  return <SiteBlogDetailRoute slug={slug} />;
}
