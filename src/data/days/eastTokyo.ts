import type { Day } from '../types';
import { L, walk, train, r } from '../transit';

export default {
  title: 'Ueno, Akihabara ו-Asakusa', area: 'tokyo', base: 'shibuya', rest: false,
  scene: 'asakusa',
  summary: 'פארק ושוק בבוקר, שעתיים של משחקים ואנימה, ואז Senso-ji לקראת ערב.',
  daytime: [
    { place: 'ueno', at: '09:00–11:00', note: 'הבריכה ומקדש Bentendo.', route: r('45 דקות', 'כ-¥390',
      walk('מהמלון לתחנת Hatsudai.'),
      train(L.keio, 'תחנה אחת ל-Shinjuku.'),
      train(L.yamanote, 'ל-Ueno. אפשר לקצר עם JR Chuo ל-Kanda ומשם Yamanote.')) },
    { place: 'ameyoko', at: '11:05–12:15', note: 'אוכל רחוב וצהריים מוקדמים.', route: r('5 דקות', '',
      walk('מהפארק יורדים לפסי הרכבת, השוק לאורכם.')) },
    { place: 'akihabara', at: '12:30–14:30', note: 'Radio Kaikan, Super Potato, ארקייד ו-Yodobashi.', route: r('10 דקות', '¥150',
      train(L.yamanote, 'שתי תחנות מ-Ueno (או Okachimachi) ל-Akihabara. יציאת Electric Town.')) },
    { place: 'sensoji', at: '15:00–17:45', note: 'קודם Nakamise והאולם הראשי (נסגר ב-17:00), ואז המתחם המואר.', route: r('20 דקות', '¥210',
      train(L.tsukuba, 'שתי תחנות מ-Akihabara ל-Asakusa.'),
      walk('כ-10 דקות מזרחה לשער Kaminarimon.')) },
  ],
  evening: [
    { place: 'hoppy', at: '18:00–19:15', note: 'איזקאיה בדוכנים פתוחים.', route: r('5 דקות', '',
      walk('מערבית לאולם הראשי.')) },
    { place: 'sumida', at: '19:30–20:15', note: 'Skytree מואר מעל הנהר.', route: r('10 דקות', '',
      walk('מזרחה עד גדת נהר Sumida.')) },
  ],
  tip: 'אם תרצה את המוזיאון הלאומי ב-Ueno, להוסיף לפחות שעתיים ולוותר על משהו אחר.',
} satisfies Day;
