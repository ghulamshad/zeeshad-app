'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import ConsultModal from '@/components/consult/ConsultModal';
import CallNowWidget from '@/components/CallNowWidget';

type ConsultContextValue = {
  open: boolean;
  openConsult: () => void;
  closeConsult: () => void;
};

const ConsultContext = createContext<ConsultContextValue | null>(null);

export function ConsultProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const openConsult = useCallback(() => setOpen(true), []);
  const closeConsult = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ open, openConsult, closeConsult }), [open, openConsult, closeConsult]);

  return (
    <ConsultContext.Provider value={value}>
      {children}
      <ConsultModal open={open} onClose={closeConsult} />
      <CallNowWidget />
    </ConsultContext.Provider>
  );
}

export function useConsult() {
  const ctx = useContext(ConsultContext);
  if (!ctx) {
    throw new Error('useConsult must be used within ConsultProvider');
  }
  return ctx;
}
