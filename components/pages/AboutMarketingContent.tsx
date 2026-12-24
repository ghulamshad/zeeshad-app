'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Box, Container, Typography, Button } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import SiteChrome from '@/components/SiteChrome';
import ConsultButton from '@/components/consult/ConsultButton';
import MarketingClosing from '@/components/pages/MarketingClosing';
import PageHero from '@/components/pages/PageHero';
import { ABOUT_PAGE } from '@/lib/content/marketing';
import { COMPANY } from '@/lib/content/site';

const cardSx = {
  p: 3,
  borderRadius: 3,
  bgcolor: 'background.paper',
  border: '1px solid',
  borderColor: 'divider',
  height: '100%',
} as const;

export default function AboutMarketingContent() {
  return (
    <SiteChrome>
      <Box component="main" id="main-content" sx={{ bgcolor: 'background.default' }}>
        <PageHero
          title={ABOUT_PAGE.hero}
          body={ABOUT_PAGE.body}
          image="/images/photos/about-hero.jpg"
          imageAlt="ZeeShad planning websites, software, and digital work"
          stats={ABOUT_PAGE.stats.slice(0, 3)}
          actions={
            <ConsultButton variant="contained" endIcon={<ArrowForward />}>
              Schedule a Free Consultation
            </ConsultButton>
          }
        />

        <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
          <Typography sx={{ color: 'text.secondary', fontSize: { xs: '1.02rem', md: '1.12rem' }, maxWidth: 820, lineHeight: 1.8, mb: { xs: 6, md: 8 } }}>
            {ABOUT_PAGE.intro}
          </Typography>

          <Box sx={{ textAlign: { xs: 'left', md: 'center' }, mb: { xs: 6, md: 8 } }}>
            <Typography variant="h2" sx={{ fontSize: { xs: '1.7rem', md: '2.15rem' }, mb: 2 }}>
              {ABOUT_PAGE.whyTitle}
            </Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: '1.05rem', lineHeight: 1.8, maxWidth: 760, mx: { md: 'auto' } }}>
              {ABOUT_PAGE.whyBody}
            </Typography>
          </Box>
        </Container>

        <Box sx={{ bgcolor: 'background.paper', borderTop: '1px solid', borderBottom: '1px solid', borderColor: 'divider' }}>
          <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
            <Box sx={{ textAlign: { xs: 'left', md: 'center' }, mb: 5 }}>
              <Typography variant="h2" sx={{ fontSize: { xs: '1.7rem', md: '2.15rem' }, mb: 1.5 }}>
                {ABOUT_PAGE.storyTitle}
              </Typography>
              <Typography sx={{ color: 'text.secondary', fontSize: '1.05rem' }}>{ABOUT_PAGE.storyLead}</Typography>
            </Box>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                gap: 3,
              }}
            >
              {ABOUT_PAGE.story.map((chapter, index) => (
                <Box key={chapter.title} sx={cardSx}>
                  <Typography sx={{ color: '#2457F5', fontWeight: 800, fontSize: '0.78rem', letterSpacing: '0.12em', mb: 1 }}>
                    {String(index + 1).padStart(2, '0')}
                  </Typography>
                  <Typography sx={{ fontWeight: 800, mb: 1.25, fontSize: '1.15rem' }}>{chapter.title}</Typography>
                  <Typography sx={{ color: 'text.secondary', lineHeight: 1.7 }}>{chapter.body}</Typography>
                </Box>
              ))}
            </Box>
          </Container>
        </Box>

        <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
          <Box sx={{ textAlign: { xs: 'left', md: 'center' }, mb: 4 }}>
            <Typography variant="h2" sx={{ fontSize: { xs: '1.7rem', md: '2.15rem' }, mb: 1.5 }}>
              {ABOUT_PAGE.proofTitle}
            </Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: '1.05rem', lineHeight: 1.75, maxWidth: 720, mx: { md: 'auto' } }}>
              {ABOUT_PAGE.proofBody}
            </Typography>
          </Box>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' },
              gap: 2,
              mb: { xs: 7, md: 10 },
            }}
          >
            {ABOUT_PAGE.stats.map((stat) => (
              <Box
                key={stat.label}
                sx={{
                  ...cardSx,
                  textAlign: 'center',
                  py: 3.5,
                }}
              >
                <Typography sx={{ fontWeight: 800, fontSize: { xs: '1.7rem', md: '2rem' }, color: '#2457F5', mb: 0.5 }}>
                  {stat.value}
                </Typography>
                <Typography sx={{ color: 'text.secondary', fontWeight: 600 }}>{stat.label}</Typography>
              </Box>
            ))}
          </Box>

          <Typography variant="h2" sx={{ fontSize: { xs: '1.7rem', md: '2.15rem' }, mb: 3, textAlign: { xs: 'left', md: 'center' } }}>
            {ABOUT_PAGE.servicesTitle}
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' },
              gap: 3,
              mb: 4,
            }}
          >
            {ABOUT_PAGE.services.map((service) => (
              <Box
                key={service.title}
                sx={{
                  ...cardSx,
                  p: 0,
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <Box sx={{ position: 'relative', width: '100%', height: 168, bgcolor: '#0B1324' }}>
                  <Image src={service.image} alt={service.title} fill unoptimized sizes="(max-width: 900px) 100vw, 360px" style={{ objectFit: 'cover' }} />
                </Box>
                <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <Typography sx={{ fontWeight: 800, mb: 1.25, fontSize: '1.12rem' }}>{service.title}</Typography>
                  <Typography sx={{ color: 'text.secondary', mb: 2.5, lineHeight: 1.65, flexGrow: 1 }}>{service.body}</Typography>
                  <Button component={Link} href={service.href} variant="outlined" endIcon={<ArrowForward />} sx={{ alignSelf: 'flex-start' }}>
                    Learn More
                  </Button>
                </Box>
              </Box>
            ))}
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' },
              gap: 2.5,
            }}
          >
            {ABOUT_PAGE.features.map((feature) => (
              <Box key={feature.title} sx={cardSx}>
                <Typography sx={{ fontWeight: 800, mb: 1.15 }}>{feature.title}</Typography>
                <Typography sx={{ color: 'text.secondary', lineHeight: 1.65, fontSize: '0.95rem' }}>{feature.body}</Typography>
              </Box>
            ))}
          </Box>
        </Container>

        <Box sx={{ bgcolor: '#0B1324', color: '#fff' }}>
          <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
            <Typography variant="h2" sx={{ fontSize: { xs: '1.7rem', md: '2.15rem' }, mb: 2, color: '#fff', maxWidth: 720 }}>
              {ABOUT_PAGE.teamTitle}
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.74)', fontSize: '1.05rem', lineHeight: 1.8, maxWidth: 760, mb: { xs: 5, md: 7 } }}>
              {ABOUT_PAGE.teamBody}
            </Typography>
            <Typography variant="h3" sx={{ fontSize: { xs: '1.35rem', md: '1.6rem' }, mb: 3, color: '#fff' }}>
              {ABOUT_PAGE.teamLeadTitle}
            </Typography>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '280px 1fr' },
                gap: { xs: 3, md: 4 },
                alignItems: 'center',
                p: { xs: 2.5, md: 3.5 },
                borderRadius: 3,
                bgcolor: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  height: { xs: 280, md: 320 },
                  borderRadius: 2.5,
                  overflow: 'hidden',
                  bgcolor: '#111827',
                }}
              >
                <Image
                  src="/images/founder.jpeg"
                  alt="ZeeShad Founder and CEO"
                  fill
                  unoptimized
                  sizes="(max-width: 900px) 100vw, 280px"
                  style={{ objectFit: 'cover', objectPosition: 'center top' }}
                />
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 800, fontSize: '1.35rem', mb: 0.5 }}>{ABOUT_PAGE.founderName}</Typography>
                <Typography sx={{ color: '#7AD4E8', fontWeight: 700, mb: 2 }}>{ABOUT_PAGE.founderRole}</Typography>
                <Typography sx={{ color: 'rgba(255,255,255,0.76)', lineHeight: 1.75, mb: 2.5 }}>{ABOUT_PAGE.founderBody}</Typography>
                <Typography sx={{ color: 'rgba(255,255,255,0.86)', mb: 0.75 }}>
                  Phone:{' '}
                  <Box component="a" href={`tel:${COMPANY.phoneTel}`} sx={{ color: '#fff', textDecoration: 'none' }}>
                    {COMPANY.phoneDisplay}
                  </Box>
                </Typography>
                <Typography sx={{ color: 'rgba(255,255,255,0.86)' }}>
                  Email:{' '}
                  <Box component="a" href={`mailto:${COMPANY.email}`} sx={{ color: '#fff', textDecoration: 'none' }}>
                    {COMPANY.email}
                  </Box>
                </Typography>
              </Box>
            </Box>
          </Container>
        </Box>

        <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.7rem', md: '2.15rem' }, mb: 3, textAlign: { xs: 'left', md: 'center' } }}>
            {ABOUT_PAGE.industriesTitle}
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.25, justifyContent: { md: 'center' }, mb: { xs: 6, md: 8 } }}>
            {ABOUT_PAGE.industries.map((industry) => (
              <Box
                key={industry}
                sx={{
                  px: 1.6,
                  py: 0.85,
                  borderRadius: 999,
                  border: '1px solid',
                  borderColor: 'divider',
                  bgcolor: 'background.paper',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                }}
              >
                {industry}
              </Box>
            ))}
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1.15fr 0.85fr' },
              gap: 3,
            }}
          >
            <Box sx={cardSx}>
              <Typography sx={{ fontWeight: 800, mb: 1.5, fontSize: '1.2rem' }}>{ABOUT_PAGE.placeTitle}</Typography>
              <Typography sx={{ color: 'text.secondary', lineHeight: 1.7 }}>{ABOUT_PAGE.placeBody}</Typography>
            </Box>
            <Box sx={cardSx}>
              <Typography sx={{ fontWeight: 800, mb: 2 }}>{COMPANY.legalName}</Typography>
              {COMPANY.addressLines.map((line) => (
                <Typography key={line} sx={{ color: 'text.secondary', lineHeight: 1.65 }}>
                  {line}
                </Typography>
              ))}
              <Typography sx={{ color: 'text.secondary', mt: 1.5 }}>
                <Box component={Link} href={`mailto:${COMPANY.email}`} sx={{ color: 'primary.main' }}>
                  {COMPANY.email}
                </Box>
              </Typography>
              <Typography sx={{ color: 'text.secondary' }}>
                <Box component={Link} href={`tel:${COMPANY.phoneTel}`} sx={{ color: 'primary.main' }}>
                  {COMPANY.phoneDisplay}
                </Box>
              </Typography>
            </Box>
          </Box>
        </Container>

        <Box sx={{ bgcolor: '#0B1324', color: '#fff' }}>
          <Container maxWidth="lg" sx={{ py: { xs: 7, md: 9 } }}>
            <Typography variant="h2" sx={{ fontSize: { xs: '1.6rem', md: '2rem' }, mb: 2, color: '#fff', maxWidth: 720 }}>
              {ABOUT_PAGE.contactTitle}
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.72)', fontSize: '1.05rem', lineHeight: 1.75, mb: 3, maxWidth: 640 }}>
              {ABOUT_PAGE.contactBody}
            </Typography>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
                gap: 2.5,
                mb: 3.5,
              }}
            >
              <Box>
                <Typography sx={{ color: '#FF5900', fontWeight: 800, fontSize: '0.78rem', letterSpacing: '0.08em', mb: 0.75 }}>
                  EMAIL
                </Typography>
                <Box component="a" href={`mailto:${COMPANY.email}`} sx={{ color: '#fff', textDecoration: 'none' }}>
                  {COMPANY.email}
                </Box>
              </Box>
              <Box>
                <Typography sx={{ color: '#FF5900', fontWeight: 800, fontSize: '0.78rem', letterSpacing: '0.08em', mb: 0.75 }}>
                  PHONE
                </Typography>
                <Box component="a" href={`tel:${COMPANY.phoneTel}`} sx={{ color: '#fff', textDecoration: 'none' }}>
                  {COMPANY.phoneDisplay}
                </Box>
              </Box>
              <Box>
                <Typography sx={{ color: '#FF5900', fontWeight: 800, fontSize: '0.78rem', letterSpacing: '0.08em', mb: 0.75 }}>
                  OFFICE
                </Typography>
                <Typography sx={{ color: '#fff', lineHeight: 1.6 }}>{COMPANY.addressLines.join(', ')}</Typography>
              </Box>
            </Box>
            <ConsultButton variant="contained" endIcon={<ArrowForward />}>
              Contact us
            </ConsultButton>
          </Container>
        </Box>

        <MarketingClosing />
      </Box>
    </SiteChrome>
  );
}
