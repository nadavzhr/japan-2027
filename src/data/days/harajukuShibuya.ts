import type { Day } from '../types';
import { L, walk, train, r } from '../transit';

export default {
  title: 'Harajuku ו-Shibuya', area: 'tokyo', base: 'shibuya', book: 'Shibuya Sky לשעת השקיעה', rest: false,
  scene: 'shibuya',
  summary: 'יום הליכה רציף דרומה: יער, רחובות צעירים, חנויות, ושקיעה מעל Shibuya.',
  daytime: [
    { place: 'meiji', at: '09:00–10:15', note: 'יער, מקדש וחביות הסאקה.', route: r('15 דקות', '¥330',
      walk('מהמלון לתחנת Hatsudai.'),
      train(L.keio, 'תחנה אחת ל-Shinjuku.'),
      train(L.yamanote, 'שתי תחנות דרומה ל-Harajuku. שער המקדש ליד התחנה.')) },
    { place: 'harajuku', at: '10:30–11:15', note: 'קרפ והצצה ל-Takeshita.', route: r('10 דקות', '',
      walk('חוזרים לתחנת Harajuku, הרחוב מתחיל מעבר לכביש.')) },
    { place: 'catStreet', at: '11:30–13:00', note: 'בוטיקים, קפה וצהריים.', route: r('10 דקות', '',
      walk('ממזרח ל-Takeshita חוצים את Omotesando ונכנסים ל-Cat Street.')) },
    { place: 'parco', at: '13:30–16:30', note: 'Nintendo, Pokémon, Capcom ו-Loft.', route: r('20 דקות', '',
      walk('Cat Street יורד ישר לכיוון Shibuya, ואז בעלייה קלה ל-Parco.')) },
  ],
  evening: [
    { place: 'shibuyaSky', at: '17:15–18:45', note: 'שקיעה בסביבות 18:15, ונשארים עד שהעיר נדלקת.', route: r('10 דקות', '',
      walk('יורדים לתחנת Shibuya. הכניסה בקומה 14 של Scramble Square.')) },
    { place: 'shibuya', at: '19:00–21:00', note: 'חוצים את המעבר המואר, Hachiko וארוחת ערב.', route: r('5 דקות', '',
      walk('יוצאים מהבניין לכיכר Hachiko.')) },
  ],
} satisfies Day;
