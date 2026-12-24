import { CONSULT_DURATION_MINUTES, CONSULT_TIMEZONE } from '@/lib/content/consultQuiz';
import type { ConsultSlot } from '@/lib/consult/types';

const WEEKDAY_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

function zonedParts(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);

  const read = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value || '';

  return {
    weekday: WEEKDAY_INDEX[read('weekday')] ?? 0,
    year: Number(read('year')),
    month: Number(read('month')),
    day: Number(read('day')),
    hour: Number(read('hour')),
    minute: Number(read('minute')),
  };
}

function zonedTimeToUtc(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
  timeZone: string
) {
  const guess = new Date(Date.UTC(year, month - 1, day, hour, minute, 0));
  const shown = zonedParts(guess, timeZone);
  const shownUtc = Date.UTC(shown.year, shown.month - 1, shown.day, shown.hour, shown.minute, 0);
  const wantedUtc = Date.UTC(year, month - 1, day, hour, minute, 0);
  return new Date(guess.getTime() + (wantedUtc - shownUtc));
}

function formatDayLabel(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: CONSULT_TIMEZONE,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

function formatTimeLabel(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: CONSULT_TIMEZONE,
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}

export function buildConsultSlots(now = new Date(), daysAhead = 12): ConsultSlot[] {
  const slots: ConsultSlot[] = [];
  const minStart = now.getTime() + 2 * 60 * 60 * 1000;
  const startParts = zonedParts(now, CONSULT_TIMEZONE);

  for (let offset = 0; offset < daysAhead + 6 && slots.length < 80; offset += 1) {
    const cursor = zonedTimeToUtc(
      startParts.year,
      startParts.month,
      startParts.day + offset,
      12,
      0,
      CONSULT_TIMEZONE
    );
    const day = zonedParts(cursor, CONSULT_TIMEZONE);
    if (day.weekday === 0 || day.weekday === 6) continue;

    for (let hour = 10; hour < 17; hour += 1) {
      for (const minute of [0, 30]) {
        if (hour === 16 && minute === 30) continue;
        const start = zonedTimeToUtc(day.year, day.month, day.day, hour, minute, CONSULT_TIMEZONE);
        if (start.getTime() < minStart) continue;
        const end = new Date(start.getTime() + CONSULT_DURATION_MINUTES * 60 * 1000);
        slots.push({
          start: start.toISOString(),
          end: end.toISOString(),
          label: formatTimeLabel(start),
          dayLabel: formatDayLabel(start),
        });
      }
    }
  }

  return slots;
}

export function slotIsOpen(startIso: string, busy: Array<{ start: string; end: string }>) {
  const start = new Date(startIso).getTime();
  const end = start + CONSULT_DURATION_MINUTES * 60 * 1000;
  return !busy.some((block) => {
    const busyStart = new Date(block.start).getTime();
    const busyEnd = new Date(block.end).getTime();
    return start < busyEnd && end > busyStart;
  });
}
