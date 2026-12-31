/**
 * GO.Land — Central Owner-Editable Content & Pricing Config
 * ---------------------------------------------------------
 * Edit prices, opening hours, menu items, the opening banner, or copy here
 * without touching any UI component code.
 *
 * BRAND RULES:
 * - Always write "GO.Land" in Latin letters, even inside Hebrew text.
 * - Tagline: "Where Golanis Get Together" / "איפה הגולנים נפגשים"
 * - VR copy focuses strictly on shared virtual gameplay, missions & modes.
 * - Keep [ACCESSIBILITY COORDINATOR CONTACT] visible until supplied by client.
 * - Hebrew copy marked [HEBREW REVIEW] is idiomatic draft copy ready for client final review.
 */

export type Lang = 'he' | 'en';

export interface BiText {
  he: string;
  en: string;
}

export const SITE_META = {
  brand: 'GO.Land',
  tagline: {
    he: 'איפה הגולנים נפגשים',
    en: 'Where Golanis Get Together',
  },
  defaultLang: 'he' as Lang,
  address: {
    he: 'GO.Land, קניון דלק, קצרין',
    en: 'GO.Land, Delek Mall, Katzrin',
  },
  phoneDisplay: '+972-58-497-6543',
  phoneHref: 'tel:+972584976543',
  whatsappHref: 'https://wa.me/972584976543',
  email: 'alan@go-land.co.il',
  wazeHref: 'https://waze.com/ul?q=Delek%20Mall%20Katzrin%20Israel&navigate=yes',
  googleMapsHref: 'https://www.google.com/maps/search/?api=1&query=Delek+Mall+Katzrin+Israel',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Delek%20Mall%2C%20Katzrin%2C%20Israel&z=15&output=embed',
  wixBookingsNote: {
    he: 'הזמנה אונליין למסיבות, אירועים, משחקי VR ולייזר טאג זמינה דרך Wix Bookings.',
    en: 'Online booking for parties, events, and VR and laser tag sessions is available via Wix Bookings.',
  },
  socials: [
    { id: 'facebook', label: 'Facebook · GO.Land', href: 'https://www.facebook.com/' },
    { id: 'instagram', label: 'Instagram · GO.Land', href: 'https://www.instagram.com/' },
    { id: 'tiktok', label: 'TikTok · GO.Land', href: 'https://www.tiktok.com/' },
  ],
  accessibilityCoordinatorPlaceholder: '[ACCESSIBILITY COORDINATOR CONTACT]',
};

export const OPENING_BANNER = {
  enabled: true,
  headline: {
    he: 'פתיחה בקיץ 2028', // [HEBREW REVIEW]
    en: 'Opening Summer, 2028.',
  },
  subcopy: {
    he: 'הצטרפו לרשימה שלנו לעדכוני פתיחה והטבות.', // [HEBREW REVIEW]
    en: 'Join our list for opening news and offers.',
  },
  birthdayClubLabel: {
    he: 'הצטרפו למועדון ימי ההולדת (ברכה בחודש יום ההולדת, הטבה וגישה מוקדמת לתאריכים המבוקשים)', // [HEBREW REVIEW]
    en: 'Join the Birthday Club',
  },
};

export const NAV_ITEMS: Array<{ id: string; label: BiText }> = [
  { id: 'home', label: { he: 'בית', en: 'Home' } },
  { id: 'bowling', label: { he: 'באולינג', en: 'Bowling' } },
  { id: 'vr', label: { he: 'זירת VR', en: 'VR Arena' } },
  { id: 'laser-tag', label: { he: 'לייזר טאג', en: 'Laser Tag' } },
  { id: 'parties', label: { he: 'מסיבות', en: 'Parties' } },
  { id: 'groups', label: { he: 'קבוצות ואירועים', en: 'Groups & Events' } },
  { id: 'food', label: { he: 'אוכל ובר', en: 'Food & Bar' } },
  { id: 'prices', label: { he: 'מחירים ושעות', en: 'Prices & Hours' } },
  { id: 'contact', label: { he: 'צור קשר', en: 'Contact' } },
];

export const FOOTER_NAV_ITEMS: Array<{ id: string; label: BiText }> = [
  { id: 'about', label: { he: 'עלינו', en: 'About Us' } },
  { id: 'soldiers', label: { he: 'חיילים וצה״ל', en: 'Soldiers & IDF' } },
  { id: 'camps', label: { he: 'קייטנות', en: 'Camps' } },
  { id: 'accessibility', label: { he: 'נגישות', en: 'Accessibility' } },
];

