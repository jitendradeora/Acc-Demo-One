import { MEDIA } from '@/content/site';

/** Resolve a CMS upload path (e.g. "2026/12/x.webp") to its absolute URL. */
export const mediaUrl = (path: string) => (/^https?:\/\//.test(path) ? path : MEDIA + path);
