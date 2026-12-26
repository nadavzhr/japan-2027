import { places } from '../data/places';
import { areas, tasks } from '../data/trip';
import { useful } from '../data/useful';
import type { Mode, PlaceId, Route, Step } from '../data/types';
import { longDate, shortDate, stations, weekday, type PlannedDay } from './plan';

const labels: Record<Mode, string> = {
  bus: 'אוטובוס', train: 'רכבת', shinkansen: 'שינקנסן', taxi: 'מונית', walk: 'הליכה',
};

/** Show the actual transfers, not the first short ride as if it were the entire trip. */
export function transport({ steps }: Route) {
  const vehicles: Step[] = steps.filter(s => s.mode !== 'walk');
  if (!vehicles.length) return [{ mode: 'walk' as const, label: labels.walk, color: undefined }];
  return vehicles.map(({ mode, line }) => ({ mode, label: line?.name ?? labels[mode], color: line?.color }));
}

export function visitsByPlace(planned: PlannedDay[]) {
  const visits = new Map<PlaceId, { day: PlannedDay; number: number }[]>();
  for (const day of planned) {
    for (const { place, number } of stations(day)) {
      const list = visits.get(place) ?? [];
      list.push({ day, number });
      visits.set(place, list);
    }
  }
  return visits;
}

export const dayLink = (day: PlannedDay, stop?: number) => `#/day/${day.id}${stop ? `/${stop}` : ''}`;

// A keyboard without macrons or Hebrew punctuation can still find Sensō-ji and פוג׳י.
const normalize = (text: string) => text.toLowerCase().normalize('NFD').replace(/[\p{M}\s'׳״־.-]/gu, '');

export function matches(text: string, query: string) {
  const target = normalize(text);
  return query.trim().split(/\s+/).every(term => target.includes(normalize(term)));
}

export interface Entry {
  type: 'day' | 'place' | 'tip' | 'task';
  title: string;
  detail: string;
  href: string;
  keywords: string;
}

export function guideIndex(planned: PlannedDay[]): Entry[] {
  const entries: Entry[] = [];
  for (const day of planned) {
    entries.push({
      type: 'day', title: day.title, detail: `${weekday(day.date)}, ${longDate(day.date)}`,
      href: dayLink(day), keywords: `${shortDate(day.date)} ${areas[day.area].name} ${day.book ?? ''} ${day.summary}`,
    });
  }
  const visits = visitsByPlace(planned);
  for (const id of Object.keys(places) as PlaceId[]) {
    const p = places[id];
    const dates = visits.get(id);
    const keywords = `${p.wiki ?? ''} ${p.about}`;
    if (!dates) {
      entries.push({ type: 'place', title: p.name, detail: `${areas[p.area].name} · מחוץ למסלול`, href: `#/places/${id}`, keywords });
    } else {
      for (const { day, number } of dates) {
        const stop = stations(day)[number - 1];
        const lines = stop.route.steps.map(s => s.line?.name).join(' ');
        entries.push({
          type: 'place', title: p.name, detail: `${areas[p.area].name} · ${longDate(day.date)} · תחנה ${number}`,
          href: dayLink(day, number), keywords: `${keywords} ${shortDate(day.date)} ${lines} ${stop.at} ${stop.note}`,
        });
      }
    }
  }
  useful.forEach(({ title, items }, i) => entries.push({
    type: 'tip', title, detail: 'שימושי', href: `#/useful/${i}`, keywords: items.flat().join(' '),
  }));
  for (const task of tasks) {
    entries.push({ type: 'task', title: task.text, detail: 'משימות', href: `#/tasks/${task.id}`, keywords: '' });
  }
  return entries;
}
