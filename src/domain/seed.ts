import type { AppState, MealSlot, Person } from './types';

/** All data in Saha's first iteration is fictional demo content. */
export const DEMO = {
  /** 9:41 am — the demo clock is fixed so the household state stays consistent. */
  now: 9 * 60 + 41,
  todayLabel: 'Tuesday 15 December',
  todayShort: 'Tue 15 Dec',
  tomorrowLabel: 'Wednesday 16 December',
  tomorrowShort: 'Wed 16 Dec',
  weekdayIndex: 1, // Tuesday, Monday = 0
};

export const people: Person[] = [
  { id: 'sana', name: 'Sana', role: 'Household administrator', kind: 'family', admin: true, language: 'English' },
  { id: 'arjun', name: 'Arjun', role: 'Family', kind: 'family', language: 'English' },
  { id: 'meera', name: 'Meera', role: 'Family', kind: 'family', language: 'English · Marathi' },
  {
    id: 'sunita', name: 'Sunita', role: 'Housekeeper', duty: 'Housekeeping', kind: 'staff',
    since: 'June 2021', phone: '+91 98•••• 4210', language: 'Marathi',
    schedule: { days: [0, 1, 2, 3, 4, 5], start: 8 * 60, end: 12 * 60 + 30 },
    pay: { monthly: 8500, paidOn: '1st of the month', advance: 0, note: 'Diwali bonus paid in November' },
    history: ['present', 'present', 'present', 'present', 'present', 'present', 'off'],
  },
  {
    id: 'kavita', name: 'Kavita', role: 'Cook', duty: 'Cooking', kind: 'staff',
    since: 'March 2022', phone: '+91 97•••• 8832', language: 'Marathi · Hindi',
    schedule: { days: [0, 1, 2, 3, 4, 5], start: 10 * 60 + 30, end: 14 * 60 + 30 },
    pay: { monthly: 9500, paidOn: '1st of the month', advance: 2000, note: 'Advance of ₹2,000 recovered over two months' },
    history: ['present', 'present', 'leave', 'present', 'present', 'present', 'off'],
  },
  {
    id: 'ramesh', name: 'Ramesh', role: 'Driver', duty: 'Driving', kind: 'staff',
    since: 'January 2020', phone: '+91 98•••• 1907', language: 'Hindi · Marathi',
    schedule: { days: [0, 1, 2, 3, 4, 5, 6], start: 8 * 60 + 30, end: 18 * 60 },
    pay: { monthly: 16000, paidOn: '1st of the month', advance: 0, note: 'Fuel and tolls reimbursed weekly' },
    history: ['present', 'present', 'present', 'present', 'present', 'present', 'present'],
  },
  {
    id: 'suresh', name: 'Suresh', role: 'Gardener', duty: 'Gardening', kind: 'staff',
    since: 'August 2023', phone: '+91 99•••• 5561', language: 'Marathi',
    schedule: { days: [1, 3, 5], start: 7 * 60, end: 9 * 60 },
    pay: { monthly: 3500, paidOn: '1st of the month', advance: 0 },
    history: ['off', 'present', 'off', 'leave', 'off', 'leave', 'off'],
  },
];

export const seed: AppState = {
  onboarded: false,
  lang: 'en',
  direction: 'A',
  household: { name: 'Pune home', city: 'Pune' },
  people,
  presence: {
    sunita: { state: 'here', at: 8 * 60 + 5 },
    kavita: { state: 'expected', at: 10 * 60 + 30 },
    ramesh: { state: 'onDuty', at: 8 * 60 + 30 },
    suresh: { state: 'leave', until: 'Thursday 17 December' },
  },
  leave: [
    {
      id: 'lv1', personId: 'kavita', dateLabel: 'Friday 18 December', short: 'Fri 18 Dec',
      reason: 'A cousin’s engagement in Satara.', requestedAt: 'Yesterday, 7:20 pm', status: 'pending',
    },
  ],
  meals: {
    'today:lunch': {
      dishes: ['Dal', 'Jeera rice', 'Bhindi', 'Cucumber raita'], servings: 4, status: 'shared',
      sharedWith: 'Kavita', sharedAt: 8 * 60 + 40,
    },
  },
  events: [
    { id: 'e1', at: 11 * 60 + 30, title: 'Airport pickup', who: 'Ramesh', whoId: 'ramesh', note: 'Accepted', kind: 'trip' },
    { id: 'e2', at: 12 * 60 + 15, title: 'Vegetable order', who: 'Kavita collecting', whoId: 'kavita', note: 'No code needed', kind: 'delivery' },
    { id: 'e3', at: 14 * 60, title: 'Amazon delivery', who: 'Sunita collecting', whoId: 'sunita', note: 'OTP needed', kind: 'delivery', otp: true },
  ],
};

/** The household's private recipe library (starter set). */
export const library: Record<MealSlot, string[]> = {
  breakfast: ['Poha', 'Upma', 'Masala omelette & toast', 'Thalipeeth', 'Idli & sambar', 'Aloo paratha'],
  lunch: ['Dal', 'Jeera rice', 'Bhindi', 'Cucumber raita', 'Chapati', 'Aloo gobi', 'Varan bhaat', 'Matki usal', 'Kadhi'],
  snacks: ['Sabudana vada', 'Masala chai', 'Roasted chana', 'Fruit plate', 'Bhel'],
  dinner: ['Khichdi', 'Palak paneer', 'Chapati', 'Mixed veg', 'Dal tadka', 'Curd rice', 'Pithla bhakri'],
};
export const slotLabel: Record<MealSlot, string> = {
  breakfast: 'Breakfast', lunch: 'Lunch', snacks: 'Snacks', dinner: 'Dinner',
};
export const slotTime: Record<MealSlot, string> = {
  breakfast: '8:00 am', lunch: '1:30 pm', snacks: '5:00 pm', dinner: '8:30 pm',
};