export const HERO_COPY = {
  heading: {
    he: 'GO.Land. איפה הגולנים נפגשים',
    en: 'GO.Land. Where Golanis Get Together',
  },
  lead: {
    he: 'לגולן יש סוף סוף מקום להיפגש. עשרה מסלולי באולינג, זירת VR מרובת משתתפים, זירת לייזר טאג ומטבח בשרי גלאט כשר ובר — הכל תחת קורת גג אחת בקצרין.', // [HEBREW REVIEW]
    en: 'The Golan finally has a place to gather. Ten bowling lanes, a multiplayer VR arena, a laser tag arena and a Glatt kosher meat kitchen and bar, all under one roof in Katzrin.',
  },
  secondary: {
    he: 'בואו עם הילדים אחר הצהריים באמצע השבוע. היפגשו עם חברים במוצאי שבת. חגגו יום הולדת או בר מצווה בלי לנסוע לטבריה. הביאו את הצוות, הכיתה או היחידה. לא משנה עם מי באתם — יש כאן משהו לכל אחד.', // [HEBREW REVIEW]
    en: "Bring the kids on a weekday afternoon. Meet your friends on a Saturday night. Celebrate a birthday or a bar mitzvah without driving to Tiberias. Bring your team, your class or your unit. Whoever you're with, there's something here for every one of them.",
  },
  ctas: {
    bookParty: { he: 'הזמינו מסיבה', en: 'Book a Party' },
    planEvent: { he: 'תכננו אירוע', en: 'Plan an Event' },
    seePrices: { he: 'מחירים ושעות', en: 'See Prices & Hours' },
  },
};

export interface ActivityPillar {
  id: 'bowling' | 'vr' | 'laser-tag' | 'food';
  title: BiText;
  summary: BiText;
  image: string;
  imageAlt: BiText;
  photoTag: BiText;
  accentTone: 'amber' | 'cobalt' | 'sage' | 'terracotta';
  quickFact: BiText;
  sectionId: string;
}

export const PILLARS_INTRO: BiText = {
  he: 'בחרו מסלול. כולם נמצאים באותו מבנה חם, עם אותו אוכל נהדר.', // [HEBREW REVIEW]
  en: 'Pick a lane. All of them are inside the same warm building, with the same great food.',
};

export const ACTIVITY_PILLARS: ActivityPillar[] = [
  {
    id: 'bowling',
    title: { he: '10 מסלולי באולינג', en: '10 Bowling Lanes' },
    summary: {
      he: 'עשרה מסלולים. כל גיל. כולל נעליים ואוכל ישר למסלול.', // [HEBREW REVIEW]
      en: 'Ten lanes. Every age. Shoes included, with food delivered right to your lane.',
    },
    image: './images/bowling-lanes-lodge.jpg',
    imageAlt: {
      he: 'מסלולי הבאולינג בתוך מבנה העץ והאבן של GO.Land עם נוף לגבעות הגולן',
      en: 'Bowling lanes inside GO.Land timber and stone lodge with Golan hills outside',
    },
    photoTag: { he: 'תמונת מקום · באולינג', en: 'Venue preview · Bowling' },
    accentTone: 'amber',
    quickFact: { he: '₪40 שיא / ₪35 שפל', en: '₪40 peak / ₪35 off-peak' },
    sectionId: 'bowling',
  },
  {
    id: 'vr',
    title: { he: 'זירת VR', en: 'VR Arena' },
    summary: {
      // STRICT BRIEF RULE: Shared virtual gameplay only — never describe players standing in same physical room.
      he: 'משחק מציאות מדומה משותף שאתם משחקים עם החברים שלכם.', // [HEBREW REVIEW]
      en: 'A shared virtual-reality game you play with your friends.',
    },
    image: './images/vr-virtual-quest.jpg',
    imageAlt: {
      he: 'עולם הרפתקאות וירטואלי משותף עם איים מרחפים וגשר משימות',
      en: 'Shared virtual-reality adventure world with floating basalt monoliths and mission bridge',
    },
    photoTag: { he: 'המחשה · עולם VR משותף', en: 'Illustrative · Shared VR world' },
    accentTone: 'cobalt',
    quickFact: { he: '15 דק׳ · עד 6 שחקנים', en: '15 min · Up to 6 players' },
    sectionId: 'vr',
  },
  {
    id: 'laser-tag',
    title: { he: 'לייזר טאג', en: 'Laser Tag' },
    summary: {
      he: 'שתי קומות, מחסות אמיתיים ויותר מ-17 מצבי משחק לכל הגילאים.', // [HEBREW REVIEW]
      en: 'Two levels, real cover, and over 17 game modes for every group.',
    },
    image: './images/laser-tag-western.jpg',
    imageAlt: {
      he: 'זירת הלייזר טאג דו-מפלסית בעיצוב מערב פרוע בתוך GO.Land',
      en: 'Two-level western-themed laser tag arena inside GO.Land',
    },
    photoTag: { he: 'תמונת מקום · לייזר טאג', en: 'Venue preview · Laser Tag' },
    accentTone: 'terracotta',
    quickFact: { he: '30 דק׳ · עד 24 שחקנים', en: '30 min · Up to 24 players' },
    sectionId: 'laser-tag',
  },
  {
    id: 'food',
    title: { he: 'מטבח גלאט כשר ובר', en: 'Glatt Kosher Kitchen & Bar' },
    summary: {
      he: 'אוכל כשר לחלוקה בהשגחת מועצה דתית גולן, בירה ויין בבר.', // [HEBREW REVIEW]
      en: 'Glatt kosher meat kitchen (Moatza Datit Golan) with beer and wine at the bar.',
    },
    image: './images/glatt-kosher-feast.jpg',
    imageAlt: {
      he: 'המבורגר בשרי גלאט כשר, נקניקייה, צ׳יפס, טבעות בצל ושניצלונים על שולחן עץ חם',
      en: 'Glatt kosher beef burger, hot dog, fries, onion rings, and shnitzelonim on warm oak table',
    },
    photoTag: { he: 'המחשה · מטבח גלאט כשר', en: 'Illustrative · Glatt kosher kitchen' },
    accentTone: 'sage',
    quickFact: { he: '₪10–₪60 · משלוח למסלול', en: '₪10–₪60 · Lane delivery' },
    sectionId: 'food',
  },
];

