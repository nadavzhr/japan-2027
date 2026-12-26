import type { Day } from '../types';
import { walk, bus, r } from '../transit';

export default {
  title: 'Higashiyama ו-Gion', area: 'kyoto', base: 'kyoto',
  scene: 'higashiyama',
  summary: 'קיוטו המסורתית בקו אחד: מתחילים למעלה במקדש ויורדים ברגל עד Gion.',
  daytime: [
    { place: 'kiyomizu', at: '08:00–10:00', note: 'להתחיל מוקדם, לפני העומס.', route: r('25 דקות', '¥230',
      bus('מ-Shijo Kawaramachi, קו 207 עד תחנת Kiyomizu-michi.'),
      walk('10 דקות בעלייה. לחלופין מונית עד למעלה.')) },
    { place: 'sannenzaka', at: '10:15–11:45', note: 'ירידה בנחת.', route: r('5 דקות', '',
      walk('יוצאים מהמקדש, יורדים ב-Kiyomizu-zaka ופונים ימינה במדרגות Sannenzaka.')) },
    { place: 'yasaka', at: '12:00–13:15', note: 'מקדש, פארק וצהריים בסביבה.', route: r('15 דקות', '',
      walk('להמשיך צפונה ב-Ninenzaka ובשביל Nene-no-michi.')) },
  ],
  evening: [
    { place: 'gion', at: '17:00–20:00', note: 'סמטאות, תעלת Shirakawa וארוחת ערב.', route: r('12 דקות', '',
      walk('מהמלון מזרחה ברחוב Shijo, חוצים את הנהר.')) },
  ],
  tip: 'לבדוק את Miyako Odori, מופע הגיישות של Gion שמתקיים בדרך כלל באפריל, ולהזמין כרטיסים מראש.',
  alternatives: ['ginkaku', 'kinkaku', 'nijo'],
} satisfies Day;
