'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  IconButton,
  TextField,
  Typography,
} from '@mui/material';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import VideocamRoundedIcon from '@mui/icons-material/VideocamRounded';
import { CONSULT_QUIZ } from '@/lib/content/consultQuiz';
import type { ConsultSlot } from '@/lib/consult/types';
import { WS } from '@/lib/wsDesign';

type Props = {
  open: boolean;
  onClose: () => void;
};

type Answers = Record<string, string>;

const fieldSx = {
  '& .MuiOutlinedInput-root': {
    borderRadius: '14px',
    fontFamily: WS.fontBody,
    bgcolor: '#F7F9FC',
    '& fieldset': { borderColor: 'rgba(11,19,36,0.08)' },
    '&:hover fieldset': { borderColor: 'rgba(36,87,245,0.35)' },
    '&.Mui-focused fieldset': { borderColor: WS.cyan, borderWidth: 1.5 },
  },
  '& .MuiInputLabel-root': { fontFamily: WS.fontBody },
  '& .MuiInputLabel-root.Mui-focused': { color: WS.cyan },
};

const emptyDetails = {
  name: '',
  email: '',
  phone: '',
  company: '',
  website: '',
  notes: '',
};

export default function ConsultModal({ open, onClose }: Props) {
  const questionCount = CONSULT_QUIZ.steps.length;
  const detailsStep = questionCount;
  const calendarStep = questionCount + 1;
  const totalSteps = questionCount + 2;

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [details, setDetails] = useState(emptyDetails);
  const [trap, setTrap] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [booking, setBooking] = useState(false);
  const [row, setRow] = useState<number | null>(null);
  const [slots, setSlots] = useState<ConsultSlot[]>([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [selectedStart, setSelectedStart] = useState('');
  const [done, setDone] = useState<{ meetLink: string; start: string } | null>(null);

  useEffect(() => {
    if (!open) return;
    setStep(0);
    setAnswers({});
    setDetails(emptyDetails);
    setTrap('');
    setError(null);
    setSaving(false);
    setBooking(false);
    setRow(null);
    setSlots([]);
    setSelectedStart('');
    setDone(null);
  }, [open]);

  const current = step < questionCount ? CONSULT_QUIZ.steps[step] : null;
  const progress = ((Math.min(step, totalSteps - 1) + 1) / totalSteps) * 100;

  const groupedSlots = useMemo(() => {
    const groups: Array<{ day: string; items: ConsultSlot[] }> = [];
    for (const slot of slots) {
      const last = groups[groups.length - 1];
      if (!last || last.day !== slot.dayLabel) groups.push({ day: slot.dayLabel, items: [slot] });
      else last.items.push(slot);
    }
    return groups;
  }, [slots]);

  const selectOption = (value: string) => {
    if (!current) return;
    setAnswers((prev) => ({ ...prev, [current.id]: value }));
    setError(null);
  };

  const loadSlots = async () => {
    setSlotsLoading(true);
    try {
      const res = await fetch('/api/consult/slots');
      const data = (await res.json()) as { ok?: boolean; slots?: ConsultSlot[]; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || 'Could not load times.');
      setSlots(data.slots || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load times.');
    } finally {
      setSlotsLoading(false);
    }
  };

  const goNext = async () => {
    if (current) {
      if (!answers[current.id]) {
        setError('Please pick an option.');
        return;
      }
      setError(null);
      setStep((s) => s + 1);
      return;
    }

    if (step === detailsStep) {
      if (!details.name.trim() || !details.email.trim() || !details.phone.trim()) {
        setError('Please add your name, email, and phone.');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim())) {
        setError('Please enter a valid email.');
        return;
      }

      setSaving(true);
      setError(null);
      try {
        const res = await fetch('/api/consult/lead', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...answers,
            ...details,
            websiteTrap: trap,
          }),
        });
        const data = (await res.json()) as { ok?: boolean; row?: number; error?: string };
        if (!res.ok || !data.ok) throw new Error(data.error || 'Could not save your details.');
        setRow(typeof data.row === 'number' ? data.row : null);
        setStep(calendarStep);
        await loadSlots();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Could not save your details.');
      } finally {
        setSaving(false);
      }
      return;
    }

    if (step === calendarStep) {
      if (!selectedStart) {
        setError('Please pick a time.');
        return;
      }
      setBooking(true);
      setError(null);
      try {
        const res = await fetch('/api/consult/book', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...answers,
            ...details,
            start: selectedStart,
            row,
            websiteTrap: trap,
          }),
        });
        const data = (await res.json()) as {
          ok?: boolean;
          meetLink?: string;
          start?: string;
          error?: string;
        };
        if (!res.ok || !data.ok || !data.meetLink || !data.start) {
          throw new Error(data.error || 'Could not book that time.');
        }
        setDone({ meetLink: data.meetLink, start: data.start });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Could not book that time.');
      } finally {
        setBooking(false);
      }
    }
  };

  const meetingLabel = done
    ? new Intl.DateTimeFormat('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        timeZone: 'America/New_York',
        timeZoneName: 'short',
      }).format(new Date(done.start))
    : '';

  return (
    <Dialog
      open={open}
      onClose={saving || booking ? undefined : onClose}
      fullWidth
      maxWidth="md"
      PaperProps={{
        sx: {
          borderRadius: { xs: '18px', md: '24px' },
          overflow: 'hidden',
          m: { xs: 1.25, sm: 2 },
          maxHeight: { xs: '94vh', md: '90vh' },
          display: 'flex',
          flexDirection: 'column',
          bgcolor: WS.white,
          boxShadow: '0 32px 90px rgba(11,19,36,0.28)',
        },
      }}
      slotProps={{
        backdrop: { sx: { bgcolor: 'rgba(5,10,24,0.62)', backdropFilter: 'blur(8px)' } },
      }}
    >
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '280px 1fr' }, minHeight: { md: 620 }, maxHeight: { xs: '94vh', md: '90vh' }, overflow: 'hidden' }}>
        <Box
          sx={{
            bgcolor: '#0B1324',
            color: '#fff',
            px: { xs: 2.5, md: 3 },
            py: { xs: 1.75, md: 3.5 },
            display: 'flex',
            flexDirection: 'column',
            gap: { xs: 1, md: 2 },
          }}
        >
          <Typography sx={{ fontFamily: WS.fontBody, fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', color: WS.orange, fontWeight: 600 }}>
            {CONSULT_QUIZ.eyebrow}
          </Typography>
          <Typography sx={{ fontFamily: WS.fontDisplay, fontWeight: 700, fontSize: { xs: '1.35rem', md: '1.7rem' }, lineHeight: 1.2, letterSpacing: '-0.03em' }}>
            {done ? CONSULT_QUIZ.successTitle : CONSULT_QUIZ.title}
          </Typography>
          <Typography sx={{ display: { xs: 'none', md: 'block' }, fontFamily: WS.fontBody, fontSize: 14, lineHeight: 1.65, color: 'rgba(255,255,255,0.72)' }}>
            {done ? CONSULT_QUIZ.successBody : CONSULT_QUIZ.subtitle}
          </Typography>

          {!done && (
            <Box sx={{ mt: { xs: 0.5, md: 1 } }}>
              <Box sx={{ height: 4, borderRadius: 999, bgcolor: 'rgba(255,255,255,0.12)', overflow: 'hidden' }}>
                <Box sx={{ height: '100%', width: `${progress}%`, background: 'linear-gradient(90deg, #1B4FD8 0%, #2F8CFF 48%, #7AD4E8 100%)', transition: 'width 0.3s ease' }} />
              </Box>
              <Typography sx={{ mt: 1, fontFamily: WS.fontBody, fontSize: 12, color: 'rgba(255,255,255,0.55)' }}>
                Step {Math.min(step + 1, totalSteps)} of {totalSteps}
              </Typography>
            </Box>
          )}

          <Box sx={{ mt: 'auto', display: { xs: 'none', md: 'flex' }, flexDirection: 'column', gap: 1.1 }}>
            {['A few short questions', 'Pick a time that works', 'Meet on Google Meet'].map((line) => (
              <Box key={line} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ width: 18, height: 18, borderRadius: '50%', bgcolor: 'rgba(36,87,245,0.25)', color: '#9DB4FF', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                  <CheckRoundedIcon sx={{ fontSize: 12 }} />
                </Box>
                <Typography sx={{ fontFamily: WS.fontBody, fontSize: 13, color: 'rgba(255,255,255,0.78)' }}>{line}</Typography>
              </Box>
            ))}
            <Typography sx={{ mt: 1, fontFamily: WS.fontBody, fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>
              {CONSULT_QUIZ.trustLine}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ position: 'relative', display: 'flex', flexDirection: 'column', minHeight: 0, maxHeight: { xs: 'calc(94vh - 148px)', md: '90vh' } }}>
          <IconButton
            aria-label="Close"
            onClick={onClose}
            disabled={saving || booking}
            sx={{ position: 'absolute', top: 10, right: 10, color: WS.slate, zIndex: 2 }}
          >
            <CloseRoundedIcon />
          </IconButton>
          <Box sx={{ px: { xs: 2.25, md: 3.5 }, pt: { xs: 2.25, md: 3.25 }, pb: 1.5, overflowY: 'auto', flex: 1, minHeight: 0 }}>

          <Box
            component="input"
            value={trap}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTrap(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden
            sx={{ position: 'absolute', left: -9999, width: 1, height: 1, opacity: 0 }}
          />

          {done ? (
            <Box sx={{ pt: 4, pb: 2, textAlign: { xs: 'left', md: 'center' } }}>
              <Box sx={{ width: 64, height: 64, borderRadius: '50%', bgcolor: 'rgba(36,87,245,0.1)', color: WS.cyan, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
                <VideocamRoundedIcon />
              </Box>
              <Typography sx={{ fontFamily: WS.fontDisplay, fontWeight: 700, fontSize: '1.4rem', color: WS.ink, mb: 1 }}>
                {meetingLabel}
              </Typography>
              <Typography sx={{ fontFamily: WS.fontBody, color: WS.slate, lineHeight: 1.7, mb: 3 }}>
                Use the Google Meet link below, or the invite sent to {details.email}.
              </Typography>
              <Button
                href={done.meetLink}
                target="_blank"
                rel="noopener noreferrer"
                variant="contained"
                sx={{ ...pillBtn, bgcolor: WS.cyan, '&:hover': { bgcolor: WS.orange } }}
              >
                Open Google Meet
              </Button>
            </Box>
          ) : current ? (
            <>
              <Typography sx={{ fontFamily: WS.fontBody, fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', color: WS.orange, fontWeight: 600, mb: 0.75, pr: 4 }}>
                {current.kicker}
              </Typography>
              <Typography sx={{ fontFamily: WS.fontDisplay, fontWeight: 700, fontSize: { xs: '1.25rem', md: '1.55rem' }, color: WS.ink, letterSpacing: '-0.03em', mb: 0.75, pr: 4 }}>
                {current.question}
              </Typography>
              <Typography sx={{ fontFamily: WS.fontBody, fontSize: 14, color: WS.slate, mb: 2.25, lineHeight: 1.6 }}>
                {current.hint}
              </Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: current.options.length > 4 ? '1fr' : '1fr 1fr' }, gap: 1.15 }}>
                {current.options.map((opt) => {
                  const selected = answers[current.id] === opt.value;
                  return (
                    <Box
                      key={opt.value}
                      component="button"
                      type="button"
                      onClick={() => selectOption(opt.value)}
                      sx={{
                        textAlign: 'left',
                        cursor: 'pointer',
                        border: selected ? `1.5px solid ${WS.cyan}` : '1.5px solid rgba(11,19,36,0.08)',
                        bgcolor: selected ? 'rgba(36,87,245,0.06)' : '#fff',
                        borderRadius: '16px',
                        px: 1.75,
                        py: 1.5,
                        minHeight: 92,
                        transition: 'border-color 0.2s, background-color 0.2s, transform 0.15s',
                        '&:hover': { borderColor: WS.cyan, transform: 'translateY(-1px)' },
                      }}
                    >
                      <Typography sx={{ fontFamily: WS.fontDisplay, fontWeight: 700, fontSize: 15, color: WS.ink, mb: 0.4 }}>
                        {opt.title}
                      </Typography>
                      <Typography sx={{ fontFamily: WS.fontBody, fontSize: 13, color: WS.slate, lineHeight: 1.5 }}>
                        {opt.body}
                      </Typography>
                    </Box>
                  );
                })}
              </Box>
            </>
          ) : step === detailsStep ? (
            <>
              <Typography sx={{ fontFamily: WS.fontDisplay, fontWeight: 700, fontSize: { xs: '1.25rem', md: '1.55rem' }, color: WS.ink, letterSpacing: '-0.03em', mb: 0.75, pr: 4 }}>
                {CONSULT_QUIZ.detailsTitle}
              </Typography>
              <Typography sx={{ fontFamily: WS.fontBody, fontSize: 14, color: WS.slate, mb: 2.25, lineHeight: 1.6 }}>
                {CONSULT_QUIZ.detailsHint}
              </Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1.5 }}>
                <TextField label="Full name *" value={details.name} onChange={(e) => setDetails((d) => ({ ...d, name: e.target.value }))} sx={fieldSx} />
                <TextField label="Work email *" type="email" value={details.email} onChange={(e) => setDetails((d) => ({ ...d, email: e.target.value }))} sx={fieldSx} />
                <TextField label="Phone / WhatsApp *" value={details.phone} onChange={(e) => setDetails((d) => ({ ...d, phone: e.target.value }))} sx={fieldSx} />
                <TextField label="Company" value={details.company} onChange={(e) => setDetails((d) => ({ ...d, company: e.target.value }))} sx={fieldSx} />
                <TextField label="Website" value={details.website} onChange={(e) => setDetails((d) => ({ ...d, website: e.target.value }))} sx={{ ...fieldSx, gridColumn: { sm: '1 / -1' } }} />
                <TextField
                  label="Anything else we should know?"
                  value={details.notes}
                  onChange={(e) => setDetails((d) => ({ ...d, notes: e.target.value }))}
                  multiline
                  minRows={3}
                  sx={{ ...fieldSx, gridColumn: { sm: '1 / -1' } }}
                />
              </Box>
            </>
          ) : (
            <>
              <Typography sx={{ fontFamily: WS.fontDisplay, fontWeight: 700, fontSize: { xs: '1.25rem', md: '1.55rem' }, color: WS.ink, letterSpacing: '-0.03em', mb: 0.75, pr: 4 }}>
                {CONSULT_QUIZ.calendarTitle}
              </Typography>
              <Typography sx={{ fontFamily: WS.fontBody, fontSize: 14, color: WS.slate, mb: 2.25, lineHeight: 1.6 }}>
                {CONSULT_QUIZ.calendarHint}
              </Typography>
              {slotsLoading ? (
                <Box sx={{ py: 6, display: 'flex', justifyContent: 'center' }}>
                  <CircularProgress size={28} />
                </Box>
              ) : (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {groupedSlots.map((group) => (
                    <Box key={group.day}>
                      <Typography sx={{ fontFamily: WS.fontBody, fontWeight: 700, fontSize: 13, color: WS.ink, mb: 1 }}>
                        {group.day}
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {group.items.map((slot) => {
                          const selected = selectedStart === slot.start;
                          return (
                            <Button
                              key={slot.start}
                              onClick={() => {
                                setSelectedStart(slot.start);
                                setError(null);
                              }}
                              sx={{
                                minWidth: 92,
                                borderRadius: '999px',
                                textTransform: 'none',
                                fontFamily: WS.fontBody,
                                fontWeight: 600,
                                border: selected ? `1.5px solid ${WS.cyan}` : '1.5px solid rgba(11,19,36,0.1)',
                                bgcolor: selected ? 'rgba(36,87,245,0.08)' : '#fff',
                                color: WS.ink,
                              }}
                            >
                              {slot.label}
                            </Button>
                          );
                        })}
                      </Box>
                    </Box>
                  ))}
                  {!groupedSlots.length && (
                    <Typography sx={{ fontFamily: WS.fontBody, color: WS.slate }}>
                      No open times right now. Email info@zeeshad.com and we will help.
                    </Typography>
                  )}
                </Box>
              )}
            </>
          )}

          {error && !done && (
            <Typography sx={{ mt: 2, color: '#C62828', fontFamily: WS.fontBody, fontSize: 13 }}>{error}</Typography>
          )}
          </Box>

          {!done && (
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1.5, px: { xs: 2.25, md: 3.5 }, py: 1.5, borderTop: '1px solid rgba(11,19,36,0.08)', bgcolor: '#fff' }}>
              <Button
                onClick={() => {
                  setError(null);
                  setStep((s) => Math.max(0, s - 1));
                }}
                disabled={step === 0 || saving || booking}
                startIcon={<ArrowBackRoundedIcon />}
                sx={{ fontFamily: WS.fontBody, fontWeight: 600, textTransform: 'none', color: WS.slate, visibility: step === 0 ? 'hidden' : 'visible' }}
              >
                {CONSULT_QUIZ.ctaBack}
              </Button>
              <Button
                onClick={goNext}
                disabled={saving || booking || slotsLoading}
                endIcon={saving || booking ? <CircularProgress size={16} color="inherit" /> : <ArrowForwardRoundedIcon />}
                variant="contained"
                sx={{ ...pillBtn, bgcolor: WS.cyan, '&:hover': { bgcolor: WS.orange }, '&.Mui-disabled': { bgcolor: 'rgba(36,87,245,0.4)', color: '#fff' } }}
              >
                {step === calendarStep
                  ? booking
                    ? 'Booking…'
                    : CONSULT_QUIZ.ctaBook
                  : step === detailsStep
                    ? saving
                      ? 'Saving…'
                      : CONSULT_QUIZ.ctaDetails
                    : CONSULT_QUIZ.ctaNext}
              </Button>
            </Box>
          )}
        </Box>
      </Box>
    </Dialog>
  );
}

const pillBtn = {
  fontFamily: WS.fontBody,
  fontWeight: 700,
  textTransform: 'none' as const,
  borderRadius: '100px',
  px: 3,
  py: 1.25,
  boxShadow: 'none',
};
