import type { Metadata } from 'next';
import CaseStudiesContent from '@/components/pages/CaseStudiesContent';

export const metadata: Metadata = {
  title: 'Case Studies',
  description:
    'Campaign stories from ZeeShad: what the client needed, what we ran, and the numbers that followed.',
  alternates: { canonical: '/case-studies' },
  openGraph: {
    title: 'Case Studies | ZeeShad',
    description:
      'Campaign stories from ZeeShad: what the client needed, what we ran, and the numbers that followed.',
    url: '/case-studies',
  },
};

export default function CaseStudiesPage() {
  return <CaseStudiesContent />;
}
