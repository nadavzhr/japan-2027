import type { Place } from '../types';

export default {
  chureito: {
    name: 'Chureito Pagoda', area: 'fuji', kind: 'sight',
    lat: 35.5013, lng: 138.8014,
    wiki: 'Arakurayama Sengen Park',
    about: 'הפגודה מול הר פוג׳י, אחרי מדרגות',
    text: 'פגודה אדומה בת חמש קומות בתוך פארק Arakurayama, עם הר פוג׳י מאחוריה. אחת התמונות המוכרות ביפן.',
    todo: ['לטפס כ-400 מדרגות', 'להגיע לרחבת התצפית שמעל הפגודה', 'לראות את המקדש הקטן בתחתית'],
    time: 'שעה וחצי כולל הליכה',
    tip: 'בתקופת פריחת הדובדבן (תחילת עד אמצע אפריל) יש תורים ארוכים לרחבה. להגיע מוקדם.',
  },
  oishi: {
    name: 'Oishi Park', area: 'fuji', kind: 'nature',
    lat: 35.5226, lng: 138.7453,
    wiki: 'Lake Kawaguchi',
    about: 'אגם קוואגוצ׳יקו מול ההר',
    text: 'פארק על הגדה הצפונית של אגם Kawaguchiko, עם שדות פרחים ונוף פתוח לפוג׳י מעבר למים.',
    todo: ['ללכת לאורך הטיילת', 'גלידה או קפה מול ההר', 'Natural Living Center לריבות ופירות'],
    time: 'שעה עד שעתיים',
  },
  hoto: {
    name: 'Hoto Lunch', area: 'fuji', kind: 'food',
    lat: 35.4975, lng: 138.7702,
    wiki: 'Hōtō',
    about: 'אטריות hoto ליד תחנת Kawaguchiko',
    text: 'hoto הוא המאכל המקומי: אטריות עבות בתבשיל miso עם דלעת וירקות, מוגש בסיר ברזל.',
    todo: ['להזמין סיר hoto', 'לבחור מקום ליד התחנה'],
    time: 'שעה וחצי',
    tip: 'בצהריים ייתכן תור.',
  },
  kawaguchiko: {
    name: 'Kawaguchiko Station', area: 'fuji', kind: 'transport',
    lat: 35.4983, lng: 138.7688,
    wiki: 'Kawaguchiko Station',
    about: 'תחנת החזרה לטוקיו',
    text: 'תחנה קטנה עם הר פוג׳י ברקע, ממנה יוצאות הרכבות והאוטובוסים לטוקיו.',
    todo: ['תמונה עם ההר', 'קפה ומזכרות', 'לבדוק את הרציף לפני היציאה'],
    time: 'שעה',
  },
} satisfies Record<string, Place>;
