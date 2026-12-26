import {
  ArrowLeft, ArrowRight, BedDouble, ChevronDown, FoldVertical, Lightbulb, Map as MapIcon, MapPin,
  Moon, Navigation, NotebookPen, PlaneLanding, Shuffle, Sun, Ticket, TrainFront, UnfoldVertical,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { DayMap, Departure } from '../components/DayMap';
import { Directions } from '../components/Directions';
import { Chapter, Photo } from '../components/parts';
import { Stop } from '../components/Stop';
import { places } from '../data/places';
import { areas } from '../data/trip';
import { dayLink } from '../lib/guide';
import {
  betweenUrl, hotelQuery, longDate, morningStay, originOf, searchUrl, shortDate, stations, stayFor,
  weekday, type PlannedDay, type Station,
} from '../lib/plan';
import { useStored, type Hotels } from '../lib/store';

interface Props { planned: PlannedDay[]; day: PlannedDay; hotels: Hotels; target?: number }

export function DayView({ planned, day, hotels, target }: Props) {
  const list = stations(day);
  const morning = morningStay(day);
  const tonight = stayFor(day.date);
  const dayStart = day.daytime[0]?.from ? tonight : morning;
  const prev = planned[day.index - 1];
  const next = planned[day.index + 1];
  const [notes, setNotes] = useStored<Record<string, string>>('notes', {});
  const [open, setOpen] = useState<Set<number>>(new Set());
  const [active, setActive] = useState<number>();
  const [part, setPart] = useState<Station['part']>('daytime');
  const [mapOpen, setMapOpen] = useState(false);
  // Zero is the optional arrival leg, not a sightseeing stop.
  const ids = [...(day.before ? [0] : []), ...list.map(s => s.number)];
  const allOpen = ids.every(id => open.has(id));

  function select(station: Station) {
    setPart(station.part);
    setActive(station.number);
  }

  function reveal(station: Station) {
    select(station);
    setMapOpen(false);
    setOpen(old => new Set(old).add(station.number));
    requestAnimationFrame(() => {
      const row = document.getElementById(`stop-${station.number}`);
      row?.querySelector<HTMLButtonElement>('.stop-toggle')?.focus({ preventScroll: true });
      row?.scrollIntoView({ block: 'start' });
    });
  }

  useEffect(() => {
    const requested = stations(day).find(s => s.number === target);
    if (requested) reveal(requested);
  }, [day, target]);

  function toggle(id: number) {
    const updated = new Set(open);
    if (updated.has(id)) updated.delete(id);
    else updated.add(id);
    setOpen(updated);
  }

  function section(which: Station['part']) {
    const daytime = which === 'daytime';
    const stops = list.filter(s => s.part === which);
    const Icon = daytime ? Sun : Moon;
    return (
      <section className="phase" aria-label={daytime ? 'ביום' : 'בערב'}>
        <div className="phase-head">
          <h2><Icon aria-hidden />{daytime ? 'במהלך היום' : 'בערב'}</h2>
          {daytime && ids.length > 0 && (
            <button type="button" className="text-link" aria-expanded={allOpen}
              onClick={() => { setOpen(allOpen ? new Set() : new Set(ids)); if (allOpen) setActive(undefined); }}>
              {allOpen ? <FoldVertical aria-hidden /> : <UnfoldVertical aria-hidden />}
              {allOpen ? 'סגירת הכול' : 'פתיחת הכול'}
            </button>
          )}
          <button type="button" className="button map-open" aria-haspopup="dialog"
            onClick={() => { if (part !== which) setActive(undefined); setPart(which); setMapOpen(true); }}>
            <MapIcon aria-hidden />{daytime ? 'מפת היום' : 'מפת הערב'}
          </button>
        </div>
        {daytime && day.before && (
          <div className="arrival">
            <button type="button" aria-controls="arrival-route" aria-expanded={open.has(0)} onClick={() => toggle(0)}>
              {day.before.route.steps.some(step => step.mode === 'shinkansen') ? <TrainFront aria-hidden /> : <PlaneLanding aria-hidden />}<strong>{day.before.title}</strong>
              <span>{day.before.route.minutes}</span><ChevronDown className="chevron" aria-hidden />
            </button>
            <div hidden={!open.has(0)} id="arrival-route">
              <Directions title="הדרך" route={day.before.route} />
              <a className="text-link" href={searchUrl(hotelQuery(dayStart))} target="_blank" rel="noreferrer">
                <MapPin aria-hidden />המלון ב־Google Maps
              </a>
            </div>
          </div>
        )}
        {!list.length && <p className="empty">היום הזה עדיין פתוח.</p>}
        <ol className="stops">
          {stops.map(s => (
            <Stop key={s.number} station={s} active={active === s.number} open={open.has(s.number)}
              from={originOf(list, s, morning, tonight, day.rest !== false)}
              onToggle={() => {
                if (!open.has(s.number)) select(s);
                else if (active === s.number) setActive(undefined);
                toggle(s.number);
              }}
              onMap={() => { select(s); setMapOpen(true); }} />
          ))}
        </ol>
      </section>
    );
  }

  const last = day.daytime.at(-1);
  const transfer = morning.base !== tonight.base;
  return (
    <>
      <Chapter title={day.title} scene={day.scene} meta={
        <>
          <span><MapPin aria-hidden />{areas[day.area].name}</span>
          <time dateTime={day.date}>{weekday(day.date)}, {longDate(day.date)}</time>
          <span>יום {day.index + 1} מתוך {planned.length}</span>
        </>
      }>
        <p>{day.summary}</p>
      </Chapter>
      <div className="spread">
        <div className="day-reader">
          <div className="phone-origin"><Departure start={dayStart} first={list[0]} hotels={hotels} /></div>
          {day.book && (
            <a className="booking" href="#/tasks">
              <Ticket aria-hidden /><span><strong>להזמין מראש:</strong> {day.book}</span><ArrowLeft aria-hidden />
            </a>
          )}
          {day.base !== tonight.base && (
            <a className="warning" href="#/trip">התוכנית לא תואמת ללינה בתאריך הזה. בדיקת הסדר במסלול <ArrowLeft aria-hidden /></a>
          )}
          {section('daytime')}
          {day.evening.length > 0 && (
            <>
              {day.rest !== false && <a className="rest" target="_blank" rel="noreferrer"
                href={last ? betweenUrl(places[last.place].name, hotelQuery(tonight)) : searchUrl(hotelQuery(tonight))}>
                <BedDouble aria-hidden />
                <span>מנוחה במלון{transfer && <bdi>{tonight.name}</bdi>}</span>
                <span className="rest-link">ניווט למלון <Navigation aria-hidden /></span>
              </a>}
              {section('evening')}
            </>
          )}
          {day.tip && <p className="hint"><Lightbulb aria-hidden />{day.tip}</p>}
          {!!day.alternatives?.length && (
            <details className="fold">
              <summary><Shuffle aria-hidden />חלופות ליום הזה <ChevronDown className="chevron" aria-hidden /></summary>
              {day.alternatives.map(id => (
                <a key={id} className="alternative" href={`#/places/${id}`}>
                  <span className="thumb"><Photo place={places[id]} width={330} /></span>
                  <span><strong><bdi>{places[id].name}</bdi></strong>{places[id].about}</span>
                  <ArrowLeft aria-hidden />
                </a>
              ))}
            </details>
          )}
          <details className="fold">
            <summary>
              <NotebookPen aria-hidden />ההערות שלי
              {notes[day.id]?.trim() && <span className="note-mark" aria-label="יש הערה" />}
              <ChevronDown className="chevron" aria-hidden />
            </summary>
            <textarea aria-label="ההערות שלי" rows={4} value={notes[day.id] ?? ''}
              onChange={e => setNotes({ ...notes, [day.id]: e.target.value })} placeholder="מסעדה, שעת רכבת, מה לשנות…" />
            <p className="fine">ההערות נשמרות בדפדפן הזה בלבד.</p>
          </details>
          <nav className="pager" aria-label="יום קודם והבא">
            {prev && <a href={dayLink(prev)}><ArrowRight aria-hidden />{shortDate(prev.date)} · {areas[prev.area].name}</a>}
            {next && <a className="next" href={dayLink(next)}>{shortDate(next.date)} · {areas[next.area].name}<ArrowLeft aria-hidden /></a>}
          </nav>
          <p className="fine">זמני הנסיעה, המחירים, השעות והיציאות מהתחנות עדיין לא אומתו. כדאי לבדוק לפני שיוצאים.</p>
        </div>
        <DayMap list={list} rest={day.rest !== false} part={part} start={part === 'daytime' ? dayStart : tonight}
          active={active} expanded={mapOpen} hotels={hotels} onExpand={setMapOpen} onPick={reveal}
          onPart={nextPart => { setPart(nextPart); setActive(undefined); }} />
      </div>
    </>
  );
}
