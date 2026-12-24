import { validateEmail } from '@/lib/utils';
import type { ConsultLead } from '@/lib/consult/types';

export function parseConsultLead(body: Record<string, unknown>): ConsultLead | string {
  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const phone = String(body.phone || '').trim();
  const company = String(body.company || '').trim();
  const website = String(body.website || '').trim();
  const notes = String(body.notes || '').trim();
  const stage = String(body.stage || '').trim();
  const need = String(body.need || '').trim();
  const outcome = String(body.outcome || '').trim();
  const investment = String(body.investment || '').trim();
  const timeline = String(body.timeline || '').trim();

  if (!name || !email || !phone || !stage || !need || !outcome || !investment || !timeline) {
    return 'Please complete every required field.';
  }
  if (!validateEmail(email)) return 'Enter a valid email address.';
  if (name.length > 160 || notes.length > 2000) return 'That entry is too long.';

  return { name, email, phone, company, website, notes, stage, need, outcome, investment, timeline };
}
