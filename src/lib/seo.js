import { absoluteImage, canonicalUrl, isIndexable, site, text } from './site.mjs';

const websiteId = `${canonicalUrl('/')}#website`;
const personId = `${canonicalUrl('/')}#person`;
const schema = { '@context': 'https://schema.org' };

export function metadata({ path, title, metaTitle, description, cover, coverAlt, seo, language = 'en', variants, alternatesIndexed, kind, date, breadcrumbs }) {
  const canonical = canonicalUrl(path);
  const pageTitle = text(seo?.title) || (kind === 'home' ? site.title : `${text(metaTitle || title)} — ${site.author}`);
  const pageDescription = text(seo?.description) || text(description) || (language === 'hu' && text(title)) || site.description;
  const selectedImage = text(seo?.image) || text(cover) || site.image;
  const image = absoluteImage(selectedImage, path) || absoluteImage(cover, path) || absoluteImage(site.image, '/');
  const imageAlt = image && image === absoluteImage(cover, path) ? text(coverAlt) : '';
  const alternateLinks = variants?.en && variants?.hu && alternatesIndexed !== false ? [
    ...['en', 'hu'].map(lang => ({ lang, href: canonicalUrl(variants[lang]) })),
    { lang: 'x-default', href: canonicalUrl(variants[site.defaultLanguage] ?? variants.en) },
  ] : [];

  const structured = [];
  if (kind === 'home') structured.push(
    { ...schema, '@type': 'Person', '@id': personId, name: site.author, url: canonicalUrl('/about/') },
    { ...schema, '@type': 'WebSite', '@id': websiteId, name: site.title, url: canonical,
      inLanguage: site.defaultLanguage, description: pageDescription, publisher: { '@id': personId } },
  );
  if (kind === 'article') structured.push({
    ...schema, '@type': 'Article', headline: text(seo?.title) || text(title), description: pageDescription,
    url: canonical, mainEntityOfPage: canonical, inLanguage: language,
    author: { '@type': 'Person', '@id': personId, name: site.author },
    ...(date && { datePublished: date }), ...(image && { image }),
  });
  if (breadcrumbs?.length) structured.push({
    ...schema, '@type': 'BreadcrumbList', itemListElement: [...breadcrumbs, { title, path }]
      .map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.title, item: canonicalUrl(item.path) })),
  });

  return {
    canonical, title: pageTitle, description: pageDescription, image, imageAlt, alternateLinks, structured,
    language, kind, indexable: isIndexable(seo),
  };
}
