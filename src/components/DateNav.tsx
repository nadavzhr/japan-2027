import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLayoutEffect, useRef } from 'react';
import { areas } from '../data/trip';
import { dayLink } from '../lib/guide';
import { longDate, shortDate, todayInJapan, weekday, type PlannedDay } from '../lib/plan';

interface Props { planned: PlannedDay[]; day: PlannedDay }

/** On a phone, give every day a full label in the system picker instead of clipping dates. */
export function DatePicker({ planned, day }: Props) {
  const prev = planned[day.index - 1];
  const next = planned[day.index + 1];
  return (
    <nav className="date-picker" aria-label="בחירת יום">
      <a className="icon-button" href={prev && dayLink(prev)} aria-label="היום הקודם" aria-disabled={!prev}>
        <ChevronRight aria-hidden />
      </a>
      <label>
        <span><small>{weekday(day.date)}</small>{longDate(day.date)}</span><ChevronDown aria-hidden />
        <select aria-label="מעבר לתאריך" value={day.id} onChange={e => { window.location.hash = `#/day/${e.target.value}`; }}>
          {planned.map(d => (
            <option key={d.id} value={d.id}>{shortDate(d.date)} · {d.title}</option>
          ))}
        </select>
      </label>
      <a className="icon-button" href={next && dayLink(next)} aria-label="היום הבא" aria-disabled={!next}>
        <ChevronLeft aria-hidden />
      </a>
    </nav>
  );
}

export function DateRail({ planned, day }: Props) {
  const nav = useRef<HTMLElement>(null);
  const today = todayInJapan();
  useLayoutEffect(() => {
    const rail = nav.current!;
    const active = rail.querySelector<HTMLElement>('[aria-current]');
    if (!active || rail.scrollWidth <= rail.clientWidth) return;
    rail.scrollLeft += active.getBoundingClientRect().left - rail.getBoundingClientRect().left - (rail.clientWidth - active.clientWidth) / 2;
  }, [day.id]);

  return (
    <nav className="date-rail" ref={nav} aria-label="ימי הטיול">
      {planned.map(d => (
        <a key={d.id} href={dayLink(d)} aria-current={d.id === day.id ? 'date' : undefined}
          aria-label={`${weekday(d.date)}, ${longDate(d.date)}: ${d.title}`}
          title={d.title} data-today={today === d.date || undefined}>
          <time dateTime={d.date} dir="ltr">{shortDate(d.date)}</time>
          <span>{today === d.date ? 'היום' : areas[d.area].name}</span>
        </a>
      ))}
    </nav>
  );
}
