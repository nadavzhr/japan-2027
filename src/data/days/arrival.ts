import type { Day } from '../types';
import { L, walk, train, taxi, r } from '../transit';

export default {
  title: 'נחיתה ושינג׳וקו', area: 'tokyo', base: 'shibuya',
  scene: 'shinjuku',
  summary: 'קודם למלון להשאיר את המזוודה, אוכל טוב ב-Shinjuku-sanchome, גן ותצפית, ובערב שיפודים וסמטאות.',
  before: {
    title: 'משדה התעופה למלון',
    route: r('כ-2 שעות', 'כ-¥4,500',
      walk('אחרי המכס, לקנות או להפעיל כרטיס IC (Suica או PASMO).'),
      train(L.nex, 'מ-Narita ישיר ל-Shinjuku. אם נוחתים ב-Haneda: Keikyu ל-Shinagawa ואז JR Yamanote.'),
      taxi('עם מזוודה, מונית מ-Shinjuku למלון, כ-10 דקות.'),
      walk('להשאיר את המזוודה במלון. ה-check-in בדרך כלל מ-15:00.')),
  },
  daytime: [
    { place: 'sanchome', at: '13:15–14:30', note: 'ארוחה ראשונה: ramen או tempura. בדרך, החתול התלת ממדי.', route: r('15 דקות', '¥180',
      walk('מהמלון לתחנת Hatsudai.'),
      train(L.keio, 'תחנה אחת ל-Shinjuku.'),
      walk('מהיציאה המזרחית כ-10 דקות ל-Shinjuku-sanchome.')) },
    { place: 'gyoen', at: '14:45–16:15', note: 'מתיחת רגליים בגן. לצאת ב-16:15 כדי להגיע לתצפית.', route: r('5 דקות', '',
      walk('מזרחה לשער Shinjuku של הגן.')) },
    { place: 'tmg', at: '16:45–17:30', note: 'אופציונלי: תצפית חינם מקומה 45. הראשון לוותר עליו.', route: r('30 דקות', '',
      walk('מהגן מערבה, דרך תחנת Shinjuku, לכיוון המגדלים. כ-2 ק״מ. אפשר גם קו Marunouchi ל-Nishi-Shinjuku.')) },
  ],
  evening: [
    { place: 'omoide', at: '18:45–20:00', note: 'אחרי מנוחה: yakitori ובירה על דלפק קטן.', route: r('10 דקות', '¥180',
      walk('מהמלון לתחנת Hatsudai.'),
      train(L.keio, 'תחנה אחת ל-Shinjuku.'),
      walk('ליציאה המערבית. הסמטה צמודה לפסים.')) },
    { place: 'kabukicho', at: '20:15–20:45', note: 'ניאון ו-Godzilla.', route: r('10 דקות', '',
      walk('עוברים לצד המזרחי של התחנה וממשיכים צפונה.')) },
    { place: 'goldenGai', at: '20:50–22:00', note: 'רק אם נשארה אנרגיה.', route: r('5 דקות', '',
      walk('מזרחה מ-Kabukicho, ליד מקדש Hanazono.')) },
  ],
  tip: 'מהתצפית למלון כ-15 דקות הליכה: check-in ומנוחה לפני הערב. אם הטיסה נוחתת מאוחר, לוותר קודם על התצפית.',
} satisfies Day;
