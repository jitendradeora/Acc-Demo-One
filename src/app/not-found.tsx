import Link from 'next/link';
import { PageHero } from '@/components/PageHero';
import { Icon } from '@/components/icons';

export default function NotFound() {
  return (
    <>
      <PageHero title="الصفحة غير موجودة" lead="ربما نُقلت الصفحة أو تغيّر عنوانها." />
      <section className="band">
        <div className="wrap" style={{ display: 'flex', gap: '.75rem', flexWrap: 'wrap' }}>
          <Link className="btn" href="/">العودة إلى الرئيسية<Icon name="arrow" /></Link>
          <Link className="btn btn--ghost" href="/events">استكشف الفعاليات</Link>
        </div>
      </section>
    </>
  );
}
