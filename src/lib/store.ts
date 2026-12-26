import { useEffect, useState } from 'react';
import { stays } from '../data/trip';
import type { BaseId } from '../data/types';
import { distanceKm } from './plan';

/** State mirrored to localStorage; works without it (private mode, full quota). */
export function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(`japan2027:${key}`);
      return raw === null ? initial : (JSON.parse(raw) as T);
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(`japan2027:${key}`, JSON.stringify(value));
    } catch {
      /* storage unavailable */
    }
  }, [key, value]);
  return [value, setValue] as const;
}

const cache = new Map<string, Promise<string | null>>();

function fetchPhoto(title: string): Promise<string | null> {
  let hit = cache.get(title);
  if (!hit) {
    hit = fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, '_'))}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => (j?.thumbnail?.source as string | undefined) ?? null)
      .catch(() => {
        cache.delete(title);
        return null;
      });
    cache.set(title, hit);
  }
  return hit;
}

/** Wikimedia thumbnail URL at another of its standard widths. */
export const sized = (url: string, width: number) => url.replace(/\/\d+px-/, `/${width}px-`);

export function usePhoto(title?: string): string | null | undefined {
  const [src, setSrc] = useState<string | null | undefined>(undefined);
  useEffect(() => {
    let live = true;
    setSrc(undefined);
    if (!title) setSrc(null);
    else fetchPhoto(title).then((url) => live && setSrc(url));
    return () => {
      live = false;
    };
  }, [title]);
  return src;
}

export interface Spot { lat: number; lng: number; exact: boolean }
export type Hotels = Record<BaseId, Spot>;

/**
 * Hotel positions. trip.ts holds the neighbourhood; booked hotels are looked up by name
 * in OpenStreetMap and remembered. A result far from the neighbourhood is ignored.
 */
export function useHotels(): Hotels {
  const [found, setFound] = useStored<Partial<Record<BaseId, Spot>>>('hotels', {});
  useEffect(() => {
    let live = true;
    (async () => {
      // Don't start a second request if the consumer unmounts immediately.
      await Promise.resolve();
      for (const stay of stays) {
        if (!live) return;
        if (stay.exact || !stay.booked || found[stay.base]) continue;
        try {
          const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(stay.name)}`);
          const [hit] = await res.json();
          const spot = hit && { lat: Number(hit.lat), lng: Number(hit.lon), exact: true };
          if (live && spot && distanceKm(spot, stay) < 2) setFound((f) => ({ ...f, [stay.base]: spot }));
        } catch {
          /* offline or not listed: keep the neighbourhood */
        }
        await new Promise((done) => setTimeout(done, 1100));
      }
    })();
    return () => {
      live = false;
    };
  }, []);
  return Object.fromEntries(stays.map((s) => [s.base, (!s.exact && found[s.base]) || { lat: s.lat, lng: s.lng, exact: !!s.exact }])) as Hotels;
}
