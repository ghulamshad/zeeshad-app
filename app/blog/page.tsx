import type { Metadata } from 'next';
import BlogListContent from '@/components/pages/BlogListContent';
import { BLOG_PAGE } from '@/lib/content/blog';

export const metadata: Metadata = {
  title: BLOG_PAGE.metaTitle,
  description: BLOG_PAGE.metaDescription,
  alternates: { canonical: '/blog' },
  openGraph: {
    title: BLOG_PAGE.metaTitle,
    description: BLOG_PAGE.metaDescription,
    url: '/blog',
  },
};

export default function BlogPage() {
  return <BlogListContent />;
}
