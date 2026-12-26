import { ArrowUpRight, BedDouble, ChevronLeft, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import { places } from '../data/places';
import type { Stay } from '../data/types';
import { distanceKm, hotelQuery, searchUrl, type Station } from '../lib/plan';
import type { Hotels } from '../lib/store';
import type { Leg, Point } from '../lib/walking';
import { MapPanel, RouteMap, type Pin } from './RouteMap';

interface OriginProps {
  start: Stay;
  hotels: Hotels;
  first?: Station;
}

export function Departure({ start, hotels, first }: OriginProps) {
  const location = hotels[start.base];
  const km = first && distanceKm(location, places[first.place]);
  return (
    <a className="departure" href={searchUrl(hotelQuery(start))} target="_blank" rel="noreferrer">
      <BedDouble aria-hidden />
      <span>
        <strong><bdi>{start.name}</bdi></strong>
        <small>
          {!location.exact && (start.booked ? 'מיקום משוער' : `נקודת ייחוס: ${start.near}`)}
          {km !== undefined && (
            <>{!location.exact && ' · '}<bdi dir="ltr">{km.toFixed(km < 10 ? 1 : 0)}</bdi> ק״מ בקו אווירי לתחנה הראשונה</>
          )}
        </small>
      </span>
      <ArrowUpRight aria-label="פתיחה ב־Google Maps" />
    </a>
  );
}

interface DayMapProps extends OriginProps {
  list: Station[];
  rest: boolean;
  part: Station['part'];
  active?: number;
  expanded: boolean;
  onPart: (part: Station['part']) => void;
  onExpand: (expanded: boolean) => void;
  onPick: (station: Station) => void;
}

export function DayMap({ list, rest, part, start, hotels, active, expanded, onPart, onExpand, onPick }: DayMapProps) {
  const [withHotel, setWithHotel] = useState(true);
  const shown = list.filter(s => s.part === part);
  const home = hotels[start.base];
  const point = (s: Station): Point => [places[s.place].lat, places[s.place].lng];
  const legs: Leg[] = shown.map((s, i) => ({
    from: i ? point(shown[i - 1]) : [home.lat, home.lng] as Point,
    to: point(s),
    // A neighbourhood centroid isn't a safe starting point for a walking path.
    walk: (i > 0 || home.exact) && s.route.steps.every(step => step.mode === 'walk'),
  })).slice(withHotel && (rest || part === 'daytime') ? 0 : 1);
  const pins: Pin[] = shown.map(s => ({
    key: String(s.number), label: String(s.number), lat: places[s.place].lat,
    lng: places[s.place].lng, title: places[s.place].name,
  }));
  if (withHotel) pins.unshift({
    key: 'hotel', kind: 'hotel', lat: home.lat, lng: home.lng,
    title: home.exact ? 'המלון' : 'מלון (משוער)', hotelUrl: searchUrl(hotelQuery(start)),
  });

  const tools = list.some(s => s.part === 'evening') && (
    <div className="segmented" role="group" aria-label="חלק ביום">
      <button type="button" aria-pressed={part === 'daytime'} onClick={() => onPart('daytime')}><Sun aria-hidden />יום</button>
      <button type="button" aria-pressed={part === 'evening'} onClick={() => onPart('evening')}><Moon aria-hidden />ערב</button>
    </div>
  );

  return (
    <MapPanel title="מפת היום" expanded={expanded} onExpand={onExpand} tools={tools}
      footer={
        <>
          <div className="map-key">
            <button type="button" aria-pressed={withHotel} onClick={() => setWithHotel(!withHotel)}>
              <BedDouble aria-hidden />מלון<span className="switch" aria-hidden />
            </button>
            <span className="path-key">הליכה</span>
            <span className="path-key dotted">כיוון בלבד</span>
          </div>
          <Departure start={start} hotels={hotels} first={shown[0]} />
          {expanded && (
            <div className="pin-index" aria-label="מעבר לתחנה">
              {shown.map(s => (
                <button type="button" key={s.number} onClick={() => onPick(s)}>
                  <span className="number">{s.number}</span><bdi>{places[s.place].name}</bdi><ChevronLeft aria-hidden />
                </button>
              ))}
            </div>
          )}
        </>
      }>
      <RouteMap pins={pins} legs={legs} active={active ? String(active) : undefined}
        onPick={key => {
          const stop = shown.find(s => s.number === Number(key));
          if (stop) onPick(stop);
        }} />
    </MapPanel>
  );
}
