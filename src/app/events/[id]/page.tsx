import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { EVENTS, EVENT_REGISTRATION } from '@/content/events';
import { SITE, SOURCE } from '@/content/site';
import { getEvent } from '@/lib/data';
import { mediaUrl } from '@/lib/media';
import { routes } from '@/lib/routes';
import { clip, pageMetadata } from '@/lib/seo';
import { Crumbs } from '@/components/Crumbs';
import { Icon } from '@/components/icons';
import { Media } from '@/components/Media';
import { RichText } from '@/components/RichText';
import { JsonLd } from '@/components/JsonLd';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => EVENTS.map((e) => ({ id: String(e.id) }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const ev = getEvent((await params).id);
  if (!ev) return {};
  return pageMetadata({ title: ev.title, description: clip(ev.body[0]), livePath: `/events/${ev.id}` });
}

export default async function EventPage({ params }: Props) {
  const ev = getEvent((await params).id);
  if (!ev) notFound();

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Event',
          name: ev.title,
          image: [mediaUrl(ev.img)],
          inLanguage: 'ar',
          eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
          location: { '@type': 'Place', name: SITE.name, address: SITE.address },
          organizer: { '@type': 'Organization', name: SITE.name, url: SOURCE },
        }}
      />
      <div className="wrap" style={{ paddingTop: '2rem' }}>
        <Crumbs items={[['الرئيسية', '/'], ['الفعاليات', routes.events], [ev.title]]} />
      </div>
      <div className="wrap event-detail">
        <Media src={ev.img} alt={ev.title} priority />
        <article>
          <Link className="link-arrow" href={routes.events}><Icon name="next" />العودة إلى الفعاليات</Link>
          <br />
          <span className="chip" style={{ marginTop: '1.25rem' }}>{ev.cat}</span>
          <h1>{ev.title}</h1>
          <dl className="facts">
            <div><dt>التاريخ</dt><dd>{ev.date}</dd></div>
            <div><dt>الوقت</dt><dd><bdi>{ev.time}</bdi></dd></div>
            <div><dt>نوع الحضور</dt><dd>{ev.mode}</dd></div>
          </dl>
          <div className="prose"><RichText lines={ev.body} /></div>
          {ev.facts.length > 0 && (
            <dl className="kv">
              {ev.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
            </dl>
          )}
          <div className="reg-box patterned">
            <h2>{EVENT_REGISTRATION.title}</h2>
            <p>{EVENT_REGISTRATION.text}</p>
            <Link className="btn btn--gold" href={routes.eventJoin(ev.id)}>سجل الآن<Icon name="arrow" /></Link>
          </div>
        </article>
      </div>
    </>
  );
}
