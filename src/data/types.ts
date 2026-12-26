export type AreaId = 'tokyo' | 'fuji' | 'kamakura' | 'kyoto' | 'nara' | 'osaka';
export type DayScene =
  | 'shinjuku' | 'shibuya' | 'asakusa' | 'fuji' | 'weather'
  | 'inari' | 'higashiyama' | 'dotonbori' | 'nara' | 'arashiyama'
  | 'nozomi' | 'tsukiji' | 'departure';
export type BaseId = 'shibuya' | 'kyoto' | 'tokyo2';
export type Kind = 'sight' | 'nature' | 'food' | 'shop' | 'art' | 'transport';
export type Mode = 'walk' | 'train' | 'bus' | 'shinkansen' | 'taxi';

import type { PlaceId } from './places';
export type { PlaceId };

export interface Area { id: AreaId; name: string; code: string }

export interface Place {
  name: string;
  lat: number;
  lng: number;
  kind: Kind;
  area: AreaId;
  about: string;
  /** English Wikipedia article whose lead image is used as the photo. */
  wiki?: string;
  /** A specific image address, used instead of the article's lead image. */
  photo?: string;
  /** What to search in Google Maps when the name is not a real place. */
  query?: string;
  text: string;
  todo: string[];
  time?: string;
  tip?: string;
}

/** One instruction on the way somewhere. `line` draws a coloured badge like the station signs. */
export interface Step { mode: Mode; text: string; line?: { name: string; color: string } }

export interface Route { minutes?: string; cost?: string; steps: Step[] }

export interface Stop {
  place: PlaceId;
  /** When you're there: '09:00–10:30', or a single time. */
  at: string;
  note: string;
  /** Where directions start, when it is not the previous stop or the hotel. */
  from?: string;
  /** From the previous stop; the first stop of the day and of the evening start at the hotel. */
  route: Route;
}

export interface Day {
  title: string;
  area: AreaId;
  /** The cover travels with the itinerary, even when its date or first stop changes. */
  scene: DayScene;
  /** Where you sleep that night. */
  base: BaseId;
  summary: string;
  /** A journey that comes before the first stop, such as airport to hotel. */
  before?: { title: string; route: Route };
  daytime: Stop[];
  evening: Stop[];
  tip?: string;
  /** Tickets or seats to reserve ahead. */
  book?: string;
  /** false: no hotel break, so the evening continues from the last daytime stop. */
  rest?: boolean;
  alternatives?: PlaceId[];
}

export interface Stay { base: BaseId; name: string; from: string; to: string; booked: boolean; lat: number; lng: number; exact?: boolean; near?: string }
