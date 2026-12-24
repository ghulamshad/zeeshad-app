'use client';

import { Box, Button, type BoxProps, type ButtonProps } from '@mui/material';
import type { MouseEvent } from 'react';
import { useConsult } from '@/components/consult/ConsultContext';

export default function ConsultButton({ onClick, ...props }: ButtonProps) {
  const { openConsult } = useConsult();

  return (
    <Button
      {...props}
      onClick={(event: MouseEvent<HTMLButtonElement>) => {
        onClick?.(event);
        openConsult();
      }}
    />
  );
}

export function ConsultCta({ onClick, sx, ...props }: BoxProps<'button'>) {
  const { openConsult } = useConsult();

  return (
    <Box
      component="button"
      type="button"
      {...props}
      onClick={(event: MouseEvent<HTMLButtonElement>) => {
        onClick?.(event);
        openConsult();
      }}
      sx={{
        border: 0,
        cursor: 'pointer',
        background: 'none',
        font: 'inherit',
        ...sx,
      }}
    />
  );
}
