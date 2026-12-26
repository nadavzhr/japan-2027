import { ArrowDown, ArrowUp, BedDouble, CalendarDays, Check, ChevronLeft, ChevronDown, MapPin, MoveVertical, RotateCcw, TriangleAlert, X } from 'lucide-react';
import { useState } from 'react';
import { Chapter, Photo } from '../components/parts';
import { places } from '../data/places';
import { areas, dayOrder, stays } from '../data/trip';
import { dayLink } from '../lib/guide';
import { conflicts, hotelQuery, longDate, move, plan, searchUrl, shortDate, stations, weekday, type PlannedDay } from '../lib/plan';

interface Props {
  planned: PlannedDay[];
  active: string;
  changed: boolean;
  onOrder: (order: string[]) => void;
  onReset: () => void;
}

export function TripView({ planned, active, changed, onOrder, onReset }: Props) {
  const [draft, setDraft] = useState<string[]>();
  const [notice, setNotice] = useState('');
  const days = draft ? plan(draft) : planned;
  const problems = conflicts(days);
  const first = days[0].date;
  const last = days[days.length - 1].date;
  const custom = days.some((day, i) => dayOrder[i] !== day.id);

  function shift(day: PlannedDay, by: -1 | 1) {
    if (!draft) return;
    setDraft(move(draft, day.index, by));
    setNotice(`${day.title}: ${longDate(days[day.index + by].date)}`);
    requestAnimationFrame(() => document.getElementById(`date-${day.id}`)?.scrollIntoView({ block: 'nearest' }));
  }

  function save() {
    if (!draft) return;
    if (custom) onOrder(draft);
    else onReset();
    setDraft(undefined);
    setNotice('סדר הימים נשמר בדפדפן הזה.');
  }

  return (
    <>
      <Chapter scene="rail" title="מסלול הטיול" meta={
        <span><CalendarDays aria-hidden />{longDate(first)} עד {longDate(last)} {last.slice(0, 4)}</span>
      }>
        <p>{days.length} ימים, {days.length - 1} לילות. אפשר להזיז ימים בלי לשנות את תאריכי הלינה.</p>
      </Chapter>
      <div className="spread planner">
        <section className="day-list" aria-label="סדר הימים">
          <div className="edit-bar">
            {draft ? (
              <>
                <button className="button primary" type="button" onClick={save}><Check aria-hidden />שמירה</button>
                <button className="button" type="button" onClick={() => { setDraft(undefined); setNotice('השינויים בוטלו.'); }}><X aria-hidden />ביטול</button>
                {custom && <button type="button" className="text-link reset" onClick={() => { setDraft(dayOrder); setNotice('הסדר המקורי בתצוגה מקדימה'); }}><RotateCcw aria-hidden />סדר מקורי</button>}
              </>
            ) : (
              <>
                <h2>כל הימים</h2>
                <button type="button" className="button" onClick={() => { setDraft(planned.map(d => d.id)); setNotice(''); }}>
                  <MoveVertical aria-hidden />שינוי סדר
                </button>
              </>
            )}
          </div>
          <p role="status" className="fine edit-notice">{notice || (draft ? 'הזזת יום בחצים תעדכן את התאריך שלו. השמירה במכשיר הזה בלבד.' : changed ? 'מוצג הסדר ששמרת במכשיר הזה.' : '')}</p>
          {problems.length > 0 && (
            <div className="warning" role="alert">
              <TriangleAlert aria-hidden />
              <div>
                <strong>הסדר לא תואם ללינה</strong>
                <ul>{problems.map(c => <li key={c.id}>{shortDate(c.date)} · {c.title} — הלינה ב־<bdi>{c.hotel}</bdi></li>)}</ul>
              </div>
            </div>
          )}
          <ol className="days">
            {days.map((day, i) => {
              const stops = stations(day);
              const row = (
                <>
                  <span className="date-block">
                    <time dateTime={day.date} dir="ltr">{shortDate(day.date)}</time>
                    <small>{weekday(day.date).replace('יום ', '')}</small>
                  </span>
                  <span className="day-photo">{stops[0] ? <Photo place={places[stops[0].place]} width={330} /> : <span className="photo"><CalendarDays aria-hidden /></span>}</span>
                  <span className="day-title">
                    <strong>{day.title}</strong>
                    <small>{areas[day.area].name} · {!stops.length ? 'עדיין פתוח' : stops.length === 1 ? 'תחנה אחת' : `${stops.length} תחנות`}</small>
                  </span>
                </>
              );
              return (
                <li id={`date-${day.id}`} key={day.id} data-conflict={problems.some(p => p.id === day.id) || undefined}>
                  {draft ? (
                    <div className="day-row">
                      {row}
                      <div className="movers">
                        <button className="icon-button" type="button" onClick={() => shift(day, -1)} disabled={!i} aria-label={`הקדמה: ${day.title}`}><ArrowUp aria-hidden /></button>
                        <button className="icon-button" type="button" onClick={() => shift(day, 1)} disabled={i === days.length - 1} aria-label={`דחייה: ${day.title}`}><ArrowDown aria-hidden /></button>
                      </div>
                    </div>
                  ) : (
                    <a className="day-row" href={dayLink(day)} aria-current={day.id === active ? 'date' : undefined}>
                      {row}<ChevronLeft aria-hidden />
                    </a>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
        <details className="lodgings side-sheet" open={matchMedia('(min-width: 960px)').matches}>
          <summary><BedDouble aria-hidden />מקומות הלינה <ChevronDown className="chevron" aria-hidden /></summary>
          <div>
            {stays.map(s => (
              <a key={s.base} href={searchUrl(hotelQuery(s))} target="_blank" rel="noreferrer">
                <span>
                  <small><bdi dir="ltr">{shortDate(s.from)} – {shortDate(s.to)}</bdi> · {s.booked ? 'הוזמן' : 'טרם הוזמן'}</small>
                  <strong><bdi>{s.name}</bdi></strong>
                </span>
                <MapPin aria-label="פתיחה ב־Google Maps" />
              </a>
            ))}
          </div>
        </details>
      </div>
    </>
  );
}
