import type { Metadata } from 'next';
import Link from 'next/link';
import { HOME } from '@/content/home';
import { EVENTS } from '@/content/events';
import { PROGRAMS } from '@/content/programs';
import { SERVICES } from '@/content/services';
import { MEDIA, SITE, SOURCE } from '@/content/site';
import { listedNews } from '@/lib/data';
import { mediaUrl } from '@/lib/media';
import { routes } from '@/lib/routes';
import { Icon, type IconName } from '@/components/icons';
import { Media } from '@/components/Media';
import { EventCard } from '@/components/cards/EventCard';
import { NewsCard } from '@/components/cards/NewsCard';
import { ProgramsGrid } from '@/components/ProgramsGrid';
import { NewsletterBand } from '@/components/NewsletterBand';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: { absolute: SITE.name },
  description: SITE.metaDescription,
  openGraph: { title: SITE.name, description: SITE.metaDescription },
  alternates: { canonical: SOURCE + '/' },
};

/** Newsletter design shown on the home page: 'card' | 'band' | 'banner' (see NewsletterBand). */
const NEWSLETTER_VARIANT = 'band' as const;

const OBJECTIVE_ICONS: IconName[] = ['pen', 'star', 'lantern', 'people'];

const MEMBER_LINKS: { icon: IconName; label: string; href: string }[] = [
  { icon: 'id', label: 'تسجيل العضوية', href: routes.registration },
  { icon: 'star', label: 'فوائد العضوية', href: routes.benefits },
  { icon: 'pen', label: 'شارك آراءك', href: routes.lectureBooking },
  { icon: 'hall', label: 'حجز المرافق', href: routes.condolenceBooking },
];

const orgLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE.name,
  url: SOURCE,
  logo: MEDIA + '2026/03/acc-logo.webp',
  email: SITE.email,
  telephone: SITE.phone,
  foundingDate: '1982-01-12',
  address: { '@type': 'PostalAddress', streetAddress: SITE.address, addressLocality: 'الشارقة', addressCountry: 'AE' },
  sameAs: SITE.social.map((s) => s.url),
};

export default function HomePage() {
  const [lead, ...rest] = listedNews();
  const homeEvents = EVENTS.slice(0, 4);
  // "النادي الثقافي العربي": the middle word gets the saffron gradient.
  const [nameStart, nameAccent, ...nameEnd] = SITE.name.split(' ');

  return (
    <>
      <JsonLd data={orgLd} />

      <section className="hero" aria-labelledby="hero-h">
        {/* Decorative backdrop only: the banner photo sits behind a teal wash. */}
        <img className="hero-bg" src={mediaUrl(HOME.heroImg.src)} alt="" aria-hidden="true" fetchPriority="high" decoding="async" />
        <div className="wrap hero-inner reveal">
          <span className="kicker">الشارقة · منذ 1982</span>
          <h1 id="hero-h">
            {nameStart} <span className="grad">{nameAccent}</span> {nameEnd.join(' ')}
          </h1>
          <p className="intro">{HOME.intro}</p>
          <div className="hero-ctas">
            <Link className="btn btn--gold" href={routes.about}>اكتشف النادي<Icon name="arrow" /></Link>
            <Link className="btn btn--ghost" href={routes.events}>استكشف الفعاليات</Link>
          </div>
        </div>
      </section>

      <section className="band band--paper" aria-labelledby="mission-h">
        <div className="wrap mission">
          <div className="mission-art reveal">
            <Media src={HOME.missionImg.src} alt={HOME.missionImg.alt} />
          </div>
          <div className="reveal">
            <span className="kicker">رسالة النادي</span>
            <h2 className="h-section" id="mission-h">{HOME.missionTitle}</h2>
            <blockquote>{HOME.mission}</blockquote>
            <ul className="objectives">
              {HOME.objectives.map((t, i) => (
                <li key={t}><Icon name={OBJECTIVE_ICONS[i]} /><p>{t}</p></li>
              ))}
            </ul>
            <Link className="link-arrow" href={HOME.missionMore.href}>{HOME.missionMore.label}<Icon name="arrow" /></Link>
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="news-h">
        <div className="wrap">
          <div className="sec-head">
            <div><span className="kicker">الأخبار</span><h2 className="h-section" id="news-h">آخر الأخبار</h2></div>
            <Link className="btn btn--ghost" href={routes.news}>كل الأخبار<Icon name="arrow" /></Link>
          </div>
          <div className="news-home">
            <article className="news-feature reveal">
              <Link className="news-feature-media" href={routes.newsItem(lead.id)} tabIndex={-1} aria-hidden="true">
                <Media src={lead.img} alt={lead.title} ratio="4/3" />
                <span className="news-badge">الأحدث</span>
              </Link>
              <div className="news-feature-body">
                <div className="meta"><span className="chip">{lead.cat}</span><span><Icon name="cal" />{lead.date}</span></div>
                <h3><Link href={routes.newsItem(lead.id)}>{lead.title}</Link></h3>
                <p>{lead.excerpt}</p>
                <Link className="btn btn--sm" href={routes.newsItem(lead.id)}>اقرأ الخبر<Icon name="arrow" /></Link>
              </div>
            </article>
            {rest.slice(0, 4).map((n) => <NewsCard key={n.id} item={n} />)}
          </div>
        </div>
      </section>

      <section className="band band--beige" aria-labelledby="ev-h">
        <div className="wrap">
          <div className="sec-head">
            <div><span className="kicker">الفعاليات</span><h2 className="h-section" id="ev-h">فعالياتنا</h2></div>
            <Link className="btn btn--ghost" href={routes.events}>عرض كل الفعاليات<Icon name="arrow" /></Link>
          </div>
          <div className="grid-4 ev-grid-home">
            {homeEvents.map((ev) => <EventCard key={ev.id} event={ev} ratio="4/3" />)}
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="prog-h">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="kicker">البرامج والخدمات</span>
              <h2 className="h-section" id="prog-h">{PROGRAMS.title}</h2>
              <p className="lead" style={{ margin: '.75rem 0 0' }}>{PROGRAMS.lead}</p>
            </div>
            <Link className="btn btn--ghost" href={routes.membership}>الخدمات<Icon name="arrow" /></Link>
          </div>
          <ProgramsGrid />
        </div>
      </section>

      <section className="band band--ink patterned" aria-labelledby="mem-h">
        <div className="wrap member">
          <div className="reveal">
            <span className="kicker">انضم إلينا</span>
            <h2 className="h-section" id="mem-h">{SERVICES.title}</h2>
            <p className="lead" style={{ margin: '1rem 0 2rem' }}>{SERVICES.lead}</p>
            <Link className="btn btn--gold" href={routes.registration}>تسجيل العضوية<Icon name="arrow" /></Link>
          </div>
          <div className="member-links reveal">
            {MEMBER_LINKS.map((m) => (
              <Link key={m.href} href={m.href}>
                <Icon name={m.icon} />
                <strong>{m.label}<Icon name="arrow" /></strong>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <NewsletterBand variant={NEWSLETTER_VARIANT} />
    </>
  );
}
