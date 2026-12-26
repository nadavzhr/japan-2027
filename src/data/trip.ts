import type { Area, AreaId, Stay } from './types';

export const startDate = '2027-04-13';

/** To reorder the trip, move lines. Dates follow automatically. */
export const dayOrder: string[] = [
  'arrival',
  'harajukuShibuya',
  'eastTokyo',
  'fuji',
  'openDay',
  'toKyoto',
  'higashiyama',
  'osaka',
  'nara',
  'arashiyama',
  'toTokyo',
  'lastDay',
  'flight',
];

/** `to` is the checkout date. Without `exact`, hotel coordinates are only the neighbourhood. */
export const stays: Stay[] = [
  { base: 'shibuya', name: 'ART HOTELS SHIBUYA', from: '2027-04-13', to: '2027-04-18', booked: true, lat: 35.6835185, lng: 139.6841075, exact: true },
  { base: 'kyoto', name: 'Hotel Vista Premio Kyoto Kawaramachi', from: '2027-04-18', to: '2027-04-23', booked: true, lat: 35.0062, lng: 135.769 },
  { base: 'tokyo2', name: 'מלון בשיבויה (טרם נבחר)', from: '2027-04-23', to: '2027-04-25', booked: false, lat: 35.658, lng: 139.7016, near: 'Shibuya Station' },
];

export const areas: Record<AreaId, Area> = {
  tokyo: { id: 'tokyo', name: 'טוקיו', code: 'TK' },
  fuji: { id: 'fuji', name: 'פוג׳י', code: 'FJ' },
  kamakura: { id: 'kamakura', name: 'קמאקורה', code: 'KM' },
  kyoto: { id: 'kyoto', name: 'קיוטו', code: 'KY' },
  nara: { id: 'nara', name: 'נארה', code: 'NR' },
  osaka: { id: 'osaka', name: 'אוסקה', code: 'OS' },
};

export const tasks: { id: string; text: string }[] = [
  { id: 'flight', text: 'להזמין טיסה חזרה ב-25.4 ולבדוק אם היא מ-Narita או Haneda' },
  { id: 'hotel', text: 'לבחור ולהזמין מלון בשיבויה (עד 7 דקות מהתחנה) ל-23–25.4 עם ביטול חינם' },
  { id: 'cancel', text: 'לבדוק את מועדי הביטול בשיבויה ובקיוטו' },
  { id: 'luggage', text: 'לתאם שליחת מזוודות (17.4 לקיוטו, 22.4 לטוקיו) ולוודא שהמלונות מקבלים' },
  { id: 'teamlab', text: 'כרטיסים ל-teamLab Borderless (אופציונלי, 24.4)' },
  { id: 'fuji', text: 'מושבים ב-Fuji Excursion' },
  { id: 'sky', text: 'כרטיסים ל-Shibuya Sky' },
  { id: 'hours', text: 'לאמת שעות פתיחה, ימי סגירה וזמני רכבות' },
  { id: 'entry', text: 'טפסי כניסה (Visit Japan Web), ביטוח ו-eSIM' },
];
