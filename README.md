# Meridian — Specialty Coffee (Coming Soon)

A three-page editorial landing page for Meridian, a pre-launch specialty coffee brand. Built with Astro 5, Tailwind v4, and Supabase.

## What was built

- `/` — Hero with animated brand mark, pre-launch status, brand story, three pillars, and two waitlist CTAs.
- `/about` — Extended brand story across five chapters (the name, philosophy, sourcing, roasting, editorial).
- `/thanks` — Post-signup confirmation with next-steps and social share CTAs.
- `/api/waitlist` — Astro POST endpoint that validates the email, inserts into `meridian_waitlist` in Supabase, and fires a Resend welcome email asynchronously.
- Dark / light editorial aesthetic with system-preference detection + manual toggle.
- JSON-LD (Organization, WebSite, AboutPage, WebPage, BreadcrumbList) on every page.
- `@astrojs/sitemap` and a noindex `robots.txt` (pre-launch — flip to `Allow: /` on launch day).

## Stack

- **Astro 5** with `@astrojs/vercel` adapter (server output)
- **Tailwind v4** via `@tailwindcss/vite`
- **Supabase** — `meridian_waitlist` (email, source, ip_hash, user_agent) and `meridian_content` (for future editorial entries)
- **Resend** — welcome emails from `onboarding@resend.dev`

## Environment

Copy `.env.example` to `.env` and fill in:

- `PUBLIC_SUPABASE_URL`
- `PUBLIC_SUPABASE_ANON_KEY`
- `RESEND_API_KEY`
- `PUBLIC_SITE_URL`

## Scripts

```bash
npm install --legacy-peer-deps
npm run dev
npm run build
```

## Next steps

1. **Verify a Resend domain** to replace `onboarding@resend.dev` with `hello@yourdomain.com`.
2. **Connect a custom domain** in the Vercel dashboard.
3. **Flip `robots.txt`** from `Disallow: /` to `Allow: /` and remove the `noindex={true}` props on launch day.
4. **Seed `meridian_content`** once you're ready to ship the editorial (Harbor Writer will do this automatically).
