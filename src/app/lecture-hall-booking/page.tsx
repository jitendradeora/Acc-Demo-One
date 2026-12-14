import { LECTURE } from '@/content/forms';
import { pageMetadata } from '@/lib/seo';
import { BookingPage } from '@/components/forms/BookingPage';

export const metadata = pageMetadata({ title: LECTURE.title, description: LECTURE.lead, livePath: '/lecture-hall-booking' });

export default function LectureHallBookingPage() {
  return (
    <BookingPage
      cfg={LECTURE}
      aside={
        <div className="aside-card" style={{ background: 'var(--burgundy)', color: 'var(--ivory)', border: 0 }}>
          <h3 style={{ color: 'var(--ivory)' }}>{LECTURE.asideTitle}</h3>
          <ul className="terms-list" style={{ color: 'rgba(248,245,239,.85)' }}>
            {LECTURE.aside?.map((x) => <li key={x}>{x}</li>)}
          </ul>
        </div>
      }
    />
  );
}
