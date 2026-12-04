import settings from '../../seo.json' with { type: 'json' };

export const website = new URL(settings.websiteUrl);
website.pathname = website.pathname.replace(/\/*$/, '/');
website.search = '';
website.hash = '';
if (!['http:', 'https:'].includes(website.protocol) || website.username || website.password) {
  throw new Error('Website URL must be a public HTTP(S) URL.');
}

export const site = settings;
export const deploymentBase = (process.env.SITE_BASE_PATH ??
  (process.env.GITHUB_ACTIONS === 'true' ? website.pathname : '/')).replace(/\/$/, '');
export const previewBuild = ['deploy-preview', 'branch-deploy'].includes(process.env.CONTEXT);
const base = import.meta.env?.BASE_URL?.replace(/\/$/, '') ?? deploymentBase;

export const publicPath = path => `${base}/${path.replace(/^\/+/, '')}`;
export const canonicalUrl = path => new URL(path.replace(/^\/+/, ''), website).href;

const uploads = /^(?:\.\.\/|\.\/)*\/?uploads\//;
export function publicAsset(value) {
  return value?.replace(uploads, publicPath('uploads/'));
}

export function entryAsset(value, path) {
  if (!value) return undefined;
  const asset = publicAsset(value);
  if (asset !== value || /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(asset)) return asset;
  const resolved = new URL(asset, new URL(path, website.origin));
  return publicPath(resolved.pathname) + resolved.search + resolved.hash;
}

export function absoluteImage(value, path) {
  const image = value?.trim();
  if (!image) return undefined;
  try {
    const url = uploads.test(image)
      ? new URL(image.replace(uploads, 'uploads/'), website)
      : new URL(image, canonicalUrl(path));
    return ['http:', 'https:'].includes(url.protocol) ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export const text = value => String(value ?? '').replace(/\s+/g, ' ').trim();
export const isIndexable = seo => !previewBuild && seo?.indexing !== false;
