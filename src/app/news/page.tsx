import { SOURCE } from '@/content/site';
import { listedNews } from '@/lib/data';
import { pageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { Migrate } from '@/components/Migrate';
import { NewsBrowser } from '@/components/browse/NewsBrowser';

export const metadata = pageMetadata({
  title: 'الأخبار',
  description: 'آخر أخبار النادي الثقافي العربي بالشارقة.',
  livePath: '/news',
});

export default function NewsPage() {
  return (
    <>
      <PageHero title="الأخبار" kicker="أخبار النادي" />
      <section className="band">
        <div className="wrap">
          <NewsBrowser items={listedNews()} />
          <Migrate source={`${SOURCE}/news`}>
            تعرض الصفحة أحدث 6 أخبار كما تظهر في الصفحة الأولى من القائمة. الأخبار الأقدم (زر «عرض المزيد») وتصنيفات أطفال/اجتماعي/النادي في الإعلام/ثقافة/عن النادي تُستورد من نظام إدارة المحتوى.
          </Migrate>
          <div className="load-more">
            <a className="btn btn--ghost" href={`${SOURCE}/news`} target="_blank" rel="noopener">عرض المزيد</a>
          </div>
        </div>
      </section>
    </>
  );
}
