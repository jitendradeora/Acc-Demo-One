import { PROGRAMS } from '@/content/programs';
import { pageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { ProgramsGrid } from '@/components/ProgramsGrid';
import { Icon } from '@/components/icons';

export const metadata = pageMetadata({ title: 'برامج النادي', description: PROGRAMS.lead, livePath: '/programs' });

const BANDS = ['band--wine patterned', 'band--paper', 'band--ink patterned', 'band--beige', 'band--paper'];
const DARK_ITEM = { background: 'rgba(248,245,239,.05)', borderColor: 'rgba(184,154,98,.3)', color: 'var(--ivory)' };

export default function ProgramsPage() {
  return (
    <>
      <PageHero title={PROGRAMS.title} lead={PROGRAMS.lead} kicker="البرامج" trail={[['الرئيسية', '/'], ['البرامج']]} />
      <section className="band">
        <div className="wrap"><ProgramsGrid inPage /></div>
      </section>
      {PROGRAMS.items.map((p, i) => {
        const band = BANDS[i];
        const dark = band.includes('wine') || band.includes('ink');
        return (
          <section className={`band ${band}`} id={p.key} aria-labelledby={`p-${p.key}`} key={p.key}>
            <div className="wrap member">
              <div className="reveal">
                <Icon name={p.key} className="p-icon" />
                <h2 className="h-section" id={`p-${p.key}`}>{p.title}</h2>
                <p className="lead" style={{ marginTop: '1rem' }}>{p.text}</p>
              </div>
              <ul className="c-items reveal" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))' }}>
                {p.items.map((x) => (
                  <li key={x} className="c-item" style={{ alignItems: 'center', ...(dark ? DARK_ITEM : {}) }}>
                    <Icon name="star" />
                    <strong>{x}</strong>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}
    </>
  );
}
