import type { Day } from '../types';
import { L, walk, train, taxi, r } from '../transit';

export default {
  title: 'נארה', area: 'nara', base: 'kyoto',
  scene: 'nara',
  summary: 'איילים, בודהה ענק ופנסים ביער. ערב רגוע בחזרה בקיוטו.',
  tip: 'אם בא לך אוסקה בערב, אפשר לנסוע מנארה ישר ל-Dotonbori, כ-40 דקות.',
  alternatives: ['dotonbori'],
  daytime: [
    { place: 'naraPark', at: '09:30–11:00', note: 'לצאת מקיוטו ב-08:30. להחזיק מפה ושקיות בתוך התיק.', route: r('כ-60 דקות', '¥760',
      taxi('מהמלון לתחנת Kyoto, במונית או בתחבורה.'),
      train(L.kintetsu, 'מתחנת Kyoto ל-Kintetsu-Nara. רכבת Express בלי תוספת, כ-45 דקות.'),
      walk('יציאה 2, וישר 5–10 דקות לפארק.')) },
    { place: 'todaiji', at: '11:15–12:45', note: 'הבודהה הגדול, ואז צהריים.', route: r('10 דקות', '',
      walk('צפונה דרך הפארק, לפי שלטי Todai-ji.')) },
    { place: 'kasuga', at: '13:30–15:00', note: 'אם נשארה אנרגיה.', route: r('20 דקות', '',
      walk('דרומה-מזרחה דרך היער, בשדרת פנסי האבן.')) },
  ],
  evening: [
    { place: 'kawaramachi', at: '18:30–21:00', note: 'ארוחת ערב תוססת ליד המלון.', route: r('3 דקות', '',
      walk('יוצאים מהמלון ואתה כבר שם.')) },
  ],
} satisfies Day;
