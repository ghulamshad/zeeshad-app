'use client';

import { Box, Button, Container, Typography } from '@mui/material';
import { ArrowForward, Phone } from '@mui/icons-material';
import Link from 'next/link';
import ConsultButton from '@/components/consult/ConsultButton';
import { COMPANY } from '@/lib/content/site';

type ProductClosingProps = {
  title?: string;
  body?: string;
};

export default function ProductClosing({
  title = 'Call us or drop an inquiry.',
  body = 'Talk with ZeeShad about the product you need. Call the team, or send an inquiry and we will reply with the next step.',
}: ProductClosingProps) {
  return (
    <Box
      sx={{
        bgcolor: '#F5F7FB',
        borderTop: '1px solid #E3E7EF',
        pt: { xs: 2, md: 3 },
        pb: { xs: 7, md: 9 },
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            bgcolor: '#fff',
            border: '1px solid #E3E7EF',
            borderRadius: 4,
            px: { xs: 3, md: 5 },
            py: { xs: 4, md: 5.5 },
            boxShadow: '0 16px 40px rgba(11,19,36,0.06)',
          }}
        >
          <Typography variant="h2" sx={{ fontSize: { xs: '1.6rem', md: '2rem' }, mb: 1.5, maxWidth: 720 }}>
            {title}
          </Typography>
          <Typography sx={{ color: 'text.secondary', fontSize: '1.05rem', lineHeight: 1.75, mb: 3, maxWidth: 640 }}>
            {body}
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
            <Button
              component="a"
              href={`tel:${COMPANY.phoneTel}`}
              variant="contained"
              startIcon={<Phone />}
            >
              Call {COMPANY.phoneDisplay}
            </Button>
            <Button
              component={Link}
              href="/contact"
              variant="outlined"
              endIcon={<ArrowForward />}
            >
              Drop an inquiry
            </Button>
            <ConsultButton variant="text" endIcon={<ArrowForward />}>
              Book a Demo!
            </ConsultButton>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
