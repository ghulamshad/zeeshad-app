import type { Metadata } from 'next';
import ProductsCatalogueContent from '@/components/pages/ProductsCatalogueContent';
import { PRODUCTS_OVERVIEW } from '@/lib/content/products';

export const metadata: Metadata = {
  title: PRODUCTS_OVERVIEW.metaTitle,
  description: PRODUCTS_OVERVIEW.metaDescription,
  alternates: { canonical: '/products' },
  openGraph: {
    title: `${PRODUCTS_OVERVIEW.metaTitle} | ZeeShad`,
    description: PRODUCTS_OVERVIEW.metaDescription,
    url: '/products',
  },
};

export default function ProductsPage() {
  return <ProductsCatalogueContent />;
}
