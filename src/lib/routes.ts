/** The digital publications library lives on its own site (FlipHTML5); /publications redirects there. */
export const PUBLICATIONS_URL = 'https://publications.shjarabclub.ae/';

/** Every internal URL in one place. Paths mirror the live shjarabclub.ae URLs. */
export const routes = {
  home: '/',
  about: '/about',
  news: '/news',
  newsItem: (id: number | string) => `/news/${id}`,
  events: '/events',
  event: (id: number | string) => `/events/${id}`,
  eventJoin: (id: number | string) => `/events/${id}/join`,
  gallery: '/gallery',
  opinions: '/opinions',
  opinion: (id: number | string) => `/opinion/${id}`,
  programs: '/programs',
  membership: '/membership',
  registration: '/membership/registration',
  benefits: '/membership-benefits',
  lectureBooking: '/lecture-hall-booking',
  condolenceBooking: '/condolence-hall-booking',
  contact: '/contact',
  terms: '/terms-of-use',
  privacy: '/privacy-policy',
} as const;

/** Which top-level nav item a path belongs to (for aria-current). */
export function navSection(pathname: string): string | null {
  const p = pathname.replace(/\/+$/, '') || '/';
  if (p === '/') return '/';
  if (p.startsWith('/opinion')) return routes.opinions;
  if (
    p.startsWith('/membership') ||
    p === routes.lectureBooking ||
    p === routes.condolenceBooking
  )
    return routes.membership;
  if (p === routes.terms || p === routes.privacy) return null;
  return '/' + p.split('/')[1];
}

export const isExternal = (href: string) => /^https?:\/\//.test(href);
