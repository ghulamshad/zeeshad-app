import type { Metadata } from 'next';
import CaseStudiesContent from '@/components/pages/CaseStudiesContent';

export const metadata: Metadata = {
  title: 'Case Studies',
  description:
    'ZeeShad case studies with campaign results for hospitality, e-commerce, B2B, apps, events, and merch brands.',
  alternates: { canonical: '/case-studies' },
  openGraph: {
    title: 'Case Studies | ZeeShad',
    description:
      'ZeeShad case studies with campaign results for hospitality, e-commerce, B2B, apps, events, and merch brands.',
    url: '/case-studies',
  },
};

export default function CaseStudiesPage() {
  return <CaseStudiesContent />;
}
