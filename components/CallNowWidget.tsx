'use client';

import { Box } from '@mui/material';
import PhoneInTalkRoundedIcon from '@mui/icons-material/PhoneInTalkRounded';
import { COMPANY } from '@/lib/content/site';
import { useConsult } from '@/components/consult/ConsultContext';

export default function CallNowWidget() {
  const { open } = useConsult();
  if (open) return null;

  return (
    <Box
      component="a"
      href={`tel:${COMPANY.phoneTel}`}
      aria-label={`Call ${COMPANY.phoneDisplay}`}
      sx={{
        position: 'fixed',
        right: { xs: 14, md: 22 },
        bottom: { xs: 16, md: 24 },
        zIndex: 1200,
        width: 56,
        height: 56,
        borderRadius: '50%',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        textDecoration: 'none',
        color: '#fff',
        background: 'linear-gradient(135deg, #1B4FD8 0%, #2F8CFF 48%, #7AD4E8 100%)',
        boxShadow: '0 12px 28px rgba(27,79,216,0.35)',
        '&:hover': {
          filter: 'brightness(1.05)',
          boxShadow: '0 14px 32px rgba(27,79,216,0.42)',
        },
      }}
    >
      <PhoneInTalkRoundedIcon sx={{ fontSize: 26 }} />
    </Box>
  );
}
