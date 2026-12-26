export interface ScheduleStop {
  day: string;
  date: string;
  status: 'open' | 'closed' | 'private';
  location?: string;
  address?: string;
  hours?: string;
  note?: string;
}

export interface MenuItem {
  name: string;
  description: string;
  price?: string;
  tag?: string;
}

export const SITE = {
  name: 'Short Stacks',
  tagline: 'Mini Pancakes, Coffee & More!',
  subTagline: 'Cafe on Wheels • Florissant & Greater St. Louis, MO',
  motto: 'Be kind to all kinds.',
  facebookUrl: 'https://www.facebook.com/p/Short-Stacks-61576503345852/',
  scheduleNote: 'Weekly schedule posted every Monday. Always closed Mon & Tue (available for private events Mon–Fri!).',
  sellOutNote: 'Everything is made fresh to order in our cozy trailer and we sell out of pancakes most days — check our Facebook Stories before heading over for live updates!',
  // Replace with your Formspree / Web3Forms endpoint when ready to go live:
  // e.g. "https://formspree.io/f/your-form-id"
  formEndpoint: '',
};

/**
 * Update this list each Monday — or connect it to a public Google Calendar feed.
 */
export const WEEKLY_SCHEDULE: ScheduleStop[] = [
  {
    day: 'Mon & Tue',
    date: 'Always Closed',
    status: 'closed',
    location: 'Open for Private Events',
    note: 'Available for school, office & private catering bookings!',
  },
  {
    day: 'Wednesday',
    date: 'Pop-Up Event',
    status: 'open',
    location: 'New Halls Ferry Pop-Up',
    address: '15385 New Halls Ferry Rd, Florissant, MO',
    hours: '4:30 PM – 6:30 PM',
  },
  {
    day: 'Thursday',
    date: 'Morning Stop',
    status: 'open',
    location: 'St. Ferdinand Street',
    address: '449 St. Ferdinand St, Florissant, MO',
    hours: '9:00 AM – 12:00 PM',
    note: 'Our regular neighborhood spot!',
  },
  {
    day: 'Friday',
    date: 'Private Event',
    status: 'private',
    location: 'Booked for Private Catering',
    note: 'Want us at your school or office? Inquire below!',
  },
  {
    day: 'Saturday',
    date: 'Weekend Morning',
    status: 'open',
    location: 'St. Ferdinand Street',
    address: '449 St. Ferdinand St, Florissant, MO',
    hours: '9:00 AM – 1:00 PM',
    note: 'Come early — we often sell out!',
  },
  {
    day: 'Sunday',
    date: 'Community Pop-Up',
    status: 'open',
    location: 'St. Francis Street Event',
    address: '923 St. Francis St, Florissant, MO',
    hours: '1:00 PM – 5:00 PM',
  },
];

export const PANCAKE_BEST_SELLERS: MenuItem[] = [
  {
    name: 'Cinnamonroll',
    description: 'Warm cinnamon sugar swirled with our scratch-made cream cheese glaze.',
    price: '$8',
    tag: 'Fan Favorite',
  },
  {
    name: 'Banana Cream Pie',
    description: 'Fresh sliced bananas, homemade custard cream, cookie crumbles & whipped cream.',
    price: '$8',
    tag: 'Best Seller',
  },
  {
    name: 'Berry Delight',
    description: 'Fresh sliced strawberries, sweet glaze drizzle & house whipped cream.',
    price: '$8',
  },
  {
    name: 'Candied Bacon',
    description: 'Sweet-and-savory chopped candied bacon, scratch caramel & powdered sugar.',
    price: '$8',
    tag: 'Sweet & Savory',
  },
];

export const PANCAKE_SEASONAL: MenuItem[] = [
  {
    name: 'Cranberry Glaze & Orange Zest',
    description: 'Bright citrus-kissed cranberry glaze over 10 warm organic mini pancakes.',
    price: '$8',
    tag: 'Seasonal',
  },
  {
    name: 'Cookie Butter',
    description: 'Warm spiced speculoos cookie butter drizzle with crunchy cookie crumbles.',
    price: '$8',
    tag: 'Seasonal',
  },
];

export const COFFEE_AND_DRINKS: MenuItem[] = [
  {
    name: 'Specialty Lattes (Hot or Iced)',
    description: 'Rotating seasonal favorites including Gingerbread, Peppermint Mocha, Eggnog & Chocolate Orange.',
    tag: 'Hot or Iced',
  },
  {
    name: 'Hot Chocolate (12 oz)',
    description: 'Rich, creamy cocoa topped with regular or peppermint scratch whipped cream.',
    price: '$4',
  },
  {
    name: 'Fresh Squeezed Lemonade (20 oz)',
    description: 'Bright, refreshing hand-squeezed lemonade made to order.',
    price: '$5',
  },
  {
    name: "S'mores Fitz Rootbeer (20 oz)",
    description: 'St. Louis favorite Fitz Rootbeer dressed up with toasty s’mores flavor.',
    price: '$6',
    tag: 'STL Local',
  },
  {
    name: 'Craft Club Sodas (20 oz)',
    description: 'Playful sparkling sodas — try Berries & Cream or Captain Crunch!',
    price: '$6',
  },
  {
    name: 'Piña Colada Refresher (20 oz)',
    description: 'Sweet pineapple & coconut refresher, served ice cold.',
    price: '$6',
  },
];
