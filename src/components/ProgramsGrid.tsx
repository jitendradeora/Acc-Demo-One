import Link from 'next/link';
import { PROGRAMS } from '@/content/programs';
import { routes } from '@/lib/routes';
import { Icon } from './icons';

const TREATMENTS = ['prog--wine', 'prog--beige', 'prog--ink', 'prog--gold', ''];

/** Five program tiles. On the programs page the tiles jump to in-page sections. */
export function ProgramsGrid({ inPage = false }: { inPage?: boolean }) {
  return (
    <div className="programs-grid">
      {PROGRAMS.items.map((p, i) => {
        const href = `${inPage ? '' : routes.programs}#${p.key}`;
        const className = `prog ${TREATMENTS[i]} reveal`.replace(/\s+/g, ' ');
        const inner = (
          <>
            <Icon name={p.key} className="p-icon" />
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <ul>{p.items.map((x) => <li key={x}>{x}</li>)}</ul>
          </>
        );
        return inPage ? (
          <a key={p.key} className={className} href={href}>{inner}</a>
        ) : (
          <Link key={p.key} className={className} href={href}>{inner}</Link>
        );
      })}
    </div>
  );
}
