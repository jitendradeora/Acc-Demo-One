import type { Metadata, Viewport } from 'next';
import { Amiri, IBM_Plex_Sans_Arabic, Readex_Pro } from 'next/font/google';
import type { ReactNode } from 'react';
import { SITE, SOURCE } from '@/content/site';
import { IconSprite } from '@/components/icons';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { RevealObserver } from '@/components/layout/RevealObserver';
import { BackToTop } from '@/components/layout/BackToTop';
import '@/styles/main.css';

// Self-hosted at build time by next/font: no render-blocking request to Google Fonts.
// Readex Pro (variable) carries headings and UI; Amiri is kept only for literary quotes and drop caps.
const readex = Readex_Pro({ subsets: ['arabic'], display: 'swap', variable: '--font-readex' });
const amiri = Amiri({ subsets: ['arabic'], weight: ['400', '700'], display: 'swap', variable: '--font-amiri' });
const plex = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-plex-arabic',
});

export const metadata: Metadata = {
  metadataBase: new URL(SOURCE),
  title: { default: SITE.name, template: `%s | ${SITE.name}` },
  description: SITE.metaDescription,
  icons: { icon: { url: '/images/acc-logo.webp', type: 'image/webp' } },
  openGraph: { locale: 'ar_AE', type: 'website', siteName: SITE.name },
  other: {
    'claude:search':
      'Concept redesign of the Arabic Cultural Club of Sharjah website in Arabic, right-to-left. A modern multi-page site in deep teal, off-white and mint with news, events, articles, programs, membership forms and publications. Also called a cultural institution website or Arabic magazine-style site.',
  },
};

export const viewport: Viewport = { themeColor: '#073F46', width: 'device-width', initialScale: 1 };

/**
 * Runs before first paint: marks the document as no-js (removed on hydration so
 * reveal animations only apply with JS) and swaps broken images for the patterned
 * fallback panel.
 */
const HEAD_SCRIPT =
  "document.documentElement.classList.add('no-js');addEventListener('error',function(e){var t=e.target;" +
  "if(t&&t.tagName==='IMG'){var m=t.closest('.media');if(m)m.classList.add('is-missing')}},true)";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${readex.variable} ${amiri.variable} ${plex.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
      </head>
      <body>
        <IconSprite />
        <SiteHeader />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter />
        <RevealObserver />
        <BackToTop />
      </body>
    </html>
  );
}
