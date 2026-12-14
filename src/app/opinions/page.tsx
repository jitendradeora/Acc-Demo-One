import Link from 'next/link';
import { ARTICLES } from '@/content/articles';
import { SOURCE } from '@/content/site';
import { routes } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { Icon } from '@/components/icons';
import { Media } from '@/components/Media';
import { ArticleCard } from '@/components/cards/ArticleCard';

export const metadata = pageMetadata({
  title: 'المقالات',
  description: 'مقالات ورأي — النادي الثقافي العربي بالشارقة.',
  livePath: '/opinions',
});

export default function OpinionsPage() {
  const [feat, ...rest] = ARTICLES;
  const href = routes.opinion(feat.id);
  return (
    <>
      <PageHero title="المقالات" kicker="رأي" trail={[['الرئيسية', '/'], ['المقالات']]} />
      <section className="band">
        <div className="wrap">
          <article className="news-layout reveal" style={{ alignItems: 'center', marginBottom: 'var(--s-8)' }}>
            <Link href={href} tabIndex={-1} aria-hidden="true">
              <Media src={feat.img} alt={feat.title} ratio="16/11" />
            </Link>
            <div className="news-lead">
              <span className="kicker">مقال مختار</span>
              <h2 style={{ fontSize: 'var(--fs-2xl)', margin: '.75rem 0 1rem' }}><Link href={href}>{feat.title}</Link></h2>
              <div className="meta">
                <span><Icon name="pen" />{feat.author}</span>
                <span><Icon name="cal" />{feat.date}</span>
              </div>
              <p style={{ marginTop: '1rem' }}>{feat.excerpt}</p>
              <Link className="btn" href={href}>اقرأ المزيد<Icon name="arrow" /></Link>
            </div>
          </article>
          <hr className="rule" style={{ marginBottom: 'var(--s-7)' }} />
          <div className="grid-3">
            {rest.map((a) => <ArticleCard key={a.id} article={a} />)}
          </div>
          <div className="load-more">
            <a className="btn btn--ghost" href={`${SOURCE}/opinions`} target="_blank" rel="noopener">عرض المزيد</a>
          </div>
        </div>
      </section>
    </>
  );
}
