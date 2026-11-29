'use client';

import { Box, Container, Typography } from '@mui/material';
import { Star } from '@mui/icons-material';
import Link from 'next/link';
import Image from 'next/image';
import { Reveal } from '@/components/Motion';
import { ASSETS, INSPIRED_AI, INSPIRED_STATS } from '@/lib/content/inspiredHome';
import { WS, wsCommonBtnSx, wsH2Sx, wsToptitleSx } from '@/lib/wsDesign';

const AI_AVATARS = [ASSETS.aiAvatar2, ASSETS.aiCustomer, ASSETS.aiAvatar3] as const;

function executedProjectCount() {
  const raw = INSPIRED_STATS.cards.find((card) => card.label === 'Projects Executed')?.value ?? '+40';
  return `${raw.replace(/\D/g, '')}+`;
}

export default function AiTechSection() {
  return (
    <Box
      component="section"
      sx={{
        pt: { xs: '14vw', md: '10.06vw' },
        pb: { xs: 8, md: '134px' },
        bgcolor: WS.white,
        color: WS.ink,
        position: 'relative',
        overflow: 'hidden',
        fontFamily: WS.fontBody,
      }}
    >
      <Box aria-hidden component="img" src={ASSETS.aiGlow} alt="" sx={{ position: 'absolute', right: -80, top: -40, width: { xs: 280, md: 520 }, opacity: 0.55, pointerEvents: 'none', zIndex: 0 }} />
      <Box aria-hidden component="img" src={ASSETS.aiBlueMerge} alt="" sx={{ position: 'absolute', left: 0, bottom: 60, width: 140, opacity: 0.8, pointerEvents: 'none', display: { xs: 'none', md: 'block' }, zIndex: 0 }} />

      <Box
        aria-hidden
        component="span"
        sx={{
          position: 'absolute',
          width: '100%',
          left: 0,
          top: 0,
          fontFamily: WS.fontDisplay,
          fontWeight: 900,
          fontSize: { xs: '16vw', sm: '14vw', md: '13.13vw' },
          lineHeight: 0.75,
          textAlign: 'center',
          pointerEvents: 'none',
          userSelect: 'none',
          backgroundImage: 'linear-gradient(rgba(36, 87, 245, 0.3) 40.85%, rgba(255, 255, 255, 0) 161.67%)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          color: 'transparent',
          opacity: 0.24,
          zIndex: 0,
          '&::before': {
            content: '""',
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            width: '100%',
            height: '50%',
            background: 'linear-gradient(rgba(255,255,255,0) 0%, rgb(255,255,255) 100%)',
            pointerEvents: 'none',
          },
        }}
      >
        {INSPIRED_AI.watermark}
      </Box>

      <Container maxWidth={false} sx={{ position: 'relative', zIndex: 1, maxWidth: 1164, px: { xs: 2, md: 1.5 } }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '0.95fr 1.05fr' },
            gap: { xs: 5, lg: 6 },
            alignItems: 'center',
          }}
        >
          <Box sx={{ position: 'relative', minHeight: { xs: 430, md: 540 }, width: '100%', maxWidth: 520, mx: { xs: 'auto', lg: 0 } }}>
            <Box aria-hidden sx={{ position: 'absolute', left: -24, bottom: 18, width: { xs: 120, md: 168 }, height: { xs: 120, md: 168 }, borderRadius: '50%', bgcolor: 'rgba(36,87,245,0.12)', zIndex: 0 }} />
            <Box
              sx={{
                position: 'relative',
                zIndex: 1,
                width: { xs: '88%', md: '84%' },
                ml: 'auto',
                aspectRatio: '1 / 1.02',
                borderRadius: '28px',
                overflow: 'hidden',
                boxShadow: '0 24px 60px rgba(15,23,42,0.14)',
              }}
            >
              <Image src={ASSETS.aiMain} alt="" fill unoptimized style={{ objectFit: 'cover' }} />
            </Box>
            <Box
              aria-hidden
              sx={{
                position: 'absolute',
                right: { xs: 4, md: 10 },
                top: '38%',
                zIndex: 2,
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 6px)',
                gap: '7px',
              }}
            >
              {Array.from({ length: 16 }).map((_, i) => (
                <Box key={i} sx={{ width: 5, height: 5, borderRadius: '50%', bgcolor: 'rgba(36,87,245,0.4)' }} />
              ))}
            </Box>
            <Box
              sx={{
                position: 'absolute',
                left: { xs: 0, md: -6 },
                top: { xs: '16%', md: '20%' },
                zIndex: 4,
                display: 'flex',
                alignItems: 'center',
                gap: 1.15,
                bgcolor: '#fff',
                borderRadius: '16px',
                pl: 1,
                pr: 1.75,
                py: 0.9,
                boxShadow: '0 16px 40px rgba(15,23,42,0.12)',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                {AI_AVATARS.map((src, i) => (
                  <Box
                    key={src}
                    sx={{
                      position: 'relative',
                      width: 34,
                      height: 34,
                      borderRadius: '50%',
                      overflow: 'hidden',
                      border: '2px solid #fff',
                      ml: i === 0 ? 0 : -1.15,
                    }}
                  >
                    <Image src={src} alt="" fill unoptimized style={{ objectFit: 'cover', objectPosition: 'center 18%' }} />
                  </Box>
                ))}
              </Box>
              <Box>
                <Box sx={{ display: 'flex', color: '#F5B301', lineHeight: 1 }}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} sx={{ fontSize: 15 }} />
                  ))}
                </Box>
                <Typography sx={{ fontFamily: WS.fontBody, fontWeight: 800, fontSize: '0.86rem', color: '#1C2434', lineHeight: 1.15, mt: 0.2 }}>
                  Happy Customers
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                position: 'absolute',
                right: { xs: 4, md: 0 },
                bottom: { xs: 8, md: 18 },
                width: { xs: 188, md: 228 },
                bgcolor: '#fff',
                borderRadius: '18px',
                p: 0.85,
                zIndex: 5,
                boxShadow: '0 18px 44px rgba(15,23,42,0.16)',
              }}
            >
              <Box sx={{ position: 'relative', height: { xs: 96, md: 116 }, borderRadius: '12px', overflow: 'hidden' }}>
                <Image src={ASSETS.aiSmall} alt="Artificial intelligence" fill unoptimized style={{ objectFit: 'cover', objectPosition: '72% center' }} />
              </Box>
              <Typography sx={{ fontFamily: WS.fontBody, textAlign: 'center', fontWeight: 700, fontSize: { xs: '0.92rem', md: '1rem' }, color: '#334155', py: 1 }}>
                <Box component="span" sx={{ color: WS.cyan, fontWeight: 800 }}>
                  {executedProjectCount()}
                </Box>{' '}
                Successful Projects
              </Typography>
            </Box>
          </Box>

          <Reveal>
            <Typography component="span" sx={wsToptitleSx}>
              {INSPIRED_AI.eyebrow}
            </Typography>
            <Typography component="h2" sx={{ ...wsH2Sx, mb: 2.5 }}>
              Future-proof Your Business With Our{' '}
              <Box component="span" sx={{ color: WS.cyan }}>
                Intelligent AI Tech
              </Box>
            </Typography>
            <Typography sx={{ fontFamily: WS.fontBody, fontSize: '16px', lineHeight: '24px', color: WS.slate, mb: 3.5, maxWidth: 560 }}>
              {INSPIRED_AI.body}
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, mb: 4 }}>
              {INSPIRED_AI.bullets.map((b) => (
                <Box
                  component="li"
                  key={b}
                  sx={{
                    position: 'relative',
                    pl: '30px',
                    mb: 1.5,
                    fontFamily: WS.fontBody,
                    fontSize: '16px',
                    fontWeight: 500,
                    color: WS.ink,
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      left: 0,
                      top: 2,
                      width: 20,
                      height: 20,
                      backgroundImage: `url(${ASSETS.orangeCheck})`,
                      backgroundSize: 'contain',
                      backgroundRepeat: 'no-repeat',
                    },
                  }}
                >
                  <Box component={Link} href="/contact" sx={{ color: 'inherit', textDecoration: 'none', '&:hover': { color: WS.orange } }}>
                    {b}
                  </Box>
                </Box>
              ))}
            </Box>
            <Box component={Link} href={INSPIRED_AI.cta.href} sx={wsCommonBtnSx}>
              {INSPIRED_AI.cta.label}
              <Box component="img" src={ASSETS.btnArrow} alt="" />
            </Box>
          </Reveal>
        </Box>
      </Container>
    </Box>
  );
}
