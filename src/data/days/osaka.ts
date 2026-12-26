import type { Day } from '../types';
import { L, walk, train, r } from '../transit';

export default {
  title: 'יום באוסקה', area: 'osaka', base: 'kyoto', rest: false,
  scene: 'dotonbori',
  summary: 'יום שלם לבדוק אם אוסקה מדברת אליך: רטרו ואוכל רחוב בצהריים, ניאון בערב.',
  daytime: [
    { place: 'shinsekai', at: '11:00–14:00', note: 'Tsutenkaku, Janjan Yokocho ו-kushikatsu לצהריים.', route: r('כ-60 דקות', 'כ-¥700',
      walk('מהמלון לתחנת Hankyu Kyoto-Kawaramachi. לצאת בסביבות 09:30.'),
      train(L.hankyu, 'לכיוון אוסקה, להחליף ב-Awaji לרכבת שממשיכה לקו Sakaisuji.'),
      train(L.sakaisuji, 'עד Ebisucho, ומשם דקות ספורות ל-Tsutenkaku.')) },
    { place: 'denden', at: '14:15–15:45', note: 'גיימינג ואנימה, אפשר לדלג.', route: r('10 דקות', '',
      walk('צפונה מ-Shinsekai לאורך Sakaisuji.')) },
    { place: 'namba', at: '16:00–18:00', note: 'Hozenji Yokocho והמקדש המכוסה טחב.', route: r('15 דקות', '',
      walk('להמשיך צפונה לכיוון Namba.')) },
  ],
  evening: [
    { place: 'shinsaibashi', at: '18:15–19:30', note: 'רחוב קניות מקורה.', route: r('10 דקות', '',
      walk('צפונה מ-Namba, מעבר לתעלה.')) },
    { place: 'dotonbori', at: '19:30–22:00', note: 'שלטים, תעלה ואוכל רחוב.', route: r('5 דקות', '',
      walk('חוזרים דרומה עד התעלה.')) },
  ],
  tip: 'חזרה לקיוטו: קו Midosuji ל-Umeda ואז Hankyu. לבדוק מראש את הרכבת האחרונה. אם אהבת, אפשר לחזור בכל ערב אחר בלי להחליף מלון.',
} satisfies Day;
