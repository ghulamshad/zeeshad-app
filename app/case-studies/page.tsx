import type { Metadata } from 'next';
import CaseStudiesContent from '@/components/pages/CaseStudiesContent';

export const metadata: Metadata = {
  title: 'Case Studies',
  description:
    'Sample ZeeShad case studies for layout and review. Names, quotes, and results on this page are dummy placeholders.',
  alternates: { canonical: '/case-studies' },
  openGraph: {
    title: 'Case Studies | ZeeShad',
    description:
      'Sample ZeeShad case studies for layout and review. Names, quotes, and results are dummy placeholders.',
    url: '/case-studies',
  },
};

export default function CaseStudiesPage() {
  return <CaseStudiesContent />;
}
