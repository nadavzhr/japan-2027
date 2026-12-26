import { useEffect, useState } from 'react';

export type Point = [number, number];
export interface Leg { from: Point; to: Point; walk: boolean }

const cache = new Map<string, Point[]>();
const pending = new Map<string, Promise<void>>();
const keyOf = (l: Leg) => `${l.from}-${l.to}`;
let nextSlot = 0;

// Expanding a map remounts it. Share in-flight requests and avoid bursts on the public router.
function loadPath(leg: Leg) {
  const key = keyOf(leg);
  const existing = pending.get(key);
  if (existing) return existing;
  const now = Date.now();
  const delay = Math.max(0, nextSlot - now);
  nextSlot = now + delay + 1100;
  const coords = `${leg.from[1]},${leg.from[0]};${leg.to[1]},${leg.to[0]}`;
  const request = new Promise<void>(resolve => setTimeout(resolve, delay))
    .then(() => fetch(`https://routing.openstreetmap.de/routed-foot/route/v1/foot/${coords}?overview=full&geometries=geojson`))
    .then(r => r.ok ? r.json() : null)
    .then(data => {
      const line = data?.routes?.[0]?.geometry?.coordinates as [number, number][] | undefined;
      if (line?.length) cache.set(key, line.map(([lng, lat]) => [lat, lng]));
    })
    .catch(() => { /* Keep the dotted connector if street data is unavailable. */ })
    .finally(() => pending.delete(key));
  pending.set(key, request);
  return request;
}

/**
 * Street paths for walking legs, from the free OpenStreetMap routing server.
 * Other legs, and any failure, stay a straight line.
 */
export function useLegPaths(legs: Leg[]): { path: Point[]; street: boolean }[] {
  const [, redraw] = useState(0);
  const signature = legs.map((l) => keyOf(l) + l.walk).join();
  useEffect(() => {
    let live = true;
    async function resolveLegs() {
      for (const leg of legs) {
        if (!live) return;
        if (!leg.walk || cache.has(keyOf(leg))) continue;
        await loadPath(leg);
        if (live) redraw(n => n + 1);
      }
    }
    void resolveLegs();
    return () => {
      live = false;
    };
  }, [signature]);
  return legs.map((leg) => {
    const found = leg.walk ? cache.get(keyOf(leg)) : undefined;
    return { path: found ?? [leg.from, leg.to], street: !!found };
  });
}
