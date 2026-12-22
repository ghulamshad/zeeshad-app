'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Box, Container, Typography, Button } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import SiteChrome from '@/components/SiteChrome';
import MarketingClosing from '@/components/pages/MarketingClosing';
import { SCOPING_CTA, SERVICE_CARD_COPY, SERVICES_OVERVIEW } from '@/lib/content/marketing';
import { SERVICE_GROUPS, type ServicePage } from '@/lib/content/serviceCatalog';
import { BLOG_POSTS } from '@/lib/content/blog';
import { COMPANY } from '@/lib/content/site';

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

function ServiceCard({ service }: { service: ServicePage }) {
  return (
    <Box sx={cardSx}>
      <Box sx={{ position: 'relative', width: '100%', height: 168 }}>
        <Image
          src={service.image}
          alt={service.title}
          fill
          unoptimized
          sizes="(max-width: 900px) 100vw, 360px"
          style={{ objectFit: 'cover' }}
        />
      </Box>
      <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <Typography sx={{ fontWeight: 800, mb: 1.25, fontSize: '1.15rem' }}>{service.title}</Typography>
        <Typography sx={{ color: 'text.secondary', mb: 2.5, lineHeight: 1.65, flexGrow: 1 }}>
          {SERVICE_CARD_COPY[service.slug] ?? service.body}
        </Typography>
        <Button
          component={Link}
          href={service.href}
          variant="outlined"
          endIcon={<ArrowForward />}
          sx={{ alignSelf: 'flex-start' }}
        >
          Learn more
        </Button>
      </Box>
    </Box>
  );
}

