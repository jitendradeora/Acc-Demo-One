import { Crumbs, type Crumb } from './Crumbs';

interface PageHeroProps {
  title: string;
  lead?: string;
  kicker?: string;
  /** Breadcrumb trail; defaults to Home › title. */
  trail?: Crumb[];
}

export function PageHero({ title, lead, kicker, trail }: PageHeroProps) {
  return (
    <header className="page-hero">
      <div className="wrap">
        <Crumbs items={trail ?? [['الرئيسية', '/'], [title]]} />
        {kicker && <span className="kicker">{kicker}</span>}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </header>
  );
}
