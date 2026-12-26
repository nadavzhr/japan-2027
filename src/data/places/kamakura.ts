import type { Place } from '../types';

export default {
  hokokuji: {
    name: 'Hokoku-ji', area: 'kamakura', kind: 'nature',
    lat: 35.3203, lng: 139.5697,
    wiki: 'Hōkoku-ji',
    about: 'מקדש עם חורשת במבוק ובית תה',
    text: 'מקדש זן קטן עם חורשה של כאלפיים גבעולי במבוק. שקט ופחות עמוס מ-Arashiyama.',
    todo: ['ללכת בשבילי הבמבוק', 'תה matcha בבית התה מול החורשה', 'גן הסלעים'],
    time: '45 דקות',
    tip: 'יש דמי כניסה, ותוספת קטנה לתה.',
  },
  hasedera: {
    name: 'Hase-dera', area: 'kamakura', kind: 'sight',
    lat: 35.3125, lng: 139.5332,
    wiki: 'Hase-dera (Kamakura)',
    about: 'מקדש עם גנים ותצפית לים',
    text: 'מקדש בטרסות על צלע ההר, עם פסל Kannon מוזהב ענק, מערה קטנה ומרפסת תצפית לים של Kamakura.',
    todo: ['אולם ה-Kannon', 'מערת Benten-kutsu', 'מאות פסלוני Jizo', 'תצפית על המפרץ'],
    time: 'שעה',
  },
  daibutsu: {
    name: 'Kotoku-in Great Buddha', area: 'kamakura', kind: 'sight',
    lat: 35.3167, lng: 139.5358,
    wiki: 'Kōtoku-in',
    about: 'הבודהה הגדול מברונזה',
    text: 'בודהה ברונזה בגובה של כ-13 מטר מהמאה ה-13, יושב תחת כיפת השמיים מאז שצונאמי שטף את האולם שלו.',
    todo: ['להקיף את הפסל', 'להיכנס לתוכו תמורת תשלום קטן'],
    time: '30 דקות',
  },
  yuigahama: {
    name: 'Yuigahama Beach', area: 'kamakura', kind: 'nature',
    lat: 35.3082, lng: 139.5416,
    wiki: 'Yuigahama',
    about: 'חוף קצר להליכה',
    text: 'חוף חולי רחב, מרחק הליכה קצרה מ-Hase. באפריל לא רוחצים, אבל הליכה בשקיעה נעימה.',
    todo: ['הליכה על החול', 'קפה מול הים', 'להיזהר מהדיות שחוטפות אוכל מהיד'],
    time: '45 דקות',
  },
} satisfies Record<string, Place>;
