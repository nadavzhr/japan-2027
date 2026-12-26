import type { Day } from '../types';
import { L, walk, train, r } from '../transit';

export default {
  title: 'בוקר אחרון וטיסה', area: 'tokyo', base: 'tokyo2',
  scene: 'departure',
  summary: 'check-out, בוקר חופשי, ויציאה מ-Shibuya בסביבות 13:00 כדי להגיע ל-Narita ב-15:00.',
  daytime: [
    { place: 'freeTime', at: '09:00–13:00', note: 'מה שבא לי.', route: r('10 דקות', '',
      walk('מהמלון, אחרי check-out והשארת התיקים בקבלה.')) },
    { place: 'narita', at: '15:00', note: 'להגיע לשדה. לצאת מ-Shibuya בסביבות 13:00.', route: r('כ-85 דקות', 'כ-¥3,300',
      walk('לאסוף את התיקים מהמלון ולהגיע לרציפי ה-JR ב-Shibuya.'),
      train(L.nex, 'ישיר ל-Narita. להזמין מושב מראש, ולבדוק את הטרמינל.')) },
  ],
  evening: [],
  tip: 'הטיסה עדיין לא הוזמנה. לוודא שהיא מ-Narita ולא מ-Haneda.',
  alternatives: ['harajuku', 'meiji', 'omoide'],
} satisfies Day;
