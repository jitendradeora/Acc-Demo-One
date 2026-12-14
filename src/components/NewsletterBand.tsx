import { HOME } from '@/content/home';
import { Icon } from './icons';
import { NewsletterForm } from './NewsletterForm';

export type NewsletterVariant = 'card' | 'band' | 'banner';

const PERKS = (
  <ul className="nl-perks" aria-label="ما يصلك">
    <li><Icon name="cal" />الفعاليات القادمة</li>
    <li><Icon name="book" />أخبار النادي</li>
    <li><Icon name="check" />بلا رسائل مزعجة</li>
  </ul>
);

const FORM = (
  <NewsletterForm
    placeholder={HOME.newsletterPlaceholder}
    button={HOME.newsletterBtn}
    ariaLabel="الاشتراك في النشرة البريدية"
  />
);

/**
 * Newsletter signup in three designs. All use a full-width form.
 * - card:   centred white card with an envelope icon (light page)
 * - band:   full-bleed dark-teal band, copy on one side, form panel on the other
 * - banner: pale-mint banner, heading row on top and a full-width form row below
 */
export function NewsletterBand({ variant = 'card' }: { variant?: NewsletterVariant }) {
  if (variant === 'band') {
    return (
      <section className="nl-v-band" aria-labelledby="nl-h">
        <div className="wrap nl-band-grid">
          <div className="reveal">
            <span className="kicker">النشرة البريدية</span>
            <h2 id="nl-h">{HOME.newsletterTitle}</h2>
            <p>{HOME.newsletterText}</p>
            {PERKS}
          </div>
          <div className="nl-panel reveal">
            <span className="nl-icon" aria-hidden="true"><Icon name="mail" /></span>
            <strong>اشترك مجاناً</strong>
            {FORM}
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'banner') {
    return (
      <section className="band nl-v-banner" aria-labelledby="nl-h">
        <div className="wrap">
          <div className="nl-banner reveal">
            <div className="nl-banner-head">
              <span className="nl-icon" aria-hidden="true"><Icon name="mail" /></span>
              <div>
                <h2 id="nl-h">{HOME.newsletterTitle}</h2>
                <p>{HOME.newsletterText}</p>
              </div>
            </div>
            {FORM}
            {PERKS}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="band nl-v-card" aria-labelledby="nl-h">
      <div className="wrap">
        <div className="newsletter reveal">
          <span className="nl-icon" aria-hidden="true"><Icon name="mail" /></span>
          <span className="kicker">النشرة البريدية</span>
          <h2 id="nl-h">{HOME.newsletterTitle}</h2>
          <p>{HOME.newsletterText}</p>
          {FORM}
          {PERKS}
        </div>
      </div>
    </section>
  );
}
