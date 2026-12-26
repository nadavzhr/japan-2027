import type { Day } from '../types';
import { L, walk, train, r } from '../transit';

export default {
  title: 'Arashiyama', area: 'kyoto', base: 'kyoto',
  scene: 'arashiyama',
  summary: 'מערב קיוטו: במבוק מוקדם, גן זן, וצהריים ליד הנהר.',
  tip: 'בבוקר אפשר למסור בקבלה את המזוודה למשלוח למלון בטוקיו. Tenryu-ji נפתח בדרך כלל ב-8:30.',
  daytime: [
    { place: 'bamboo', at: '07:45–08:30', note: 'ראשון בבוקר.', route: r('30 דקות', '¥240',
      walk('מהמלון לתחנת Hankyu Kyoto-Kawaramachi, מתחת לצומת Shijo-Kawaramachi.'),
      train(L.hankyu, 'ל-Katsura, ושם להחליף לקו Arashiyama הקצר עד תחנת הקצה.'),
      walk('לחצות את גשר Togetsukyo ולהמשיך צפונה, כ-15 דקות.')) },
    { place: 'tenryuji', at: '08:30–10:00', note: 'המקדש שרצית: לשבת מול הגן ולא למהר.', route: r('5 דקות', '',
      walk('השער הצפוני של המקדש נמצא על שביל הבמבוק.')) },
    { place: 'togetsu', at: '10:15–14:00', note: 'צהריים ליד הנהר. אופציה: פארק הקופים.', route: r('5 דקות', '',
      walk('לצאת מהשער הראשי ולפנות ימינה, דרומה.')) },
  ],
  evening: [
    { place: 'kawaramachi', at: '18:00–21:00', note: 'שוטטות ואוכל ליד המלון.', route: r('3 דקות', '',
      walk('יוצאים מהמלון ואתה כבר שם.')) },
  ],
} satisfies Day;
