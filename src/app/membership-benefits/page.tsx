import Link from 'next/link';
import { BENEFITS as b } from '@/content/services';
import { routes } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { Icon } from '@/components/icons';

export const metadata = pageMetadata({ title: b.title, description: b.lead, livePath: '/membership-benefits' });

export default function BenefitsPage() {
  return (
    <>
      <PageHero
        title={b.title}
        lead={b.lead}
        kicker="العضوية"
        trail={[['الرئيسية', '/'], ['الخدمات', routes.membership], [b.title]]}
      />
      <section className="band">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2 className="h-section">{b.subTitle}</h2>
              <p className="lead" style={{ margin: '.5rem 0 0' }}>{b.subLead}</p>
            </div>
          </div>
          <div className="benefits">
            {b.items.map((x) => (
              <article className="benefit reveal" key={x.title}>
                <span className="s-icon"><Icon name={x.icon} /></span>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </article>
            ))}
          </div>
          <div className="cta-band band--wine patterned reveal" style={{ marginTop: 'var(--s-8)' }}>
            <div><h2>{b.ctaTitle}</h2><p>{b.ctaText}</p></div>
            <div className="btns">
              <Link className="btn btn--gold" href={routes.registration}>سجل للعضوية الآن</Link>
              <Link className="btn btn--ghost" href={routes.contact}>تواصل معنا</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
