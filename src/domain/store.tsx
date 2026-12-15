import React, { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import type { AppState, LeaveRequest, Meal, MealDay, MealSlot, Person, TodayDirection } from './types';
import { repository } from './repository';
import { seed, DEMO } from './seed';
import type { Lang } from '@/i18n';

type Action =
  | { type: 'hydrate'; state: AppState }
  | { type: 'arrive'; id: string }
  | { type: 'leave'; id: string; status: LeaveRequest['status'] }
  | { type: 'meal'; day: MealDay; slot: MealSlot; meal: Meal | null }
  | { type: 'addPerson'; person: Person }
  | { type: 'onboard'; name: string; city: string; lang: Lang }
  | { type: 'direction'; d: TodayDirection }
  | { type: 'lang'; lang: Lang }
  | { type: 'household'; name: string };

function reducer(s: AppState, a: Action): AppState {
  switch (a.type) {
    case 'hydrate': return a.state;
    case 'arrive':
      return { ...s, presence: { ...s.presence, [a.id]: { state: 'here', at: DEMO.now } } };
    case 'leave':
      return { ...s, leave: s.leave.map((l) => (l.id === a.id ? { ...l, status: a.status } : l)) };
    case 'meal': {
      const meals = { ...s.meals };
      const key = `${a.day}:${a.slot}` as const;
      if (a.meal) meals[key] = a.meal; else delete meals[key];
      return { ...s, meals };
    }
    case 'addPerson':
      return { ...s, people: [...s.people, a.person], presence: { ...s.presence, [a.person.id]: { state: 'none' } } };
    case 'onboard':
      return { ...s, onboarded: true, lang: a.lang, household: { name: a.name.trim() || 'Pune home', city: a.city.trim() || 'Pune' } };
    case 'direction': return { ...s, direction: a.d };
    case 'lang': return { ...s, lang: a.lang };
    case 'household': return { ...s, household: { ...s.household, name: a.name } };
  }
}

interface Store {
  ready: boolean;
  state: AppState;
  dispatch: React.Dispatch<Action>;
  reset: () => Promise<void>;
}
const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, seed);
  const [ready, setReady] = useState(false);
  const hydrated = useRef(false);

  useEffect(() => {
    repository.load().then((s) => {
      dispatch({ type: 'hydrate', state: s });
      hydrated.current = true;
      setReady(true);
    });
  }, []);
  useEffect(() => {
    if (hydrated.current) repository.save(state);
  }, [state]);

  const reset = useCallback(async () => {
    const s = await repository.reset();
    dispatch({ type: 'hydrate', state: s });
  }, []);

  const value = useMemo(() => ({ ready, state, dispatch, reset }), [ready, state, reset]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const v = useContext(Ctx);
  if (!v) throw new Error('StoreProvider missing');
  return v;
}
