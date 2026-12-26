import type { Place } from '../types';
import tokyo from './tokyo';
import fuji from './fuji';
import kamakura from './kamakura';
import kyoto from './kyoto';
import nara from './nara';
import osaka from './osaka';

const all = { ...tokyo, ...fuji, ...kamakura, ...kyoto, ...nara, ...osaka };

/** A typo in a day file is a type error, because ids are checked against these keys. */
export type PlaceId = keyof typeof all;
export const places: Record<PlaceId, Place> = all;
