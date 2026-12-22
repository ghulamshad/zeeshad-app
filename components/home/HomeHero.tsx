'use client';

import { useEffect, useRef, useState } from 'react';
import { Box, Container, Typography, Button } from '@mui/material';
import Link from 'next/link';
import { NorthEast, KeyboardArrowDown } from '@mui/icons-material';
import { ASSETS, INSPIRED_HERO } from '@/lib/content/inspiredHome';

const PLAYBACK_RATE = 1;

function applyPlaybackRate(video: HTMLVideoElement) {
  if (video.playbackRate !== PLAYBACK_RATE) {
    video.playbackRate = PLAYBACK_RATE;
  }
}

function useTypedWord(words: readonly string[]) {
  const [text, setText] = useState(words[0] ?? '');

  useEffect(() => {
    if (!words.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let wordIndex = 0;
    let count = words[0].length;
    let deleting = false;
    let timer = 0;

    const tick = () => {
      const word = words[wordIndex];
      if (!deleting) {
        count += 1;
        setText(word.slice(0, count));
        if (count >= word.length) {
          deleting = true;
          timer = window.setTimeout(tick, 1400);
          return;
        }
        timer = window.setTimeout(tick, 85);
        return;
      }
      count -= 1;
      setText(word.slice(0, Math.max(count, 0)));
      if (count <= 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        timer = window.setTimeout(tick, 280);
        return;
      }
      timer = window.setTimeout(tick, 45);
    };

    timer = window.setTimeout(tick, 1100);
    return () => window.clearTimeout(timer);
  }, [words]);

  return text;
}

export default function HomeHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const typedWord = useTypedWord(INSPIRED_HERO.h1Words);

  useEffect(() => {
    const video = videoRef.current;
    if (video) applyPlaybackRate(video);
  }, []);

  return (
    <Box component="section" className="zs-home-hero" sx={{ position: 'relative', bgcolor: '#050A18', overflow: 'hidden' }}>
      <Box sx={{ position: 'relative', minHeight: { xs: 'min(640px, calc(100svh - 106px))', sm: 700, md: 'min(92vh, 900px)' }, overflow: 'hidden' }}>
        {/* Hero video */}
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

        {/* Decorative layers */}
        <Box aria-hidden sx={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }}>
          <Box sx={{ position: 'absolute', inset: 0, backgroundImage: `url(${ASSETS.heroGrid})`, backgroundSize: 'cover', opacity: { xs: 0.22, md: 0.35 }, maskImage: { xs: 'linear-gradient(180deg,transparent 0%,#000 55%)', md: 'linear-gradient(90deg,#000 30%,transparent 72%)' } }} />
          <Box sx={{ display: { xs: 'none', md: 'block' }, position: 'absolute', left: 0, top: 0, width: '58%', height: '100%', backgroundImage: `url(${ASSETS.heroHalf})`, backgroundSize: 'cover', backgroundPosition: 'left center', opacity: 0.9 }} />
          <Box sx={{ position: 'absolute', left: { xs: '10%', md: '35%' }, top: { xs: '8%', md: '10%' }, width: { xs: 240, md: 420 }, height: { xs: 160, md: 280 }, backgroundImage: `url(${ASSETS.heroGlow})`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat', opacity: { xs: 0.35, md: 0.55 } }} />
          <Box sx={{ position: 'absolute', left: 0, top: 0, right: { xs: 0, md: '40%' }, height: 70, backgroundImage: `url(${ASSETS.heroTopGrad})`, backgroundSize: 'cover', opacity: 0.8 }} />
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background: {
                xs: 'linear-gradient(180deg, rgba(5,10,24,0.18) 0%, rgba(5,10,24,0.38) 28%, rgba(5,10,24,0.82) 58%, #050A18 78%, #050A18 100%)',
                md: 'linear-gradient(105deg, #050A18 0%, #050A18 40%, rgba(5,10,24,0.88) 52%, rgba(5,10,24,0.35) 68%, transparent 82%)',
              },
            }}
          />
        </Box>

        {/* Copy */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            zIndex: 2,
            display: 'flex',
            alignItems: { xs: 'flex-end', md: 'center' },
            bgcolor: 'transparent',
            pt: { xs: 5, md: 0 },
            pb: { xs: 5, md: 0 },
          }}
        >
          <Container maxWidth="lg" sx={{ position: 'relative' }}>
            <Box sx={{ maxWidth: { md: 560 } }}>
              <Typography
                component="h1"
                sx={{
                  fontFamily: 'var(--font-manrope), Manrope, sans-serif',
                  fontWeight: 800,
                  fontSize: { xs: '1.7rem', sm: '2.55rem', md: '3.15rem' },
                  letterSpacing: '-0.035em',
                  lineHeight: 1.08,
                  color: '#fff',
                  mb: 2,
                }}
              >
                {INSPIRED_HERO.h1}{' '}
                <Box
                  component="span"
                  sx={{
                    color: '#2457F5',
                    display: 'inline-block',
                    minWidth: { xs: 0, sm: '9.5ch' },
                    whiteSpace: { xs: 'normal', sm: 'nowrap' },
                  }}
                >
                  {typedWord}
                  <Box
                    component="span"
                    aria-hidden
                    sx={{
                      display: 'inline-block',
                      width: '2px',
                      height: '0.85em',
                      ml: '2px',
                      bgcolor: '#2457F5',
                      verticalAlign: '-0.05em',
                      animation: 'zs-caret 0.9s step-end infinite',
                      '@keyframes zs-caret': {
                        '0%, 100%': { opacity: 1 },
                        '50%': { opacity: 0 },
                      },
                    }}
                  />
                </Box>
              </Typography>

              <Typography sx={{ color: 'rgba(255,255,255,0.72)', fontSize: { xs: '1rem', md: '1.08rem' }, lineHeight: 1.7, mb: 3.5, maxWidth: 500 }}>
                {INSPIRED_HERO.body}
              </Typography>

              <Button
                component={Link}
                href={INSPIRED_HERO.cta.href}
                variant="contained"
                endIcon={<NorthEast sx={{ fontSize: 16 }} />}
                sx={{
                  px: 3,
                  py: 1.45,
                  width: { xs: '100%', sm: 'auto' },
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
            writingMode: 'vertical-rl',
            alignItems: 'center',
            gap: 1,
            color: 'rgba(255,255,255,0.75)',
            fontSize: '0.7rem',
            fontWeight: 700,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            zIndex: 3,
            textShadow: '0 2px 10px rgba(0,0,0,0.5)',
          }}
        >
          Scroll down
          <KeyboardArrowDown sx={{ fontSize: 18, transform: 'rotate(90deg)' }} />
        </Box>
      </Box>
    </Box>
  );
}