export default function ServicesOverviewContent() {
  const latestPosts = BLOG_POSTS.slice(0, 3);

  return (
    <SiteChrome>
      <Box component="main" id="main-content" sx={{ bgcolor: 'background.default' }}>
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
                gridTemplateColumns: { xs: '1fr', md: '1.1fr 0.9fr' },
                gap: { xs: 4, md: 6 },
                alignItems: 'center',
              }}
            >
              <Box>
                <Typography variant="overline" sx={{ color: '#FF5900', mb: 1.5, display: 'block' }}>
                  Services
                </Typography>
                <Typography
                  variant="h1"
                  sx={{
                    fontSize: { xs: '2rem', md: '3rem' },
                    fontWeight: 800,
                    letterSpacing: '-0.03em',
                    mb: 2,
                    color: '#fff',
                    maxWidth: 720,
                  }}
                >
                  {SERVICES_OVERVIEW.hero}
                </Typography>
                <Typography sx={{ color: 'rgba(255,255,255,0.76)', fontSize: '1.05rem', maxWidth: 640, lineHeight: 1.75, mb: 3 }}>
                  {SERVICES_OVERVIEW.body}
                </Typography>
                <Button component={Link} href={SCOPING_CTA.href} variant="contained" endIcon={<ArrowForward />}>
                  {SCOPING_CTA.label}
                </Button>
              </Box>
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  height: { xs: 220, md: 340 },
                  borderRadius: 4,
                  overflow: 'hidden',
                  boxShadow: '0 24px 60px rgba(0,0,0,0.35)',
                }}
              >
                <Image
                  src="/images/uploads/2025/10/web-development-img.webp"
                  alt="ZeeShad digital services"
                  fill
                  unoptimized
                  sizes="(max-width: 900px) 100vw, 520px"
                  style={{ objectFit: 'cover' }}
                />
              </Box>
            </Box>
          </Container>
        </Box>

        <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
          {SERVICE_GROUPS.map((group) => {
            const cards = group.children.length > 0 ? group.children : [group];
            return (
              <Box key={group.slug} sx={{ mb: { xs: 6, md: 8 } }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: { xs: 'flex-start', sm: 'center' },
                    justifyContent: 'space-between',
                    gap: 2,
                    flexDirection: { xs: 'column', sm: 'row' },
                    mb: 3,
                  }}
                >
                  <Box>
                    <Typography variant="overline" sx={{ color: '#FF5900', display: 'block', mb: 0.5 }}>
                      Services
                    </Typography>
                    <Typography variant="h2" sx={{ fontSize: { xs: '1.5rem', md: '1.85rem' } }}>
                      {group.title}
                    </Typography>
                  </Box>
                  <Button component={Link} href={group.href} variant="text" endIcon={<ArrowForward />}>
                    View {group.title}
                  </Button>
                </Box>
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                      xs: '1fr',
                      sm: '1fr 1fr',
                      md: 'repeat(3, 1fr)',
                    },
                    gap: 3,
                  }}
                >
                  {cards.map((service) => (
                    <ServiceCard key={service.slug} service={service} />
                  ))}
                </Box>
              </Box>
            );
          })}
        </Container>

        <Box sx={{ bgcolor: 'background.paper', borderTop: '1px solid', borderBottom: '1px solid', borderColor: 'divider' }}>
          <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                gap: 4,
                alignItems: 'center',
              }}
            >
              <Box>
                <Typography variant="h2" sx={{ fontSize: { xs: '1.6rem', md: '2rem' }, mb: 2 }}>
                  {SERVICES_OVERVIEW.whyTitle}
                </Typography>
                <Typography sx={{ color: 'text.secondary', fontSize: '1.05rem', lineHeight: 1.75, mb: 3 }}>
                  {SERVICES_OVERVIEW.whyBody}
                </Typography>
                <Button component={Link} href="/about" variant="outlined" endIcon={<ArrowForward />}>
                  About ZeeShad
                </Button>
              </Box>
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  height: { xs: 220, md: 320 },
                  borderRadius: 3,
                  overflow: 'hidden',
                }}
              >
                <Image
                  src="/images/ai/handshake.jpg"
                  alt="ZeeShad team planning a client engagement"
                  fill
                  unoptimized
                  sizes="560px"
                  style={{ objectFit: 'cover' }}
                />
              </Box>
            </Box>
          </Container>
        </Box>

        <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: { xs: 'flex-start', sm: 'center' },
              justifyContent: 'space-between',
              gap: 2,
              flexDirection: { xs: 'column', sm: 'row' },
              mb: 3,
            }}
          >
            <Typography variant="h2" sx={{ fontSize: { xs: '1.5rem', md: '1.85rem' } }}>
              From the blog
            </Typography>
            <Button component={Link} href="/blog" variant="text" endIcon={<ArrowForward />}>
              View all posts
            </Button>
          </Box>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
              gap: 3,
              mb: 2,
            }}
          >
            {latestPosts.map((post) => (
              <Box key={post.slug} sx={cardSx}>
                <Box sx={{ position: 'relative', width: '100%', height: 160 }}>
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    unoptimized
                    sizes="(max-width: 900px) 100vw, 360px"
                    style={{ objectFit: 'cover' }}
                  />
                </Box>
                <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <Typography sx={{ color: 'primary.main', fontSize: '0.8rem', fontWeight: 700, mb: 1 }}>
                    {post.dateLabel}
                  </Typography>
                  <Typography sx={{ fontWeight: 800, mb: 1.25, fontSize: '1.05rem' }}>{post.title}</Typography>
                  <Typography sx={{ color: 'text.secondary', mb: 2.5, lineHeight: 1.65, flexGrow: 1 }}>
                    {post.excerpt}
                  </Typography>
                  <Button
                    component={Link}
                    href={`/blog/${post.slug}`}
                    variant="outlined"
                    endIcon={<ArrowForward />}
                    sx={{ alignSelf: 'flex-start' }}
                  >
                    Read more
                  </Button>
                </Box>
              </Box>
            ))}
          </Box>
        </Container>

        <Box sx={{ bgcolor: '#0B1324', color: '#fff' }}>
          <Container maxWidth="lg" sx={{ py: { xs: 7, md: 9 } }}>
            <Typography variant="h2" sx={{ fontSize: { xs: '1.6rem', md: '2rem' }, mb: 2, color: '#fff', maxWidth: 720 }}>
              {SERVICES_OVERVIEW.contactTitle}
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.72)', fontSize: '1.05rem', lineHeight: 1.75, mb: 3, maxWidth: 640 }}>
              {SERVICES_OVERVIEW.contactBody}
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
                <Typography sx={{ color: '#fff', lineHeight: 1.6 }}>
                  {COMPANY.addressLines.join(', ')}
                </Typography>
              </Box>
            </Box>
            <Button component={Link} href="/contact" variant="contained" endIcon={<ArrowForward />}>
              Contact us
            </Button>
          </Container>
        </Box>

        <MarketingClosing />
      </Box>
    </SiteChrome>
  );
}
