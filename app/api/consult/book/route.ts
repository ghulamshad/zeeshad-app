import { NextResponse } from 'next/server';
import { CONSULT_DURATION_MINUTES } from '@/lib/content/consultQuiz';
import { bookConsultMeeting, googleConsultReady } from '@/lib/consult/googleBridge';
import { buildConsultSlots, slotIsOpen } from '@/lib/consult/slots';
import { parseConsultLead } from '@/lib/consult/validate';
import { getConsultBusy } from '@/lib/consult/googleBridge';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    if (String(body.websiteTrap || '').trim()) {
      return NextResponse.json({ ok: true });
    }

    const lead = parseConsultLead(body);
    if (typeof lead === 'string') {
      return NextResponse.json({ ok: false, error: lead }, { status: 400 });
    }

    const start = String(body.start || '');
    const slot = buildConsultSlots().find((item) => item.start === start);
    if (!slot) {
      return NextResponse.json({ ok: false, error: 'That time is no longer available.' }, { status: 400 });
    }

    if (!googleConsultReady()) {
      return NextResponse.json(
        { ok: false, error: 'Live booking is being connected. Please email info@zeeshad.com.' },
        { status: 503 }
      );
    }

    const busy = await getConsultBusy(slot.start, slot.end);
    if (!slotIsOpen(slot.start, busy)) {
      return NextResponse.json({ ok: false, error: 'That time was just taken. Please pick another.' }, { status: 409 });
    }

    const end = new Date(new Date(slot.start).getTime() + CONSULT_DURATION_MINUTES * 60 * 1000).toISOString();
    const row = typeof body.row === 'number' ? body.row : null;
    const booked = await bookConsultMeeting(lead, slot.start, end, row);

    if (!booked.meetLink) {
      return NextResponse.json(
        { ok: false, error: 'The meeting was created, but the Google Meet link is missing. Please email info@zeeshad.com.' },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      meetLink: booked.meetLink,
      start: slot.start,
      end,
      timezone: booked.timezone,
      eventId: booked.eventId,
    });
  } catch (err) {
    console.error('[consult/book]', err);
    return NextResponse.json(
      { ok: false, error: 'We could not book that time. Please email info@zeeshad.com.' },
      { status: 502 }
    );
  }
}
