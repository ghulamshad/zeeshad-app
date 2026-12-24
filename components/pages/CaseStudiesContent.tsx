'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Box, Container, Typography, Button } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import SiteChrome from '@/components/SiteChrome';
import ConsultButton from '@/components/consult/ConsultButton';
import { CASE_STUDIES_PAGE, PUBLISHED_CASE_STUDIES } from '@/lib/content/caseStudies';

export default function CaseStudiesContent() {
  return (
    <SiteChrome>
      <Box component="main" id="main-content" sx={{ bgcolor: 'background.default' }}>
        <Box sx={{ bgcolor: 'background.paper', borderBottom: '1px solid', borderColor: 'divider' }}>
          <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
            <Typography variant="overline" sx={{ color: 'primary.main', mb: 1.5, display: 'block' }}>
              Case studies
            </Typography>
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2rem', md: '2.75rem' },
                fontWeight: 800,
                letterSpacing: '-0.03em',
                mb: 2,
                maxWidth: 720,
              }}
            >
              {CASE_STUDIES_PAGE.headline}
            </Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: '1.1rem', maxWidth: 680, lineHeight: 1.7 }}>
              {CASE_STUDIES_PAGE.body}
            </Typography>
          </Container>
        </Box>

        <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
          <Typography variant="h2" component="h2" sx={{ mb: 3, fontSize: '1.5rem' }}>
            {CASE_STUDIES_PAGE.storiesTitle}
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
              gap: 2.5,
              mb: 6,
            }}
          >
            {PUBLISHED_CASE_STUDIES.map((study) => (
              <Box
                key={study.slug}
                sx={{
                  borderRadius: 3,
                  bgcolor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                  overflow: 'hidden',
                }}
              >
                <Box sx={{ position: 'relative', height: { xs: 200, md: 230 } }}>
                  <Image src={study.image} alt={study.clientLabel} fill unoptimized sizes="(max-width: 900px) 100vw, 50vw" style={{ objectFit: 'cover' }} />
                </Box>
                <Box sx={{ p: 3 }}>
                  <Typography variant="overline" sx={{ color: 'primary.main', mb: 1, display: 'block' }}>
                    {study.industry} · {study.period}
                  </Typography>
                  <Typography variant="h3" component="h3" sx={{ fontSize: '1.25rem', mb: 1 }}>
                    {study.headline}
                  </Typography>
                  <Typography sx={{ color: 'text.secondary', mb: 1.5, fontWeight: 700 }}>
                    {study.clientLabel}
                  </Typography>
                  <Typography sx={{ color: 'text.secondary', mb: 2, lineHeight: 1.65 }}>
                    {study.problem}
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                    {study.metrics.slice(0, 3).map((metric) => (
                      <Box
                        key={`${study.slug}-${metric.label}`}
                        sx={{
                          px: 1.25,
                          py: 0.6,
                          borderRadius: 999,
                          bgcolor: 'rgba(36,87,245,0.08)',
                          color: 'primary.main',
                          fontSize: '0.8rem',
                          fontWeight: 700,
                        }}
                      >
                        {metric.value} {metric.label}
                      </Box>
                    ))}
                  </Box>
                  <Button
                    component={Link}
                    href={`/case-studies/${study.slug}`}
                    endIcon={<ArrowForward />}
                    sx={{ px: 0, fontWeight: 700 }}
                  >
                    Read the story
                  </Button>
                </Box>
              </Box>
            ))}
          </Box>

          <Typography variant="h2" component="h2" sx={{ mb: 3, fontSize: '1.5rem' }}>
            {CASE_STUDIES_PAGE.processTitle}
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
              gap: 2,
              mb: 6,
            }}
          >
            {CASE_STUDIES_PAGE.process.map((item, i) => (
              <Box
                key={item.title}
                sx={{
                  p: 3,
                  borderRadius: 2.5,
                  bgcolor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              >
                <Typography sx={{ color: 'primary.main', fontWeight: 800, mb: 1, fontSize: '0.8rem' }}>
                  0{i + 1}
                </Typography>
                <Typography sx={{ fontWeight: 700, mb: 1 }}>{item.title}</Typography>
                <Typography sx={{ color: 'text.secondary', lineHeight: 1.65 }}>{item.line}</Typography>
              </Box>
            ))}
          </Box>

          <ConsultButton variant="contained" endIcon={<ArrowForward />}>
            Talk about your project
          </ConsultButton>
        </Container>
      </Box>
    </SiteChrome>
  );
}
