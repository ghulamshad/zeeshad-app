'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Box, Container, Typography, Button } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import SiteChrome from '@/components/SiteChrome';
import ConsultButton from '@/components/consult/ConsultButton';
import PageHero from '@/components/pages/PageHero';
import ProductClosing from '@/components/pages/ProductClosing';
import { PRODUCTS, PRODUCTS_OVERVIEW } from '@/lib/content/products';

const cardSx = {
  p: 0,
  borderRadius: 3,
  bgcolor: 'background.paper',
  border: '1px solid',
  borderColor: 'divider',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
} as const;

export default function ProductsCatalogueContent() {
  return (
    <SiteChrome>
      <Box component="main" id="main-content" sx={{ bgcolor: 'background.default' }}>
        <PageHero
          title={PRODUCTS_OVERVIEW.hero}
          body={PRODUCTS_OVERVIEW.body}
          image="/images/products/school.webp"
          imageAlt="ZeeShad School Management System"
          imageFit="contain"
          chips={PRODUCTS.map((product) => (
            <Box
              key={product.slug}
              component={Link}
              href={`/products/${product.slug}`}
              sx={{
                px: 1.35,
                py: 0.7,
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.16)',
                color: 'rgba(255,255,255,0.9)',
                textDecoration: 'none',
                fontSize: '0.78rem',
                fontWeight: 600,
                bgcolor: 'rgba(255,255,255,0.05)',
                '&:hover': { borderColor: '#7AD4E8', color: '#fff', bgcolor: 'rgba(122,212,232,0.12)' },
              }}
            >
              {product.name.replace(' Management System', '').replace(' System', '')}
            </Box>
          ))}
          actions={
            <ConsultButton variant="contained" endIcon={<ArrowForward />}>
              Book a Demo!
            </ConsultButton>
          }
        />

        <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' },
              gap: 3,
            }}
          >
            {PRODUCTS.map((product) => (
              <Box key={product.slug} sx={cardSx}>
                <Box
                  component={Link}
                  href={`/products/${product.slug}`}
                  sx={{ position: 'relative', width: '100%', height: 188, display: 'block', bgcolor: '#070C16' }}
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    unoptimized
                    sizes="(max-width: 900px) 100vw, 360px"
                    style={{ objectFit: 'contain' }}
                  />
                </Box>
                <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <Typography
                    component={Link}
                    href={`/products/${product.slug}`}
                    sx={{ fontWeight: 800, mb: 1.25, fontSize: '1.15rem', color: 'inherit', textDecoration: 'none' }}
                  >
                    {product.name}
                  </Typography>
                  <Typography sx={{ color: 'text.secondary', mb: 2.5, lineHeight: 1.65, flexGrow: 1 }}>
                    {product.purpose}
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    <ConsultButton variant="contained" endIcon={<ArrowForward />} sx={{ alignSelf: 'flex-start' }}>
                      {product.ctaLabel}
                    </ConsultButton>
                    <Button
                      component={Link}
                      href={`/products/${product.slug}`}
                      variant="outlined"
                      sx={{ alignSelf: 'flex-start' }}
                    >
                      View product
                    </Button>
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>
        </Container>

        <Box sx={{ bgcolor: 'background.paper', borderTop: '1px solid', borderBottom: '1px solid', borderColor: 'divider' }}>
          <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
            <Typography variant="h2" sx={{ fontSize: { xs: '1.6rem', md: '2rem' }, mb: 2, maxWidth: 760 }}>
              {PRODUCTS_OVERVIEW.benefitsTitle}
            </Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: '1.05rem', lineHeight: 1.75, maxWidth: 860 }}>
              {PRODUCTS_OVERVIEW.benefitsBody}
            </Typography>
          </Container>
        </Box>

        <ProductClosing title={PRODUCTS_OVERVIEW.contactTitle} body={PRODUCTS_OVERVIEW.contactBody} />
      </Box>
    </SiteChrome>
  );
}
