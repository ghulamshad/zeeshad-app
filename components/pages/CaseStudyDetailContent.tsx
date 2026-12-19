'use client';

import Link from 'next/link';
import { Box, Container, Typography, Button } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import SiteChrome from '@/components/SiteChrome';
import type { CaseStudy } from '@/lib/content/caseStudies';

export default function CaseStudyDetailContent({ study }: { study: CaseStudy }) {
  return (
    <SiteChrome>
      <Box component="main" id="main-content" sx={{ bgcolor: 'background.default' }}>
        <Box sx={{ bgcolor: 'background.paper', borderBottom: '1px solid', borderColor: 'divider' }}>
          <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
            <Typography variant="overline" sx={{ color: 'primary.main', mb: 1.5, display: 'block' }}>
              Dummy case study · {study.industry}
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
              {study.clientLabel}
            </Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: '1.1rem', maxWidth: 640, lineHeight: 1.7 }}>
              {study.problem}
            </Typography>
          </Container>
        </Box>

        <Container maxWidth="md" sx={{ py: { xs: 7, md: 10 } }}>
          {[
            { title: 'Scope', body: study.scope },
            { title: 'Role', body: study.role },
            { title: 'Solution', body: study.solution },
            { title: 'Approach', body: study.approach },
          ].map((block) => (
            <Box key={block.title} sx={{ mb: 4 }}>
              <Typography variant="h2" component="h2" sx={{ fontSize: '1.25rem', mb: 1 }}>
                {block.title}
              </Typography>
              <Typography sx={{ color: 'text.secondary', lineHeight: 1.7 }}>{block.body}</Typography>
            </Box>
          ))}

          <Typography variant="h2" component="h2" sx={{ fontSize: '1.25rem', mb: 1.5 }}>
            Sample results
          </Typography>
          <Box component="ul" sx={{ pl: 2.5, mb: 4, color: 'text.secondary' }}>
            {study.results.map((result) => (
              <Box component="li" key={result} sx={{ mb: 1, lineHeight: 1.65 }}>
                {result}
              </Box>
            ))}
          </Box>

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

          <Button component={Link} href={study.ctaHref} variant="contained" endIcon={<ArrowForward />}>
            {study.ctaLabel}
          </Button>
        </Container>
      </Box>
    </SiteChrome>
  );
}
