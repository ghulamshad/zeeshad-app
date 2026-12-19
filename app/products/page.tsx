import type { Metadata } from 'next';
import ProductsCatalogueContent from '@/components/pages/ProductsCatalogueContent';

export const metadata: Metadata = {
  title: 'Products',
  description:
    'ZeeShad Desk, Z-ERP, and Z-POS from ZeeShad.',
  alternates: { canonical: '/products' },
  openGraph: {
    title: 'Products | ZeeShad',
    description:
      'ZeeShad Desk, Z-ERP, and Z-POS from ZeeShad.',
    url: '/products',
  },
};

export default function ProductsPage() {
  return <ProductsCatalogueContent />;
}