export const VENUE_DECK_PHOTOS = [
  {
    id: 'bowling-lodge',
    src: './images/bowling-lanes-lodge.jpg',
    title: { he: '10 מסלולים מול גבעות הגולן', en: '10 Lanes Facing the Golan Hills' },
    caption: { he: 'עץ ממוחזר, אבן מקומית, מסכי ניקוד אלקטרוניים ובר במרכז האולם.', en: 'Reclaimed timber columns, stone bar, electronic scoring and daylight views.' },
    tag: { he: 'צילום להמחשה · באולינג', en: 'Placeholder · Bowling' },
  },
  {
    id: 'party-loft',
    src: './images/party-loft-mezzanine.jpg',
    title: { he: 'גלריית המסיבות למעלה', en: 'Upstairs Party Loft Mezzanine' },
    caption: { he: 'אזור מסיבות שמור שמשקיף מלמעלה על המסלולים ועל הבר.', en: 'Your own reserved party area overlooking the bowling lanes and bar.' },
    tag: { he: 'צילום להמחשה · גלריית מסיבות', en: 'Placeholder · Party Loft' },
  },
  {
    id: 'laser-mezzanine',
    src: './images/laser-tag-mezzanine.jpg',
    title: { he: 'לייזר טאג בשני מפלסים', en: 'Two-Level Timber & Stone Arena' },
    caption: { he: 'מבט מהגלריה העליונה על הקומות, המחסות ונקודות המטרה.', en: 'Mezzanine view across two floors, real cover, and active scoring targets.' },
    tag: { he: 'צילום להמחשה · פנים הזירה', en: 'Placeholder · Arena Mezzanine' },
  },
  {
    id: 'laser-western',
    src: './images/laser-tag-western.jpg',
    title: { he: 'זירת המערב הפרוע', en: 'Western Main Street Arena' },
    caption: { he: 'תפאורת עץ מעוצבת עם סאלון, בנק ומשרד שריף לעד 24 שחקנים.', en: 'Themed saloon, bank, and sheriff office cover built for up to 24 players.' },
    tag: { he: 'צילום להמחשה · זירה מעוצבת', en: 'Placeholder · Western Arena' },
  },
  {
    id: 'laser-entrance',
    src: './images/laser-tag-entrance.jpg',
    title: { he: 'הכניסה לזירת הלייזר טאג', en: 'Timber & Basalt Arena Entrance' },
    caption: { he: 'ממש ליד מסלולי הבאולינג — תחושה של בקתת עץ חמה בגולן.', en: 'Right beside the bowling lanes, wrapped in rustic timber and stone.' },
    tag: { he: 'צילום להמחשה · כניסה לזירה', en: 'Placeholder · Arena Entrance' },
  },
  {
    id: 'vr-bay',
    src: './images/vr-arena-lodge.jpg',
    title: { he: 'חוויית GO.Land VR', en: 'GO.Land VR Experience' },
    caption: { he: 'משחקים משותפים, משימות שיתופיות והרפתקאות קבוצתיות.', en: 'Shared virtual worlds for cooperative missions and team adventures.' },
    tag: { he: 'צילום להמחשה · GO.Land VR', en: 'Placeholder · GO.Land VR' },
  },
];

export const HOME_PRICES_TABLE = {
  heading: { he: 'בלי הפתעות בכניסה', en: 'No surprises at the door' },
  subtitle: {
    he: 'כל מה שאפשר להזמין במקום, כולל נעליים, ניקוד ושירות.', // [HEBREW REVIEW]
    en: 'Everything you can book on the day, with shoes, scoring and service included.',
  },
  rows: [
    {
      activity: { he: 'באולינג, משחק לאדם', en: 'Bowling, per game per person' },
      details: { he: 'כולל נעליים — ₪40 שיא / ₪35 שפל', en: 'Shoes included — ₪40 peak / ₪35 off-peak' },
    },
    {
      activity: { he: 'זירת VR, משחק אחד (15 דקות)', en: 'VR Arena, one 15-minute game' },
      details: { he: 'עד 6 שחקנים — ₪45 לאדם', en: 'Up to 6 players — ₪45 per person' },
    },
    {
      activity: { he: 'לייזר טאג, משחק אחד (30 דקות)', en: 'Laser Tag, one 30-minute game' },
      details: { he: 'עד 24 שחקנים — ₪45 לאדם', en: 'Up to 24 players — ₪45 per person' },
    },
    {
      activity: { he: 'לייזר טאג, 3 משחקים', en: 'Laser Tag, 3 games' },
      details: { he: '₪110 לאדם', en: '₪110 per person' },
    },
  ],
};

