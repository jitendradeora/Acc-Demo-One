import { ABOUT as a } from '@/content/about';
import { pageMetadata } from '@/lib/seo';
import { Media } from '@/components/Media';
import { PageHero } from '@/components/PageHero'; 

export const metadata = pageMetadata({
  title: 'عن النادي',
  description:
    'يُعدّ النادي الثقافي العربي بالشارقة منصةً ثقافية واجتماعية تجمع الجاليات، وتعزز التواصل وترسّخ الهوية العربية عبر أنشطة وبرامج متنوعة.',
  livePath: '/about',
});

const GLYPHS = ['م', 'ح', 'إ', 'أ'];

export default function AboutPage() {
  return (
    <>
      <PageHero title={a.title} kicker="عن النادي" trail={[['الرئيسية', '/'], ['عن النادي']]} />

      <section className="band">
        <div className="wrap about-intro">
          <div className="reveal">
            <span className="kicker">من نحن</span>
            <p
              className="lead"
              style={{
                fontFamily: 'var(--f-display)',
                fontSize: 'var(--fs-xl)',
                lineHeight: 1.7,
                color: 'var(--charcoal)',
                marginTop: '1rem',
              }}
            >
              {a.lead}
            </p>
          </div>
          <div className="reveal">
            <Media src={a.chairmanImg.src} alt={a.chairmanImg.alt} className="media--arch" />
          </div>
        </div>
      </section>

      <section className="band band--paper" aria-label="البدايات والرسالة والأهداف">
        <div className="wrap pillars">
          {a.blocks.map((b) => (
            <div className="pillar reveal" key={b.title}><h3>{b.title}</h3><p>{b.text}</p></div>
          ))}
        </div>
      </section>

      <section className="band band--wine patterned" aria-labelledby="val-h">
        <div className="wrap">
          <div className="sec-head">
            <div><span className="kicker">ما نؤمن به</span><h2 className="h-section" id="val-h">{a.valuesTitle}</h2></div>
          </div>
          <ul className="values">
            {a.values.map((v, i) => (
              <li className="reveal" key={v.title}>
                <span className="glyph" aria-hidden="true">{GLYPHS[i]}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band" aria-labelledby="board-h">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="kicker">القيادة</span>
              <h2 className="h-section" id="board-h">{a.boardTitle}</h2>
              <p className="lead" style={{ margin: '.75rem 0 0' }}>{a.boardLead}</p>
            </div>
          </div>
          {/* Chairman and deputy lead on their own row; committee heads follow in a lighter row. */}
          <div className="board-lead">
            {a.board.slice(0, 2).map((m, i) => (
              <article className={`leader reveal${i === 0 ? ' is-chair' : ''}`} key={m.name}>
                <Media src={m.img} alt={m.alt} ratio="4/5" />
                <div className="leader-body">
                  <span className="chip">{m.role}</span>
                  <h3>{m.name}</h3>
                </div>
              </article>
            ))}
          </div>
          <ul className="board-rest">
            {a.board.slice(2).map((m) => (
              <li className="committee reveal" key={m.name}>
                <Media src={m.img} alt={m.alt} ratio="1/1" />
                <div>
                  <h3>{m.name}</h3>
                  <p>{m.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band band--paper" aria-labelledby="hist-h">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="kicker">منذ 1982</span>
              <h2 className="h-section" id="hist-h">{a.historyTitle}</h2>
              <p className="lead" style={{ margin: '.75rem 0 0' }}>{a.historyLead}</p>
            </div>
          </div>
          <div className="timeline">
            {a.history.map((h) => (
              <article className="tl-item reveal" key={h.title}>
                <div className="tl-text"><h3>{h.title}</h3><p>{h.text}</p></div>
                <Media src={h.img} alt={h.title} />
              </article>
            ))}
          </div>
          <p className="closing reveal">{a.closing}</p>
        </div>
      </section>
    </>
  );
}
