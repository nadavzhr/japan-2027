import type { Day } from '../types';
import { L, walk, train, taxi, shinkansen, r } from '../transit';

export default {
  title: 'לקיוטו ו-Fushimi Inari', area: 'kyoto', base: 'kyoto', book: 'שינקנסן לקיוטו',
  scene: 'inari',
  summary: 'שינקנסן בבוקר, ואחר הצהריים בין שערי הטוריי. בדרך אפשר לראות את פוג׳י מהחלון.',
  daytime: [
    { place: 'kyotoStation', at: '13:00–14:00', note: 'אם שלחת את המזוודה, אוכלים וממשיכים ל-Fushimi. אחרת קודם למלון.', route: r('כ-2:40', 'כ-¥14,000',
      walk('לצאת מהמלון ב-09:00 לתחנת Hatsudai.'),
      train(L.keio, 'תחנה אחת ל-Shinjuku.'),
      train(L.yamanote, 'מ-Shinjuku ל-Shinagawa.'),
      walk('לעקוב אחרי השלטים הכחולים Shinkansen.'),
      shinkansen('Nozomi ל-Kyoto, כ-2:15. לשבת בצד ימין (מושב E) כדי לראות את פוג׳י.'),
      taxi('מתחנת Kyoto למלון: מונית (כ-15 דקות), או הרכבת התחתית Karasuma ל-Shijo והליכה.')) },
    { place: 'fushimi', at: '14:30–17:00', note: 'לעלות כמה שמתאים, לא חובה עד הפסגה.', route: r('25 דקות', '¥150',
      walk('לחזור לתחנת Kyoto.'),
      train(L.nara, 'שתי תחנות ל-Inari. לעלות על רכבת מקומית (Local), המהירה לא עוצרת.'),
      walk('שער הכניסה מול התחנה.')) },
  ],
  evening: [
    { place: 'yasaka', at: '18:30–19:15', note: 'הפנסים דולקים בערב, ואין עומס של יום.', route: r('15 דקות', '',
      walk('מהמלון מזרחה ברחוב Shijo, חוצים את הנהר עד הקצה.')) },
    { place: 'kamo', at: '19:25–19:50', note: 'הליכה על הגדה.', route: r('10 דקות', '',
      walk('חוזרים מערבה ברחוב Shijo עד הגשר.')) },
    { place: 'pontocho', at: '20:00–21:30', note: 'ארוחת ערב, ממש ליד המלון.', route: r('3 דקות', '',
      walk('עולים מהגדה לסמטה המקבילה.')) },
  ],
  tip: 'אם מגיעים עייפים, להעביר את Fushimi לבוקר אחר. אם שלחת מזוודה, להשאיר בתיק היום ציוד ללילה.',
} satisfies Day;
