import { days } from '../data/days';
import { places } from '../data/places';
import { dayOrder, startDate, stays } from '../data/trip';
import type { Day, Mode, PlaceId, Stay, Stop } from '../data/types';

export interface PlannedDay extends Day { id: string; date: string; index: number }
export interface Station extends Stop { number: number; part: 'daytime' | 'evening' }

export function addDays(iso: string, n: number): string {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export const shortDate = (iso: string) => `${Number(iso.slice(8))}.${Number(iso.slice(5, 7))}`;

const hebrewDate = new Intl.DateTimeFormat('he-IL', { day: 'numeric', month: 'long', timeZone: 'UTC' });
export const longDate = (iso: string) => hebrewDate.format(new Date(`${iso}T12:00:00Z`));

export const weekday = (iso: string) =>
  new Intl.DateTimeFormat('he-IL', { weekday: 'long', timeZone: 'UTC' }).format(new Date(`${iso}T12:00:00Z`));

export const todayInJapan = (now = new Date()) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tokyo' }).format(now);

export const plan = (order: string[]): PlannedDay[] =>
  order.map((id, index) => ({ ...days[id], id, index, date: addDays(startDate, index) }));

/** A saved order is only honoured while it holds exactly the same days as the data. */
export function resolveOrder(saved: { base: string; order: string[] } | null): string[] {
  if (saved?.base !== dayOrder.join() || !Array.isArray(saved.order)) return dayOrder;
  const ids = new Set(saved.order);
  return saved.order.length === dayOrder.length && dayOrder.every(id => ids.has(id)) ? saved.order : dayOrder;
}

export function move(order: string[], index: number, delta: -1 | 1): string[] {
  const to = index + delta;
  if (to < 0 || to >= order.length) return order;
  const next = [...order];
  [next[index], next[to]] = [next[to], next[index]];
  return next;
}

export const stations = (day: Day): Station[] => [
  ...day.daytime.map((s) => ({ ...s, part: 'daytime' as const })),
  ...day.evening.map((s) => ({ ...s, part: 'evening' as const })),
].map((s, i) => ({ ...s, number: i + 1 }));

export function stayFor(date: string): Stay {
  return stays.find((s) => date >= s.from && date < s.to) ?? stays[stays.length - 1];
}

/** Days whose planned hotel differs from the one booked for that night. */
export const conflicts = (planned: PlannedDay[]) =>
  planned
    .filter((d) => d.base !== stayFor(d.date).base)
    .map((d) => ({ id: d.id, date: d.date, title: d.title, hotel: stayFor(d.date).name }));

/** The hotel you wake up in: on a transfer day it differs from tonight's. */
export const morningStay = (day: PlannedDay) => stayFor(day.index ? addDays(day.date, -1) : day.date);

export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const rad = Math.PI / 180;
  const x = (b.lng - a.lng) * rad * Math.cos(((a.lat + b.lat) / 2) * rad);
  const y = (b.lat - a.lat) * rad;
  return Math.hypot(x, y) * 6371;
}

export const searchUrl = (name: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name}, Japan`)}`;

export const hotelQuery = (stay: Stay) => (stay.booked ? stay.name : stay.near ?? stay.name);

/** Where a stop's directions start: a hotel for the first stop of the day or evening. */
export function originOf(list: Station[], station: Station, morning: Stay, tonight: Stay, rest = true): string {
  if (station.from) return station.from;
  const previous = list[station.number - 2];
  return previous && (previous.part === station.part || !rest) ? places[previous.place].query ?? places[previous.place].name : hotelQuery(station.part === 'daytime' ? morning : tonight);
}

export function betweenUrl(origin: string, destination: string, mode?: 'walking' | 'transit' | 'driving'): string {
  const params = new URLSearchParams({
    api: '1',
    origin: `${origin}, Japan`,
    destination: `${destination}, Japan`,
  });
  if (mode) params.set('travelmode', mode);
  return `https://www.google.com/maps/dir/?${params}`;
}

export function directionsUrl(to: PlaceId, origin: string, modes: Mode[]): string {
  const transit = modes.some(m => m === 'bus' || m === 'train' || m === 'shinkansen');
  return betweenUrl(origin, places[to].query ?? places[to].name, transit ? 'transit' : modes.includes('taxi') ? 'driving' : 'walking');
}
