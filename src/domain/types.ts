import type { Lang } from '@/i18n';

export type PersonKind = 'family' | 'staff' | 'vendor';
export type DayCell = 'present' | 'absent' | 'leave' | 'off';

export interface Person {
  id: string;
  name: string;
  /** shown role, e.g. "Cook" */
  role: string;
  /** short activity noun used in lists, e.g. "Cooking" */
  duty?: string;
  kind: PersonKind;
  admin?: boolean;
  /** free text, e.g. "March 2022" */
  since?: string;
  phone?: string;
  language?: string;
  /** working pattern; days 0 = Monday … 6 = Sunday; minutes after midnight */
  schedule?: { days: number[]; start: number; end: number };
  pay?: { monthly: number; paidOn: string; advance: number; note?: string };
  /** seven most recent days, oldest → newest (yesterday last) */
  history?: DayCell[];
  invited?: boolean;
}

export type Presence =
  | { state: 'here'; at: number }
  | { state: 'expected'; at: number }
  | { state: 'onDuty'; at?: number }
  | { state: 'leave'; until: string }
  | { state: 'none' };

export interface LeaveRequest {
  id: string;
  personId: string;
  /** "Friday 18 December" */
  dateLabel: string;
  short: string;
  reason: string;
  requestedAt: string;
  status: 'pending' | 'approved' | 'declined';
}

export type MealSlot = 'breakfast' | 'lunch' | 'snacks' | 'dinner';
export type MealDay = 'today' | 'tomorrow';
export interface Meal {
  dishes: string[];
  servings: number;
  status: 'draft' | 'shared';
  sharedWith?: string;
  sharedAt?: number;
}
export type MealKey = `${MealDay}:${MealSlot}`;

export interface HouseEvent {
  id: string;
  at: number;
  title: string;
  who: string;
  whoId?: string;
  note: string; // "Accepted", "OTP needed"
  kind: 'trip' | 'delivery';
  otp?: boolean;
}

export interface Household {
  name: string;
  city: string;
}

export type TodayDirection = 'A' | 'B' | 'C';

export interface AppState {
  onboarded: boolean;
  lang: Lang;
  direction: TodayDirection;
  household: Household;
  people: Person[];
  presence: Record<string, Presence>;
  leave: LeaveRequest[];
  meals: Partial<Record<MealKey, Meal>>;
  events: HouseEvent[];
}
