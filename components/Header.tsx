'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  AppBar,
  Toolbar,
  Container,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Stack,
} from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Close, NorthEast } from '@mui/icons-material';
import { HEADER_CTAS, HEADER_NAV } from '@/lib/content/site';

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Clear sticky MUI/devtools scroll locks so the homepage never freezes.
  useEffect(() => {
    const unlock = () => {
      if (document.body.style.overflow === 'hidden' && !mobileOpen) {
        document.body.style.overflow = '';
        document.body.style.paddingRight = '';
      }
    };
    unlock();
    const t = window.setTimeout(unlock, 300);
    return () => window.clearTimeout(t);
  }, [pathname, mobileOpen]);

  const isActive = useCallback(
    (href: string) => {
      if (href.startsWith('/#')) return pathname === '/';
      if (href === '/') return pathname === '/';
      return pathname === href || pathname.startsWith(`${href}/`);
    },
    [pathname]
  );

  const discoveryCta = (
    <Button
      component={Link}
      href={HEADER_CTAS.primary.href}
      variant="contained"
      size="small"
      endIcon={<NorthEast sx={{ fontSize: 14 }} />}
      onClick={() => setMobileOpen(false)}
      sx={{
        fontSize: '0.8125rem',
        fontWeight: 700,
        px: 2.25,
        py: 1,
        minHeight: 40,
        borderRadius: 999,
        textTransform: 'none',
        whiteSpace: 'nowrap',
        boxShadow: 'none',
        bgcolor: '#2457F5',
        '&:hover': { bgcolor: '#FF5900', boxShadow: 'none' },
      }}
    >
      {HEADER_CTAS.primary.label}
    </Button>
  );

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          top: 'var(--zs-announce-h, 0px)',
          zIndex: (t) => t.zIndex.appBar,
          bgcolor: 'rgba(255,255,255,0.92)',
          backdropFilter: 'blur(12px)',
          color: '#4B5565',
          borderBottom: '1px solid rgba(227,231,239,0.9)',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar
            disableGutters
            sx={{
              minHeight: { xs: 64, lg: 90 },
              py: { xs: 1.5, lg: 0 },
              gap: 2,
              justifyContent: 'space-between',
            }}
          >
            <Box
              component={Link}
              href="/"
              aria-label="ZeeShad home"
              sx={{
                display: 'flex',
                alignItems: 'center',
                textDecoration: 'none',
                color: 'inherit',
                flexShrink: 0,
                lineHeight: 0,
              }}
            >
              <Box
                sx={{
                  position: 'relative',
                  width: { xs: 56, sm: 64, lg: 72 },
                  height: { xs: 44, sm: 50, lg: 56 },
                }}
              >
                <Image
                  src="/logo.png"
                  alt="ZeeShad"
                  width={512}
                  height={407}
                  unoptimized
                  priority
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    objectPosition: 'left center',
                  }}
                />
              </Box>
            </Box>

            <Box
              component="nav"
              aria-label="Primary"
              sx={{ display: { xs: 'none', lg: 'block' }, flexGrow: 1 }}
            >
              <Box
                component="ul"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: { lg: 3.5, xl: 4.25 },
                  listStyle: 'none',
                  m: 0,
                  p: 0,
                }}
              >
                {HEADER_NAV.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Box component="li" key={item.id} sx={{ listStyle: 'none' }}>
                      <Box
                        component={Link}
                        href={item.href}
                        sx={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          textDecoration: 'none',
                          textTransform: 'uppercase',
                          fontWeight: 600,
                          fontSize: '0.875rem',
                          letterSpacing: '0.02em',
                          color: active ? 'primary.main' : '#505050',
                          py: 1,
                          transition: 'color 0.15s',
                          '&:hover': { color: 'primary.main' },
                        }}
                      >
                        {item.label}
                      </Box>
                    </Box>
                  );
                })}
              </Box>
            </Box>

            <Stack
              direction="row"
              spacing={1}
              alignItems="center"
              sx={{ display: { xs: 'none', lg: 'flex' }, flexShrink: 0 }}
            >
              <Button
                component={Link}
                href={HEADER_CTAS.secondary.href}
                size="small"
                variant="outlined"
                endIcon={<NorthEast sx={{ fontSize: 14 }} />}
                sx={{
                  fontSize: '0.8125rem',
                  fontWeight: 700,
                  px: 2,
                  py: 1,
                  minHeight: 40,
                  borderRadius: 999,
                  textTransform: 'none',
                  borderColor: '#CBD2DE',
                  color: '#0B1324',
                  bgcolor: 'transparent',
                  '&:hover': {
                    borderColor: 'primary.main',
                    bgcolor: 'rgba(36,87,245,0.04)',
                  },
                }}
              >
                {HEADER_CTAS.secondary.label}
              </Button>
              {discoveryCta}
            </Stack>

            <IconButton
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen(true)}
              sx={{ display: { lg: 'none' }, color: '#0E251D', ml: 'auto' }}
            >
              <Menu />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        id="mobile-nav-drawer"
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        ModalProps={{
          keepMounted: true,
          // Prevent MUI from leaving body { overflow: hidden } after close —
          // that freezes the whole homepage so sections never scroll into view.
          disableScrollLock: true,
        }}
        PaperProps={{
          sx: { width: { xs: 320, sm: 360 }, bgcolor: '#F5F5F5' },
        }}
        sx={{ display: { lg: 'none' } }}
      >
        <Box sx={{ p: 2.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ position: 'relative', width: 64, height: 50 }}>
            <Image
              src="/logo.png"
              alt="ZeeShad"
              width={512}
              height={407}
              unoptimized
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                objectPosition: 'left center',
              }}
            />
          </Box>
          <IconButton aria-label="Close menu" onClick={() => setMobileOpen(false)}>
            <Close />
          </IconButton>
        </Box>
        <List component="nav" aria-label="Mobile navigation" sx={{ px: 1.5 }}>
          {HEADER_NAV.map((item) => (
            <ListItem key={item.id} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                component={Link}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                sx={{ borderRadius: 2 }}
              >
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    fontSize: '0.85rem',
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Stack spacing={1.25} sx={{ p: 2.5 }}>
          <Button
            component={Link}
            href={HEADER_CTAS.secondary.href}
            variant="outlined"
            fullWidth
            onClick={() => setMobileOpen(false)}
            sx={{ textTransform: 'none', fontWeight: 700, borderRadius: 1, py: 1.1 }}
          >
            {HEADER_CTAS.secondary.label}
          </Button>
          <Button
            component={Link}
            href={HEADER_CTAS.primary.href}
            variant="contained"
            fullWidth
            onClick={() => setMobileOpen(false)}
            sx={{ textTransform: 'none', fontWeight: 700, borderRadius: 1, py: 1.1 }}
          >
            {HEADER_CTAS.primary.label}
          </Button>
        </Stack>
      </Drawer>
    </>
  );
}
