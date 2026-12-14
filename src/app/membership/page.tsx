import Link from 'next/link';
import { SERVICES } from '@/content/services';
import { pageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { Icon } from '@/components/icons';

export const metadata = pageMetadata({ title: 'الخدمات', description: SERVICES.lead, livePath: '/membership' });

export default function ServicesPage() {
  return (
    <>
      <PageHero title={SERVICES.title} lead={SERVICES.lead} kicker="الخدمات" trail={[['الرئيسية', '/'], ['الخدمات']]} />
      <section className="band">
        <div className="wrap services-grid">
          {SERVICES.items.map((s) => (
            <article className="service reveal" key={s.href}>
              <span className="s-icon"><Icon name={s.icon} /></span>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
              <Link className="link-arrow" href={s.href}>{SERVICES.cta}<Icon name="arrow" /></Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
