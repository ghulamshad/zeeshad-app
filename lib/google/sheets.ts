import { CONSULT_SHEET_ID } from '@/lib/content/consultQuiz';
import type { ConsultLead } from '@/lib/consult/types';
import { getGoogleAccessToken } from '@/lib/google/auth';

export const CONSULT_SHEET_HEADERS = [
  'Timestamp',
  'Name',
  'Email',
  'Phone',
  'Company',
  'Website',
  'Business stage',
  'Need',
  '90-day win',
  'Investment',
  'Timeline',
  'Notes',
  'Status',
  'Meeting start',
  'Timezone',
  'Meet link',
  'Calendar event ID',
  'Source',
] as const;

function sheetId() {
  return process.env.GOOGLE_SHEET_ID || CONSULT_SHEET_ID;
}

async function sheetsFetch(path: string, init?: RequestInit) {
  const token = await getGoogleAccessToken(['https://www.googleapis.com/auth/spreadsheets']);
  const res = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${sheetId()}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error?.message || 'Google Sheets request failed.');
  }
  return data;
}

export async function ensureConsultSheetHeaders() {
  const data = (await sheetsFetch('/values/Sheet1!A1:R1')) as { values?: string[][] };
  const first = data.values?.[0]?.[0];
  if (first === CONSULT_SHEET_HEADERS[0]) return;

  await sheetsFetch('/values/Sheet1!A1:R1?valueInputOption=USER_ENTERED', {
    method: 'PUT',
    body: JSON.stringify({ values: [CONSULT_SHEET_HEADERS] }),
  });
}

function leadRow(
  lead: ConsultLead,
  extra: {
    status: string;
    meetingStart?: string;
    timezone?: string;
    meetLink?: string;
    eventId?: string;
  }
) {
  return [
    new Date().toISOString(),
    lead.name,
    lead.email,
    lead.phone,
    lead.company,
    lead.website,
    lead.stage,
    lead.need,
    lead.outcome,
    lead.investment,
    lead.timeline,
    lead.notes,
    extra.status,
    extra.meetingStart || '',
    extra.timezone || '',
    extra.meetLink || '',
    extra.eventId || '',
    'Website consultation popup',
  ];
}

export async function appendConsultLead(
  lead: ConsultLead,
  extra: {
    status: string;
    meetingStart?: string;
    timezone?: string;
    meetLink?: string;
    eventId?: string;
  }
) {
  await ensureConsultSheetHeaders();
  const data = (await sheetsFetch('/values/Sheet1!A1:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS', {
    method: 'POST',
    body: JSON.stringify({ values: [leadRow(lead, extra)] }),
  })) as { updates?: { updatedRange?: string } };

  const range = data.updates?.updatedRange || '';
  const match = range.match(/![A-Z]+(\d+)/);
  return match ? Number(match[1]) : null;
}

export async function updateConsultLeadRow(
  row: number,
  lead: ConsultLead,
  extra: {
    status: string;
    meetingStart?: string;
    timezone?: string;
    meetLink?: string;
    eventId?: string;
  }
) {
  await sheetsFetch(`/values/Sheet1!A${row}:R${row}?valueInputOption=USER_ENTERED`, {
    method: 'PUT',
    body: JSON.stringify({ values: [leadRow(lead, extra)] }),
  });
}
