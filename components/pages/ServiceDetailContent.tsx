'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Box, Container, Typography, Button } from '@mui/material';
import { ArrowForward, CheckCircle, ExpandMore } from '@mui/icons-material';
import SiteChrome from '@/components/SiteChrome';
import { SCOPING_CTA } from '@/lib/content/marketing';
import { COMPANY } from '@/lib/content/site';
import { getServiceDetail } from '@/lib/content/serviceDetails';
import {
  getParentGroup,
  type ServicePage,
} from '@/lib/content/serviceCatalog';

const cardSx = {
  p: 3,
  borderRadius: 3,
  bgcolor: '#fff',
  border: '1px solid #E3E7EF',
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
  const detail = getServiceDetail(service.slug);
  const related = isParent
    ? group?.children ?? []
    : (group?.children ?? []).filter((child) => child.slug !== service.slug);
  const [openFaq, setOpenFaq] = useState<string | false>(detail?.faqs[0]?.q ?? false);

  const hero = detail?.hero ?? service.hero;
  const heroBody = detail?.heroBody ?? service.heroBody;

  return (
    <SiteChrome>
      <Box component="main" id="main-content" sx={{ bgcolor: '#F5F7FB' }}>
        <Box
          sx={{
            position: 'relative',
            overflow: 'hidden',
            bgcolor: '#0B1324',
            color: '#fff',
          }}
        >
          <Box
            aria-hidden
            sx={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at 85% 20%, rgba(36,87,245,0.38), transparent 32%), radial-gradient(circle at 10% 90%, rgba(255,89,0,0.22), transparent 28%)',
            }}
          />
          <Container maxWidth="lg" sx={{ position: 'relative', py: { xs: 7, md: 10 } }}>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '1.05fr 0.95fr' },
                gap: { xs: 4, md: 6 },
                alignItems: 'center',
              }}
            >
              <Box>
                <Typography
                  variant="overline"
                  sx={{ color: '#FF5900', mb: 1.5, display: 'block', letterSpacing: '0.12em' }}
                >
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
                    fontSize: { xs: '2rem', md: '3rem' },
                    fontWeight: 800,
                    letterSpacing: '-0.03em',
                    mb: 2,
                    color: '#fff',
                    maxWidth: 640,
                  }}
                >
                  {hero}
                </Typography>
                <Typography sx={{ color: 'rgba(255,255,255,0.76)', fontSize: '1.05rem', maxWidth: 560, mb: 3.5, lineHeight: 1.75 }}>
                  {heroBody}
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
                  <Button component={Link} href={SCOPING_CTA.href} variant="contained" endIcon={<ArrowForward />}>
                    {SCOPING_CTA.label}
                  </Button>
                  <Button
                    component={Link}
                    href="/services"
                    variant="outlined"
                    sx={{
                      borderColor: 'rgba(255,255,255,0.35)',
                      color: '#fff',
                      '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.06)' },
                    }}
                  >
                    All services
                  </Button>
                </Box>
              </Box>
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  height: { xs: 240, md: 380 },
                  borderRadius: 4,
                  overflow: 'hidden',
                  boxShadow: '0 24px 60px rgba(0,0,0,0.35)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  unoptimized
                  sizes="(max-width: 900px) 100vw, 560px"
                  style={{ objectFit: 'cover' }}
                />
              </Box>
            </Box>
          </Container>
        </Box>

        {detail ? (
          <>
            <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                  gap: 4,
                  alignItems: 'start',
                }}
              >
                <Box>
                  <Typography variant="overline" sx={{ color: '#FF5900', display: 'block', mb: 1 }}>
                    Why it matters
                  </Typography>
                  <Typography variant="h2" sx={{ fontSize: { xs: '1.6rem', md: '2rem' }, mb: 2 }}>
                    {detail.whyTitle}
                  </Typography>
                  <Typography sx={{ color: 'text.secondary', fontSize: '1.05rem', lineHeight: 1.75 }}>
                    {detail.whyBody}
                  </Typography>
                </Box>
                <Box
                  sx={{
                    bgcolor: '#fff',
                    border: '1px solid #E3E7EF',
                    borderRadius: 3,
                    p: { xs: 2.5, md: 3.5 },
                  }}
                >
                  {detail.whyPoints.map((point) => (
                    <Box key={point} sx={{ display: 'flex', gap: 1.25, mb: 1.5, alignItems: 'flex-start' }}>
                      <CheckCircle sx={{ color: '#2457F5', fontSize: 20, mt: '2px' }} />
                      <Typography sx={{ color: '#0B1324', lineHeight: 1.6 }}>{point}</Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Container>

            <Box sx={{ bgcolor: '#fff', borderTop: '1px solid #E3E7EF', borderBottom: '1px solid #E3E7EF' }}>
              <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
                <Typography variant="overline" sx={{ color: '#FF5900', display: 'block', mb: 1 }}>
                  What we deliver
                </Typography>
                <Typography variant="h2" sx={{ fontSize: { xs: '1.6rem', md: '2rem' }, mb: 4, maxWidth: 720 }}>
                  {detail.featuresTitle}
                </Typography>
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' },
                    gap: 2.5,
                  }}
                >
                  {detail.features.map((feature, index) => (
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
            </Box>

            <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
              <Typography variant="overline" sx={{ color: '#FF5900', display: 'block', mb: 1 }}>
                Included
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '1.6rem', md: '2rem' }, mb: 4 }}>
                {detail.offeringsTitle}
              </Typography>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                  gap: 2.5,
                }}
              >
                {detail.offerings.map((item) => (
                  <Box
                    key={item.title}
                    sx={{
                      ...cardSx,
                      borderLeft: '4px solid #2457F5',
                    }}
                  >
                    <Typography sx={{ fontWeight: 800, mb: 1 }}>{item.title}</Typography>
                    <Typography sx={{ color: 'text.secondary', lineHeight: 1.65 }}>{item.body}</Typography>
                  </Box>
                ))}
              </Box>
            </Container>

            <Box sx={{ bgcolor: '#0B1324', color: '#fff' }}>
              <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
                <Typography variant="overline" sx={{ color: '#FF5900', display: 'block', mb: 1 }}>
                  Process
                </Typography>
                <Typography variant="h2" sx={{ fontSize: { xs: '1.6rem', md: '2rem' }, mb: 1.5, color: '#fff' }}>
                  {detail.processTitle}
                </Typography>
                <Typography sx={{ color: 'rgba(255,255,255,0.7)', mb: 4, maxWidth: 640, lineHeight: 1.7 }}>
                  {detail.processBody}
                </Typography>
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' },
                    gap: 2.5,
                  }}
                >
                  {detail.process.map((step, index) => (
                    <Box
                      key={step.title}
                      sx={{
                        p: 3,
                        borderRadius: 3,
                        bgcolor: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.08)',
                      }}
                    >
                      <Box
                        sx={{
                          width: 36,
                          height: 36,
                          borderRadius: '50%',
                          bgcolor: '#2457F5',
                          color: '#fff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 800,
                          mb: 1.5,
                        }}
                      >
                        {index + 1}
                      </Box>
                      <Typography sx={{ fontWeight: 800, mb: 1, color: '#fff' }}>{step.title}</Typography>
                      <Typography sx={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.65 }}>{step.body}</Typography>
                    </Box>
                  ))}
                </Box>
              </Container>
            </Box>

            <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
              <Typography variant="overline" sx={{ color: '#FF5900', display: 'block', mb: 1 }}>
                FAQ
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '1.6rem', md: '2rem' }, mb: 3 }}>
                Questions about {service.title.toLowerCase()}
              </Typography>
              <Box sx={{ bgcolor: '#fff', border: '1px solid #E3E7EF', borderRadius: 3, px: { xs: 2, md: 3 } }}>
                {detail.faqs.map((item) => {
                  const open = openFaq === item.q;
                  return (
                    <Box key={item.q} sx={{ borderBottom: '1px solid #E3E7EF', py: 2 }}>
                      <Box
                        component="button"
                        type="button"
                        aria-expanded={open}
                        onClick={() => setOpenFaq(open ? false : item.q)}
                        sx={{
                          width: '100%',
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: 2,
                          bgcolor: 'transparent',
                          border: 0,
                          p: 0,
                          cursor: 'pointer',
                          textAlign: 'left',
                          font: 'inherit',
                        }}
                      >
                        <Typography sx={{ fontWeight: 700, color: '#0B1324' }}>{item.q}</Typography>
                        <ExpandMore
                          sx={{
                            color: '#2457F5',
                            transform: open ? 'rotate(180deg)' : 'none',
                            transition: 'transform 0.15s',
                          }}
                        />
                      </Box>
                      {open ? (
                        <Typography sx={{ color: 'text.secondary', mt: 1.25, lineHeight: 1.7, pr: { md: 4 } }}>
                          {item.a}
                        </Typography>
                      ) : null}
                    </Box>
                  );
                })}
              </Box>
            </Container>
          </>
        ) : null}

        {related.length > 0 && (
          <Container maxWidth="lg" sx={{ pb: { xs: 7, md: 10 } }}>
            <Typography variant="h2" sx={{ fontSize: { xs: '1.5rem', md: '1.85rem' }, mb: 3 }}>
              {isParent ? `${service.title} services` : `More in ${group?.title}`}
            </Typography>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
                gap: 3,
              }}
            >
              {related.map((item) => (
                <Box key={item.slug} sx={{ ...cardSx, p: 0, overflow: 'hidden' }}>
                  <Box sx={{ position: 'relative', width: '100%', height: 150 }}>
                    <Image src={item.image} alt={item.title} fill unoptimized sizes="360px" style={{ objectFit: 'cover' }} />
                  </Box>
                  <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                    <Typography sx={{ fontWeight: 800, mb: 1.25 }}>{item.title}</Typography>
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
                </Box>
              ))}
            </Box>
          </Container>
        )}

        <Box sx={{ bgcolor: '#fff', borderTop: '1px solid #E3E7EF' }}>
          <Container maxWidth="lg" sx={{ py: { xs: 7, md: 9 } }}>
            <Typography variant="h2" sx={{ fontSize: { xs: '1.6rem', md: '2rem' }, mb: 2, maxWidth: 720 }}>
              {detail?.ctaTitle ?? 'Have a project in mind? Feel free to contact us and say hello.'}
            </Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: '1.05rem', lineHeight: 1.75, mb: 3, maxWidth: 640 }}>
              {detail?.ctaBody ?? 'We are happy to answer questions and help you decide which of our services best fit your needs.'}
            </Typography>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
                gap: 2,
                mb: 3.5,
              }}
            >
              <Box>
                <Typography sx={{ color: '#FF5900', fontWeight: 800, fontSize: '0.78rem', letterSpacing: '0.08em', mb: 0.5 }}>
                  EMAIL
                </Typography>
                <Box component="a" href={`mailto:${COMPANY.email}`} sx={{ color: '#0B1324', textDecoration: 'none', fontWeight: 600 }}>
                  {COMPANY.email}
                </Box>
              </Box>
              <Box>
                <Typography sx={{ color: '#FF5900', fontWeight: 800, fontSize: '0.78rem', letterSpacing: '0.08em', mb: 0.5 }}>
                  PHONE
                </Typography>
                <Box component="a" href={`tel:${COMPANY.phoneTel}`} sx={{ color: '#0B1324', textDecoration: 'none', fontWeight: 600 }}>
                  {COMPANY.phoneDisplay}
                </Box>
              </Box>
              <Box>
                <Typography sx={{ color: '#FF5900', fontWeight: 800, fontSize: '0.78rem', letterSpacing: '0.08em', mb: 0.5 }}>
                  OFFICE
                </Typography>
                <Typography sx={{ color: '#0B1324', fontWeight: 600, lineHeight: 1.6 }}>
                  {COMPANY.addressLines.join(', ')}
                </Typography>
              </Box>
            </Box>
            <Button component={Link} href="/contact" variant="contained" endIcon={<ArrowForward />}>
              Contact us
            </Button>
          </Container>
        </Box>
      </Box>
    </SiteChrome>
  );
}
