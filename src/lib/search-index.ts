/**
 * Client-side search index, built from the content modules at build time.
 * Loaded lazily by the search overlay the first time it opens.
 */
import { normalize } from './arabic';
import { NAV } from '@/content/site';
import { NEWS } from '@/content/news';
import { EVENTS } from '@/content/events';
import { ARTICLES } from '@/content/articles';
import { GALLERY } from '@/content/gallery';
import { PROGRAMS } from '@/content/programs';
import { SERVICES, BENEFITS } from '@/content/services';
import { CONTACT, LECTURE, CONDOLENCE } from '@/content/forms';
import { PUBLICATIONS } from '@/content/publications';
import { SITE } from '@/content/site';
import { routes } from './routes';

export interface SearchEntry {
  /** title */ t: string;
  /** searchable text */ x: string;
  /** kind / section label */ k: string;
  /** date */ d: string;
  /** url */ u: string;
}

export const SEARCH_INDEX: SearchEntry[] = [
  ...NEWS.map((n) => ({ t: n.title, x: n.excerpt, k: 'الأخبار', d: n.date, u: routes.newsItem(n.id) })),
  ...EVENTS.map((e) => ({ t: e.title, x: e.body.join(' '), k: 'الفعاليات · ' + e.cat, d: e.date, u: routes.event(e.id) })),
  ...GALLERY.items.map((g) => ({ t: g.title, x: '', k: 'الأرشيف · ' + g.cat, d: '', u: routes.gallery })),
  ...ARTICLES.map((a) => ({ t: a.title, x: a.excerpt + ' ' + a.author, k: 'المقالات', d: a.date, u: routes.opinion(a.id) })),
  ...PROGRAMS.items.map((p) => ({ t: p.title, x: p.text + ' ' + p.items.join(' '), k: 'البرامج', d: '', u: `${routes.programs}#${p.key}` })),
  ...SERVICES.items.map((s) => ({ t: s.title, x: s.text, k: 'الخدمات', d: '', u: s.href })),
  ...BENEFITS.items.map((b) => ({ t: b.title, x: b.text, k: 'فوائد العضوية', d: '', u: routes.benefits })),
  { t: LECTURE.title, x: LECTURE.lead, k: 'الخدمات', d: '', u: routes.lectureBooking },
  { t: CONDOLENCE.title, x: CONDOLENCE.lead, k: 'الخدمات', d: '', u: routes.condolenceBooking },
  { t: CONTACT.title, x: `${SITE.address} ${SITE.phone} ${SITE.email}`, k: 'تواصل', d: '', u: routes.contact },
  ...PUBLICATIONS.items.map((p) => ({ t: p.title, x: '', k: 'المنشورات', d: '', u: `${PUBLICATIONS.url}books/${p.slug}` })),
  ...NAV.map((n) => ({ t: n.label, x: '', k: 'صفحة', d: '', u: n.href })),
];

export { normalize };

export function search(index: SearchEntry[], query: string, limit = 20): SearchEntry[] {
  const q = normalize(query);
  if (!q) return [];
  const terms = q.split(/\s+/).filter(Boolean);
  return index.filter((it) => {
    const hay = normalize(`${it.t} ${it.x} ${it.k}`);
    return terms.every((t) => hay.includes(t));
  }).slice(0, limit);
}
