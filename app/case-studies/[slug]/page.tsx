import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CaseStudyDetailContent from '@/components/pages/CaseStudyDetailContent';
import { PUBLISHED_CASE_STUDIES } from '@/lib/content/caseStudies';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PUBLISHED_CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = PUBLISHED_CASE_STUDIES.find((item) => item.slug === slug);
  if (!study) return { title: 'Case study' };
  return {
    title: `${study.clientLabel} sample case study`,
    description: study.problem,
    alternates: { canonical: `/case-studies/${study.slug}` },
    openGraph: {
      title: `${study.clientLabel} sample case study | ZeeShad`,
      description: study.problem,
      url: `/case-studies/${study.slug}`,
    },
  };
}

export default async function CaseStudyDetailPage({ params }: Props) {
  const { slug } = await params;
  const study = PUBLISHED_CASE_STUDIES.find((item) => item.slug === slug);
  if (!study) notFound();
  return <CaseStudyDetailContent study={study} />;
}
