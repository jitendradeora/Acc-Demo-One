import type { Metadata } from 'next';
import { SITE, SOURCE } from '@/content/site';

interface PageMeta {
  title: string;
  description: string;
  /** Path of the same page on the live site; becomes the canonical URL. */
  livePath?: string | null;
}

export function pageMetadata({ title, description, livePath }: PageMeta): Metadata {
  const fullTitle = `${title} | ${SITE.name}`;
  return {
    title,
    description,
    openGraph: { title: fullTitle, description },
    alternates: livePath ? { canonical: SOURCE + livePath } : undefined,
  };
}

/** Truncate like the original generator did for meta descriptions. */
export const clip = (text: string, max = 155) => text.slice(0, max);
