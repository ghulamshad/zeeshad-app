'use client';

import type { ReactNode } from 'react';
import Image from 'next/image';
import { Box, Container, Typography } from '@mui/material';

type PageHeroProps = {
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
  actions?: ReactNode;
  chips?: ReactNode;
  stats?: { value: string; label: string }[];
};

export default function PageHero({
  title,
  body,
  image,
  imageAlt,
  imageFit = 'cover',
  actions,
  chips,
  stats,
}: PageHeroProps) {
  const isProduct = imageFit === 'contain';

  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        bgcolor: '#070B16',
        color: '#fff',
        minHeight: { xs: 540, md: isProduct ? 640 : 600 },
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          right: 0,
          bottom: 0,
          width: { xs: '100%', md: isProduct ? '54%' : '62%' },
          zIndex: 0,
          bgcolor: isProduct ? '#050814' : '#070B16',
          p: isProduct ? { xs: 3, md: 5 } : 0,
          overflow: 'hidden',
          clipPath: { xs: 'none', md: isProduct ? 'none' : 'polygon(14% 0, 100% 0, 100% 100%, 0 100%)' },
          maskImage: {
            xs: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, #000 38%, #000 100%)',
            md: isProduct
              ? 'linear-gradient(90deg, transparent 0%, #000 18%, #000 100%)'
              : 'linear-gradient(90deg, transparent 0%, #000 16%, #000 100%)',
          },
          WebkitMaskImage: {
            xs: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, #000 38%, #000 100%)',
            md: isProduct
              ? 'linear-gradient(90deg, transparent 0%, #000 18%, #000 100%)'
              : 'linear-gradient(90deg, transparent 0%, #000 16%, #000 100%)',
          },
        }}
      >
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            height: '100%',
            '& img': { opacity: { xs: isProduct ? 0.72 : 0.42, md: 1 } },
          }}
        >
          <Image
            src={image}
            alt={imageAlt}
            fill
            unoptimized
            sizes="(max-width: 900px) 100vw, 62vw"
            style={{ objectFit: imageFit, objectPosition: 'center' }}
          />
        </Box>
      </Box>

      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          background: {
            xs: 'linear-gradient(180deg, rgba(7,11,22,0.78) 0%, rgba(7,11,22,0.86) 46%, rgba(7,11,22,0.94) 100%)',
            md: 'linear-gradient(105deg, #070B16 0%, #070B16 40%, rgba(7,11,22,0.88) 52%, rgba(7,11,22,0.35) 68%, transparent 82%)',
          },
          boxShadow: {
            xs: 'inset 0 0 120px rgba(0,0,0,0.55)',
            md: 'none',
          },
        }}
      />

      <Container
        maxWidth="lg"
        sx={{
          position: 'relative',
          zIndex: 2,
          py: { xs: 7, md: 10 },
          minHeight: { xs: 540, md: isProduct ? 640 : 600 },
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <Box sx={{ width: '100%', maxWidth: { xs: '100%', md: '48%' } }}>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.05rem', sm: '2.55rem', md: '3.45rem' },
              fontWeight: 800,
              letterSpacing: '-0.04em',
              mb: 2.1,
              color: '#fff',
              maxWidth: 660,
              lineHeight: 1.08,
              textShadow: '0 12px 40px rgba(0,0,0,0.35)',
            }}
          >
            {title}
          </Typography>
          <Typography
            sx={{
              color: 'rgba(255,255,255,0.82)',
              fontSize: { xs: '1.02rem', md: '1.12rem' },
              maxWidth: 560,
              lineHeight: 1.7,
              mb: chips || stats ? 2.4 : 3.2,
            }}
          >
            {body}
          </Typography>
          {chips ? <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3.1 }}>{chips}</Box> : null}
          {stats ? (
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(3, minmax(0, 1fr))' },
                gap: 1.25,
                mb: 3,
                maxWidth: 520,
              }}
            >
              {stats.map((stat) => (
                <Box
                  key={stat.label}
                  sx={{
                    px: 1.5,
                    py: 1.15,
                    borderRadius: 2,
                    bgcolor: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.12)',
                  }}
                >
                  <Typography sx={{ fontWeight: 800, color: '#fff', fontSize: '1.05rem' }}>{stat.value}</Typography>
                  <Typography sx={{ color: 'rgba(255,255,255,0.62)', fontSize: '0.75rem' }}>{stat.label}</Typography>
                </Box>
              ))}
            </Box>
          ) : null}
          {actions ? <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>{actions}</Box> : null}
        </Box>
      </Container>
    </Box>
  );
}
