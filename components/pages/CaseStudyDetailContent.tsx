'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Box, Container, Typography, Button } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import SiteChrome from '@/components/SiteChrome';
import ConsultButton from '@/components/consult/ConsultButton';
import type { CaseStudy } from '@/lib/content/caseStudies';

export default function CaseStudyDetailContent({ study }: { study: CaseStudy }) {
  return (
    <SiteChrome>
      <Box component="main" id="main-content" sx={{ bgcolor: 'background.default' }}>
        <Box sx={{ bgcolor: 'background.paper', borderBottom: '1px solid', borderColor: 'divider' }}>
          <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
            <Typography variant="overline" sx={{ color: 'primary.main', mb: 1.5, display: 'block' }}>
              {study.industry} · {study.period}
            </Typography>
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2rem', md: '2.75rem' },
                fontWeight: 800,
                letterSpacing: '-0.03em',
                mb: 1.5,
                maxWidth: 760,
              }}
            >
              {study.headline}
            </Typography>
            <Typography sx={{ fontWeight: 700, mb: 2 }}>{study.clientLabel}</Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: '1.1rem', maxWidth: 680, lineHeight: 1.7 }}>
              {study.problem}
            </Typography>
          </Container>
        </Box>

        <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
          <Box sx={{ position: 'relative', height: { xs: 240, md: 420 }, borderRadius: 3, overflow: 'hidden', mb: 4 }}>
            <Image src={study.image} alt={study.clientLabel} fill unoptimized sizes="100vw" style={{ objectFit: 'cover' }} />
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr 1fr', md: `repeat(${Math.min(study.metrics.length, 4)}, 1fr)` },
              gap: 2,
              mb: 5,
            }}
          >
            {study.metrics.map((metric) => (
              <Box
                key={`${study.slug}-${metric.label}`}
                sx={{
                  p: 2.5,
                  borderRadius: 2.5,
                  bgcolor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              >
                <Typography sx={{ fontWeight: 800, fontSize: { xs: '1.4rem', md: '1.8rem' }, color: 'primary.main' }}>
                  {metric.value}
                </Typography>
                <Typography sx={{ color: 'text.secondary', fontSize: '0.9rem' }}>{metric.label}</Typography>
              </Box>
            ))}
          </Box>
        </Container>

        <Container maxWidth="md" sx={{ pb: { xs: 7, md: 10 } }}>
          {[
            { title: 'What we ran', body: study.scope },
            { title: 'Our part', body: study.role },
            { title: 'What changed', body: study.solution },
            { title: 'How we did it', body: study.approach },
          ].map((block) => (
            <Box key={block.title} sx={{ mb: 4 }}>
              <Typography variant="h2" component="h2" sx={{ fontSize: '1.25rem', mb: 1 }}>
                {block.title}
              </Typography>
              <Typography sx={{ color: 'text.secondary', lineHeight: 1.7 }}>{block.body}</Typography>
            </Box>
          ))}

          <Typography variant="h2" component="h2" sx={{ fontSize: '1.25rem', mb: 1.5 }}>
            What came back
          </Typography>
          <Box component="ul" sx={{ pl: 2.5, mb: 4, color: 'text.secondary' }}>
            {study.results.map((result) => (
              <Box component="li" key={result} sx={{ mb: 1, lineHeight: 1.65 }}>
                {result}
              </Box>
            ))}
          </Box>

          {study.gallery.length > 1 ? (
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                gap: 2,
                mb: 4,
              }}
            >
              {study.gallery.slice(1).map((src) => (
                <Box key={src} sx={{ position: 'relative', height: { xs: 200, md: 240 }, borderRadius: 2.5, overflow: 'hidden' }}>
                  <Image src={src} alt={`${study.clientLabel} campaign creative`} fill unoptimized sizes="(max-width: 900px) 100vw, 50vw" style={{ objectFit: 'cover' }} />
                </Box>
              ))}
            </Box>
          ) : null}

          {study.quote ? (
            <Box
              sx={{
                p: 3,
                mb: 4,
                borderRadius: 3,
                bgcolor: 'background.paper',
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <Typography sx={{ fontStyle: 'italic', mb: 1.5, lineHeight: 1.7 }}>{study.quote.text}</Typography>
              <Typography sx={{ fontWeight: 700 }}>{study.quote.attribution}</Typography>
            </Box>
          ) : null}

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
            <ConsultButton variant="contained" endIcon={<ArrowForward />}>
              {study.ctaLabel}
            </ConsultButton>
            <Button component={Link} href={study.relatedServiceHref} variant="outlined">
              Related service
            </Button>
          </Box>
        </Container>
      </Box>
    </SiteChrome>
  );
}
