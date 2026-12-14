import Link from 'next/link';
import { FOOTER_JOIN, FOOTER_QUICK, SITE } from '@/content/site';
import { isExternal, routes } from '@/lib/routes';
import { Icon } from '../icons';
import { Socials } from '../Socials';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="f-top">
          <div className="f-brand">
            <img src="/images/acc-logo.webp" alt={SITE.logoAlt} width={248} height={155} loading="lazy" />
            <p>{SITE.footerAbout}</p>
            <Socials />
          </div>
          <div>
            <h3>روابط سريعة</h3>
            <ul className="f-links">
              {FOOTER_QUICK.map((l) => (
                <li key={l.href}>
                  {isExternal(l.href)
                    ? <a href={l.href} target="_blank" rel="noopener">{l.label}<span className="sr-only"> (يفتح في نافذة جديدة)</span></a>
                    : <Link href={l.href}>{l.label}</Link>}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>انضم إلينا</h3>
            <ul className="f-links">
              {FOOTER_JOIN.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h3>معلومات الاتصال</h3>
            <ul className="f-contact">
              <li><Icon name="pin" /><span>{SITE.address}</span></li>
              <li><Icon name="phone" /><a href="tel:+97165560077" dir="ltr">{SITE.phone}</a></li>
              <li><Icon name="mail" /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            </ul>
          </div>
        </div>
        <div className="f-bottom">
          <p>{SITE.copyright}</p>
          <nav aria-label="روابط قانونية">
            <Link href={routes.terms}>شروط الاستخدام</Link>
            <Link href={routes.privacy}>سياسة الخصوصية</Link>
          </nav>
        </div>
        <p className="f-note">تصميم مقترح غير رسمي يستخدم هوية النادي ومحتواه المنشور لأغراض العرض فقط.</p>
      </div>
    </footer>
  );
}
