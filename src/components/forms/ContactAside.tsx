import { SITE } from '@/content/site';

export function ContactAside({ title }: { title: string }) {
  return (
    <div className="aside-card">
      <h3>{title}</h3>
      <p className="hint" style={{ fontSize: 'var(--fs-sm)' }}>
        <bdi dir="ltr">{SITE.phone}</bdi>
        <br />
        {SITE.email}
      </p>
    </div>
  );
}
