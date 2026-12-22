'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Box, Container, Typography, Button } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import SiteChrome from '@/components/SiteChrome';
import MarketingClosing from '@/components/pages/MarketingClosing';
import { BLOG_PAGE, BLOG_POSTS } from '@/lib/content/blog';

export default function BlogListContent() {
  return (
    <SiteChrome>
      <Box component="main" id="main-content" sx={{ bgcolor: 'background.default' }}>
        <Box sx={{ bgcolor: 'background.paper', borderBottom: '1px solid', borderColor: 'divider' }}>
          <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
            <Typography variant="overline" sx={{ color: 'primary.main', mb: 1.5, display: 'block' }}>
              {BLOG_PAGE.eyebrow}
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
              {BLOG_PAGE.hero}
            </Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: '1.05rem', maxWidth: 640, lineHeight: 1.75 }}>
              {BLOG_PAGE.body}
            </Typography>
          </Container>
        </Box>

        <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
              gap: 3,
              mb: 4,
            }}
          >
            {BLOG_POSTS.map((post) => (
              <Box
                key={post.slug}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: '180px 1fr' },
                  bgcolor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 3,
                  overflow: 'hidden',
                  minHeight: { sm: 180 },
                }}
              >
                <Box sx={{ position: 'relative', minHeight: { xs: 160, sm: '100%' } }}>
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    unoptimized
                    sizes="180px"
                    style={{ objectFit: 'cover' }}
                  />
                </Box>
                <Box sx={{ p: 2.5, display: 'flex', flexDirection: 'column' }}>
                  <Typography sx={{ color: 'primary.main', fontSize: '0.8rem', fontWeight: 700, mb: 0.75 }}>
                    {post.dateLabel} · {post.category}
                  </Typography>
                  <Typography sx={{ fontWeight: 800, mb: 1, fontSize: '1.1rem' }}>{post.title}</Typography>
                  <Typography sx={{ color: 'text.secondary', lineHeight: 1.65, mb: 2, flexGrow: 1 }}>
                    {post.excerpt}
                  </Typography>
                  <Button
                    component={Link}
                    href={`/blog/${post.slug}`}
                    variant="text"
                    endIcon={<ArrowForward />}
                    sx={{ alignSelf: 'flex-start', px: 0 }}
                  >
                    Read more
                  </Button>
                </Box>
              </Box>
            ))}
          </Box>

          <Typography sx={{ color: 'text.secondary', lineHeight: 1.65 }}>{BLOG_PAGE.note}</Typography>
        </Container>

        <MarketingClosing />
      </Box>
    </SiteChrome>
  );
}
