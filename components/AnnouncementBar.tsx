'use client';

import { useEffect } from 'react';
import { Box, Container, Link as MuiLink } from '@mui/material';
import { Facebook, Instagram, LinkedIn } from '@mui/icons-material';
import { COMPANY } from '@/lib/content/site';

function TikTokIcon() {
  return (
    <Box
      component="svg"
      viewBox="0 0 24 24"
      aria-hidden
      sx={{
        width: { xs: 14, sm: 16, md: 18 },
        height: { xs: 14, sm: 16, md: 18 },
        display: 'block',
        fill: 'currentColor',
      }}
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.3a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52V6.79a4.85 4.85 0 0 1-1-.1Z" />
    </Box>
  );
}

const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/101297635', Icon: LinkedIn },
  { label: 'Facebook', href: 'https://www.facebook.com/zeeshadbusiness', Icon: Facebook },
  { label: 'Instagram', href: 'https://www.instagram.com/xeeshadd', Icon: Instagram },
  { label: 'TikTok', href: 'https://www.tiktok.com/@zeeshadd', Icon: TikTokIcon },
] as const;

const iconLinkSx = {
  color: '#fff',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: { xs: 22, sm: 26, md: 28 },
  height: { xs: 22, sm: 26, md: 28 },
  flexShrink: 0,
  '&:hover': { opacity: 0.75 },
} as const;

export default function AnnouncementBar() {
  useEffect(() => {
    document.documentElement.style.setProperty('--zs-announce-h', '42px');
    return () => {
      document.documentElement.style.removeProperty('--zs-announce-h');
    };
  }, []);

  return (
    <Box
      sx={{
        bgcolor: '#2457F5',
        color: '#fff',
        height: 42,
        display: 'flex',
        alignItems: 'center',
        position: 'sticky',
        top: 0,
        zIndex: (t) => t.zIndex.appBar + 1,
        overflow: 'hidden',
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: { xs: 0.75, sm: 1.5, md: 2 },
          px: { xs: 1, sm: 2, md: 3 },
          minWidth: 0,
          width: '100%',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: { xs: 0, sm: 0.25, md: 0.5 },
            flexShrink: 0,
          }}
        >
          {SOCIALS.map(({ label, href, Icon }) => (
            <MuiLink
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              sx={iconLinkSx}
            >
              {label === 'TikTok' ? (
                <TikTokIcon />
              ) : (
                <Icon sx={{ fontSize: { xs: 15, sm: 16, md: 18 } }} />
              )}
            </MuiLink>
          ))}
        </Box>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: { xs: 0.75, sm: 1.25, md: 1.75 },
            minWidth: 0,
            flexShrink: 1,
          }}
        >
          <MuiLink
            href={`tel:${COMPANY.phoneTel}`}
            sx={{
              color: '#fff',
              fontSize: { xs: '0.64rem', sm: '0.82rem', md: '0.95rem' },
              fontWeight: 700,
              whiteSpace: 'nowrap',
              textDecoration: 'none',
              minWidth: 0,
              '&:hover': { textDecoration: 'underline', textUnderlineOffset: 3 },
            }}
          >
            <Box component="span" sx={{ display: { xs: 'none', md: 'inline' } }}>
              Call Now:{' '}
            </Box>
            <Box
              component="span"
              sx={{
                fontSize: { xs: '0.68rem', sm: '0.9rem', md: '1.12rem' },
                fontWeight: 800,
                letterSpacing: '0.01em',
              }}
            >
              {COMPANY.phoneDisplay}
            </Box>
          </MuiLink>
          <Box
            aria-hidden
            sx={{
              width: '1px',
              height: { xs: 12, sm: 16, md: 18 },
              bgcolor: 'rgba(255,255,255,0.7)',
              flexShrink: 0,
            }}
          />
          <MuiLink
            href={`mailto:${COMPANY.email}`}
            sx={{
              color: '#fff',
              fontSize: { xs: '0.62rem', sm: '0.8rem', md: '0.95rem' },
              fontWeight: 700,
              whiteSpace: 'nowrap',
              textDecoration: 'none',
              minWidth: 0,
              '&:hover': { textDecoration: 'underline', textUnderlineOffset: 3 },
            }}
          >
            {COMPANY.email}
          </MuiLink>
        </Box>
      </Container>
    </Box>
  );
}
