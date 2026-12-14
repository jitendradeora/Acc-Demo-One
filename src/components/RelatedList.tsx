import Link from 'next/link';

interface Item {
  id: number;
  title: string;
  date: string;
}

export function RelatedList({ title, items, href }: { title: string; items: Item[]; href: (id: number) => string }) {
  return (
    <div className="aside-card">
      <h3>{title}</h3>
      <ul>
        {items.map((x) => (
          <li key={x.id}>
            <Link href={href(x.id)}>
              {x.title}
              <small>{x.date}</small>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
