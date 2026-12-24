import { NextResponse } from 'next/server';
import { parseConsultLead } from '@/lib/consult/validate';
import { googleConsultReady, saveConsultLead } from '@/lib/consult/googleBridge';

const recentByIp = new Map<string, number[]>();

function clientIp(request: Request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0]?.trim() || 'unknown';
  return request.headers.get('x-real-ip') || 'unknown';
}

function rateLimited(ip: string) {
  const now = Date.now();
  const stamps = (recentByIp.get(ip) || []).filter((t) => now - t < 60_000);
  if (stamps.length >= 8) {
    recentByIp.set(ip, stamps);
    return true;
  }
  stamps.push(now);
  recentByIp.set(ip, stamps);
  return false;
}

export async function POST(request: Request) {
  try {
    if (rateLimited(clientIp(request))) {
      return NextResponse.json({ ok: false, error: 'Too many requests. Please try again shortly.' }, { status: 429 });
    }

    const body = (await request.json()) as Record<string, unknown>;
    if (String(body.websiteTrap || '').trim()) {
      return NextResponse.json({ ok: true });
    }

    const lead = parseConsultLead(body);
    if (typeof lead === 'string') {
      return NextResponse.json({ ok: false, error: lead }, { status: 400 });
    }

    if (!googleConsultReady()) {
      return NextResponse.json(
        { ok: false, error: 'The consultation desk is being connected. Please email info@zeeshad.com.' },
        { status: 503 }
      );
    }

    const row = await saveConsultLead(lead, 'Awaiting booking');
    return NextResponse.json({ ok: true, row });
  } catch (err) {
    console.error('[consult/lead]', err);
    return NextResponse.json(
      { ok: false, error: 'We could not save your details. Please email info@zeeshad.com.' },
      { status: 502 }
    );
  }
}
