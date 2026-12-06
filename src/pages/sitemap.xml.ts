import type { APIRoute } from 'astro';

// /sitemap.xml – standartinis adresas, nukreipia į Astro sugeneruotą sitemap-0.xml
export const GET: APIRoute = ({ site }) => {
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>${new URL('sitemap-0.xml', site).href}</loc><lastmod>${new Date().toISOString()}</lastmod></sitemap></sitemapindex>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
