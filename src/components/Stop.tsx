import { ChevronDown, Map as MapIcon, Navigation } from 'lucide-react';
import { places } from '../data/places';
import { directionsUrl, type Station } from '../lib/plan';
import { Directions, Transit } from './Directions';
import { Photo, PlaceGuide } from './parts';

interface Props {
  station: Station;
  from: string;
  open: boolean;
  active: boolean;
  onToggle: () => void;
  onMap: () => void;
}

export function Stop({ station, from, open, active, onToggle, onMap }: Props) {
  const { number, at, note, route } = station;
  const place = places[station.place];
  const url = directionsUrl(station.place, from, route.steps.map(s => s.mode));
  const navLabel = `ניווט אל ${place.name} ב־Google Maps`;
  return (
    <li className="stop" id={`stop-${number}`} data-active={active || undefined}>
      <div className="stop-row">
        <button className="stop-toggle" type="button" aria-expanded={open} aria-controls={`detail-${number}`}
          onClick={event => {
            const row = event.currentTarget;
            onToggle();
            // A stop just above the tab bar would otherwise open entirely below the fold.
            if (!open && row.getBoundingClientRect().bottom > window.innerHeight - 250) {
              requestAnimationFrame(() => row.scrollIntoView({ block: 'start' }));
            }
          }}>
          <span className="number">{number}</span>
          <span className="stop-photo"><Photo place={place} width={330} eager={number < 3} /></span>
          <span className="stop-info">
            <strong><bdi dir="ltr">{place.name}</bdi></strong>
            <span className="stop-time" dir="ltr">{at}</span>
            <span className="stop-note">{note}</span>
            <Transit route={route} />
          </span>
          <ChevronDown className="chevron" aria-hidden />
        </button>
        <a className="navigate" href={url} aria-label={navLabel} title={navLabel} target="_blank" rel="noreferrer">
          <Navigation aria-hidden /><span>ניווט</span>
        </a>
      </div>
      <div className="stop-details" id={`detail-${number}`} hidden={!open}>
        {open && (
          <>
            <Directions title={`איך מגיעים מ־${from}`} route={route} url={url} />
            <PlaceGuide place={place}>
              <button type="button" className="button" onClick={onMap}><MapIcon aria-hidden />הצגה במפה</button>
            </PlaceGuide>
          </>
        )}
      </div>
    </li>
  );
}