export const BOWLING_DATA = {
  headline: { he: 'באולינג', en: 'Bowling' },
  tagline: { he: 'עשרה מסלולים. כל גיל. כולל נעליים.', en: 'Ten lanes. Every age. Shoes included.' },
  body: {
    he: 'בעשרת המסלולים המודרניים שלנו יש ניקוד אלקטרוני, מקומות ישיבה נוחים וכדורים לכל גיל ולכל רמה — ממתחילים ועד שחקני ליגה קבועים. השכרת נעליים כלולה בכל מחיר, והאוכל והשתייה מגיעים ישר למסלול.', // [HEBREW REVIEW]
    en: 'Our ten modern lanes have electronic scoring, comfortable lane seating and balls for every age and skill level, from first-timers to league regulars. Shoe rental is included in every price, and food and drinks come straight to your lane.',
  },
  offers: [
    {
      id: 'power-play',
      title: { he: '3 שעות Power Play!', en: '3-Hour Power Play!' },
      price: '₪80',
      unit: { he: 'לאדם', en: 'per person' },
      schedule: { he: 'ראשון–חמישי, 13:00–16:00', en: 'Sunday to Thursday, 1:00–4:00 PM' },
      description: {
        he: 'באולינג ללא הגבלה. מושלם לגמלאים, הורים עם קטנטנים, סטודנטים וכל מי שעובד מהבית. (לא תקף בקיץ או בחופשות בית הספר.)', // [HEBREW REVIEW]
        en: 'Unlimited bowling for ₪80 per person. Perfect for retirees, parents with little ones, students and anyone who works from home. (Not available during summer or school holidays.)',
      },
    },
    {
      id: 'league',
      title: { he: 'ליגת באולינג', en: 'Bowling League' },
      price: '₪500',
      unit: { he: 'לחודש', en: 'a month' },
      schedule: { he: 'שני ורביעי, 19:00–22:00', en: 'Mondays and Wednesdays, 7:00–10:00 PM' },
      description: {
        he: 'באולינג ליגה ללא הגבלה למפגשים השבועיים.', // [HEBREW REVIEW]
        en: 'Unlimited league bowling for ₪500 a month.',
      },
    },
    {
      id: 'erev-shabbat',
      title: { he: 'באולינג ערב שבת!', en: 'Erev Shabbat Bowling!' },
      price: '₪250',
      unit: { he: 'למשפחה (4)', en: 'family of four' },
      schedule: { he: 'שישי בקיץ', en: 'Summer Fridays' },
      description: {
        he: 'משפחה של ארבעה מקבלת משחק באולינג אחד, שני המבורגרים ושתי נקניקיות ב-₪250.', // [HEBREW REVIEW]
        en: 'Summer Fridays: a family of four gets one game of bowling, two hamburgers and two hot dogs for ₪250.',
      },
    },
    {
      id: 'punch-card',
      title: { he: 'כרטיסיית 10+1', en: 'Punch card' },
      price: '10+1',
      unit: { he: 'המשחק ה-11 חינם', en: '11th game free' },
      schedule: { he: 'בכל שעות הפעילות', en: 'Any open session' },
      description: {
        he: 'שחקו 10 משחקים והמשחק ה-11 עלינו.', // [HEBREW REVIEW]
        en: 'Bowl 10 games, the 11th is free.',
      },
    },
  ],
};

export const VR_DATA = {
  headline: { he: 'זירת VR', en: 'VR Arena' },
  tagline: { he: 'נכנסים לתוך המשחק, יחד.', en: 'Step inside the game, together.' },
  // STRICT VR CONTENT RULE: Focus strictly on shared virtual worlds, missions, and modes.
  // Never mention players standing beside each other or playing in the same physical room.
  // Never claim GO.Land is the only VR arena in the Golan or Upper Galilee.
  body: {
    he: 'זירת ה-VR שלנו לעד 6 שחקנים מכניסה אתכם ואת החברים לעולמות וירטואליים סוחפים למשימות שיתופיות, קרבות ראש בראש והרפתקאות קבוצתיות. חברתי כמו באולינג וקולנועי כמו שובר קופות.', // [HEBREW REVIEW]
    en: "Our 6-player VR arena brings you and your friends into immersive virtual worlds for cooperative missions, head-to-head battles and team adventures. It's as social as bowling and as cinematic as a blockbuster.",
  },
  modes: [
    {
      title: { he: 'משימות שיתופיות', en: 'Cooperative Missions' },
      desc: { he: 'פותרים חידות ומגנים יחד על היעד בתוך עולם הרפתקאות משותף.', en: 'Solve puzzles and hold the line together across shared virtual landscapes.' },
    },
    {
      title: { he: 'קרבות ראש בראש', en: 'Head-to-Head Battles' },
      desc: { he: 'מתמודדים בסבבים מהירים עם ניקוד חי ודינמיקה קבוצתית.', en: 'Fast rounds with live scoring and friendly rivalry.' },
    },
    {
      title: { he: 'הרפתקאות קבוצתיות', en: 'Team Adventures' },
      desc: { he: 'חוויות סיפוריות שנבנות לעבודה משותפת של עד 6 שחקנים.', en: 'Cinematic story quests designed for teams of up to 6 players.' },
    },
  ],
  specs: [
    { label: { he: 'משך משחק', en: 'Game length' }, value: { he: '15 דקות', en: '15 minutes' } },
    { label: { he: 'כמות שחקנים', en: 'Players' }, value: { he: 'עד 6 בו-זמנית', en: 'Up to 6 at a time' } },
    { label: { he: 'גילאים', en: 'Ages' }, value: { he: '8 עד 99', en: 'Min 8 · Max 99' } },
    { label: { he: 'מחיר', en: 'Price' }, value: { he: '₪45 למשחק · ₪110 ל-3', en: '₪45 single · ₪110 for 3' } },
  ],
  ctas: {
    book: { he: 'הזמינו סשן VR', en: 'Book a session' },
    addToParty: { he: 'הוסיפו VR למסיבה', en: 'Add VR to a party' },
  },
};

