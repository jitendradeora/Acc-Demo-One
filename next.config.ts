import type { NextConfig } from 'next';

/**
 * `npm run export` sets STATIC_EXPORT=1 and writes a fully static site to out/
 * (for Netlify, Cloudflare Pages, S3…). In that mode Next can't serve redirects,
 * so public/_redirects carries the same legacy rules for those hosts.
 */
const isExport = process.env.STATIC_EXPORT === '1';

/** Old flat URLs from the static concept build -> the live-site URL structure used here. */
const legacyRedirects = [
  { source: '/index.html', destination: '/' },
  { source: '/news-:id(\\d+).html', destination: '/news/:id' },
  { source: '/event-:id(\\d+)-join.html', destination: '/events/:id/join' },
  { source: '/event-:id(\\d+).html', destination: '/events/:id' },
  { source: '/opinion-:id(\\d+).html', destination: '/opinion/:id' },
  { source: '/membership-registration.html', destination: '/membership/registration' },
  {
    source:
      '/:page(about|news|events|gallery|opinions|programs|membership|membership-benefits|lecture-hall-booking|condolence-hall-booking|contact|terms-of-use|privacy-policy).html',
    destination: '/:page',
  },
  // The publications page was removed: the library lives on its own site.
  { source: '/publications', destination: 'https://publications.shjarabclub.ae/' },
  { source: '/publications.html', destination: 'https://publications.shjarabclub.ae/' },
].map((r) => ({ ...r, permanent: true }));

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(isExport ? { output: 'export' as const } : { redirects: async () => legacyRedirects }),
};

export default nextConfig;
