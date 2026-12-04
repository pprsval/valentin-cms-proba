import { canonicalUrl, previewBuild } from '../lib/site.mjs';

export function GET() {
  const sitemap = previewBuild ? '' : `Sitemap: ${canonicalUrl('/sitemap.xml')}\n`;
  return new Response(`User-agent: *\nAllow: /\n${sitemap}`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