export const LASER_TAG_DATA = {
  headline: { he: 'לייזר טאג', en: 'Laser Tag' },
  tagline: { he: 'מתארגנים. מתאחדים. מדליקים את הזירה.', en: 'Suit up. Team up. Light it up.' },
  body: {
    he: 'זירת הלייזר טאג המעוצבת שלנו כוללת אפודים מקצועיים, פייזרים וניקוד אלקטרוני. זו הפעילות הטובה ביותר לימי הולדת לגילאי 8 עד 14, אהובה על בני נוער וצעירים, ומגבשת למשרדים וליחידות צה״ל. לא צריך יותר לנסוע שעה כדי לשחק.', // [HEBREW REVIEW]
    en: "Our themed laser tag arena has professional vests, phasers and electronic scoring. It's the best birthday activity there is for ages 8 to 14, a favorite with teens and young adults, and a team-builder for offices and IDF units. No more driving an hour to play.",
  },
  subnote: {
    he: 'שני מפלסים, מחסות אמיתיים, והרבה דרכים לשחק.', // [HEBREW REVIEW]
    en: 'Two levels, real cover, many ways to play.',
  },
  gameModesIntro: {
    he: 'מעל 17 מצבי משחק, כולל:', // [HEBREW REVIEW]
    en: 'Over 17 game modes including:',
  },
  gameModes: [
    { he: 'חיסול יחידני', en: 'Solo elimination' },
    { he: 'קבוצות', en: 'Teams' },
    { he: 'כיבוש הדגל', en: 'Capture the flag' },
    { he: 'זומבים', en: 'Zombies' },
    { he: 'ערפדים', en: 'Vampires' },
    { he: 'מפקדים', en: 'Commanders' },
    { he: 'ועוד רבים!', en: 'And many more!' },
  ],
  specs: [
    { label: { he: 'משך משחק', en: 'Game length' }, value: { he: '30 דקות', en: '30 minutes' } },
    { label: { he: 'שחקנים', en: 'Players' }, value: { he: 'עד 24 שחקנים', en: 'Up to 24 players' } },
    { label: { he: 'גילאים', en: 'Ages' }, value: { he: '6 עד 99', en: 'Min 6 · Max 99' } },
    { label: { he: 'גובה מינימלי', en: 'Min height' }, value: { he: '120 ס״מ', en: '120 cm' } },
  ],
  ctas: {
    book: { he: 'הזמינו משחק', en: 'Book a game' },
    addToParty: { he: 'הוסיפו לייזר טאג למסיבה', en: 'Add laser tag to a party' },
    tournaments: { he: 'שאלו על טורנירים וליגות', en: 'Ask about tournaments and leagues' },
  },
};

export interface PartyPackage {
  id: 'birthday' | 'barmitzvah';
  name: BiText;
  duration: BiText;
  capacity: BiText;
  homeSummary: BiText;
  basePrice: number;
  laserTagAddon: number;
  includes: BiText[];
  maxChildren: number;
}

