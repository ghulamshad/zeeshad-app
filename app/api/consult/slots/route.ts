import { NextResponse } from 'next/server';
import { buildConsultSlots, slotIsOpen } from '@/lib/consult/slots';
import { getConsultBusy, googleConsultReady } from '@/lib/consult/googleBridge';

export async function GET() {
  try {
    const slots = buildConsultSlots();
    if (!slots.length) {
      return NextResponse.json({ ok: true, slots: [], connected: googleConsultReady() });
    }

    let busy: Array<{ start: string; end: string }> = [];
    if (googleConsultReady()) {
      try {
        busy = await getConsultBusy(slots[0].start, slots[slots.length - 1].end);
      } catch (err) {
        console.error('[consult/slots] busy lookup failed', err);
      }
    }

    return NextResponse.json({
      ok: true,
      connected: googleConsultReady(),
      slots: slots.filter((slot) => slotIsOpen(slot.start, busy)),
    });
  } catch {
    return NextResponse.json({ ok: false, error: 'Could not load available times.' }, { status: 500 });
  }
}
