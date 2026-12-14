import Link from 'next/link';
import type { EventItem } from '@/content/types';
import { routes } from '@/lib/routes';
import { splitDate } from '@/lib/data';
import { Icon } from '../icons';
import { Media } from '../Media';

interface Props {
  event: EventItem;
  className?: string;
  ratio?: string;
  hidden?: boolean;
}

export function EventCard({ event: ev, className = '', ratio, hidden }: Props) {
  const [day, month] = splitDate(ev.date);
  return (
    <article className={`card event-card ${className} reveal`.replace(/\s+/g, ' ')} data-cat={ev.cat} hidden={hidden}>
      <div className="ev-media">
        <Media src={ev.img} alt={ev.title} ratio={ratio} />
        <div className="date-tab" aria-hidden="true">
          <b>{day}</b>
          <small>{month}</small>
        </div>
      </div>
      <div className="card-body">
        <span className="chip">{ev.cat}</span>
        <h3>
          <Link href={routes.event(ev.id)}>{ev.title}</Link>
        </h3>
        <div className="meta">
          <span><Icon name="cal" />{ev.date}</span>
          <span><Icon name="clock" /><bdi>{ev.time}</bdi></span>
          <span><Icon name="pin" />{ev.mode}</span>
        </div>
        <div className="card-foot">
          <Link className="btn btn--sm" href={routes.eventJoin(ev.id)}>سجل الآن</Link>
          <Link className="link-arrow" href={routes.event(ev.id)}>التفاصيل<Icon name="arrow" /></Link>
        </div>
      </div>
    </article>
  );
}
