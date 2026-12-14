import { SITE } from '@/content/site';
import { Icon } from './icons';

export function Socials() {
  return (
    <div className="socials">
      {SITE.social.map((s) => (
        <a key={s.icon} href={s.url} target="_blank" rel="noopener" aria-label={s.label}>
          <Icon name={s.icon} />
        </a>
      ))}
    </div>
  );
}
