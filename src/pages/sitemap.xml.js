import { aboutPages, articles, listing, projects } from '../lib/content.js';
import { canonicalUrl, isIndexable } from '../lib/site.mjs';

const xml = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

export function GET() {
  const { en, hu } = aboutPages();
  const pages = [{ path: '/' }, listing('en', 'portfolio'), listing('en'), listing('hu'), en,
    ...(hu ? [hu] : []), ...projects(), ...articles()];
  const entries = pages.filter(page => isIndexable(page.seo))
    .map(page => `  <url><loc>${xml(canonicalUrl(page.path))}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
