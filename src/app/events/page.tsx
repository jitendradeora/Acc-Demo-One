import { EVENTS } from '@/content/events';
import { SOURCE } from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { Migrate } from '@/components/Migrate';
import { EventsBrowser } from '@/components/browse/EventsBrowser';

export const metadata = pageMetadata({
  title: 'الفعاليات',
  description: 'فعاليات النادي الثقافي العربي بالشارقة: أمسيات أدبية وندوات ومحاضرات.',
  livePath: '/events',
});

export default function EventsPage() {
  return (
    <>
      <PageHero title="الفعاليات" kicker="فعالياتنا" />
      <section className="band">
        <div className="wrap">
          <EventsBrowser events={EVENTS} />
          <Migrate source={`${SOURCE}/events`}>
            الفعاليات المعروضة هي التسع الأولى في القائمة الحالية. الفعاليات الأقدم (زر «تحميل المزيد من الفعاليات») تُستورد من نظام إدارة المحتوى، ويمكن عندها فصل «القادمة» عن «الأرشيف» تلقائياً حسب التاريخ.
          </Migrate>
          <div className="load-more">
            <a className="btn btn--ghost" href={`${SOURCE}/events`} target="_blank" rel="noopener">تحميل المزيد من الفعاليات</a>
          </div>
        </div>
      </section>
    </>
  );
}
