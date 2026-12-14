import type { ReactNode } from 'react';
import type { BookingForm } from '@/content/types';
import { routes } from '@/lib/routes';
import { PageHero } from '../PageHero';
import { Icon } from '../icons';
import { ContactAside } from './ContactAside';
import { Field } from './Field';
import { FormSections } from './FormSections';
import { ValidatedForm } from './ValidatedForm';

/** Shared layout for the two hall-booking forms. */
export function BookingPage({ cfg, aside }: { cfg: BookingForm; aside?: ReactNode }) {
  return (
    <>
      <PageHero title={cfg.title} lead={cfg.lead} kicker="حجز المرافق" trail={[['الرئيسية', '/'], ['الخدمات', routes.membership], [cfg.title]]} />
      <div className="wrap form-layout">
        <ValidatedForm aria-label={cfg.title}>
          <div className="notice">
            <strong>{cfg.noticeTitle}</strong>
            {cfg.notice.map((n) => <p key={n}>{n}</p>)}
          </div>
          <FormSections sections={cfg.sections} />
          <fieldset className="fieldset">
            <legend>{cfg.termsTitle}</legend>
            <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--ink-2)' }}>{cfg.terms}</p>
            <div className="form-grid">
              <Field label={cfg.sign} type="text" required name="sign" full />
              <Field label={cfg.agree} type="checkbox" required name="agree" />
            </div>
          </fieldset>
          <button className="btn" type="submit">{cfg.submit}<Icon name="arrow" /></button>
        </ValidatedForm>
        <aside>
          {aside}
          <ContactAside title="للاستفسار" />
        </aside>
      </div>
    </>
  );
}
