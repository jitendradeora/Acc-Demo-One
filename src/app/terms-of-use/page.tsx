import { TERMS } from '@/content/legal';
import { pageMetadata } from '@/lib/seo';
import { LegalPage } from '@/components/LegalPage';

export const metadata = pageMetadata({ title: TERMS.title, description: TERMS.lead, livePath: '/terms-of-use' });

export default function TermsPage() {
  return <LegalPage cfg={TERMS} />;
}
