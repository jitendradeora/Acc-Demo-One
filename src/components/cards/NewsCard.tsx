import Link from 'next/link';
import type { NewsItem } from '@/content/types';
import { routes } from '@/lib/routes';
import { Icon } from '../icons';
import { Media } from '../Media';

export function NewsCard({ item: n, hidden }: { item: NewsItem; hidden?: boolean }) {
  const href = routes.newsItem(n.id);
  return (
    <article className="card reveal" data-cat={n.cat} hidden={hidden}>
      <Media src={n.img} alt={n.title} ratio="16/10" />
      <div className="card-body">
        <div className="meta">
          <span className="chip">{n.cat}</span>
          <span><Icon name="cal" />{n.date}</span>
        </div>
        <h3><Link href={href}>{n.title}</Link></h3>
        <p className="excerpt">{n.excerpt}</p>
        <div className="card-foot">
          <Link className="link-arrow" href={href}>اقرأ المزيد<Icon name="arrow" /></Link>
        </div>
      </div>
    </article>
  );
}
