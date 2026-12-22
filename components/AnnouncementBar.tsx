'use client';

import { useEffect } from 'react';
import { Box, Container, Link as MuiLink } from '@mui/material';
import { Facebook, Instagram, LinkedIn, X } from '@mui/icons-material';
import { COMPANY } from '@/lib/content/site';

const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/zeeshad-private-limited', icon: LinkedIn },
  { label: 'Facebook', href: 'https://www.facebook.com/zeeshad', icon: Facebook },
  { label: 'Instagram', href: 'https://www.instagram.com/zeeshad', icon: Instagram },
  { label: 'X', href: 'https://x.com/zeeshad', icon: X },
] as const;

function ClutchIcon() {
  return (
    <Box
      component="svg"
      viewBox="0 0 24 24"
      aria-hidden
      sx={{ width: { xs: 16, sm: 18 }, height: { xs: 16, sm: 18 }, display: 'block', fill: 'currentColor' }}
    >
      <path d="M12 2.2a9.8 9.8 0 1 0 0 19.6 9.8 9.8 0 0 0 0-19.6Zm0 2.15a7.65 7.65 0 0 1 5.2 13.3l-1.55-1.5A5.55 5.55 0 0 0 12 6.45c-1.7 0-3.2.76-4.22 1.95L6.2 6.85A7.63 7.63 0 0 1 12 4.35Zm-.15 4.15c2.05 0 3.55 1.45 3.55 3.5 0 2.08-1.5 3.55-3.55 3.55-1.15 0-2.1-.5-2.7-1.28l1.55-1.15c.28.4.68.63 1.15.63.78 0 1.35-.6 1.35-1.75s-.57-1.7-1.35-1.7c-.47 0-.87.22-1.15.6L8.15 9.8c.6-.8 1.55-1.3 2.7-1.3Z" />
    </Box>
  );
}

const iconLinkSx = {
  color: '#fff',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: { xs: 24, sm: 28 },
  height: { xs: 24, sm: 28 },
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
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: { xs: 1, sm: 2 },
          px: { xs: 1.25, sm: 3 },
          minWidth: 0,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0, sm: 0.75 }, flexShrink: 0 }}>
          {SOCIALS.map(({ label, href, icon: Icon }) => (
            <MuiLink
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              sx={iconLinkSx}
            >
              <Icon sx={{ fontSize: { xs: 16, sm: 18 } }} />
            </MuiLink>
          ))}
          <MuiLink
            href="https://clutch.co/profile/zeeshad"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Clutch"
            sx={iconLinkSx}
          >
            <ClutchIcon />
          </MuiLink>
        </Box>
        <MuiLink
          href={`tel:${COMPANY.phoneTel}`}
          sx={{
            color: '#fff',
            fontSize: { xs: '0.78rem', sm: '0.95rem' },
            fontWeight: 700,
            whiteSpace: 'nowrap',
            textDecoration: 'none',
            minWidth: 0,
            '&:hover': { textDecoration: 'underline', textUnderlineOffset: 3 },
          }}
        >
          <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
            Call Now:{' '}
          </Box>
          <Box component="span" sx={{ fontSize: { xs: '0.86rem', sm: '1.12rem' }, fontWeight: 800, letterSpacing: '0.01em' }}>
            {COMPANY.phoneDisplay}
          </Box>
        </MuiLink>
      </Container>
    </Box>
  );
}
