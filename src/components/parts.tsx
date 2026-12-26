import { ArrowUpRight, Clock3, Landmark, Lightbulb, MapPin, Palette, Plane, ShoppingBag, Trees, Utensils } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { TravelPrint, type Scene } from '../art/TravelPrint';
import type { Kind, Place } from '../data/types';
import { searchUrl } from '../lib/plan';
import { sized, usePhoto } from '../lib/store';

const kindIcons = { sight: Landmark, nature: Trees, food: Utensils, shop: ShoppingBag, art: Palette, transport: Plane } satisfies Record<Kind, unknown>;

export function Chapter({ scene, title, meta, children }: {
  scene: Scene; title: string; meta?: ReactNode; children?: ReactNode;
}) {
  return (
    <header className="chapter">
      <div className="cover">
        <TravelPrint scene={scene} />
        <div className="chapter-title">
          {meta && <div className="byline">{meta}</div>}
          <h1>{title}</h1>
        </div>
      </div>
      {children && <div className="chapter-text">{children}</div>}
    </header>
  );
}

export function Photo({ place, width = 500, eager }: { place: Place; width?: 330 | 500 | 960 | 1280; eager?: boolean }) {
  const frame = useRef<HTMLSpanElement>(null);
  const [nearby, setNearby] = useState(eager || !('IntersectionObserver' in window));
  // Lazy-loading the img alone would still request every article in the places index.
  useEffect(() => {
    if (nearby) return;
    const watch = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setNearby(true);
    }, { rootMargin: '300px' });
    watch.observe(frame.current!);
    return () => watch.disconnect();
  }, [nearby]);
  const found = usePhoto(nearby && !place.photo ? place.wiki : undefined);
  const src = nearby && place.photo ? place.photo : found;
  const Icon = kindIcons[place.kind];
  return (
    <span ref={frame} className="photo" data-kind={place.kind} aria-hidden="true">
      <Icon aria-hidden />
      {src && (
        <img
          key={`${src}-${width}`}
          src={sized(src, width)}
          alt=""
          loading={eager ? 'eager' : 'lazy'}
          draggable={false}
          onError={(e) => {
            // A size larger than the original is refused; fall back to the thumbnail.
            if (e.currentTarget.src !== src) e.currentTarget.src = src;
            else e.currentTarget.hidden = true;
          }}
        />
      )}
    </span>
  );
}

export function PlaceGuide({ place, children }: { place: Place; children?: ReactNode }) {
  return (
    <section className="place-guide" aria-label={`על ${place.name}`}>
      <div className="photo-wide"><Photo place={place} width={960} /></div>
      <p>{place.text}</p>
      <h3>מה עושים שם?</h3>
      <ul>{place.todo.map(t => <li key={t}>{t}</li>)}</ul>
      {place.time && <p className="detail-line"><Clock3 aria-hidden />{place.time}</p>}
      {place.tip && <p className="detail-line"><Lightbulb aria-hidden />{place.tip}</p>}
      <div className="actions">
        <a className="button" href={searchUrl(place.query ?? place.name)} target="_blank" rel="noreferrer"><MapPin aria-hidden />Google Maps</a>
        {children}
        {place.wiki && (
          <a className="text-link" href={`https://en.wikipedia.org/wiki/${encodeURIComponent(place.wiki.replaceAll(' ', '_'))}`} target="_blank" rel="noreferrer">
            ויקיפדיה <ArrowUpRight aria-hidden />
          </a>
        )}
      </div>
    </section>
  );
}
