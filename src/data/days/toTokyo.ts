import type { Day } from '../types';
import { L, walk, train, shinkansen, taxi, r } from '../transit';

export default {
  title: 'Ikebukuro ו-Shibuya', area: 'tokyo', base: 'tokyo2', book: 'שינקנסן לטוקיו',
  scene: 'nozomi',
  summary: 'יוצאים מוקדם מקיוטו, יום הומה ב-Ikebukuro, ושישי בערב ב-Shibuya. אפשר להחליף בכל מקום שאהבת.',
  before: {
    title: 'מקיוטו לטוקיו',
    route: r('כ-3 שעות', 'כ-¥14,000',
      taxi('מהמלון לתחנת Kyoto. לצאת בסביבות 07:15.'),
      shinkansen('Nozomi של בערך 08:00 ל-Shinagawa. לשבת בצד שמאל כדי לראות את פוג׳י.'),
      train(L.yamanote, 'מ-Shinagawa ל-Meguro (3 תחנות).'),
      walk('כ-3 דקות ל-MEGUROHOLIC HOTEL. להשאיר את התיק במלון, גם לפני ה-check-in.')),
  },
  daytime: [
    { place: 'ikebukuro', from: 'MEGUROHOLIC HOTEL', at: '11:00–14:00', note: 'רחוב הומה, ארקיידים, ramen ואוכל מהיר.', route: r('כ-25 דקות', 'כ-¥210',
      walk('מהמלון לתחנת Meguro.'),
      train(L.yamanote, 'מ-Meguro ל-Ikebukuro.'),
      walk('מהיציאה המזרחית אל Sunshine 60.')) },
    { place: 'sunshineCity', at: '14:00–16:00', note: 'קניון ענק, חנויות אנימה ודוכנים.', route: r('5 דקות', '',
      walk('בסוף רחוב Sunshine 60.')) },
  ],
  evening: [
    { place: 'dogenzaka', at: '19:00–21:30', note: 'ארוחת ערב של שישי, איזקאיה או yakiniku.', route: r('כ-15 דקות', 'כ-¥150',
      walk('מהמלון לתחנת Meguro.'),
      train(L.yamanote, 'שתי תחנות ל-Shibuya.'),
      walk('במעלה Dogenzaka.')) },
  ],
  tip: 'היום גמיש: אפשר להחליף את Ikebukuro בביקור חוזר במקום שאהבת (ראה חלופות).',
  alternatives: ['ameyoko', 'harajuku', 'akihabara', 'sensoji', 'kabukicho'],
} satisfies Day;
