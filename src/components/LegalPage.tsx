import type { ReactNode } from 'react';
import type { LegalContent } from '@/content/types';
import { SITE } from '@/content/site';
import { PageHero } from './PageHero';

/** Groups consecutive "li" blocks into lists and numbers h2s for the table of contents. */
function renderBlocks(blocks: LegalContent['blocks']) {
  const out: ReactNode[] = [];
  const toc: { id: string; text: string }[] = [];
  let list: string[] = [];
  const flush = () => {
    if (list.length) out.push(<ul key={`ul-${out.length}`}>{list.map((t, j) => <li key={j}>{t}</li>)}</ul>);
    list = [];
  };
  blocks.forEach(({ kind, text }, i) => {
    if (kind === 'li') return void list.push(text);
    flush();
    if (kind === 'h2') {
      const id = `s${toc.length + 1}`;
      toc.push({ id, text });
      out.push(<h2 key={i} id={id}>{text}</h2>);
    } else if (kind === 'h3') out.push(<h3 key={i}>{text}</h3>);
    else out.push(<p key={i}>{text}</p>);
  });
  flush();
  return { out, toc };
}

export function LegalPage({ cfg }: { cfg: LegalContent }) {
  const { out, toc } = renderBlocks(cfg.blocks);
  const contactId = `s${toc.length + 1}`;
  return (
    <>
      <PageHero title={cfg.title} lead={cfg.lead} trail={[['الرئيسية', '/'], [cfg.title]]} />
      <div className="wrap legal">
        <nav className="toc" aria-label="محتويات الصفحة">
          <strong>المحتويات</strong>
          {toc.map((t) => <a key={t.id} href={`#${t.id}`}>{t.text}</a>)}
          <a href={`#${contactId}`}>للاستفسارات</a>
        </nav>
        <article className="prose">
          <p className="updated">{cfg.updated}</p>
          {out}
          <h2 id={contactId}>للاستفسارات</h2>
          <p>إذا كان لديك أي أسئلة حول شروط الاستخدام هذه، يرجى التواصل معنا:</p>
          <dl className="kv">
            <div><dt>البريد الإلكتروني:</dt><dd><a href={`mailto:${SITE.legalEmail}`}>{SITE.legalEmail}</a></dd></div>
            <div><dt>الهاتف:</dt><dd dir="ltr">{SITE.phone}</dd></div>
            <div><dt>العنوان:</dt><dd>{SITE.address}</dd></div>
          </dl>
        </article>
      </div>
    </>
  );
}
