import { describe, expect, it } from 'vitest';
import { days } from '../data/days';
import { places } from '../data/places';
import { dayOrder } from '../data/trip';
import { conflicts, morningStay, move, plan, resolveOrder, stations } from './plan';

const planned = plan(dayOrder);
const firstMove = planned.findIndex((d, i) => i > 0 && d.base !== planned[i - 1].base);

describe('trip data', () => {
  it('lists every day file exactly once in dayOrder', () => {
    expect([...dayOrder].sort()).toEqual(Object.keys(days).sort());
  });

  it('only references places that exist', () => {
    for (const [id, day] of Object.entries(days)) {
      for (const place of [...stations(day).map((s) => s.place), ...(day.alternatives ?? [])]) {
        expect(places, `${id}: ${place}`).toHaveProperty(place);
      }
    }
  });

  it('does not reuse a place id across area files', () => {
    const files = import.meta.glob<object>(['../data/places/*.ts', '!../data/places/index.ts'], { eager: true, import: 'default' });
    const ids = Object.values(files).flatMap((f) => Object.keys(f));
    expect(ids.length).toBe(new Set(ids).size);
  });

  it('matches every night to the booked hotel', () => {
    expect(conflicts(planned)).toEqual([]);
  });
});

describe('hotel changes', () => {
  it('starts a transfer morning at the previous hotel', () => {
    expect(morningStay(planned[firstMove]).base).toBe(planned[firstMove - 1].base);
  });

  it('flags a mismatch when a transfer day moves', () => {
    expect(conflicts(plan(move(dayOrder, firstMove, -1))).length).toBeGreaterThan(0);
  });

  it('drops a saved order once the data order changes', () => {
    expect(resolveOrder({ base: 'old', order: ['x'] })).toBe(dayOrder);
  });
});
