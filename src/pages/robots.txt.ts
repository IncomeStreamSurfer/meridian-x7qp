import type { APIRoute } from 'astro';

const SITE_URL = import.meta.env.PUBLIC_SITE_URL || 'https://meridian-x7qp.vercel.app';

export const GET: APIRoute = () =>
  new Response(
    `User-agent: *\nDisallow: /\n\nSitemap: ${SITE_URL}/sitemap-index.xml\n`,
    { headers: { 'Content-Type': 'text/plain' } }
  );
