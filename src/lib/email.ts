const RESEND_API_KEY = import.meta.env.RESEND_API_KEY;

export async function sendWaitlistWelcome(to: string, siteUrl: string) {
  if (!RESEND_API_KEY) {
    console.warn('[email] RESEND_API_KEY not set; skipping welcome email');
    return { ok: false, skipped: true };
  }

  const html = `
  <div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;padding:32px;background:#f4efe6;color:#0b0a07;">
    <h1 style="font-weight:300;font-size:36px;letter-spacing:-0.02em;margin:0 0 8px;">Meridian</h1>
    <p style="font-size:10px;letter-spacing:0.28em;text-transform:uppercase;color:#6b6258;margin:0 0 32px;">Specialty coffee — pre-launch</p>
    <p style="font-size:18px;line-height:1.6;margin:0 0 16px;">You're on the list.</p>
    <p style="font-size:15px;line-height:1.7;color:#3a2e22;margin:0 0 24px;">
      Thank you for joining the Meridian waitlist. We're roasting, tasting, writing,
      photographing. When our first release is ready, you'll be among the first
      to know — and the first to order.
    </p>
    <p style="font-size:15px;line-height:1.7;color:#3a2e22;margin:0 0 32px;">
      In the meantime, we're curating notes on origin, extraction, and ritual. Expect
      a short dispatch — never more than we'd want to receive ourselves.
    </p>
    <div style="border-top:1px solid rgba(11,10,7,0.15);padding-top:16px;margin-top:32px;">
      <p style="font-size:12px;color:#6b6258;margin:0;">
        Meridian Coffee · <a href="${siteUrl}" style="color:#b5642f;text-decoration:none;">${siteUrl.replace(/^https?:\/\//, '')}</a>
      </p>
    </div>
  </div>`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'Meridian <onboarding@resend.dev>',
      to,
      subject: 'You\u2019re on the Meridian waitlist',
      html,
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    console.warn('[email] resend failed:', res.status, text);
    return { ok: false, status: res.status };
  }
  return { ok: true };
}
