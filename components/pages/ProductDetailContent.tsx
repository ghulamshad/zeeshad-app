'use client';

import Link from 'next/link';
import { Box, Container, Typography, Button } from '@mui/material';
import { ArrowForward, CheckCircle } from '@mui/icons-material';
import SiteChrome from '@/components/SiteChrome';
import ConsultButton from '@/components/consult/ConsultButton';
import PageHero from '@/components/pages/PageHero';
import ProductClosing from '@/components/pages/ProductClosing';
import type { ProductRecord } from '@/lib/content/products';

const cardSx = {
  p: { xs: 2.5, md: 3 },
  borderRadius: 3,
  bgcolor: '#fff',
  border: '1px solid #E3E7EF',
  height: '100%',
} as const;

export default function ProductDetailContent({ product }: { product: ProductRecord }) {
  return (
    <SiteChrome>
      <Box component="main" id="main-content" sx={{ bgcolor: 'background.default' }}>
        <PageHero
          title={product.hero}
          body={product.purpose}
          image={product.image}
          imageAlt={product.name}
          imageFit="contain"
          actions={
            <>
              <ConsultButton variant="contained" endIcon={<ArrowForward />}>
                Book a Demo!
              </ConsultButton>
              <Button
                component={Link}
                href="/products"
                variant="outlined"
                sx={{
                  borderColor: 'rgba(255,255,255,0.35)',
                  color: '#fff',
                  '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.06)' },
                }}
              >
                All products
              </Button>
            </>
          }
        />

        <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
          <Typography sx={{ color: 'text.secondary', fontSize: '1.05rem', lineHeight: 1.8, maxWidth: 860 }}>
            {product.intro}
          </Typography>
        </Container>

        <Container maxWidth="lg" sx={{ pb: { xs: 7, md: 10 } }}>
          <Typography variant="overline" sx={{ color: '#FF5900', display: 'block', mb: 1 }}>
            Benefits
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.6rem', md: '2rem' }, mb: 4, maxWidth: 760 }}>
            {product.benefitsTitle}
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
              gap: 2.5,
            }}
          >
            {product.benefits.map((item) => (
              <Box key={item.title} sx={cardSx}>
                <Typography sx={{ fontWeight: 800, mb: 1.25, fontSize: '1.08rem' }}>{item.title}</Typography>
                <Typography sx={{ color: 'text.secondary', lineHeight: 1.65 }}>{item.body}</Typography>
              </Box>
            ))}
          </Box>
        </Container>

        <Box sx={{ bgcolor: '#fff', borderTop: '1px solid #E3E7EF', borderBottom: '1px solid #E3E7EF' }}>
          <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
            <Typography variant="h2" sx={{ fontSize: { xs: '1.6rem', md: '2rem' }, mb: 3, maxWidth: 760 }}>
              {product.challengesTitle}
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, maxWidth: 860 }}>
              {product.challenges.map((item) => (
                <Box key={item} sx={{ display: 'flex', gap: 1.25, alignItems: 'flex-start' }}>
                  <CheckCircle sx={{ color: '#2457F5', fontSize: 20, mt: '2px' }} />
                  <Typography sx={{ color: '#0B1324', lineHeight: 1.65 }}>{item}</Typography>
                </Box>
              ))}
            </Box>
          </Container>
        </Box>

        <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
          <Typography variant="overline" sx={{ color: '#FF5900', display: 'block', mb: 1 }}>
            Features
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.6rem', md: '2rem' }, mb: 4, maxWidth: 760 }}>
            {product.featuresTitle}
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' },
              gap: 2.5,
            }}
          >
            {product.features.map((feature, index) => (
              <Box key={feature.title} sx={cardSx}>
                <Typography sx={{ color: '#2457F5', fontWeight: 800, fontSize: '0.85rem', mb: 1.25 }}>
                  {String(index + 1).padStart(2, '0')}
                </Typography>
                <Typography sx={{ fontWeight: 800, mb: 1.25, fontSize: '1.08rem' }}>{feature.title}</Typography>
                <Typography sx={{ color: 'text.secondary', lineHeight: 1.65 }}>{feature.body}</Typography>
              </Box>
            ))}
          </Box>
        </Container>

        {product.closingTitle && product.closingBody ? (
          <Box sx={{ bgcolor: 'background.paper', borderTop: '1px solid', borderColor: 'divider' }}>
            <Container maxWidth="lg" sx={{ py: { xs: 7, md: 9 } }}>
              <Typography variant="h2" sx={{ fontSize: { xs: '1.6rem', md: '2rem' }, mb: 2 }}>
                {product.closingTitle}
              </Typography>
              <Typography sx={{ color: 'text.secondary', fontSize: '1.05rem', lineHeight: 1.75, maxWidth: 860 }}>
                {product.closingBody}
              </Typography>
            </Container>
          </Box>
        ) : null}

        <ProductClosing
          title={`See ${product.name} in a live demo.`}
          body="Call ZeeShad to talk through the product, or drop an inquiry and we will reply with the next step."
        />
      </Box>
    </SiteChrome>
  );
}
