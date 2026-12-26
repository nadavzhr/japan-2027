import type { Day } from '../types';

/**
 * Every file in this folder is a day, named by its id. A day has no date: dates come from
 * the order in ../trip.ts. To add a day, add a file here and its name to dayOrder.
 */
const files = import.meta.glob<Day>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

export const days: Record<string, Day> = Object.fromEntries(
  Object.entries(files).map(([path, day]) => [path.slice(2, -3), day]),
);
