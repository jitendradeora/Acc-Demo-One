# النادي الثقافي العربي — teal redesign (Next.js)

> **This is the redesigned version.** Same routes, content, RTL layout and behaviour as `shjarabclub-nextjs`,
> with a new visual system. See *Design* below; screenshots are in `screenshots/`.

## Design

- **Colour (teal theme)**: deep teal `#005C68` for headings, links and primary buttons; teal `#0C7D8D` for
  accents and focus rings; dark teal `#073F46` for dark sections and hover states; mint `#BDFBBC` for badges,
  highlights and accent buttons; seafoam `#5AB5A2` for decorative accents and dividers; white cards and header;
  off-white `#F9FAF9` page and footer; pale mint `#EFF8F5` light sections; `#D3E3DF` borders; text `#193338`
  and muted `#465C60`. All values live in `:root` in `src/styles/main.css`. The older token names
  (`--violet`, `--saffron`, `--burgundy`, `--gold`…) are kept as aliases and now hold teal values, so existing
  inline styles keep working.
- **Type**: Readex Pro (variable, modern Kufi-inspired) for headings and UI, IBM Plex Sans Arabic for body,
  Amiri only for literary quotes. All self-hosted with `next/font`.
- **Home hero**: one message and two actions, centred on a dark-teal stage. The banner photo is only a
  muted backdrop under a teal wash (decorative, empty alt), so the headline always reads.
- **Home events (فعالياتنا)**: an agenda layout. The next event is a dark featured card (image, category,
  date/time/place pills, register button) beside a list of the following four events as rows with a date tile.
- **Publications**: the in-site page was removed. "المنشورات" in the header, drawer and footer links to
  https://publications.shjarabclub.ae/ in a new tab, and `/publications` (plus the old `.html` URL) redirects
  there permanently, in `next.config.ts` and in `public/_redirects` for static export.
- **Round 4**: header search moved to the far left and the navigation spans the full width; home order is
  hero, mission, news, then events (three simple tiles, the next event highlighted); new newsletter card
  (icon, pill email field with the button inside, three perks); the footer call-to-action band was removed;
  a back-to-top button (`components/layout/BackToTop.tsx`) appears only after 50% of the page is scrolled;
  About shows the chairman and deputy on the first row and the committee heads as compact rows; News and
  Events pages have category navigation plus Arabic-aware search (`components/browse/BrowseToolbar.tsx`,
  `lib/arabic.ts`); the gallery is a compact square grid without captions and a lightbox with arrows,
  counter and thumbnails; the services page shows two cards per row; the contact subject field is full
  width; all forms got numbered sections, custom select, radio, checkbox and upload styles.
- **Round 5**: home "آخر الأخبار" is a wide featured story (image, "الأحدث" badge, excerpt, button) above four
  news cards (compact thumbnail rows on phones); home events are four image cards in a row; the newsletter
  has three designs, all with a full-width form. Switch with `NEWSLETTER_VARIANT` in `src/app/page.tsx`:
  `'card'` (centred white card), `'band'` (full-width dark-teal band with a form panel, default) or
  `'banner'` (pale-mint banner with a full-width form row).
- **Shape**: 12–34px radii, pill buttons and filters, segmented pill navigation, inset images in cards,
  bento program grid.
- **Footer**: off-white with a dark-teal call-to-action card (membership and contact) above the link columns.
- Arabic drop caps (`::first-letter`) were removed because they break letter joining; the first paragraph
  of an article is set larger instead. Mobile filter bars scroll horizontally instead of wrapping.

---

# Original port notes

> **Concept only.** This is an unofficial redesign that uses the Arabic Cultural Club of Sharjah's name, logo
> and published content for presentation. It is not the club's live site and must not be deployed publicly
> without the club's approval. Every page carries a "concept" banner, and no form sends data.

This is the static concept site (`shjarabclub-redesign`) rebuilt with **Next.js 16 (App Router) + React 19 +
TypeScript**. It has the same design, Arabic RTL layout, content, 50 pages, search, filters and form validation.
The primary colour is still `#522387`. The original stylesheet is reused as it was, so screenshots of the
old and new builds match pixel for pixel at desktop and mobile widths.

