'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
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
  Collapse,
  Typography,
} from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Close, NorthEast, KeyboardArrowDown, ExpandMore } from '@mui/icons-material';
import { HEADER_CTAS, HEADER_NAV } from '@/lib/content/site';
import { SERVICE_GROUPS } from '@/lib/content/serviceCatalog';
import { useConsult } from '@/components/consult/ConsultContext';

export default function Header() {
  const pathname = usePathname();
  const { openConsult } = useConsult();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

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

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setServicesOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const isActive = useCallback(
    (href: string) => {
      if (href.startsWith('/#')) return pathname === '/';
      if (href === '/') return pathname === '/';
      return pathname === href || pathname.startsWith(`${href}/`);
    },
    [pathname]
  );

  const openServices = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };

  const scheduleCloseServices = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), 140);
  };

  const discoveryCta = (
    <Button
      variant="contained"
      size="small"
      endIcon={<NorthEast sx={{ fontSize: 14 }} />}
      onClick={() => {
        setMobileOpen(false);
        openConsult();
      }}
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

  const navLinkSx = (active: boolean) =>
    ({
      display: 'inline-flex',
      alignItems: 'center',
      gap: 0.35,
      textDecoration: 'none',
      textTransform: 'uppercase',
      fontWeight: 600,
      fontSize: '0.875rem',
      letterSpacing: '0.02em',
      color: active ? 'primary.main' : '#505050',
      py: 1,
      border: 0,
      bgcolor: 'transparent',
      cursor: 'pointer',
      fontFamily: 'inherit',
      transition: 'color 0.15s',
      '&:hover': { color: 'primary.main' },
    }) as const;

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
          overflow: 'visible',
        }}
      >
        <Container maxWidth="lg" sx={{ overflow: 'visible' }}>
          <Toolbar
            disableGutters
            sx={{
              minHeight: { xs: 64, lg: 90 },
              py: { xs: 1.5, lg: 0 },
              gap: 2,
              justifyContent: 'space-between',
              overflow: 'visible',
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
              sx={{ display: { xs: 'none', lg: 'block' }, flexGrow: 1, overflow: 'visible' }}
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
                  if (item.id === 'services') {
                    return (
                      <Box
                        component="li"
                        key={item.id}
                        sx={{ listStyle: 'none', position: 'relative' }}
                        onMouseEnter={openServices}
                        onMouseLeave={scheduleCloseServices}
                      >
                        <Box
                          component={Link}
                          href={item.href}
                          aria-expanded={servicesOpen}
                          aria-haspopup="true"
                          aria-controls="services-mega-menu"
                          onFocus={openServices}
                          sx={navLinkSx(active || servicesOpen)}
                        >
                          {item.label}
                          <KeyboardArrowDown
                            sx={{
                              fontSize: 18,
                              transform: servicesOpen ? 'rotate(180deg)' : 'none',
                              transition: 'transform 0.15s',
                            }}
                          />
                        </Box>
                      </Box>
                    );
                  }
                  return (
                    <Box component="li" key={item.id} sx={{ listStyle: 'none' }}>
                      <Box component={Link} href={item.href} sx={navLinkSx(active)}>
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

        <Box
            id="services-mega-menu"
            hidden={!servicesOpen}
            onMouseEnter={openServices}
            onMouseLeave={scheduleCloseServices}
            sx={{
              display: { xs: 'none', lg: servicesOpen ? 'block' : 'none' },
              position: 'absolute',
              left: 0,
              right: 0,
              top: '100%',
              bgcolor: '#FFFFFF',
              borderBottom: '1px solid #E3E7EF',
              boxShadow: '0 18px 40px rgba(11,19,36,0.08)',
            }}
          >
            <Container maxWidth="lg" sx={{ py: 3.5 }}>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: '1.2fr 1fr 0.9fr 0.95fr',
                  gap: 3,
                  alignItems: 'stretch',
                }}
              >
                {SERVICE_GROUPS.map((group) => (
                  <Box key={group.slug}>
                    <Box
                      component={Link}
                      href={group.href}
                      sx={{
                        display: 'inline-block',
                        mb: 1.5,
                        color: '#FF5900',
                        fontWeight: 800,
                        fontSize: '0.78rem',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        textDecoration: 'none',
                        '&:hover': { color: '#2457F5' },
                      }}
                    >
                      {group.title}
                    </Box>
                    {group.children.length > 0 ? (
                      <Stack spacing={0.85}>
                        {group.children.map((child) => (
                          <Box
                            key={child.slug}
                            component={Link}
                            href={child.href}
                            sx={{
                              color: '#0B1324',
                              textDecoration: 'none',
                              fontSize: '0.92rem',
                              fontWeight: 600,
                              lineHeight: 1.4,
                              '&:hover': { color: '#2457F5' },
                            }}
                          >
                            {child.title}
                          </Box>
                        ))}
                      </Stack>
                    ) : (
                      <Typography sx={{ color: '#4B5565', fontSize: '0.9rem', lineHeight: 1.6, maxWidth: 220 }}>
                        {group.body}
                      </Typography>
                    )}
                  </Box>
                ))}
                <Box
                  sx={{
                    bgcolor: '#0B1324',
                    color: '#fff',
                    borderRadius: 3,
                    p: 2.5,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    minHeight: 180,
                  }}
                >
                  <Box>
                    <Typography sx={{ fontWeight: 800, fontSize: '1.05rem', mb: 1, color: '#fff' }}>
                      Let&apos;s discuss your project
                    </Typography>
                    <Typography sx={{ color: 'rgba(255,255,255,0.72)', fontSize: '0.88rem', lineHeight: 1.6 }}>
                      Tell us the service you need. We reply with a written next step.
                    </Typography>
                  </Box>
                  <Button
                    variant="contained"
                    endIcon={<NorthEast sx={{ fontSize: 14 }} />}
                    onClick={() => openConsult()}
                    sx={{
                      mt: 2,
                      alignSelf: 'flex-start',
                      bgcolor: '#2457F5',
                      '&:hover': { bgcolor: '#FF5900' },
                    }}
                  >
                    Hire Us
                  </Button>
                </Box>
              </Box>
            </Container>
          </Box>
      </AppBar>

      <Drawer
        id="mobile-nav-drawer"
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        ModalProps={{
          keepMounted: true,
          disableScrollLock: true,
        }}
        PaperProps={{
          sx: { width: { xs: 'min(320px, 100%)', sm: 360 }, maxWidth: '100%', bgcolor: '#F5F5F5' },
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
          {HEADER_NAV.map((item) => {
            if (item.id === 'services') {
              return (
                <Box key={item.id} sx={{ mb: 0.5 }}>
                  <ListItem disablePadding>
                    <ListItemButton
                      onClick={() => setMobileServicesOpen((open) => !open)}
                      aria-expanded={mobileServicesOpen}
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
                      <ExpandMore
                        sx={{
                          transform: mobileServicesOpen ? 'rotate(180deg)' : 'none',
                          transition: 'transform 0.15s',
                        }}
                      />
                    </ListItemButton>
                  </ListItem>
                  <Collapse in={mobileServicesOpen} timeout="auto" unmountOnExit>
                    <Box sx={{ pl: 1.5, pr: 1, pb: 1 }}>
                      <Box
                        component={Link}
                        href="/services"
                        onClick={() => setMobileOpen(false)}
                        sx={{
                          display: 'block',
                          py: 0.85,
                          color: '#2457F5',
                          fontWeight: 700,
                          fontSize: '0.82rem',
                          textDecoration: 'none',
                        }}
                      >
                        All services
                      </Box>
                      {SERVICE_GROUPS.map((group) => (
                        <Box key={group.slug} sx={{ mb: 1.25 }}>
                          <Box
                            component={Link}
                            href={group.href}
                            onClick={() => setMobileOpen(false)}
                            sx={{
                              display: 'block',
                              py: 0.6,
                              color: '#FF5900',
                              fontWeight: 800,
                              fontSize: '0.75rem',
                              letterSpacing: '0.06em',
                              textTransform: 'uppercase',
                              textDecoration: 'none',
                            }}
                          >
                            {group.title}
                          </Box>
                          {group.children.map((child) => (
                            <Box
                              key={child.slug}
                              component={Link}
                              href={child.href}
                              onClick={() => setMobileOpen(false)}
                              sx={{
                                display: 'block',
                                py: 0.55,
                                pl: 0.5,
                                color: '#0B1324',
                                fontWeight: 600,
                                fontSize: '0.88rem',
                                textDecoration: 'none',
                              }}
                            >
                              {child.title}
                            </Box>
                          ))}
                        </Box>
                      ))}
                    </Box>
                  </Collapse>
                </Box>
              );
            }
            return (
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
            );
          })}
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
            variant="contained"
            fullWidth
            onClick={() => {
              setMobileOpen(false);
              openConsult();
            }}
            sx={{ textTransform: 'none', fontWeight: 700, borderRadius: 1, py: 1.1 }}
          >
            {HEADER_CTAS.primary.label}
          </Button>
        </Stack>
      </Drawer>
    </>
  );
}
