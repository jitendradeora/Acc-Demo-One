import { PRIVACY } from '@/content/legal';
import { pageMetadata } from '@/lib/seo';
import { LegalPage } from '@/components/LegalPage';

export const metadata = pageMetadata({ title: PRIVACY.title, description: PRIVACY.lead, livePath: '/privacy-policy' });

export default function PrivacyPage() {
  return <LegalPage cfg={PRIVACY} />;
}
