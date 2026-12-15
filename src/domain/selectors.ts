import type { AppState, HouseEvent, LeaveRequest, Meal, MealDay, MealSlot, Person, Presence } from './types';
import { DEMO } from './seed';
import { fmtTime, join } from './format';

export const personById = (s: AppState, id: string) => s.people.find((p) => p.id === id);
export const staff = (s: AppState) => s.people.filter((p) => p.kind === 'staff');
export const family = (s: AppState) => s.people.filter((p) => p.kind === 'family');
export const presenceOf = (s: AppState, id: string): Presence => s.presence[id] ?? { state: 'none' };
export const meal = (s: AppState, day: MealDay, slot: MealSlot): Meal | undefined => s.meals[`${day}:${slot}`];
export const pendingLeave = (s: AppState): LeaveRequest[] =>
  s.leave.filter((l) => l.status === 'pending' && personById(s, l.personId));
export const approvedLeave = (s: AppState, personId: string) =>
  s.leave.find((l) => l.personId === personId && l.status === 'approved');

/** "Here since 8:05 am" / "Expected at 10:30 am" / "On duty" / "On approved leave" */
export function presenceLine(p: Presence): string {
  switch (p.state) {
    case 'here': return `Here since ${fmtTime(p.at)}`;
    case 'expected': return `Expected at ${fmtTime(p.at)}`;
    case 'onDuty': return 'On duty';
    case 'leave': return `On approved leave until ${p.until.split(' ')[0]}`;
    default: return 'Not scheduled today';
  }
}
export const presenceWord = (p: Presence) =>
  ({ here: 'Here', expected: 'Expected', onDuty: 'On duty', leave: 'On leave', none: '—' }[p.state]);

export const lunchPlanned = (s: AppState) => !!meal(s, 'today', 'lunch')?.dishes.length;

/** The factual one-line summary: "Sunita is here, lunch is planned and Ramesh is on duty." */
export function summarySentence(s: AppState): { text: string; names: string[] } {
  const parts: string[] = [];
  const names: string[] = [];
  const here = staff(s).filter((p) => presenceOf(s, p.id).state === 'here').map((p) => p.name);
  if (here.length) { parts.push(`${join(here)} ${here.length > 1 ? 'are' : 'is'} here`); names.push(...here); }
  parts.push(lunchPlanned(s) ? 'lunch is planned' : 'lunch is not planned yet');
  const duty = staff(s).filter((p) => presenceOf(s, p.id).state === 'onDuty').map((p) => p.name);
  if (duty.length) { parts.push(`${join(duty)} ${duty.length > 1 ? 'are' : 'is'} on duty`); names.push(...duty); }
  const text = join(parts);
  return { text: text.charAt(0).toUpperCase() + text.slice(1) + '.', names };
}

/** Next unfinished commitments in chronological order. */
export const upcoming = (s: AppState): HouseEvent[] =>
  [...s.events].filter((e) => e.at >= DEMO.now).sort((a, b) => a.at - b.at);

export function dishLines(m?: Meal): [string, string] {
  if (!m || !m.dishes.length) return ['Not planned', ''];
  const d = m.dishes.map((x) => x.replace(/^Cucumber raita$/i, 'Raita')).map((x, i) => (i === 0 ? x : x.charAt(0).toLowerCase() + x.slice(1)));
  const cut = Math.ceil(d.length / 2);
  const a = d.slice(0, cut).join(', ') + (d.length > cut ? ',' : '.');
  let b = d.length > cut ? (d.slice(cut).length > 1 ? d.slice(cut, -1).join(', ') + ' & ' + d[d.length - 1] : d[d.length - 1]) + '.' : '';
  return [a, b];
}
export const people4 = (people: Person[]) => people;