export const PARTIES_DATA = {
  headline: { he: 'מסיבות', en: 'Parties' },
  tagline: { he: 'המסיבה שידברו עליה כל השנה.', en: "The party they'll talk about all year." },
  body: {
    he: 'אנחנו דואגים לבאולינג, למשחקים, לאוכל, לשתייה ולקישוטים, באזור המסיבות השמור שלכם. אתם מביאים את עוגת יום ההולדת, מגיעים וחוגגים.', // [HEBREW REVIEW]
    en: 'We handle the bowling, the games, the food, the drinks and the decorations, in your own reserved party area. You bring the birthday cake, show up, and celebrate.',
  },
  extraNote: {
    he: 'אפשר להוסיף ילדים נוספים, עוד אוכל, זמן נוסף ומשחקי VR או לייזר טאג נוספים. הצטרפו למועדון ימי ההולדת לברכה בחודש יום ההולדת, הטבה וגישה מוקדמת לתאריכים המבוקשים.', // [HEBREW REVIEW]
    en: 'Extra children, more food, extra time and more VR or laser tag can all be added. Join the Birthday Club for a birthday-month greeting, an offer, and early access to the busiest party dates.',
  },
  packages: [
    {
      id: 'birthday',
      name: { he: 'מסיבת יום הולדת', en: 'Birthday Party' },
      duration: { he: 'שעתיים', en: '2 hours' },
      capacity: { he: 'עד 20 ילדים', en: 'up to 20 children' },
      homeSummary: {
        he: 'מסיבת יום הולדת – שעתיים, עד 20 ילדים.',
        en: 'Birthday Party – 2 hours, up to 20 children.',
      },
      basePrice: 2000,
      laserTagAddon: 700,
      maxChildren: 20,
      includes: [
        { he: 'שעת באולינג אחת', en: '1 hour of bowling' },
        { he: 'משחק VR אחד לכל ילד', en: 'One VR game per child' },
        { he: 'נקניקייה וצ׳יפס לכל ילד', en: 'A hot dog and fries for each child' },
        { he: 'שתייה וקישוטים', en: 'Drinks and decorations' },
      ],
    },
    {
      id: 'barmitzvah',
      name: { he: 'מסיבת בר/בת מצווה', en: 'Bar Mitzvah Party' },
      duration: { he: '5 שעות', en: '5 hours' },
      capacity: { he: 'עד 50 ילדים', en: 'up to 50 children' },
      homeSummary: {
        he: 'מסיבת בר מצווה – 5 שעות, עד 50 ילדים.',
        en: 'Bar Mitzvah Party – 5 hours, up to 50 children.',
      },
      basePrice: 6000,
      laserTagAddon: 1750,
      maxChildren: 50,
      includes: [
        { he: 'שעתיים באולינג', en: '2 hours of bowling' },
        { he: 'משחק VR אחד לכל ילד', en: 'One VR game per child' },
        { he: 'המבורגר וצ׳יפס לכל ילד', en: 'A hamburger and fries for each child' },
        { he: 'שתייה וקישוטים', en: 'Drinks and decorations' },
      ],
    },
  ] as PartyPackage[],
};

export const GROUPS_DATA = {
  headline: { he: 'קבוצות ואירועים', en: 'Groups & Events' },
  tagline: { he: 'תנו לאנשים שלכם על מה לדבר.', en: 'Get your people talking.' },
  intro: {
    he: 'באולינג ולייזר טאג הם פעילויות הגיבוש הכי קלות שיש: כולם יכולים לשחק, וכולם מסיימים עם חיוך.', // [HEBREW REVIEW]
    en: 'Bowling and laser tag are the easiest team-builders there are: everyone can play, and everyone ends up laughing.',
  },
  corporate: {
    title: { he: 'אירוע חברה', en: 'Corporate Event' },
    meta: { he: 'שעתיים · עד 10 מבוגרים', en: '2 hours, up to 10 adults' },
    basePrice: 1300,
    vrAddon: 375,
    description: {
      he: 'שעת באולינג, משחק לייזר טאג לכל משתתף, המבורגר ושתי כוסות שתייה גדולות לכל אחד. מחיר פתיחה ₪1,300. תוספת משחק VR לקבוצה: +₪375.', // [HEBREW REVIEW]
      en: '1 hour of bowling, a laser tag game per person, a hamburger and two large sodas each. ₪1,300 opening price. Add a VR game for the group: +₪375.',
    },
    scaleNote: {
      he: 'קבוצות גדולות יותר יכולות לשלב חבילות, לתכנן אירוע מותאם או לסגור את כל המקום.', // [HEBREW REVIEW]
      en: 'Larger groups can combine packages, book a custom event, or book the whole venue.',
    },
  },
  communityNote: {
    he: 'אנחנו מארחים גם בתי ספר, תנועות נוער, אירועי סוף שנה וארגונים מכל סוג. ספרו לנו על הקבוצה שלכם ונבנה סביבכם את אחר הצהריים.', // [HEBREW REVIEW]
    en: "We also host schools, youth movements, end-of-year events and organizations of every kind. Tell us about your group and we'll build the afternoon around it.",
  },
  sponsorsNote: {
    he: 'לעסקים מקומיים: תנו חסות לערב Wine & Bowl או Beer & Bowl או לטורניר חודשי, או פרסמו על מסכי הניקוד, לוחות התפריט ושלטי הלובי שלנו. צרו קשר לאפשרויות.', // [HEBREW REVIEW]
    en: 'For local businesses: sponsor a Wine & Bowl or Beer & Bowl night or a monthly tournament, or advertise on our scoring screens, menu boards and lobby signs. Contact us for options.',
  },
};

export const SOLDIERS_DATA = {
  headline: { he: 'חיילים וצה״ל', en: 'Soldiers & IDF' },
  tagline: { he: 'ערב החופשה שלכם מסודר.', en: 'Your evening off, sorted.' },
  discountCallout: {
    he: '30% הנחה לחיילים בהצגת חוגר תקף.', // [HEBREW REVIEW]
    en: 'Soldiers get 30% off with valid IDF ID.',
  },
  body: {
    he: 'משרתים בגולן? בואו לשחק באולינג, לייזר טאג או VR, ותאכלו המבורגר עם החברים.', // [HEBREW REVIEW]
    en: 'Serving in the Golan? Come bowl, play laser tag or VR, and grab a burger with your friends.',
  },
  units: {
    he: 'ימי יחידה וגיבושים: הביאו 20 עד 50 חיילים ללייזר טאג, באולינג, VR ואוכל.', // [HEBREW REVIEW]
    en: 'Unit outings and gibushim: bring 20 to 50 soldiers for laser tag, bowling, VR and food.',
  },
};

