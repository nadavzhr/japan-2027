import type { Day } from '../types';
import { L, walk, train, r } from '../transit';

export default {
  title: 'Tsukiji ו-Ginza', area: 'tokyo', base: 'tokyo2', rest: false,
  scene: 'tsukiji',
  summary: 'שוק בבוקר, גן על המים, קניות ב-Ginza אחר הצהריים, וארוחת פרידה ב-Ebisu.',
  daytime: [
    { place: 'tsukiji', at: '09:00–10:45', note: 'ארוחת בוקר בטעימות, לפני העומס.', route: r('30 דקות', 'כ-¥360',
      walk('מהמלון לתחנת Meguro.'),
      train(L.yamanote, 'תחנה אחת ל-Ebisu.'),
      train(L.hibiya, 'ישיר מ-Ebisu ל-Tsukiji.')) },
    { place: 'hamarikyu', at: '11:00–12:15', note: 'matcha בבית התה על המים.', route: r('15 דקות', '',
      walk('מהשוק דרומה לשער הגן.')) },
    { place: 'ginza', at: '12:30–17:00', note: 'צהריים, ואז Uniqlo, Itoya ו-Ginza Six בלי למהר.', route: r('20 דקות', '',
      walk('מהגן צפונה ל-Ginza.')) },
    { place: 'donkiGinza', at: '17:10–18:15', note: 'חטיפים ומזכרות, אחרון כדי לסחוב מעט.', route: r('10 דקות', '',
      walk('דרומה לאורך Chuo-dori, לכיוון Shimbashi.')) },
  ],
  evening: [
    { place: 'ebisu', at: '19:00–21:30', note: 'ארוחת פרידה על הדלפק.', route: r('20 דקות', '¥180',
      train(L.hibiya, 'מ-Ginza ישיר ל-Ebisu.'),
      walk('3 דקות. שקיות גדולות אפשר להשאיר בלוקר בתחנה.')) },
  ],
  tip: 'teamLab הוא אופציה ל-16:30: כשעתיים, כרטיס לשעה מוגדרת מראש, ובלי Tokyo Tower כדי להגיע ל-Ebisu בזמן. לארוז ככל האפשר בערב שלפני.',
  alternatives: ['teamlab', 'tokyoTower', 'isetan', 'nakano'],
} satisfies Day;
