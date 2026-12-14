import { NEWS } from '@/content/news';
import { EVENTS } from '@/content/events';
import { ARTICLES } from '@/content/articles';

/** Content queries. Swap these for CMS fetches when the site is wired to a back end. */
export const listedNews = () => NEWS.filter((n) => n.listed);
export const getNews = (id: string | number) => NEWS.find((n) => String(n.id) === String(id));
export const relatedNews = (id: number, count = 4) => listedNews().filter((n) => n.id !== id).slice(0, count);

export const getEvent = (id: string | number) => EVENTS.find((e) => String(e.id) === String(id));

export const getArticle = (id: string | number) => ARTICLES.find((a) => String(a.id) === String(id));
export const relatedArticles = (id: number, count = 5) => ARTICLES.filter((a) => a.id !== id).slice(0, count);

/** "11 ديسمبر 2026" -> ["11", "ديسمبر 2026"] for the date tab on event cards. */
export function splitDate(date: string): [string, string] {
  const [day, ...rest] = date.split(' ');
  return [day, rest.join(' ')];
}
