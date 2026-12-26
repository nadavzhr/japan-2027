import { BookOpen, CalendarDays, CheckSquare, ChevronLeft, MapPin, Search, X } from 'lucide-react';
import { useMemo, useState, type KeyboardEvent } from 'react';
import { guideIndex, matches } from '../lib/guide';
import type { PlannedDay } from '../lib/plan';
import { Overlay } from './Overlay';

const icons = { day: CalendarDays, place: MapPin, tip: BookOpen, task: CheckSquare };

export function Finder({ planned, onClose, onGo }: {
  planned: PlannedDay[];
  onClose: () => void;
  onGo: (href: string) => void;
}) {
  const [query, setQuery] = useState('');
  const entries = useMemo(() => guideIndex(planned), [planned]);
  const text = query.trim();
  const results = text
    ? entries.filter(e => matches(`${e.title} ${e.detail} ${e.keywords}`, text))
      .sort((a, b) => Number(matches(b.title, text)) - Number(matches(a.title, text)))
    : entries.filter(e => e.type === 'day');

  function onKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('input, .result'));
    const at = controls.indexOf(document.activeElement as HTMLElement);
    controls[Math.max(0, Math.min(controls.length - 1, at + (event.key === 'ArrowUp' ? -1 : 1)))]?.focus();
  }

  return (
    <Overlay variant="finder" label="חיפוש בטיול" onDismiss={onClose}>
      <div className="finder-sheet" onKeyDown={onKey}>
        <form role="search" onSubmit={e => { e.preventDefault(); if (results[0]) onGo(results[0].href); }}>
          <Search aria-hidden />
          <input type="search" value={query} onChange={e => setQuery(e.target.value)} aria-label="חיפוש בטיול"
            placeholder="מקום, תאריך, קו או טיפ…" autoComplete="off" />
          <button type="button" className="icon-button" aria-label="סגירת החיפוש" onClick={onClose}><X aria-hidden /></button>
        </form>
        <p role="status">{!text ? 'קפיצה ליום בטיול' : results.length ? `תוצאות חיפוש: ${results.length}` : 'לא נמצאו תוצאות. אפשר לנסות שם בעברית או באנגלית.'}</p>
        <ul className="results" key={text}>
          {results.map(entry => {
            const Icon = icons[entry.type];
            return (
              <li key={entry.href}>
                <button type="button" className="result" onClick={() => onGo(entry.href)}>
                  <Icon aria-hidden />
                  <span><strong><bdi>{entry.title}</bdi></strong><small>{entry.detail}</small></span>
                  <ChevronLeft aria-hidden />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </Overlay>
  );
}
