import { BookOpen, ChevronDown, Coffee, HandHeart, Languages, LifeBuoy, Phone, Plane, Search, Smartphone, TrainFront, Wallet } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Chapter } from '../components/parts';
import { useful } from '../data/useful';
import { matches } from '../lib/guide';

const topics: Record<string, typeof BookOpen> = {
  'לפני הטיסה': Plane, 'תחבורה': TrainFront, 'כסף': Wallet, 'נימוסים': HandHeart,
  'לבד ביפן': Coffee, 'אפליקציות': Smartphone, 'ביטויים': Languages,
};
const emergency = useful.findIndex(s => s.title === 'חירום');

export function UsefulView({ target }: { target?: string }) {
  const [query, setQuery] = useState('');
  const results = useful.map(section => ({
    ...section,
    items: matches(section.title, query) ? section.items : section.items.filter(item => matches(item.join(' '), query)),
  }));
  useEffect(() => {
    if (target) document.getElementById(`tip-${target}`)?.scrollIntoView({ block: 'start' });
  }, [target]);

  return (
    <>
      <Chapter scene="kyoto" title="שימושי ביפן" meta={<span><BookOpen aria-hidden />מדריך כיס</span>}>
        <p>תחבורה, כסף, ביטויים וטלפונים לחירום. לפני הטיסה חשוב לאמת את הכללים והמחירים מול המקורות הרשמיים.</p>
      </Chapter>
      <div className="spread handbook">
        <section className="tips" aria-label="עצות לפי נושא">
          <label className="query">
            <Search aria-hidden />
            <input type="search" aria-label="חיפוש במדריך הכיס" placeholder="חיפוש במדריך, למשל Suica או מזוודות" value={query} onChange={e => setQuery(e.target.value)} />
          </label>
          {results.map((section, i) => {
            if (i === emergency || !section.items.length) return null;
            const Icon = topics[section.title] ?? BookOpen;
            return (
              <details className="fold" id={`tip-${i}`} key={`${i}-${!!query}`} open={!!query || i === Number(target ?? 0)}>
                <summary>
                  <Icon aria-hidden />{section.title}
                  <ChevronDown className="chevron" aria-hidden />
                </summary>
                <dl>
                  {section.items.map(([term, text]) => (
                    <div key={term}>
                      <dt><bdi>{term}</bdi></dt>
                      <dd>{text}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            );
          })}
          {!results.some((section, i) => i !== emergency && section.items.length) && (
            <div className="empty" role="status">
              <p>{results[emergency]?.items.length ? 'התוצאה נמצאת ברשימת החירום.' : 'לא נמצאו עצות מתאימות.'}</p>
              <button className="button" type="button" onClick={() => setQuery('')}>ניקוי החיפוש</button>
            </div>
          )}
        </section>
        {emergency !== -1 && (
          <aside className="emergency side-sheet" id={`tip-${emergency}`}>
            <h2><LifeBuoy aria-hidden />חירום ביפן</h2>
            {useful[emergency].items.map(([term, text]) => {
              const phone = text.match(/^[\d-]+/)?.[0];
              const note = phone && text.slice(phone.length).replace(/^[, ]+/, '');
              return phone ? (
                <a key={term} href={`tel:${phone.replaceAll('-', '')}`}>
                  <span>{term}{note && <small>{note}</small>}</span><bdi dir="ltr">{phone}</bdi><Phone aria-hidden />
                </a>
              ) : (
                <details className="fold" key={term}>
                  <summary>{term}<ChevronDown className="chevron" aria-hidden /></summary>
                  <p>{text}</p>
                </details>
              );
            })}
          </aside>
        )}
      </div>
    </>
  );
}
