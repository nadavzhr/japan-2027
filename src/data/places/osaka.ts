import type { Place } from '../types';

export default {
  dotonbori: {
    name: 'Dotonbori', area: 'osaka', kind: 'food',
    lat: 34.6687, lng: 135.5013,
    wiki: 'Dōtonbori',
    about: 'תעלה, ניאון ואוכל רחוב',
    text: 'לב אוסקה: תעלה, שלטי ענק מוארים, וריח של אוכל רחוב. כאן אוכלים עד שנופלים.',
    todo: ['להצטלם מול איש ה-Glico בגשר Ebisu', 'takoyaki ו-okonomiyaki', 'סמטת Hozenji והפסל המכוסה טחב', 'שיט קצר בתעלה'],
    time: '2–3 שעות',
  },
  shinsekai: {
    name: 'Shinsekai', area: 'osaka', kind: 'food',
    lat: 34.6525, lng: 135.5063,
    wiki: 'Shinsekai',
    about: 'רובע רטרו וקושיקאטסו',
    text: 'שכונת רטרו סביב מגדל Tsutenkaku, שלטים צבעוניים ומסעדות kushikatsu (שיפודים מטוגנים).',
    todo: ['kushikatsu, בלי לטבול פעמיים ברוטב המשותף', 'סמטת Janjan Yokocho', 'לעלות ל-Tsutenkaku'],
    time: 'שעה וחצי',
  },
  denden: {
    name: 'Den Den Town', area: 'osaka', kind: 'shop',
    lat: 34.6602, lng: 135.506,
    wiki: 'Den Den Town',
    about: 'רובע האלקטרוניקה והאנימה',
    text: 'המקבילה של אוסקה ל-Akihabara, קטנה ונינוחה יותר.',
    todo: ['משחקי רטרו', 'בובות ואספנות', 'חנויות אלקטרוניקה'],
    time: 'שעה וחצי',
  },
  namba: {
    name: 'Namba & Hozenji Yokocho', area: 'osaka', kind: 'sight',
    lat: 34.6679, lng: 135.5025,
    wiki: 'Hōzen-ji',
    about: 'מרכז Namba וסמטה ישנה',
    text: 'בלב ההמולה של Namba מסתתרת סמטת אבן שקטה עם מקדש קטן ופסל מכוסה טחב.',
    todo: ['להתיז מים על פסל Fudo', 'לשוטט ב-Hozenji Yokocho', 'מקדש Namba Yasaka, אם יש זמן'],
    time: 'שעה וחצי',
  },
  shinsaibashi: {
    name: 'Shinsaibashi', area: 'osaka', kind: 'shop',
    lat: 34.675, lng: 135.5005,
    wiki: 'Shinsaibashi',
    about: 'שדרת קניות מקורה',
    text: 'ארקדה ארוכה ומקורה עם רשתות, בוטיקים ובתי קפה.',
    todo: ['ללכת את הארקדה', 'Amerikamura לאופנת רחוב'],
    time: 'שעה',
  },
} satisfies Record<string, Place>;
