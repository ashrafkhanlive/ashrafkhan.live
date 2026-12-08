import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TARGET_CONTACT_EMAIL =
  process.env.TARGET_CONTACT_EMAIL || 'ashrafkhan.connect@gmail.com';
const FORMSUBMIT_AJAX_URL = `https://formsubmit.co/ajax/${TARGET_CONTACT_EMAIL}`;

export async function POST(request: NextRequest) {
  let data: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return NextResponse.json(
        { ok: false, error: 'Invalid request body' },
        { status: 400 }
      );
    }
    data = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON payload' },
      { status: 400 }
    );
  }

  if (String(data.botcheck || '').trim()) {
    return NextResponse.json({ ok: true, delivered: true }, { status: 200 });
  }

  const name = String(data.name || '').trim().slice(0, 80);
  const email = String(data.email || '').trim().slice(0, 254);
  const message = String(data.message || '').trim().slice(0, 2000);

  if (!name || !email || !EMAIL_RE.test(email) || !message) {
    return NextResponse.json(
      { ok: false, error: 'Please fill out name, email, and message.' },
      { status: 400 }
    );
  }

  let savedLocally = false;
  if (!process.env.VERCEL && process.env.NODE_ENV !== 'production') {
    try {
      const logPath = path.join(process.cwd(), 'contact_messages.jsonl');
      const record = {
        timestamp: new Date().toISOString(),
        to: TARGET_CONTACT_EMAIL,
        name,
        email,
        message,
      };
      await fs.appendFile(logPath, JSON.stringify(record) + '\n', 'utf-8');
      savedLocally = true;
    } catch {
      savedLocally = false;
    }
  }

  const host =
    request.headers.get('x-forwarded-host') ||
    request.headers.get('host') ||
    'ashrafkhan.live';
  const proto = request.headers.get('x-forwarded-proto') || 'https';
  const origin = request.headers.get('origin') || `${proto}://${host}`;

  try {
    const relayResp = await fetch(FORMSUBMIT_AJAX_URL, {
      method: 'POST',
      signal: AbortSignal.timeout(10000),
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: origin,
        Referer: `${origin}/contact`,
      },
      body: JSON.stringify({
        name,
        email,
        _replyto: email,
        _subject: `Portfolio Contact from ${name}`,
        _captcha: 'false',
        message,
      }),
    });

    const rawText = await relayResp.text();
    let relayJson: { message?: string; success?: string | boolean } = {};
    try {
      relayJson = JSON.parse(rawText);
    } catch {
      relayJson = {};
    }

    const msgText = String(relayJson.message || '');
    const successVal = String(relayJson.success || '').toLowerCase() === 'true';
    const needsActivation = /activat/i.test(msgText);

    if (successVal || needsActivation) {
      return NextResponse.json(
        {
          ok: true,
          delivered: successVal,
          needsActivation,
          message: msgText || `Message sent directly to ${TARGET_CONTACT_EMAIL}!`,
        },
        { status: 200 }
      );
    }

    if (savedLocally) {
      return NextResponse.json(
        {
          ok: true,
          delivered: false,
          savedLocally: true,
          message: 'Saved locally to contact_messages.jsonl.',
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        ok: false,
        error:
          msgText || `Email relay rejected request (HTTP ${relayResp.status})`,
      },
      { status: 502 }
    );
  } catch (err) {
    if (savedLocally) {
      return NextResponse.json(
        {
          ok: true,
          delivered: false,
          savedLocally: true,
          message: 'Saved locally to contact_messages.jsonl.',
        },
        { status: 200 }
      );
    }
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error && err.message
            ? err.message
            : 'Unable to reach email relay.',
      },
      { status: 502 }
    );
  }
}
