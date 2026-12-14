import Link from 'next/link';
import type { ArticleItem } from '@/content/types';
import { routes } from '@/lib/routes';
import { Icon } from '../icons';
import { Media } from '../Media';

export function ArticleCard({ article: a }: { article: ArticleItem }) {
  const href = routes.opinion(a.id);
  return (
    <article className="card reveal">
      <Media src={a.img} alt={a.title} ratio="4/3" />
      <div className="card-body">
        <div className="meta">
          <span><Icon name="pen" />{a.author}</span>
          <span><Icon name="cal" />{a.date}</span>
        </div>
        <h3><Link href={href}>{a.title}</Link></h3>
        <p className="excerpt">{a.excerpt}</p>
        <div className="card-foot">
          <Link className="link-arrow" href={href}>اقرأ المزيد<Icon name="arrow" /></Link>
        </div>
      </div>
    </article>
  );
}
