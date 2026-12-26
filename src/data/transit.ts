import type { Route, Step } from './types';

/** Train lines and the short helpers the day files use to write directions. */
const line = (name: string, color: string) => ({ name, color });
export const L = {
  keio: line('Keio New Line', '#dd0077'),
  marunouchi: line('Marunouchi Line · M', '#e60012'),
  tsukuba: line('Tsukuba Express', '#1c3f94'),
  sakaisuji: line('Sakaisuji Line · K', '#8d5a2b'),
  denentoshi: line('Den-en-toshi Line', '#20a288'),
  inokashira: line('Keio Inokashira', '#1d4f9c'),
  yamanote: line('JR Yamanote', '#80b332'),
  ginza: line('Ginza Line · G', '#f39700'),
  hibiya: line('Hibiya Line · H', '#8f9ba3'),
  chuo: line('JR Chuo Rapid', '#e8601c'),
  shonan: line('JR Shonan-Shinjuku', '#e31f26'),
  enoden: line('Enoden', '#00804c'),
  odakyu: line('Odakyu', '#1d77c2'),
  fujikyu: line('Fujikyu', '#2a8c82'),
  nara: line('JR Nara Line', '#a8641e'),
  keihan: line('Keihan', '#1b6b3a'),
  hankyu: line('Hankyu', '#7b1f2e'),
  kintetsu: line('Kintetsu', '#c8102e'),
  eizan: line('Eizan', '#3c7a3c'),
  midosuji: line('Midosuji · M', '#e5171f'),
  shinkansen: line('Tokaido Shinkansen', '#1f4e9c'),
  nex: line('Narita Express', '#b50b2a'),
  fuji: line('Fuji Excursion', '#b50b2a'),
};

export const walk = (text: string): Step => ({ mode: 'walk', text });
export const train = (l: Step['line'], text: string): Step => ({ mode: 'train', line: l, text });
export const bus = (text: string): Step => ({ mode: 'bus', text });
export const taxi = (text: string): Step => ({ mode: 'taxi', text });
export const shinkansen = (text: string): Step => ({ mode: 'shinkansen', line: L.shinkansen, text });
export const r = (minutes: string, cost: string, ...steps: Step[]): Route => ({ minutes, cost: cost || undefined, steps });
