import { CONDOLENCE } from '@/content/forms';
import { pageMetadata } from '@/lib/seo';
import { BookingPage } from '@/components/forms/BookingPage';

export const metadata = pageMetadata({ title: CONDOLENCE.title, description: CONDOLENCE.lead, livePath: '/condolence-hall-booking' });

export default function CondolenceHallBookingPage() {
  return <BookingPage cfg={CONDOLENCE} />;
}
