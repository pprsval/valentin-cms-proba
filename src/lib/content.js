import * as englishAbout from '../pages/about.md';
import * as hungarianAbout from '../content/about-hu.md';
import pageSeo from '../../page-seo.json';
import home from '../../homepage.json';
import { text } from './site.mjs';

const projectFiles = import.meta.glob('../pages/projects/*.md', { eager: true });
const englishFiles = import.meta.glob('../pages/blog/*.md', { eager: true });
const hungarianFiles = import.meta.glob('../pages/hu/*.md', { eager: true });
const bilingualFiles = import.meta.glob('../content/blog/*.json', { eager: true, import: 'default' });
const fileSlug = file => file.split('/').at(-1).replace(/\.[^.]+$/, '');

export const blogPaths = { en: '/blog/', hu: '/hu/blog/' };
const blogDescriptions = {
  en: 'Notes on CAD design, technical drafting, and creative exploration.',
  hu: 'Írások CAD-tervezésről, műszaki rajzról és kreatív kísérletezésről.',
};

export function listing(language, kind = 'blog') {
  if (kind === 'portfolio') return {
    path: '/portfolio/', title: 'Portfolio', description: home.works, seo: pageSeo.portfolio, language: 'en',
  };
  return {
    path: blogPaths[language], title: 'Blog', metaTitle: language === 'hu' ? 'Blog magyarul' : 'Blog',
    description: blogDescriptions[language], alternatesIndexed: bothIndexable(pageSeo.blogEn, pageSeo.blogHu),
    seo: language === 'hu' ? pageSeo.blogHu : pageSeo.blogEn, language, variants: blogPaths,
  };
}

const bothIndexable = (en, hu) => en?.indexing !== false && hu?.indexing !== false;

function contentExcerpt(body) {
  const paragraph = body.split(/\r?\n\s*\r?\n/).map(part => part.trim())
    .find(part => part && !/^(?:#|!\[|```|<)/.test(part));
  const clean = text(paragraph?.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_~`]/g, ''));
  return clean.length <= 160 ? clean : `${clean.slice(0, 157).replace(/\s+\S*$/, '')}…`;
}

export function projects() {
  return Object.entries(projectFiles).map(([file, page]) => ({
    ...page.frontmatter, path: `/projects/${fileSlug(file)}/`, slug: fileSlug(file), language: 'en',
    excerpt: contentExcerpt(page.rawContent()),
  }));
}

export function aboutPages() {
  const en = { ...englishAbout.frontmatter, path: '/about/', language: 'en', excerpt: contentExcerpt(englishAbout.rawContent()) };
  const hu = text(hungarianAbout.frontmatter.title) && text(hungarianAbout.rawContent())
    ? { ...hungarianAbout.frontmatter, path: '/hu/about/', language: 'hu', Content: hungarianAbout.Content,
      excerpt: contentExcerpt(hungarianAbout.rawContent()) }
    : undefined;
  const variants = { en: en.path, ...(hu && { hu: hu.path }) };
  const alternatesIndexed = bothIndexable(en.seo, hu?.seo);
  return { en: { ...en, variants, alternatesIndexed }, hu: hu && { ...hu, variants, alternatesIndexed } };
}

export function articles() {
  const english = Object.entries(englishFiles).map(([file, page]) => {
    const slug = fileSlug(file);
    return { ...page.frontmatter, slug, path: `${blogPaths.en}${slug}/`, language: 'en', source: 'legacy',
      excerpt: contentExcerpt(page.rawContent()) };
  });
  const hungarian = Object.entries(hungarianFiles).map(([file, page]) => {
    const slug = fileSlug(file);
    const data = page.frontmatter;
    const original = english.find(article => article.slug === data.original);
    const path = `${blogPaths.hu}${slug}/`;
    const variants = original && !original.variants ? { en: original.path, hu: path } : undefined;
    const alternatesIndexed = bothIndexable(original?.seo, data.seo);
    if (variants) Object.assign(original, { variants, alternatesIndexed });
    return { ...data, slug, path, language: 'hu', source: 'legacy', Content: page.Content, variants, alternatesIndexed,
      excerpt: contentExcerpt(page.rawContent()) };
  });
  const bilingual = Object.entries(bilingualFiles).flatMap(([file, data]) => {
    const slug = fileSlug(file);
    const languages = ['en', 'hu'].filter(language => text(data[language]?.title) && text(data[language]?.body));
    const variants = Object.fromEntries(languages.map(language => [language, `${blogPaths[language]}${slug}/`]));
    return languages.map(language => ({
      ...data.general, ...data.media, ...data[language], slug, path: variants[language],
      language, source: 'bilingual', variants, alternatesIndexed: bothIndexable(data.en?.seo, data.hu?.seo),
      excerpt: contentExcerpt(data[language].body),
    }));
  });

  const entries = [...english, ...hungarian, ...bilingual];
  const seen = new Set();
  for (const article of entries) {
    if (seen.has(article.path)) throw new Error(`Duplicate article URL: ${article.path}`);
    seen.add(article.path);
  }
  return entries;
}

export function publicationDate(value) {
  return value instanceof Date ? value.toISOString().slice(0, 10) : String(value ?? '').slice(0, 10);
}

export function sortEntries(entries) {
  return entries.sort((a, b) => publicationDate(b.date).localeCompare(publicationDate(a.date)) ||
    text(a.title).localeCompare(text(b.title), a.language));
}