export const CAMPS_DATA = {
  headline: { he: 'קייטנות', en: 'Camps' },
  tagline: { he: 'הבקרים של החופשות מסודרים.', en: 'Holiday mornings, handled.' },
  body: {
    he: 'קייטנות באולינג וגיימינג, ראשון עד חמישי, 09:00 עד 12:00, במהלך חופשת הקיץ (7 שבועות), חנוכה והשבוע שלפני פסח. הילדים מקבלים הדרכת באולינג, זמן בזירת VR וחטיפים, בקבוצות לפי שכבות גיל.', // [HEBREW REVIEW]
    en: 'Bowling and gaming camps, Sunday to Thursday, 9:00 AM to 12:00 PM, during summer vacation (7 weeks), Chanukah and the week before Pesach. Kids get bowling instruction, VR arena time and snacks, in groups by grade.',
  },
  grades: ['3–4', '5–6', '7–8', '9–10'],
  minPerGroup: { he: 'מינימום 5 ילדים בקבוצה', en: 'Minimum 5 children per group' },
  price: '₪400',
  priceUnit: { he: 'לילד לשבוע', en: 'per child per week' },
};

export const FOOD_DATA = {
  headline: { he: 'אוכל ובר', en: 'Food & Bar' },
  tagline: { he: 'אוכל כשר שנעשה כדי לחלוק.', en: 'Kosher food made for sharing.' },
  body: {
    he: 'המטבח הבשרי הגלאט כשר שלנו (בהשגחת מועצה דתית גולן) מגיש את האוכל שבאמת מתחשק בבילוי — בפינת האוכל או ישר למסלול. המבוגרים יכולים ליהנות מבירה ויין בבר.', // [HEBREW REVIEW]
    en: 'Our Glatt kosher meat kitchen (certified by Moatza Datit Golan) serves the food you actually want on a night out, in our dining area or delivered right to your lane. Adults can enjoy beer and wine at the bar.',
  },
  kosherNote: { he: 'המטבח גלאט כשר (מועצה דתית גולן).', en: 'The kitchen is Glatt kosher.' },
  mains: [
    { item: { he: 'נקניקייה עם צ׳יפס או טבעות בצל', en: 'Hot dog with fries or onion rings' }, price: '₪35' },
    { item: { he: 'המבורגר, 200 גרם', en: 'Hamburger, 200g' }, price: '₪55' },
    { item: { he: 'המבורגר עם צ׳יפס או טבעות בצל', en: 'Hamburger with fries or onion rings' }, price: '₪60' },
    { item: { he: 'שניצלונים עם צ׳יפס או טבעות בצל', en: 'Shnitzelonim with fries or onion rings' }, price: '₪45' },
  ],
  sides: [
    { item: { he: 'צ׳יפס או טבעות בצל', en: 'French fries or onion rings' }, price: '₪15' },
    { item: { he: 'פופקורן', en: 'Popcorn' }, price: '₪10' },
    { item: { he: 'שייקים', en: 'Smoothies' }, price: '₪30' },
    { item: { he: 'ברד', en: 'Icees' }, price: '₪10' },
    { item: { he: 'שתייה קלה', en: 'Soft drinks' }, price: '₪7–15' },
    { item: { he: 'בירה ויין', en: 'Beer and wine' }, price: '₪28–33' },
  ],
};

