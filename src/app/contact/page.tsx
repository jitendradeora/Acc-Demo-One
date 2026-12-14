import { CONTACT as c } from '@/content/forms';
import { SITE } from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { Icon } from '@/components/icons';
import { Socials } from '@/components/Socials';
import { Field } from '@/components/forms/Field';
import { ValidatedForm } from '@/components/forms/ValidatedForm';

export const metadata = pageMetadata({ title: c.title, description: c.lead, livePath: '/contact' });

export default function ContactPage() {
  return (
    <>
      <PageHero title={c.title} lead={c.lead} kicker="تواصل معنا" trail={[['الرئيسية', '/'], ['تواصل معنا']]} />
      <section className="band">
        <div className="wrap contact-grid">
          <div className="c-items">
            <div className="c-item reveal">
              <span className="s-icon"><Icon name="pin" /></span>
              <div><h3>العنوان</h3><p>{SITE.address}</p></div>
            </div>
            <div className="c-item reveal">
              <span className="s-icon"><Icon name="phone" /></span>
              <div><h3>اتصل بنا</h3><a href="tel:+97165560077" dir="ltr">{SITE.phone}</a></div>
            </div>
            <div className="c-item reveal">
              <span className="s-icon"><Icon name="mail" /></span>
              <div><h3>البريد الإلكتروني</h3><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
            </div>
            <div className="map-card reveal">
              <div>
                <span className="pin"><Icon name="pin" /></span>
                <p style={{ fontFamily: 'var(--f-display)', fontSize: '1.3rem', margin: '0 0 1rem' }}>{SITE.name} — الشارقة</p>
                <a className="btn btn--gold" href={SITE.maps} target="_blank" rel="noopener">{c.mapsLabel}<Icon name="ext" /></a>
              </div>
            </div>
            <div className="reveal" style={{ color: 'var(--burgundy)' }}><Socials /></div>
          </div>
          <ValidatedForm className="fieldset reveal" aria-label="نموذج التواصل" style={{ margin: 0 }}>
            <h3>أرسل رسالة</h3>
            <div className="form-grid">
              {c.fields.map((f) => <Field key={f.name} {...f} />)}
            </div>
            <button className="btn" type="submit" style={{ marginTop: '1.25rem' }}>{c.submit}<Icon name="arrow" /></button>
          </ValidatedForm>
        </div>
      </section>
    </>
  );
}
