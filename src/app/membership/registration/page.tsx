import Link from 'next/link';
import { REGISTRATION as r } from '@/content/forms';
import { BENEFITS } from '@/content/services';
import { routes } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { Icon } from '@/components/icons';
import { Field } from '@/components/forms/Field';
import { FormSections } from '@/components/forms/FormSections';
import { ValidatedForm } from '@/components/forms/ValidatedForm';
import { ContactAside } from '@/components/forms/ContactAside';

export const metadata = pageMetadata({ title: r.title, description: r.lead, livePath: '/membership/registration' });

export default function RegistrationPage() {
  return (
    <>
      <PageHero title={r.title} lead={r.lead} kicker="العضوية" trail={[['الرئيسية', '/'], ['الخدمات', routes.membership], [r.title]]} />
      <div className="wrap form-layout">
        <ValidatedForm aria-label={r.title}>
          <FormSections sections={r.sections} />
          <div className="fieldset">
            <ul className="terms-list">{r.terms.map((t) => <li key={t}>{t}</li>)}</ul>
            <Field label={r.agree} type="checkbox" required name="agree" />
            <p className="hint" style={{ margin: '.75rem 0 0' }}>{r.declaration}</p>
          </div>
          <button className="btn" type="submit">{r.submit}<Icon name="arrow" /></button>
        </ValidatedForm>
        <aside>
          <div className="aside-card">
            <h3>{BENEFITS.title}</h3>
            <ul>
              {BENEFITS.items.map((b) => <li key={b.title}><Link href={routes.benefits}>{b.title}</Link></li>)}
            </ul>
          </div>
          <ContactAside title="تواصل معنا" />
        </aside>
      </div>
    </>
  );
}
