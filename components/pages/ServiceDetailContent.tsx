'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Box, Container, Typography, Button } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import SiteChrome from '@/components/SiteChrome';
import MarketingClosing from '@/components/pages/MarketingClosing';
import { SCOPING_CTA } from '@/lib/content/marketing';
import {
  getParentGroup,
  type ServicePage,
} from '@/lib/content/serviceCatalog';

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

type ServiceDetailContentProps = {
  service: ServicePage;
};

export default function ServiceDetailContent({ service }: ServiceDetailContentProps) {
  const group = getParentGroup(service);
  const isParent = !service.parentSlug;
  const related = isParent
    ? group?.children ?? []
    : (group?.children ?? []).filter((child) => child.slug !== service.slug);

  return (
    <SiteChrome>
      <Box component="main" id="main-content" sx={{ bgcolor: 'background.default' }}>
        <Box sx={{ bgcolor: 'background.paper', borderBottom: '1px solid', borderColor: 'divider' }}>
          <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
            <Typography variant="overline" sx={{ color: 'primary.main', mb: 1.5, display: 'block' }}>
              {group && !isParent ? (
                <Box component={Link} href={group.href} sx={{ color: 'inherit', textDecoration: 'none' }}>
                  {group.title}
                </Box>
              ) : (
                'Services'
              )}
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
              {service.hero}
            </Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: '1.05rem', maxWidth: 640, mb: 3, lineHeight: 1.75 }}>
              {service.heroBody}
            </Typography>
            <Button component={Link} href={SCOPING_CTA.href} variant="contained" endIcon={<ArrowForward />}>
              {SCOPING_CTA.label}
            </Button>
          </Container>
        </Box>

        <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1.1fr 0.9fr' },
              gap: 4,
              mb: 6,
              alignItems: 'center',
            }}
          >
            <Box>
              <Typography variant="h2" component="h2" sx={{ fontSize: '1.35rem', mb: 2 }}>
                What this covers
              </Typography>
              <Typography sx={{ color: 'text.secondary', lineHeight: 1.75, mb: 3 }}>{service.body}</Typography>
              <Box component="ul" sx={{ m: 0, pl: 2.5, color: 'text.secondary' }}>
                {service.points.map((point) => (
                  <Box component="li" key={point} sx={{ mb: 1, lineHeight: 1.65 }}>
                    {point}
                  </Box>
                ))}
              </Box>
            </Box>
            <Box
              sx={{
                position: 'relative',
                width: '100%',
                height: { xs: 240, md: 320 },
                borderRadius: 3,
                overflow: 'hidden',
              }}
            >
              <Image src={service.image} alt={service.title} fill unoptimized sizes="520px" style={{ objectFit: 'cover' }} />
            </Box>
          </Box>

          {related.length > 0 && (
            <>
              <Typography variant="h2" component="h2" sx={{ fontSize: '1.35rem', mb: 2 }}>
                {isParent ? `${service.title} services` : `More in ${group?.title}`}
              </Typography>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
                  gap: 3,
                  mb: 5,
                }}
              >
                {related.map((item) => (
                  <Box key={item.slug} sx={cardSx}>
                    <Typography sx={{ fontWeight: 700, mb: 1.5, fontSize: '1.1rem' }}>{item.title}</Typography>
                    <Typography sx={{ color: 'text.secondary', mb: 2.5, lineHeight: 1.65, flexGrow: 1 }}>
                      {item.body}
                    </Typography>
                    <Button
                      component={Link}
                      href={item.href}
                      variant="outlined"
                      endIcon={<ArrowForward />}
                      sx={{ alignSelf: 'flex-start' }}
                    >
                      Learn more
                    </Button>
                  </Box>
                ))}
              </Box>
            </>
          )}

          <Button component={Link} href="/services" variant="text" sx={{ mr: 2 }}>
            All services
          </Button>
          <Button component={Link} href={SCOPING_CTA.href} variant="contained" endIcon={<ArrowForward />}>
            {SCOPING_CTA.label}
          </Button>
        </Container>

        <MarketingClosing />
      </Box>
    </SiteChrome>
  );
}
