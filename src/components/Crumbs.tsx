import Link from 'next/link';

export type Crumb = [label: string, href?: string];

export function Crumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="مسار التنقل">
      <ol className="crumbs">
        {items.map(([label, href]) => (
          <li key={label} aria-current={href ? undefined : 'page'}>
            {href ? <Link href={href}>{label}</Link> : label}
          </li>
        ))}
      </ol>
    </nav>
  );
}
