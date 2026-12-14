import { PUBLICATIONS as p } from '@/content/publications';
import { pageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { Icon } from '@/components/icons';
import { Media } from '@/components/Media';
import { Migrate } from '@/components/Migrate';

// No standalone page on the live site (its nav links to the flipbook host), so no canonical.
export const metadata = pageMetadata({ title: 'المنشورات', description: p.about });

const cover = (slug: string) => `https://online.fliphtml5.com/ygdkf/${slug}/files/shot.jpg`;

export default function PublicationsPage() {
  return (
    <>
      <PageHero title="المنشورات" lead={p.about} kicker="مكتبة الإصدارات" trail={[['الرئيسية', '/'], ['المنشورات']]} />
      <section className="band">
        <div className="wrap">
          <div className="sec-head">
            <div className="pub-tabs">{p.tabs.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
            <a className="btn btn--ghost" href={p.url} target="_blank" rel="noopener">اقرأ الكل<Icon name="ext" /></a>
          </div>
          <div className="shelf">
            {p.items.map((it) => (
              <article className="pub reveal" key={it.slug}>
                <Media src={cover(it.slug)} alt={`${it.title} Cover`} />
                <h3>{it.title}</h3>
                <a className="link-arrow" href={`${p.url}books/${it.slug}`} target="_blank" rel="noopener">
                  اقرأ الإصدار<Icon name="ext" />
                </a>
              </article>
            ))}
          </div>
          <Migrate source={p.url}>
            المنشورات مستضافة حالياً كمجلات رقمية تفاعلية على منصة FlipHTML5 (publications.shjarabclub.ae)، لذا تفتح كل بطاقة الإصدار في القارئ الحالي. يمكن لاحقاً تضمين القارئ داخل صفحة تفاصيل لكل إصدار.
          </Migrate>
        </div>
      </section>
    </>
  );
}
