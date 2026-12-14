import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { HOME } from '@/content/home';
import { NEWS } from '@/content/news';
import { NEWS_AUTHOR, SITE, SOURCE } from '@/content/site';
import { mediaUrl } from '@/lib/media';
import { getNews, relatedNews } from '@/lib/data';
import { routes } from '@/lib/routes';
import { clip, pageMetadata } from '@/lib/seo';
import { Crumbs } from '@/components/Crumbs';
import { Icon } from '@/components/icons';
import { Media } from '@/components/Media';
import { Migrate } from '@/components/Migrate';
import { RichText } from '@/components/RichText';
import { RelatedList } from '@/components/RelatedList';
import { PullQuote } from '@/components/PullQuote';
import { CopyLinkButton } from '@/components/CopyLinkButton';
import { NewsletterForm } from '@/components/NewsletterForm';
import { JsonLd } from '@/components/JsonLd';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => NEWS.map((n) => ({ id: String(n.id) }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const n = getNews((await params).id);
  if (!n) return {};
  return pageMetadata({ title: n.title, description: clip(n.excerpt), livePath: `/news/${n.id}` });
}

export default async function NewsDetailPage({ params }: Props) {
  const n = getNews((await params).id);
  if (!n) notFound();

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'NewsArticle',
          headline: n.title,
          image: [mediaUrl(n.img)],
          inLanguage: 'ar',
          publisher: { '@type': 'Organization', name: SITE.name },
        }}
      />
      <div className="wrap article-head">
        <Crumbs items={[['الرئيسية', '/'], ['الأخبار', routes.news], [n.title]]} />
        <div className="meta" style={{ marginTop: '1.25rem' }}>
          <span className="chip">{n.cat}</span>
          <span><Icon name="cal" />{n.date}</span>
          <span><Icon name="pen" />{NEWS_AUTHOR.name}</span>
        </div>
        <h1>{n.title}</h1>
        <Media src={n.img} alt={n.title} className="article-cover" priority />
      </div>

      <div className="wrap article-grid">
        <article>
          <div className="prose">{n.body ? <RichText lines={n.body} /> : <p>{n.excerpt}</p>}</div>
          {!n.body && (
            <Migrate source={`${SOURCE}/news/${n.id}`}>
              النص الكامل لهذا الخبر متاح على الموقع الحالي ويُستورد كاملاً عند ربط القالب بنظام إدارة المحتوى. يظهر هنا المقتطف المنشور في صفحة القائمة.
            </Migrate>
          )}
          {n.tags.length > 0 && (
            <div className="tags">
              {n.tags.map((t) => <a key={t} href="#">#{t}</a>)}
            </div>
          )}
          <div className="byline">
            <span className="av" aria-hidden="true">ن</span>
            <div>
              <span className="hint">كاتب المقال</span>
              <h3 style={{ fontSize: '1.15rem' }}>{NEWS_AUTHOR.name}</h3>
              <p>{NEWS_AUTHOR.bio}</p>
            </div>
          </div>
          <CopyLinkButton />
          <p style={{ marginTop: '2rem' }}>
            <Link className="link-arrow" href={routes.news}>العودة لجميع الأخبار<Icon name="arrow" /></Link>
          </p>
        </article>

        <aside className="aside-box">
          <RelatedList title="أخبار ذات صلة" items={relatedNews(n.id)} href={routes.newsItem} />
          <PullQuote />
          <div className="aside-card">
            <h3>{HOME.newsletterTitle}</h3>
            <p className="hint" style={{ fontSize: 'var(--fs-sm)' }}>{HOME.newsletterText}</p>
            <NewsletterForm placeholder={HOME.newsletterPlaceholder} button="اشترك الآن" compact />
          </div>
        </aside>
      </div>
    </>
  );
}