## Run it

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000 (hot reload)
npm run build      # production build: all pages are prerendered (SSG)
npm start          # serve the production build
npm run export     # optional: plain static site in out/ (Netlify, Cloudflare Pages, S3…)
npm run typecheck
```

## URLs

Routes use the **live site's URL structure**, so no rewrite layer is needed:

| Page | Route |
|---|---|
| Home, About, News, Events, Gallery, Opinions, Programs, Services, Contact | `/`, `/about`, `/news`, `/events`, `/gallery`, `/opinions`, `/programs`, `/membership`, `/contact` (Publications → external site) |
| News / event / article detail | `/news/[id]`, `/events/[id]`, `/opinion/[id]` |
| Event registration | `/events/[id]/join` |
| Membership | `/membership/registration`, `/membership-benefits` |
| Hall booking | `/lecture-hall-booking`, `/condolence-hall-booking` |
| Legal | `/terms-of-use`, `/privacy-policy` |

The old flat files from the static build (`/news-3471.html`, `/event-3468-join.html`, `/about.html`…) get a
permanent redirect to these routes. For `next start` or Vercel the redirects are in `next.config.ts`. For
`npm run export` the same rules are in `public/_redirects`. Dynamic routes use `generateStaticParams` with
`dynamicParams = false`, so an unknown id returns the styled 404 page.

## Project layout

```
src/
  app/                 one folder per route (server components); metadata + JSON-LD per page
  components/
    layout/            SiteHeader (nav, drawer, keyboard shortcuts), SearchOverlay, SiteFooter, RevealObserver
    cards/             EventCard, NewsCard, ArticleCard
    browse/            category filters (useCategoryFilter + FilterBar) for events, news and the gallery lightbox
    forms/             ValidatedForm (context + Constraint Validation API), Field, FormSections, BookingPage
    icons.tsx          38 icons, emitted once as an SVG sprite and used through <use>
    Media.tsx          framed image with the patterned fallback panel
  content/             all copy as typed data modules (types.ts is the content model)
  lib/                 routes, data queries, SEO helpers, search index
  styles/main.css      the original stylesheet (design tokens → components → pages)
```

**Content.** Each `src/content/*.ts` module is typed against `src/content/types.ts`. Body text is a list of
lines: a line that starts with `## ` is a sub-heading, every other line is a paragraph, and `null` means the
body is still to be migrated (the page then shows the excerpt and a yellow migration note). The queries in
`src/lib/data.ts` are the only place pages read content from, so a CMS can replace them later.

**Client JavaScript** is limited to the interactive parts: header and drawer, search, filters, forms,
newsletter, lightbox, copy link and reveal on scroll. Everything else is a server component that ships no JS.

## Behaviour carried over from the static build

- **Search**: press `/` or the search icon. It uses Arabic-aware matching (diacritics and tatweel are ignored,
  and إأآ/ا, ة/ه and ى/ي are treated as the same letter), shows popular searches and lists up to 20 results. The
  ~25 KB index is code-split and only loads the first time search opens.
- **Filters** on events, news and the gallery: `aria-pressed` buttons, an empty state, and the choice is
  remembered for the session.
- **Forms**: Arabic inline errors, the first invalid field gets focus, errors clear live once a field is
  fixed, a success panel with reset, file names shown in drop zones. Nothing is sent.
- **Accessibility**: `lang="ar" dir="rtl"`, skip link, landmarks, `aria-current`, focus moves into and out of the
  drawer, and the closed drawer and search are `inert`. `prefers-reduced-motion` is respected.
- **Images**: if an image fails to load, its frame shows a patterned purple panel captioned with the alt text.

## Changes from the static build

- **Fonts** are self-hosted with `next/font` (Amiri and IBM Plex Sans Arabic, Arabic subset). The page no longer
  makes a render-blocking request to Google Fonts.
- **Navigation** between pages is client-side through `next/link`, with prefetching.
- **Metadata** comes from the Metadata API: a title template, description, Open Graph tags, and a canonical
  URL that points to the live page.

## Next steps for production

- **Images** still load from `shjarabclub.ae/cms-media/...`. Once the media is mirrored, change `Media.tsx` to
  use `next/image` and add the host to `images.remotePatterns`. You then get AVIF/WebP and a responsive `srcset`.
- **Forms**: connect them to a Server Action or an API route. `ValidatedForm` already gives you a validated form.
- **Content gaps**: see `MIGRATION.md` for what the crawl could not capture.
