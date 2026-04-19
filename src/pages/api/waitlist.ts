import type { APIRoute } from 'astro';
import { supabase, WAITLIST_TABLE } from '../../lib/supabase';
import { sendWaitlistWelcome } from '../../lib/email';

export const prerender = false;

const SITE_URL = import.meta.env.PUBLIC_SITE_URL || 'https://meridian-x7qp.vercel.app';

function isValidEmail(e: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
}

async function hashIp(ip: string | null): Promise<string | null> {
  if (!ip) return null;
  try {
    const data = new TextEncoder().encode(ip + '::meridian');
    const buf = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(buf))
      .slice(0, 8)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  } catch {
    return null;
  }
}

export const POST: APIRoute = async ({ request }) => {
  let body: Record<string, unknown> = {};
  try {
    const ct = request.headers.get('content-type') || '';
    if (ct.includes('application/json')) {
      body = await request.json();
    } else {
      const form = await request.formData();
      body = Object.fromEntries(form.entries());
    }
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid request body' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const email = String(body.email || '').trim().toLowerCase();
  const source = String(body.source || '/').slice(0, 120);

  if (!isValidEmail(email)) {
    return new Response(JSON.stringify({ error: 'Please provide a valid email.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    null;
  const ipHash = await hashIp(ip);
  const ua = request.headers.get('user-agent')?.slice(0, 500) || null;

  const { error } = await supabase
    .from(WAITLIST_TABLE)
    .insert({ email, source, ip_hash: ipHash, user_agent: ua });

  if (error) {
    if (error.code === '23505') {
      return new Response(
        JSON.stringify({ ok: true, duplicate: true }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }
    console.error('[waitlist] supabase error', error);
    return new Response(JSON.stringify({ error: 'Could not save your email. Please try again.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  sendWaitlistWelcome(email, SITE_URL).catch((e) => console.warn('[waitlist] email send error', e));

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
