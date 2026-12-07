import settings from '../../seo.json' with { type: 'json' };

export const website = new URL(settings.websiteUrl);
if (website.protocol !== 'https:' || website.pathname !== '/' || website.search || website.hash || website.username || website.password) {
  throw new Error('Website URL must be the HTTPS origin of the production site.');
}

export const site = settings;
export const previewBuild = ['deploy-preview', 'branch-deploy'].includes(process.env.CONTEXT);

export const publicPath = path => `/${path.replace(/^\/+/, '')}`;
export const canonicalUrl = path => new URL(publicPath(path), website).href;

const uploads = /^(?:\.\.\/|\.\/)*\/?uploads\//;
const legacyProject = /^\/valentin-cms-proba(?:\/|(?=[?#]|$))/;
export function publicAsset(value) {
  if (!value) return value;
  if (uploads.test(value)) return value.replace(uploads, '/uploads/');
  if (value.startsWith('/') && !value.startsWith('//')) return value.replace(legacyProject, '/');
  if (!/^(?:https?:)?\/\//i.test(value)) return value;

  const url = URL.parse(value, website);
  if (!url || url.port || url.username || url.password) return value;
  const path = url.pathname + url.search + url.hash;
  if (url.hostname === website.hostname || url.hostname === `www.${website.hostname}`) return path;
  if (url.hostname === 'pprsval.github.io' && legacyProject.test(path)) return path.replace(legacyProject, '/');
  return value;
}

export function entryAsset(value, path) {
  if (!value) return undefined;
  const asset = publicAsset(value);
  if (asset.startsWith('/') || /^[a-z][a-z\d+.-]*:/i.test(asset)) return asset;
  const resolved = new URL(asset, canonicalUrl(path));
  return resolved.pathname + resolved.search + resolved.hash;
}

export function absoluteImage(value, path) {
  const image = value?.trim();
  if (!image) return undefined;
  try {
    const url = new URL(publicAsset(image), canonicalUrl(path));
    return ['http:', 'https:'].includes(url.protocol) ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export const text = value => String(value ?? '').replace(/\s+/g, ' ').trim();
export const isIndexable = seo => !previewBuild && seo?.indexing !== false;
