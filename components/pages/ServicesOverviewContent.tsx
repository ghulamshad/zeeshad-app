'use client';

import Link from 'next/link';
import { Box, Container, Typography, Button } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import SiteChrome from '@/components/SiteChrome';
import MarketingClosing from '@/components/pages/MarketingClosing';
import { SCOPING_CTA, SERVICES_OVERVIEW } from '@/lib/content/marketing';
import { SERVICE_GROUPS } from '@/lib/content/serviceCatalog';

const cardSx = {
  p: 3,
  borderRadius: 3,
  bgcolor: 'background.paper',
  border: '1px solid',
  borderColor: 'divider',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
} as const;

export default function ServicesOverviewContent() {
  return (
    <SiteChrome>
      <Box component="main" id="main-content" sx={{ bgcolor: 'background.default' }}>
        <Box sx={{ bgcolor: 'background.paper', borderBottom: '1px solid', borderColor: 'divider' }}>
          <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
            <Typography variant="overline" sx={{ color: 'primary.main', mb: 1.5, display: 'block' }}>
              Services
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
              {SERVICES_OVERVIEW.hero}
            </Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: '1.05rem', maxWidth: 640, lineHeight: 1.75 }}>
              {SERVICES_OVERVIEW.body}
            </Typography>
          </Container>
        </Box>

        <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
              gap: 3,
              mb: 5,
            }}
          >
            {SERVICE_GROUPS.map((group) => (
              <Box key={group.slug} sx={cardSx}>
                <Typography sx={{ fontWeight: 700, mb: 1.5, fontSize: '1.15rem' }}>{group.title}</Typography>
                <Typography sx={{ color: 'text.secondary', mb: 2, lineHeight: 1.65, flexGrow: 1 }}>
                  {group.body}
                </Typography>
                {group.children.length > 0 && (
                  <Box component="ul" sx={{ m: 0, mb: 2.5, pl: 2.25, color: 'text.secondary' }}>
                    {group.children.map((child) => (
                      <Box component="li" key={child.slug} sx={{ mb: 0.75 }}>
                        <Box
                          component={Link}
                          href={child.href}
                          sx={{ color: 'inherit', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}
                        >
                          {child.title}
                        </Box>
                      </Box>
                    ))}
                  </Box>
                )}
                <Button
                  component={Link}
                  href={group.href}
                  variant="outlined"
                  endIcon={<ArrowForward />}
                  sx={{ alignSelf: 'flex-start' }}
                >
                  Learn more
                </Button>
              </Box>
            ))}
          </Box>

          <Button component={Link} href={SCOPING_CTA.href} variant="contained" endIcon={<ArrowForward />}>
            {SCOPING_CTA.label}
          </Button>
        </Container>

        <MarketingClosing />
      </Box>
    </SiteChrome>
  );
}
