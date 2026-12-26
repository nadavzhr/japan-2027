import L from 'leaflet';
import { Layers2, Maximize2, Minus, Plus, Scan, X } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useStored } from '../lib/store';
import { useLegPaths, type Leg } from '../lib/walking';
import { Overlay } from './Overlay';

const esri = (name: string, maxNativeZoom: number) =>
  L.tileLayer(`https://server.arcgisonline.com/ArcGIS/rest/services/${name}/MapServer/tile/{z}/{y}/{x}`, {
    attribution: 'Tiles &copy; Esri',
    maxZoom: 18,
    maxNativeZoom,
    crossOrigin: true,
  });
const layers = {
  clean: () => [esri('Canvas/World_Light_Gray_Base', 16), esri('Canvas/World_Light_Gray_Reference', 16)],
  streets: () => [esri('World_Street_Map', 18)],
};
const bed = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"/></svg>';

export interface Pin {
  key: string;
  lat: number;
  lng: number;
  title: string;
  label?: string;
  kind?: 'hotel' | 'muted';
  hotelUrl?: string;
}

interface PanelProps {
  title: string;
  expanded: boolean;
  onExpand: (value: boolean) => void;
  tools?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}

/** Mount only the visible map. Hidden Leaflet maps can't fit bounds and still request tiles. */
export function MapPanel({ title, expanded, onExpand, tools, children, footer }: PanelProps) {
  const [wide, setWide] = useState(() => matchMedia('(min-width: 960px)').matches);
  useEffect(() => {
    const media = matchMedia('(min-width: 960px)');
    const update = () => setWide(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  if (!wide && !expanded) return null;
  const panel = (
    <div className="map-panel">
      <div className="map-toolbar">
        <h2>{title}</h2>
        {tools}
        <button className="icon-button" type="button" title={expanded ? 'סגירת המפה' : 'הגדלת המפה'}
          aria-label={expanded ? 'סגירת המפה' : 'הגדלת המפה'} onClick={() => onExpand(!expanded)}>
          {expanded ? <X aria-hidden /> : <Maximize2 aria-hidden />}
        </button>
      </div>
      {children}
      {footer}
    </div>
  );
  return expanded
    ? <Overlay label={title} variant="atlas" onDismiss={() => onExpand(false)}>{panel}</Overlay>
    : <aside className="map-sidebar">{panel}</aside>;
}

const escape = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

interface Props { pins: Pin[]; legs?: Leg[]; active?: string; onPick: (key: string) => void }

export function RouteMap({ pins, legs = [], active, onPick }: Props) {
  const paths = useLegPaths(legs);
  const host = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const layer = useRef<L.LayerGroup | null>(null);
  const routes = useRef<L.LayerGroup | null>(null);
  const bounds = useRef<L.LatLngBounds | null>(null);
  const pick = useRef(onPick);
  pick.current = onPick;
  const [choice, setLayerName] = useStored<keyof typeof layers>('layer', 'clean');
  const layerName = choice === 'streets' ? 'streets' : 'clean';
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const fit = () => {
    // Leave room for zoom buttons on the left and the hotel caption above the layer picker.
    if (bounds.current) map.current?.fitBounds(bounds.current, {
      paddingTopLeft: [108, 56], paddingBottomRight: [58, 120], maxZoom: 16, animate: false,
    });
  };

  useEffect(() => {
    const m = L.map(host.current!, {
      zoomSnap: .25, zoomControl: false, minZoom: 4, maxZoom: 18, attributionControl: true,
      scrollWheelZoom: !!host.current!.closest('dialog'), zoomAnimation: !matchMedia('(prefers-reduced-motion: reduce)').matches,
    });
    m.attributionControl.setPrefix(false);
    routes.current = L.layerGroup().addTo(m);
    layer.current = L.layerGroup().addTo(m);
    map.current = m;
    const watch = new ResizeObserver(([entry]) => {
      // The observer's first notification must not undo a selection's zoom.
      const size = m.getSize();
      if (size.x === entry.target.clientWidth && size.y === entry.target.clientHeight) return;
      m.invalidateSize();
      fit();
    });
    watch.observe(host.current!);
    return () => {
      watch.disconnect();
      m.remove();
      map.current = null;
    };
  }, []);

  useEffect(() => {
    const tiles = layers[layerName]();
    setFailed(false);
    tiles[0].on('tileerror', () => setFailed(true)).on('tileload', () => setFailed(false));
    tiles.forEach(t => t.addTo(map.current!));
    return () => tiles.forEach(t => t.remove());
  }, [layerName, attempt]);

  useEffect(() => {
    if (!pins.length) return;
    bounds.current = L.latLngBounds(pins.map((p) => [p.lat, p.lng]));
    fit();
  }, [JSON.stringify(pins.map((p) => [p.key, p.lat, p.lng]))]);

  useEffect(() => {
    layer.current!.clearLayers();
    const overview = pins.every(pin => !pin.label);
    if (overview && !active) fit();
    for (const pin of pins) {
      const on = pin.key === active;
      const hotel = pin.kind === 'hotel';
      const size = pin.label || hotel ? 34 : 22;
      const icon = L.divIcon({
        className: 'pin-wrap',
        html: `<span class="pin ${pin.kind ?? ''}${on ? ' active' : ''}">${hotel ? bed : escape(pin.label ?? '')}</span>`,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
        popupAnchor: [0, -size / 2],
      });
      const marker = L.marker([pin.lat, pin.lng], { icon, title: pin.title, zIndexOffset: on ? 1000 : hotel ? 200 : 0 })
        .bindTooltip(escape(pin.title), {
          direction: hotel ? 'bottom' : 'top', offset: [0, hotel ? size / 2 : -size / 2],
          permanent: on || (hotel && pin.key === 'hotel'),
        })
        .addTo(layer.current!);
      marker.getElement()?.setAttribute('aria-label', pin.title);
      if (hotel && pin.hotelUrl) {
        const link = document.createElement('a');
        link.href = pin.hotelUrl;
        link.target = '_blank';
        link.rel = 'noreferrer';
        link.textContent = 'פתיחה ב־Google Maps';
        marker.bindPopup(link);
      } else {
        marker.on('click', () => pick.current(pin.key));
      }
      if (on && overview) {
        map.current!.setView(marker.getLatLng(), Math.max(14, map.current!.getZoom()), { animate: false });
      } else if (on) {
        const side = Math.min(108, host.current!.clientWidth / 3);
        map.current!.panInside(marker.getLatLng(), {
          paddingTopLeft: [side, 64], paddingBottomRight: [side, 88], animate: false,
        });
      }
    }
  }, [JSON.stringify(pins), active]);

  useEffect(() => {
    routes.current!.clearLayers();
    for (const { path, street } of paths) {
      const dashArray = street ? undefined : '2 9';
      L.polyline(path, { weight: 7, dashArray, color: 'white', opacity: .9, interactive: false }).addTo(routes.current!);
      L.polyline(path, { className: 'route', weight: 4, dashArray, opacity: 1, interactive: false }).addTo(routes.current!);
    }
  }, [JSON.stringify(paths)]);

  return (
    <div className="map-wrap">
      <div ref={host} className="map" dir="ltr" role="region" aria-label="מפה" />
      <div className="zoom" role="group" aria-label="תצוגת המפה">
        <button type="button" title="התקרבות" aria-label="התקרבות" onClick={() => map.current?.zoomIn()}><Plus aria-hidden /></button>
        <button type="button" title="התרחקות" aria-label="התרחקות" onClick={() => map.current?.zoomOut()}><Minus aria-hidden /></button>
        <button type="button" title="כל הנקודות" aria-label="כל הנקודות" onClick={fit}><Scan aria-hidden /></button>
      </div>
      <div className="segmented layer-switch" role="group" aria-label="שכבת מפה">
        <Layers2 aria-hidden />
        <button type="button" aria-pressed={layerName === 'clean'} onClick={() => setLayerName('clean')}>נקייה</button>
        <button type="button" aria-pressed={layerName === 'streets'} onClick={() => setLayerName('streets')}>מפורטת</button>
      </div>
      {failed && <button className="tile-error" type="button" onClick={() => setAttempt(n => n + 1)}>רקע המפה לא נטען · ניסיון נוסף</button>}
    </div>
  );
}
