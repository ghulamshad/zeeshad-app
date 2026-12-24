'use client';

import { useEffect, useRef } from 'react';
import { Box, Container, Typography, Button } from '@mui/material';
import Image from 'next/image';
import { NorthEast, KeyboardArrowDown } from '@mui/icons-material';
import { ASSETS, INSPIRED_HERO } from '@/lib/content/inspiredHome';
import { useConsult } from '@/components/consult/ConsultContext';

const PLAYBACK_RATE = 1;

function applyPlaybackRate(video: HTMLVideoElement) {
  if (video.playbackRate !== PLAYBACK_RATE) {
    video.playbackRate = PLAYBACK_RATE;
  }
}

const highlightSx = {
  background: 'linear-gradient(90deg, #7AD4E8 0%, #4DA3FF 48%, #7AD4E8 100%)',
  backgroundClip: 'text',
  WebkitBackgroundClip: 'text',
  color: 'transparent',
  WebkitTextFillColor: 'transparent',
} as const;

const accentSx = {
  ...highlightSx,
  fontWeight: 700,
} as const;

export default function HomeHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { openConsult } = useConsult();

  useEffect(() => {
    const video = videoRef.current;
    if (video) applyPlaybackRate(video);
  }, []);

  return (
    <Box component="section" className="zs-home-hero" sx={{ position: 'relative', bgcolor: '#050A18', overflow: 'hidden' }}>
      <Box
        sx={{
          position: 'relative',
          minHeight: { xs: 'calc(100svh - 106px)', lg: 'calc(100svh - 132px)' },
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            width: { xs: '100%', md: '62%' },
            left: { xs: 0, md: 'auto' },
            right: 0,
            minHeight: '100%',
            zIndex: 0,
            clipPath: { xs: 'none', md: 'polygon(14% 0, 100% 0, 100% 100%, 0 100%)' },
            overflow: 'hidden',
            bgcolor: '#050A18',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: { xs: '100%', md: '140%' },
              height: { xs: '100%', md: '140%' },
              minWidth: '100%',
              minHeight: '100%',
              pointerEvents: 'none',
              '& video': {
                border: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                pointerEvents: 'none',
                opacity: { xs: 0.1, md: 1 },
              },
            }}
          >
            <video
              ref={videoRef}
              src={INSPIRED_HERO.videoSrc}
              autoPlay
              muted
              loop
              playsInline
              onLoadedMetadata={(e) => applyPlaybackRate(e.currentTarget)}
              onCanPlay={(e) => applyPlaybackRate(e.currentTarget)}
              onPlay={(e) => applyPlaybackRate(e.currentTarget)}
            >
              <source src={INSPIRED_HERO.videoSrc} type="video/mp4" />
            </video>
          </Box>
        </Box>

        <Box aria-hidden sx={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }}>
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `url(${ASSETS.heroGrid})`,
              backgroundSize: 'cover',
              opacity: { xs: 0.22, md: 0.35 },
              maskImage: {
                xs: 'linear-gradient(180deg,transparent 0%,#000 55%)',
                md: 'linear-gradient(90deg,#000 30%,transparent 72%)',
              },
            }}
          />
          <Box
            sx={{
              display: { xs: 'none', md: 'block' },
              position: 'absolute',
              left: 0,
              top: 0,
              width: '58%',
              height: '100%',
              backgroundImage: `url(${ASSETS.heroHalf})`,
              backgroundSize: 'cover',
              backgroundPosition: 'left center',
              opacity: 0.9,
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              left: { xs: '10%', md: '35%' },
              top: { xs: '8%', md: '10%' },
              width: { xs: 240, md: 420 },
              height: { xs: 160, md: 280 },
              backgroundImage: `url(${ASSETS.heroGlow})`,
              backgroundSize: 'contain',
              backgroundRepeat: 'no-repeat',
              opacity: { xs: 0.35, md: 0.55 },
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              left: 0,
              top: 0,
              right: { xs: 0, md: '40%' },
              height: 70,
              backgroundImage: `url(${ASSETS.heroTopGrad})`,
              backgroundSize: 'cover',
              opacity: 0.8,
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background: {
                xs: 'linear-gradient(180deg, rgba(5,10,24,0.72) 0%, rgba(5,10,24,0.82) 42%, rgba(5,10,24,0.94) 100%)',
                md: 'linear-gradient(105deg, #050A18 0%, #050A18 40%, rgba(5,10,24,0.88) 52%, rgba(5,10,24,0.35) 68%, transparent 82%)',
              },
              boxShadow: {
                xs: 'inset 0 0 120px rgba(0,0,0,0.72), inset 0 40px 80px rgba(5,10,24,0.55)',
                md: 'none',
              },
            }}
          />
        </Box>

        <Box
          sx={{
            position: 'relative',
            zIndex: 2,
            width: '100%',
            px: { xs: 2, sm: 3, md: 4 },
            py: { xs: 3.5, sm: 4.5, md: 5 },
          }}
        >
          <Container maxWidth="lg" disableGutters>
            <Box sx={{ maxWidth: { xs: '100%', md: 760 }, textAlign: 'left' }}>
              <Typography
                component="h1"
                sx={{
                  fontFamily: 'var(--font-manrope), Manrope, sans-serif',
                  fontWeight: 800,
                  fontSize: { xs: 'clamp(1.32rem, 6.35vw, 1.55rem)', sm: '2rem', md: '2.45rem' },
                  letterSpacing: '-0.03em',
                  lineHeight: 1.12,
                  color: '#fff',
                  mb: { xs: 1.25, md: 1.5 },
                  textShadow: '0 8px 28px rgba(0,0,0,0.45)',
                }}
              >
                <Box component="span" sx={{ display: { xs: 'block', md: 'inline' }, whiteSpace: { xs: 'nowrap', md: 'normal' } }}>
                  {INSPIRED_HERO.h1Lead}
                </Box>{' '}
                <Box component="span" sx={{ display: { xs: 'block', md: 'inline' }, whiteSpace: { xs: 'nowrap', md: 'normal' } }}>
                  {INSPIRED_HERO.h1Trust}{' '}
                  <Box component="span" sx={highlightSx}>
                    {INSPIRED_HERO.clients}
                  </Box>{' '}
                  in
                </Box>{' '}
                <Box component="span" sx={{ display: { xs: 'block', md: 'inline' } }}>
                  <Box
                    component="span"
                    sx={{
                      color: '#fff',
                      whiteSpace: 'nowrap',
                      display: 'inline-block',
                      backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(
                        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 14" preserveAspectRatio="none"><path d="M3.2 8.1c18.4-2.8 31.6 2.1 49.8-.6 17.6-2.6 33.4 1.9 51.2-.3 16.8-2.1 31.4 1.7 52.4-.8" fill="none" stroke="#8BE0F0" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round"/></svg>',
                      )}")`,
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'left calc(100% - 1px)',
                      backgroundSize: '100% 0.38em',
                      pb: '0.16em',
                    }}
                  >
                    {INSPIRED_HERO.countries}
                  </Box>
                </Box>
              </Typography>

              <Typography
                sx={{
                  color: 'rgba(255,255,255,0.92)',
                  fontSize: { xs: '0.92rem', sm: '1rem', md: '1.05rem' },
                  lineHeight: { xs: 1.55, md: 1.6 },
                  maxWidth: 640,
                  mb: { xs: 2, md: 2.5 },
                  textShadow: '0 6px 20px rgba(0,0,0,0.35)',
                }}
              >
                {INSPIRED_HERO.bodyBefore}{' '}
                <Box component="span" sx={accentSx}>
                  {INSPIRED_HERO.bodyDecade}
                </Box>{' '}
                {INSPIRED_HERO.bodyMid}{' '}
                <Box component="span" sx={accentSx}>
                  {INSPIRED_HERO.bodyGrow}
                </Box>
                {'. '}
                {INSPIRED_HERO.bodyFrom}{' '}
                <Box component="span" sx={accentSx}>
                  {INSPIRED_HERO.bodyServices}
                </Box>
                {'. '}
                {INSPIRED_HERO.bodyAfter}{' '}
                <Box component="span" sx={accentSx}>
                  {INSPIRED_HERO.bodyFamily}
                </Box>
                {'.'}
              </Typography>

              <Box
                sx={{
                  display: 'flex',
                  width: { xs: '100%', sm: 'fit-content' },
                  maxWidth: '100%',
                  alignItems: 'center',
                  justifyContent: { xs: 'space-between', sm: 'flex-start' },
                  flexWrap: 'nowrap',
                  gap: { xs: 0.75, sm: 2 },
                  mb: { xs: 2.25, md: 2.75 },
                  px: { xs: 1, sm: 2 },
                  py: { xs: 1, sm: 1.15 },
                  borderRadius: 2.5,
                  bgcolor: 'transparent',
                  backdropFilter: 'blur(18px)',
                  WebkitBackdropFilter: 'blur(18px)',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  boxShadow: 'none',
                }}
              >
                {INSPIRED_HERO.reviews.map((review) => (
                  <Box
                    key={review.src}
                    sx={{
                      position: 'relative',
                      height: { xs: 32, sm: 40, md: 44 },
                      width: {
                        xs: review.alt.startsWith('GoodFirms') ? 96 : 70,
                        sm: review.alt.startsWith('GoodFirms') ? 128 : 92,
                        md: review.alt.startsWith('GoodFirms') ? 142 : 102,
                      },
                      flex: { xs: '1 1 0', sm: '0 0 auto' },
                      minWidth: 0,
                      maxWidth: {
                        xs: review.alt.startsWith('GoodFirms') ? 112 : 84,
                        sm: 'none',
                      },
                      bgcolor: 'transparent',
                    }}
                  >
                    <Image
                      src={review.src}
                      alt={review.alt}
                      fill
                      unoptimized
                      sizes="160px"
                      style={{ objectFit: 'contain', objectPosition: 'left center' }}
                    />
                  </Box>
                ))}
              </Box>

              <Button
                onClick={openConsult}
                variant="contained"
                endIcon={<NorthEast sx={{ fontSize: 16 }} />}
                sx={{
                  mt: '20px',
                  px: { xs: 2.5, sm: 3.25 },
                  py: 1.45,
                  width: { xs: '100%', sm: 'auto' },
                  maxWidth: { xs: 320, sm: 'none' },
                  borderRadius: 999,
                  fontWeight: 700,
                  textTransform: 'none',
                  bgcolor: '#2457F5',
                  color: '#fff',
                  boxShadow: '0 10px 30px rgba(36,87,245,0.35)',
                  '&:hover': { bgcolor: '#FF5900', boxShadow: '0 12px 34px rgba(255,89,0,0.35)' },
                }}
              >
                {INSPIRED_HERO.cta.label}
              </Button>
            </Box>
          </Container>
        </Box>

        <Box
          aria-hidden
          sx={{
            display: { xs: 'none', md: 'flex' },
            position: 'absolute',
            right: 18,
            top: '50%',
            transform: 'translateY(-50%)',
            flexDirection: 'column',
            writingMode: 'vertical-rl',
            alignItems: 'center',
            gap: 1,
            color: '#fff',
            fontSize: '0.7rem',
            fontWeight: 700,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            zIndex: 3,
            textShadow: '0 2px 10px rgba(0,0,0,0.5)',
          }}
        >
          Scroll down
          <KeyboardArrowDown sx={{ fontSize: 18, writingMode: 'horizontal-tb' }} />
        </Box>
      </Box>
    </Box>
  );
}

