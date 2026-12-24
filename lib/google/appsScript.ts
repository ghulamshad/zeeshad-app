import type { ConsultLead } from '@/lib/consult/types';

export function hasAppsScript() {
  return Boolean(process.env.GOOGLE_CONSULT_SCRIPT_URL);
}

async function callScript(payload: Record<string, unknown>) {
  const url = process.env.GOOGLE_CONSULT_SCRIPT_URL;
  if (!url) throw new Error('Google Apps Script URL is not configured.');

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      secret: process.env.GOOGLE_CONSULT_SCRIPT_SECRET || '',
      ...payload,
    }),
    redirect: 'follow',
  });

  const text = await res.text();
  let data: Record<string, unknown> = {};
  try {
    data = JSON.parse(text) as Record<string, unknown>;
  } catch {
    throw new Error('Google Apps Script returned an unexpected response.');
  }

  if (!res.ok || data.ok === false) {
    throw new Error(typeof data.error === 'string' ? data.error : 'Google Apps Script request failed.');
  }
  return data;
}

export async function scriptListBusy(timeMin: string, timeMax: string) {
  const data = await callScript({ action: 'busy', timeMin, timeMax });
  return (data.busy as Array<{ start: string; end: string }>) || [];
}

export async function scriptSaveLead(lead: ConsultLead, status: string) {
  const data = await callScript({ action: 'save', lead, status });
  return typeof data.row === 'number' ? data.row : null;
}

export async function scriptBook(lead: ConsultLead, start: string, end: string, row?: number | null) {
  const data = await callScript({ action: 'book', lead, start, end, row });
  return {
    eventId: typeof data.eventId === 'string' ? data.eventId : '',
    meetLink: typeof data.meetLink === 'string' ? data.meetLink : '',
    row: typeof data.row === 'number' ? data.row : row || null,
  };
}
