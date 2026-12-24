import { randomUUID } from 'crypto';
import { CONSULT_TIMEZONE } from '@/lib/content/consultQuiz';
import type { ConsultLead } from '@/lib/consult/types';
import { getGoogleAccessToken } from '@/lib/google/auth';

function calendarId() {
  return process.env.GOOGLE_CALENDAR_ID || 'primary';
}

async function calendarFetch(path: string, init?: RequestInit) {
  const token = await getGoogleAccessToken(['https://www.googleapis.com/auth/calendar']);
  const res = await fetch(`https://www.googleapis.com/calendar/v3${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error?.message || 'Google Calendar request failed.');
  }
  return data;
}

export async function listBusyTimes(timeMin: string, timeMax: string) {
  const data = (await calendarFetch('/freeBusy', {
    method: 'POST',
    body: JSON.stringify({
      timeMin,
      timeMax,
      timeZone: CONSULT_TIMEZONE,
      items: [{ id: calendarId() }],
    }),
  })) as { calendars?: Record<string, { busy?: Array<{ start: string; end: string }> }> };

  return data.calendars?.[calendarId()]?.busy || [];
}

export async function createConsultEvent(lead: ConsultLead, start: string, end: string) {
  const data = (await calendarFetch(
    `/calendars/${encodeURIComponent(calendarId())}/events?conferenceDataVersion=1&sendUpdates=all`,
    {
      method: 'POST',
      body: JSON.stringify({
        summary: `ZeeShad consultation — ${lead.name}`,
        description: [
          `Name: ${lead.name}`,
          `Email: ${lead.email}`,
          `Phone: ${lead.phone || '—'}`,
          `Company: ${lead.company || '—'}`,
          `Website: ${lead.website || '—'}`,
          `Stage: ${lead.stage}`,
          `Need: ${lead.need}`,
          `90-day win: ${lead.outcome}`,
          `Investment: ${lead.investment}`,
          `Timeline: ${lead.timeline}`,
          lead.notes ? `Notes: ${lead.notes}` : '',
        ]
          .filter(Boolean)
          .join('\n'),
        start: { dateTime: start, timeZone: CONSULT_TIMEZONE },
        end: { dateTime: end, timeZone: CONSULT_TIMEZONE },
        attendees: [{ email: lead.email, displayName: lead.name }],
        conferenceData: {
          createRequest: {
            requestId: randomUUID(),
            conferenceSolutionKey: { type: 'hangoutsMeet' },
          },
        },
      }),
    }
  )) as {
    id?: string;
    hangoutLink?: string;
    conferenceData?: { entryPoints?: Array<{ entryPointType?: string; uri?: string }> };
  };

  const meetLink =
    data.hangoutLink ||
    data.conferenceData?.entryPoints?.find((entry) => entry.entryPointType === 'video')?.uri ||
    '';

  return { eventId: data.id || '', meetLink };
}
