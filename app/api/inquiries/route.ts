import { NextRequest, NextResponse } from 'next/server';
import { calendarConfigured, googleToken, sendBookingEmail, settings } from '../../lib/booking';
import { rateLimit, readBoundedBody, requestAddress } from '../../lib/rate-limit';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const clean = (value: unknown, max: number) => typeof value === 'string' ? value.trim().slice(0, max) : '';
const platforms = new Set(['Instagram Reels', 'TikTok', 'YouTube Shorts', 'Multiple platforms', 'Not sure yet']);
const timelines = new Set(['As soon as possible', 'Within 1 month', '1–3 months', 'Flexible']);

export async function POST(request: NextRequest) {
  const ip = requestAddress(request);
  const limit = rateLimit(`inquiry:${ip}`, 5, 15 * 60 * 1000);
  if (!limit.allowed) return NextResponse.json({ error: 'Please wait before sending another enquiry.' }, { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } });

  let data: Record<string, unknown>;
  try {
    if (!request.headers.get('content-type')?.includes('application/json')) return NextResponse.json({ error: 'Please submit the campaign form using the website.' }, { status: 415 });
    const text = await readBoundedBody(request, 12_000);
    data = JSON.parse(text) as Record<string, unknown>;
  } catch (error) {
    if (error instanceof Error && error.message === 'REQUEST_TOO_LARGE') return NextResponse.json({ error: 'Your enquiry is too long. Please shorten it and try again.' }, { status: 413 });
    return NextResponse.json({ error: 'Please check the form and try again.' }, { status: 400 });
  }
  if (clean(data.websiteTrap, 200)) return NextResponse.json({ ok: true });

  const name = clean(data.name, 120);
  const brand = clean(data.brand, 160);
  const email = clean(data.email, 254).toLowerCase();
  const objective = clean(data.objective, 120);
  const platform = clean(data.platform, 40);
  const budget = clean(data.budget, 120);
  const description = clean(data.description, 3000);
  const timeline = clean(data.timeline, 40);
  const consent = data.privacyConsent === true;

  if (!name || !brand || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !objective || !platforms.has(platform) || !budget || !description || !timelines.has(timeline) || !consent) {
    return NextResponse.json({ error: 'Please complete all required fields, use a valid email, and accept the privacy notice.' }, { status: 400 });
  }
  if (!calendarConfigured()) return NextResponse.json({ error: 'The enquiry form is temporarily unavailable. Please email clippigreward@gmail.com.' }, { status: 503 });

  try {
    const cfg = settings();
    const token = await googleToken();
    const body = [
      'New campaign enquiry', '', `Name: ${name}`, `Business / brand: ${brand}`, `Email: ${email}`,
      `Objective: ${objective}`, `Platform: ${platform}`, `Approximate budget: ${budget}`,
      `Expected timeline: ${timeline}`, '', 'Campaign description:', description,
    ].join('\n');
    await sendBookingEmail(token, cfg.businessEmail, `Campaign enquiry — ${brand}`, body, cfg);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'We could not send your enquiry right now. Please email clippigreward@gmail.com.' }, { status: 502 });
  }
}
