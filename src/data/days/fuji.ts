import type { Day } from '../types';
import { L, walk, train, bus, r } from '../transit';

export default {
  title: 'הר פוג׳י', area: 'fuji', base: 'shibuya', book: 'מושבים ב-Fuji Excursion, הלוך וחזור', rest: false,
  scene: 'fuji',
  summary: 'יוצאים מהמלון ב-06:50: פגודה מול ההר, hoto לצהריים ואגם Kawaguchiko. בערב Shibuya.',
  daytime: [
    { place: 'chureito', at: '09:45–11:30', note: 'טיפוס, תמונות וירידה.', route: r('כ-2.5 שעות', 'כ-¥4,000',
      walk('לצאת מהמלון ב-06:50 לתחנת Hatsudai.'),
      train(L.keio, 'תחנה אחת ל-Shinjuku.'),
      train(L.fuji, 'סביב 07:30, מגיע ל-Shimoyoshida בסביבות 09:20. מושב שמור בלבד, ולבדוק שהרכבת עוצרת שם.'),
      walk('15–20 דקות בעלייה לפארק Arakurayama.')) },
    { place: 'hoto', at: '11:45–13:15', note: 'אטריות hoto חמות.', route: r('15 דקות', 'כ-¥300',
      walk('בחזרה לתחנת Shimoyoshida.'),
      train(L.fujikyu, 'רכבת מקומית ל-Kawaguchiko.')) },
    { place: 'oishi', at: '14:00–15:30', note: 'טיילת ונוף להר מעבר לאגם.', route: r('30 דקות', 'כ-¥600',
      bus('מ-13:30, אוטובוס התיירים בקו האדום עד Kawaguchiko Natural Living Center.')) },
    { place: 'kawaguchiko', at: '16:00–16:45', note: 'קפה ליד התחנה לפני הרכבת של 16:48.', route: r('30 דקות', 'כ-¥600',
      bus('קו האדום בחזרה לתחנת Kawaguchiko.')) },
  ],
  evening: [
    { place: 'nonbei', at: '19:30–21:00', note: 'ארוחת ערב בבארים הקטנים.', route: r('כ-2.5 שעות', 'כ-¥4,500',
      train(L.fuji, '16:48 מ-Kawaguchiko, מגיע ל-Shinjuku בסביבות 18:48. לאמת כשיפורסם לוח אפריל 2027.'),
      train(L.yamanote, 'ל-Shibuya, כ-7 דקות.'),
      walk('מיציאת Hachiko, לאורך הפסים.')) },
    { place: 'centerGai', at: '21:00–22:00', note: 'שלטים, אנשים ואווירה של שישי בערב.', route: r('5 דקות', '',
      walk('חוצים את המעבר הגדול.')) },
  ],
  tip: 'בבוקר לבדוק מצלמות חיות של פוג׳י. אם מעונן, אפשר להחליף יום במסך ״מסלול״, אם אפשר לשנות את המושבים. אם אתה עייף, להישאר ב-Shinjuku בערב. חזרה למלון: Keio New Line מ-Shinjuku.',
} satisfies Day;
