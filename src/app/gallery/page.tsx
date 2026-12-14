import { GALLERY as g } from '@/content/gallery';
import { SOURCE } from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { Migrate } from '@/components/Migrate';
import { GalleryBrowser } from '@/components/browse/GalleryBrowser';

export const metadata = pageMetadata({ title: g.title, description: g.lead, livePath: '/gallery' });

export default function GalleryPage() {
  return (
    <>
      <PageHero title={g.title} lead={g.lead} kicker="الأرشيف" trail={[['الرئيسية', '/'], ['الأرشيف']]} />
      <section className="band">
        <div className="wrap">
          <GalleryBrowser />
          <Migrate source={`${SOURCE}/gallery`}>
            صور الألبومات الداخلية لا تظهر في صفحة القائمة الحالية، وتُستورد مع كل ألبوم. كما أن عناوين «Gallery 1–4» منشورة هكذا على الموقع الحالي ويُستحسن تأكيد عناوينها النهائية مع النادي.
          </Migrate>
        </div>
      </section>
    </>
  );
}
