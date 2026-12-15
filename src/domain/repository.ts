import AsyncStorage from '@react-native-async-storage/async-storage';
import type { AppState } from './types';
import { seed } from './seed';

/**
 * Persistence boundary. The UI only talks to this interface, so the
 * AsyncStorage implementation below can later be swapped for Supabase
 * (auth, Postgres, storage, realtime) without touching any screen.
 */
export interface HouseholdRepository {
  load(): Promise<AppState>;
  save(state: AppState): Promise<void>;
  reset(): Promise<AppState>;
}

const KEY = 'saha.demo.state.v2';

export class LocalHouseholdRepository implements HouseholdRepository {
  async load(): Promise<AppState> {
    try {
      const raw = await AsyncStorage.getItem(KEY);
      if (!raw) return seed;
      return { ...seed, ...(JSON.parse(raw) as Partial<AppState>) };
    } catch {
      return seed;
    }
  }
  async save(state: AppState) {
    try { await AsyncStorage.setItem(KEY, JSON.stringify(state)); } catch { /* demo: ignore */ }
  }
  async reset() {
    try { await AsyncStorage.removeItem(KEY); } catch { /* ignore */ }
    return seed;
  }
}

export const repository: HouseholdRepository = new LocalHouseholdRepository();
