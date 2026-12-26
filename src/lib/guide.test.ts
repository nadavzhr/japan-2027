import { describe, expect, it } from 'vitest';
import { places } from '../data/places';
import { dayOrder } from '../data/trip';
import { dayLink, guideIndex, matches, transport, visitsByPlace } from './guide';
import { directionsUrl, hotelQuery, morningStay, originOf, plan, resolveOrder, stations, stayFor } from './plan';

describe('reading and navigating the guide', () => {
  it('finds names across macrons, punctuation, script and word order', () => {
    expect(matches('Sensō-ji · טוקיו', 'טוקיו sensoji')).toBe(true);
    expect(matches('הר פוג׳י', 'פוגי')).toBe(true);
    expect(matches('Tokyo station', 'Kyoto')).toBe(false);
  });

  it('indexes each visit, even if a place repeats or the day order changes', () => {
    const planned = plan([...dayOrder].reverse());
    const visits = visitsByPlace(planned);
    const entries = guideIndex(planned);
    const links = new Set(entries.map(e => e.href));
    expect(links.size).toBe(entries.length);
    for (const day of planned) {
      for (const stop of stations(day)) {
        expect(links.has(dayLink(day, stop.number))).toBe(true);
        expect(visits.get(stop.place)).toContainEqual({ day, number: stop.number });
      }
    }
  });

  it('falls back to the trip when a saved order has duplicates or is incomplete', () => {
    const base = dayOrder.join();
    expect(resolveOrder({ base, order: dayOrder.slice(1) })).toBe(dayOrder);
    expect(resolveOrder({ base, order: [dayOrder[1], ...dayOrder.slice(1)] })).toBe(dayOrder);
  });

  it('starts each part of the day at the right hotel, including after a transfer', () => {
    for (const day of plan(dayOrder)) {
      const list = stations(day);
      const morning = morningStay(day);
      const tonight = stayFor(day.date);
      for (const part of ['daytime', 'evening'] as const) {
        const first = list.find(s => s.part === part);
        if (!first) continue;
        const rest = day.rest !== false;
        const origin = originOf(list, first, morning, tonight, rest);
        const last = list.filter(s => s.part === 'daytime').at(-1)!;
        const expected = first.from ?? (part === 'daytime' ? hotelQuery(morning) : rest ? hotelQuery(tonight) : places[last.place].name);
        const link = new URL(directionsUrl(first.place, origin, first.route.steps.map(s => s.mode)));
        expect(link.searchParams.get('origin')).toBe(`${expected}, Japan`);
      }
    }
  });

  it('distinguishes a walk from an unnamed bus and keeps transfers in order', () => {
    expect(transport({ steps: [{ mode: 'walk', text: '' }] })[0].mode).toBe('walk');
    const steps = transport({ steps: [{ mode: 'walk', text: '' }, { mode: 'bus', text: '' }, { mode: 'train', text: '' }] });
    expect(steps.map(step => step.mode)).toEqual(['bus', 'train']);
  });
});
