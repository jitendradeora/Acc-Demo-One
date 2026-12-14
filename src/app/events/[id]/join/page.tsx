import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { EVENTS } from '@/content/events';
import { JOIN } from '@/content/forms';
import { getEvent } from '@/lib/data';
import { routes } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';
import { Crumbs } from '@/components/Crumbs';
import { Icon } from '@/components/icons';
import { Media } from '@/components/Media';
import { Field } from '@/components/forms/Field';
import { ValidatedForm } from '@/components/forms/ValidatedForm';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => EVENTS.map((e) => ({ id: String(e.id) }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const ev = getEvent((await params).id);
  if (!ev) return {};
  return pageMetadata({ title: `الانضمام إلى الفعالية — ${ev.title}`, description: JOIN.lead, livePath: `/events/${ev.id}/join` });
}

export default async function EventJoinPage({ params }: Props) {
  const ev = getEvent((await params).id);
  if (!ev) notFound();

  return (
    <>
      <div className="wrap" style={{ paddingTop: '2rem' }}>
        <Crumbs items={[['الرئيسية', '/'], ['الفعاليات', routes.events], [ev.title, routes.event(ev.id)], ['الانضمام']]} />
      </div>
      <div className="wrap form-layout">
        <ValidatedForm aria-labelledby="join-h">
          <Link className="link-arrow" href={routes.event(ev.id)}><Icon name="next" />{JOIN.back}</Link>
          <h1 id="join-h" style={{ fontSize: 'var(--fs-2xl)', margin: '1rem 0 .5rem' }}>{JOIN.title}</h1>
          <p className="lead" style={{ marginBottom: '2rem' }}>{JOIN.lead}</p>
          <div className="fieldset">
            <div className="form-grid">
              {JOIN.fields.map((f) => <Field key={f.name} {...f} />)}
            </div>
          </div>
          <button className="btn" type="submit">{JOIN.submit}</button>
        </ValidatedForm>
        <aside>
          <article className="card event-card">
            <Media src={ev.img} alt={ev.title} />
            <div className="card-body">
              <span className="chip">{ev.cat}</span>
              <h2 style={{ fontSize: 'var(--fs-lg)' }}>{ev.title}</h2>
              <div className="meta">
                <span><Icon name="cal" />{ev.date}</span>
                <span><Icon name="clock" /><bdi>{ev.time}</bdi></span>
              </div>
            </div>
          </article>
        </aside>
      </div>
    </>
  );
}