export const PRICES_HOURS_DATA = {
  headline: { he: 'מחירים ושעות', en: 'Prices & Hours' },
  prices: [
    {
      activity: { he: 'באולינג, משחק לאדם (כולל נעליים)', en: 'Bowling, per game per person (shoes included)' },
      price: { he: '₪40 שיא / ₪35 שפל', en: '₪40 peak / ₪35 off-peak' },
    },
    {
      activity: { he: '3 שעות Power Play! (א׳–ה׳ 13:00–16:00)', en: '3-Hour Power Play! (Sun–Thu 1:00–4:00 PM)' },
      price: { he: '₪80 לאדם', en: '₪80 per person' },
    },
    {
      activity: { he: 'זירת VR, משחק אחד (15 דקות)', en: 'VR Arena, one 15-minute game' },
      price: { he: '₪45 לאדם', en: '₪45 per person' },
    },
    {
      activity: { he: 'זירת VR, 3 משחקים', en: 'VR Arena, 3 games' },
      price: { he: '₪110 לאדם', en: '₪110 per person' },
    },
    {
      activity: { he: 'לייזר טאג, משחק אחד (30 דקות)', en: 'Laser Tag, one 30-minute game' },
      price: { he: '₪45 לאדם', en: '₪45 per person' },
    },
    {
      activity: { he: 'לייזר טאג, 3 משחקים', en: 'Laser Tag, 3 games' },
      price: { he: '₪110 לאדם', en: '₪110 per person' },
    },
  ],
  peakDef: {
    he: 'שעות שיא: ראשון עד חמישי מ-16:00 ועד הסגירה, ימי שישי בבוקר בקיץ, ומוצאי שבת בחורף. שעות שפל: ראשון עד חמישי, 13:00 עד 16:00.', // [HEBREW REVIEW]
    en: 'Peak hours: Sunday to Thursday from 4:00 PM to close, summer Friday mornings, and winter Saturday nights. Off-peak: Sunday to Thursday, 1:00 to 4:00 PM.',
  },
  hours: [
    { day: { he: 'ראשון עד רביעי', en: 'Sunday to Wednesday' }, hours: { he: '13:00 עד 23:00', en: '1:00 PM to 11:00 PM' } },
    { day: { he: 'חמישי', en: 'Thursday' }, hours: { he: '13:00 עד 01:00', en: '1:00 PM to 1:00 AM' } },
    {
      day: { he: 'שישי', en: 'Friday' },
      hours: { he: 'קיץ: 10:00–14:00 | חורף: סגור', en: 'Summer: 10:00 AM to 2:00 PM | Winter: closed' },
    },
    {
      day: { he: 'שבת', en: 'Saturday' },
      hours: { he: 'קיץ: סגור | חורף: שעתיים אחרי שקיעה עד 01:00', en: 'Summer: closed | Winter: from 2 hours after sunset to 1:00 AM' },
    },
  ],
  shabbatNote: {
    he: 'אנו סגורים בשבתות ובחגים.', // [HEBREW REVIEW]
    en: 'We are closed on Shabbat and the chagim.',
  },
};

export const ABOUT_DATA = {
  headline: { he: 'עלינו', en: 'About Us' },
  tagline: { he: 'נבנה על ידי שכנים, בשביל שכנים.', en: 'Built by neighbors, for neighbors.' },
  paragraphs: [
    {
      he: 'GO.Land הוקם על ידי אלן וחנה פרזין, תושבי גולן ותיקים שרצו מקום קרוב לבית שבו המשפחה שלהם ושלכם יוכלו להיפגש. כל בחירה שאנחנו עושים מתחילה בשאלה אחת: האם היינו מביאים לכאן את הילדים שלנו?', // [HEBREW REVIEW]
      en: 'GO.Land was founded by Alan and Chana Frazin, longtime Golan residents who wanted somewhere close to home where their own family, and yours, could get together. Every choice we make starts with one question: would we bring our own kids here?',
    },
    {
      he: 'אנחנו מעסיקים מקומיים, קונים מקומית, שומרים על מטבח גלאט כשר ושעות שומרות שבת, ותורמים 10% מתזרים המזומנים החיובי שלנו לצדקה. אנחנו בונים בשביל התושבים, לא בשביל תיירות חולפת.', // [HEBREW REVIEW]
      en: 'We hire locally, buy locally, keep a Glatt kosher kitchen and Shabbat-observant hours, and give 10% of our positive cash flow to charity. We are building for the residents, not for transient tourism.',
    },
  ],
};

export const ACCESSIBILITY_DATA = {
  headline: { he: 'הצהרת נגישות', en: 'Accessibility Statement' },
  body: {
    he: 'GO.Land מחויבת לאפשר גישה שוויונית ומכבדת לכל משפחות הגולן. אתר זה תומך בניווט מקלדת, ניגודיות ברורה, כיוון קריאה מלא בעברית (RTL) ובאנגלית (LTR), וכיבוד העדפת הפחתת תנועה במערכת. לפניות בנושא נגישות ולקבלת התאמות:', // [HEBREW REVIEW]
    en: 'GO.Land is committed to welcoming every family in the Golan with comfortable, accessible spaces and digital access. This website supports keyboard navigation, clear contrast, full Hebrew RTL and English LTR layouts, and prefers-reduced-motion end-states. For accessibility inquiries or accommodations:',
  },
  coordinatorLabel: { he: 'רכז נגישות', en: 'Accessibility Coordinator' },
  coordinatorValue: SITE_META.accessibilityCoordinatorPlaceholder,
};

export const BIRTHDAY_MONTHS: Array<{ value: string; label: BiText }> = [
  { value: 'jan', label: { he: 'ינואר', en: 'January' } },
  { value: 'feb', label: { he: 'פברואר', en: 'February' } },
  { value: 'mar', label: { he: 'מרץ', en: 'March' } },
  { value: 'apr', label: { he: 'אפריל', en: 'April' } },
  { value: 'may', label: { he: 'מאי', en: 'May' } },
  { value: 'jun', label: { he: 'יוני', en: 'June' } },
  { value: 'jul', label: { he: 'יולי', en: 'July' } },
  { value: 'aug', label: { he: 'אוגוסט', en: 'August' } },
  { value: 'sep', label: { he: 'ספטמבר', en: 'September' } },
  { value: 'oct', label: { he: 'אוקטובר', en: 'October' } },
  { value: 'nov', label: { he: 'נובמבר', en: 'November' } },
  { value: 'dec', label: { he: 'דצמבר', en: 'December' } },
];
