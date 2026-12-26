import { CalendarDays, ChevronDown, ChevronLeft, Map as MapIcon, MapPin, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Chapter, Photo, PlaceGuide } from '../components/parts';
import { MapPanel, RouteMap, type Pin } from '../components/RouteMap';
import { places } from '../data/places';
import { areas, stays } from '../data/trip';
import type { AreaId, PlaceId } from '../data/types';
import { dayLink, matches, visitsByPlace } from '../lib/guide';
import { hotelQuery, searchUrl, shortDate, type PlannedDay } from '../lib/plan';
import type { Hotels } from '../lib/store';

const ids = Object.keys(places) as PlaceId[];

export function MapView({ planned, hotels, target }: { planned: PlannedDay[]; hotels: Hotels; target?: string }) {
  const [area, setArea] = useState<AreaId | 'all'>('all');
  const [active, setActive] = useState<PlaceId>();
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [expanded, setExpanded] = useState(false);
  const visits = visitsByPlace(planned);
  const shown = ids.filter(id => {
    const p = places[id];
    return (area === 'all' || area === p.area)
      && (status === 'all' || (status === 'planned') === visits.has(id))
      && matches(`${p.name} ${p.wiki ?? ''} ${p.about} ${areas[p.area].name}`, query);
  });

  function reveal(key: string) {
    const id = ids.find(p => p === key);
    if (!id) return;
    setActive(id);
    setExpanded(false);
    requestAnimationFrame(() => {
      const row = document.getElementById(`place-${id}`);
      row?.querySelector('button')?.focus({ preventScroll: true });
      row?.scrollIntoView({ block: 'start' });
    });
  }
  useEffect(() => { if (target) reveal(target); }, [target]);

  function reset() {
    setArea('all');
    setQuery('');
    setStatus('all');
    setActive(undefined);
  }

  const pins: Pin[] = [
    ...shown.map(id => ({
      key: id, lat: places[id].lat, lng: places[id].lng, title: places[id].name,
      kind: visits.has(id) ? undefined : ('muted' as const),
    })),
    ...stays
      .filter(s => !query && status === 'all' && (area === 'all' || area === (s.base === 'kyoto' ? 'kyoto' : 'tokyo')))
      .map(s => ({
        key: `stay-${s.base}`, lat: hotels[s.base].lat, lng: hotels[s.base].lng,
        title: `${s.name}${hotels[s.base].exact ? '' : ' (משוער)'}`, kind: 'hotel' as const, hotelUrl: searchUrl(hotelQuery(s)),
      })),
  ];

  return (
    <>
      <Chapter scene="fuji" title="מדריך המקומות" meta={<span><MapPin aria-hidden />{ids.length} מקומות · {Object.keys(areas).length} אזורים</span>}>
        <p>כל התחנות והרעיונות להחלפה. לחיצה על תאריך פותחת את התחנה בתוך המסלול היומי.</p>
      </Chapter>
      <div className="spread directory">
        <section aria-label="רשימת המקומות">
          <div className="area-filters" role="group" aria-label="סינון לפי אזור">
            <button type="button" aria-pressed={area === 'all'} onClick={() => { setArea('all'); setActive(undefined); }}>הכול</button>
            {Object.values(areas).map(a => (
              <button key={a.id} type="button" aria-pressed={area === a.id} onClick={() => { setArea(a.id); setActive(undefined); }}>{a.name}</button>
            ))}
          </div>
          <div className="filter-row">
            <label className="query">
              <Search aria-hidden />
              <input type="search" aria-label="חיפוש ברשימת המקומות" placeholder="חיפוש מקום" value={query} onChange={e => { setQuery(e.target.value); setActive(undefined); }} />
            </label>
            <select aria-label="מצב במסלול" value={status} onChange={e => { setStatus(e.target.value); setActive(undefined); }}>
              <option value="all">כל המקומות</option>
              <option value="planned">במסלול</option>
              <option value="optional">מחוץ למסלול</option>
            </select>
          </div>
          <div className="list-caption">
            <span role="status">{shown.length} מקומות</span>
            {!!shown.length && <button className="button map-open" type="button" onClick={() => setExpanded(true)}><MapIcon aria-hidden />למפה</button>}
          </div>
          {!shown.length && (
            <div className="empty">
              <p>לא נמצאו מקומות שמתאימים לחיפוש ולסינון.</p>
              <button type="button" className="button" onClick={reset}>ניקוי מסננים</button>
            </div>
          )}
          <div className="place-list">
            {shown.map(id => {
              const place = places[id];
              const dates = visits.get(id);
              const open = active === id;
              return (
                <article id={`place-${id}`} key={id} data-active={open || undefined}>
                  <button className="place-row" type="button" aria-expanded={open} aria-controls={`guide-${id}`}
                    onClick={() => {
                      if (open) setActive(undefined);
                      else if (active) reveal(id);
                      else setActive(id);
                    }}>
                    <span className="thumb"><Photo place={place} width={330} /></span>
                    <span className="place-label">
                      <small>{areas[place.area].name}{!dates && ' · מחוץ למסלול'}</small>
                      <strong><bdi>{place.name}</bdi></strong>
                      <span>{place.about}</span>
                    </span>
                    <ChevronDown className="chevron" aria-hidden />
                  </button>
                  <div id={`guide-${id}`} hidden={!open}>
                    {open && <PlaceGuide place={place}>
                      <button className="button" type="button" onClick={() => setExpanded(true)}><MapIcon aria-hidden />הצגה במפה</button>
                    </PlaceGuide>}
                  </div>
                  {dates && (
                    <div className="visits">
                      {dates.map(({ day, number }) => (
                        <a key={dayLink(day, number)} href={dayLink(day, number)}>
                          <CalendarDays aria-hidden />{shortDate(day.date)} · תחנה {number}<ChevronLeft aria-hidden />
                        </a>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
        {!!shown.length && (
          <MapPanel title="מפת המקומות" expanded={expanded} onExpand={setExpanded}
            footer={<div className="map-key"><span className="dot-key">במסלול</span><span className="dot-key muted">מחוץ למסלול</span><span className="dot-key hotel">מלון</span></div>}>
            <RouteMap pins={pins} active={active} onPick={reveal} />
          </MapPanel>
        )}
      </div>
    </>
  );
}
