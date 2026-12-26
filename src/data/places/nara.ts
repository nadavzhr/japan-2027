import type { Place } from '../types';

export default {
  naraPark: {
    name: 'Nara Park', area: 'nara', kind: 'nature',
    lat: 34.6851, lng: 135.843,
    wiki: 'Nara Park',
    about: 'פארק האיילים',
    text: 'פארק ענק שבו מסתובבים חופשי יותר מאלף איילים, שנחשבים לשליחי האלים.',
    todo: ['לקנות קרקרים לאיילים (shika senbei)', 'לקוד לאייל ולראות אם הוא קד בחזרה', 'mochi טרי ב-Nakatanidou'],
    time: 'שעה',
    tip: 'האיילים אוכלים מפות ושקיות, ולפעמים דוחפים.',
  },
  todaiji: {
    name: 'Todai-ji', area: 'nara', kind: 'sight',
    lat: 34.689, lng: 135.8398,
    wiki: 'Tōdai-ji',
    about: 'אולם הבודהה הגדול',
    text: 'אולם עץ מהגדולים בעולם ובתוכו בודהה ברונזה בגובה 15 מטר.',
    todo: ['שער Nandaimon ושומריו', 'לזחול דרך החור בעמוד, אם מתאים', 'לעלות ל-Nigatsu-do לתצפית'],
    time: 'שעה וחצי',
  },
  kasuga: {
    name: 'Kasuga Taisha', area: 'nara', kind: 'sight',
    lat: 34.6814, lng: 135.8484,
    wiki: 'Kasuga-taisha',
    about: 'מקדש הפנסים בתוך היער',
    text: 'מקדש שינטו בתוך יער עתיק, מוקף אלפי פנסי אבן וברונזה.',
    todo: ['שדרת פנסי האבן', 'מסדרונות פנסי הברונזה', 'חזרה דרך היער'],
    time: 'שעה',
  },
} satisfies Record<string, Place>;
