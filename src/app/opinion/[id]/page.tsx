import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ARTICLES } from '@/content/articles';
import { SOURCE } from '@/content/site';
import { getArticle, relatedArticles } from '@/lib/data';
import { mediaUrl } from '@/lib/media';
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
import { JsonLd } from '@/components/JsonLd';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => ARTICLES.map((a) => ({ id: String(a.id) }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).id);
  if (!a) return {};
  return pageMetadata({ title: a.title, description: clip(a.excerpt), livePath: `/opinion/${a.id}` });
}

export default async function OpinionPage({ params }: Props) {
  const a = getArticle((await params).id);
  if (!a) notFound();
  const initial = a.author.replace('د. ', '').slice(0, 1);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: a.title,
          author: { '@type': 'Person', name: a.author },
          inLanguage: 'ar',
          image: [mediaUrl(a.img)],
        }}
      />
      <div className="wrap article-head">
        <Crumbs items={[['الرئيسية', '/'], ['المقالات', routes.opinions], [a.title]]} />
        <div className="meta" style={{ marginTop: '1.25rem' }}>
          <span className="chip">المقالات</span>
          <span><Icon name="cal" />{a.date}</span>
          <span><Icon name="pen" />{a.author}</span>
        </div>
        <h1>{a.title}</h1>
        <Media src={a.img} alt={a.title} className="article-cover" priority />
      </div>
      <div className="wrap article-grid">
        <article>
          <div className="prose">{a.body ? <RichText lines={a.body} /> : <p>{a.excerpt}…</p>}</div>
          {!a.body && (
            <Migrate source={`${SOURCE}/opinion/${a.id}`}>
              يظهر هنا مقتطف المقال المنشور في صفحة القائمة؛ النص الكامل يُستورد من نظام إدارة المحتوى ويُعرض بنفس قالب القراءة.
            </Migrate>
          )}
          <div className="byline">
            <span className="av" aria-hidden="true">{initial}</span>
            <div>
              <span className="hint">كاتب المقال</span>
              <h3 style={{ fontSize: '1.15rem' }}>{a.author}</h3>
            </div>
          </div>
          <CopyLinkButton />
          <p style={{ marginTop: '2rem' }}>
            <Link className="link-arrow" href={routes.opinions}>العودة لجميع الآراء<Icon name="arrow" /></Link>
          </p>
        </article>
        <aside className="aside-box">
          <RelatedList title="المقالات ذات صلة" items={relatedArticles(a.id)} href={routes.opinion} />
          <PullQuote />
        </aside>
      </div>
    </>
  );
}
