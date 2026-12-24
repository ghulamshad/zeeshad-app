import { CONSULT_TIMEZONE } from '@/lib/content/consultQuiz';
import type { ConsultLead } from '@/lib/consult/types';
import { hasAppsScript, scriptBook, scriptListBusy, scriptSaveLead } from '@/lib/google/appsScript';
import { hasServiceAccount } from '@/lib/google/auth';
import { createConsultEvent, listBusyTimes } from '@/lib/google/calendar';
import { appendConsultLead, updateConsultLeadRow } from '@/lib/google/sheets';

export function googleConsultReady() {
  return hasAppsScript() || hasServiceAccount();
}

export async function getConsultBusy(timeMin: string, timeMax: string) {
  if (hasAppsScript()) return scriptListBusy(timeMin, timeMax);
  if (hasServiceAccount()) return listBusyTimes(timeMin, timeMax);
  return [];
}

export async function saveConsultLead(lead: ConsultLead, status: string) {
  if (hasAppsScript()) return scriptSaveLead(lead, status);
  if (hasServiceAccount()) return appendConsultLead(lead, { status });
  throw new Error('Google Sheets is not connected yet.');
}

export async function bookConsultMeeting(
  lead: ConsultLead,
  start: string,
  end: string,
  row?: number | null
) {
  if (hasAppsScript()) {
    const booked = await scriptBook(lead, start, end, row);
    return { ...booked, timezone: CONSULT_TIMEZONE };
  }

  if (!hasServiceAccount()) {
    throw new Error('Google Calendar is not connected yet.');
  }

  const event = await createConsultEvent(lead, start, end);
  const extra = {
    status: 'Booked',
    meetingStart: start,
    timezone: CONSULT_TIMEZONE,
    meetLink: event.meetLink,
    eventId: event.eventId,
  };

  if (row) {
    await updateConsultLeadRow(row, lead, extra);
  } else {
    await appendConsultLead(lead, extra);
  }

  return { ...event, timezone: CONSULT_TIMEZONE, row: row || null };
}
