'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Box, Container, Typography, Button } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import SiteChrome from '@/components/SiteChrome';
import MarketingClosing from '@/components/pages/MarketingClosing';
import { BLOG_POSTS, type BlogPost } from '@/lib/content/blog';

type BlogPostContentProps = {
  post: BlogPost;
};

export default function BlogPostContent({ post }: BlogPostContentProps) {
  const related = BLOG_POSTS.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <SiteChrome>
      <Box component="main" id="main-content" sx={{ bgcolor: 'background.default' }}>
        <Box sx={{ bgcolor: 'background.paper', borderBottom: '1px solid', borderColor: 'divider' }}>
          <Container maxWidth="md" sx={{ py: { xs: 7, md: 10 } }}>
            <Typography variant="overline" sx={{ color: 'primary.main', mb: 1.5, display: 'block' }}>
              <Box component={Link} href="/blog" sx={{ color: 'inherit', textDecoration: 'none' }}>
                Blog
              </Box>
            </Typography>
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2rem', md: '2.6rem' },
                fontWeight: 800,
                letterSpacing: '-0.03em',
                mb: 2,
              }}
            >
              {post.title}
            </Typography>
            <Typography sx={{ color: 'text.secondary', mb: 3 }}>
              {post.dateLabel} · {post.category}
            </Typography>
            <Box
              sx={{
                position: 'relative',
                width: '100%',
                height: { xs: 220, md: 360 },
                borderRadius: 3,
                overflow: 'hidden',
              }}
            >
              <Image src={post.image} alt={post.title} fill unoptimized sizes="800px" style={{ objectFit: 'cover' }} />
            </Box>
          </Container>
        </Box>

        <Container maxWidth="md" sx={{ py: { xs: 7, md: 9 } }}>
          {post.body.map((paragraph) => (
            <Typography key={paragraph} sx={{ color: 'text.secondary', fontSize: '1.05rem', lineHeight: 1.8, mb: 2.5 }}>
              {paragraph}
            </Typography>
          ))}
          <Button component={Link} href="/blog" variant="outlined" endIcon={<ArrowForward />} sx={{ mt: 2 }}>
            All posts
          </Button>
        </Container>

        <Container maxWidth="lg" sx={{ pb: { xs: 7, md: 10 } }}>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.4rem', md: '1.7rem' }, mb: 3 }}>
            More from the blog
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
              gap: 3,
            }}
          >
            {related.map((item) => (
              <Box
                key={item.slug}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  bgcolor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <Typography sx={{ color: 'primary.main', fontSize: '0.8rem', fontWeight: 700, mb: 1 }}>
                  {item.dateLabel}
                </Typography>
                <Typography sx={{ fontWeight: 800, mb: 1.25 }}>{item.title}</Typography>
                <Typography sx={{ color: 'text.secondary', mb: 2.5, lineHeight: 1.65, flexGrow: 1 }}>
                  {item.excerpt}
                </Typography>
                <Button
                  component={Link}
                  href={`/blog/${item.slug}`}
                  variant="outlined"
                  endIcon={<ArrowForward />}
                  sx={{ alignSelf: 'flex-start' }}
                >
                  Read more
                </Button>
              </Box>
            ))}
          </Box>
        </Container>

        <MarketingClosing />
      </Box>
    </SiteChrome>
  );
}
