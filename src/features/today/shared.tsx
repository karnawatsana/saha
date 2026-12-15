import React from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { Bell, ChevronDown } from 'lucide-react-native';
import { T } from '@/design/T';
import { Initial, Rule, Tap } from '@/design/primitives';
import { Wordmark } from '@/design/Wordmark';
import { color } from '@/design/tokens';
import { useStore } from '@/domain/store';
import { useUI } from '@/components/ui';
import { DEMO } from '@/domain/seed';
import { fmtTime } from '@/domain/format';
import { dishLines, meal, pendingLeave, personById, presenceOf, staff, summarySentence, upcoming } from '@/domain/selectors';

export function useToday() {
  const { state: s, dispatch } = useStore();
  const ui = useUI();
  const pending = pendingLeave(s);
  const first = pending[0];
  const firstWho = first ? personById(s, first.personId) : undefined;
  const lunch = meal(s, 'today', 'lunch');
  const tomorrowPlanned = (['breakfast', 'lunch', 'snacks', 'dinner'] as const).filter((k) => !!meal(s, 'tomorrow', k)?.dishes.length).length;
  return {
    s,
    summary: summarySentence(s),
    pending,
    leaveLine: first && firstWho ? `${firstWho.name} has requested ${first.dateLabel.split(' ')[0]} off.` : null,
    review: () => first && ui.openSheet({ type: 'leave', id: first.id }),
    team: staff(s).map((p) => ({ p, pr: presenceOf(s, p.id) })),
    lunch,
    lunchLines: dishLines(lunch),
    events: upcoming(s),
    tomorrowPlanned,
    planTomorrow: () => router.push({ pathname: '/meal', params: { day: 'tomorrow' } }),
    editLunch: () => router.push({ pathname: '/meal', params: { day: 'today', slot: 'lunch' } }),
    shareLunch: () => {
      if (!lunch) return;
      dispatch({ type: 'meal', day: 'today', slot: 'lunch', meal: { ...lunch, status: 'shared', sharedWith: 'Kavita', sharedAt: DEMO.now } });
      ui.showToast('Lunch menu shared with Kavita.');
    },
    arrive: (id: string, name: string) => {
      dispatch({ type: 'arrive', id });
      ui.showToast(`${name} marked as here at ${fmtTime(DEMO.now)}.`);
    },
    openPerson: (id: string) => router.push({ pathname: '/person/[id]', params: { id } }),
    ui,
  };
}

/** Compact editorial masthead: wordmark, then a date line with household switcher. */
export function Masthead({ compact }: { compact?: boolean }) {
  const { state: s } = useStore();
  const ui = useUI();
  const pend = pendingLeave(s).length;
  return (
    <View>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 44 }}>
        <Wordmark size={compact ? 26 : 30} />
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Tap
            onPress={() => router.navigate('/inbox')}
            accessibilityLabel={pend ? `Notifications, ${pend} waiting` : 'Notifications'}
            style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}
          >
            <Bell size={21} color={color.ink} strokeWidth={1.5} />
            {pend ? <View style={{ position: 'absolute', top: 11, right: 11, width: 7, height: 7, borderRadius: 4, backgroundColor: color.vermilion }} /> : null}
          </Tap>
          <Tap onPress={() => router.navigate('/more')} accessibilityLabel="Account" style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
            <Initial name="Sana" size={30} tone="outline" />
          </Tap>
        </View>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 32 }}>
        <Tap
          onPress={() => ui.openSheet({ type: 'household' })}
          accessibilityLabel={`${s.household.name}, switch household`}
          style={{ flexDirection: 'row', alignItems: 'center', gap: 4, minHeight: 32 }}
          hitSlop={{ top: 8, bottom: 8, right: 12 }}
        >
          <T v="meta" medium c={color.ink}>{s.household.name}</T>
          <ChevronDown size={14} color={color.ink} strokeWidth={1.75} />
        </Tap>
        <T v="meta" c={color.secondary}>{DEMO.todayLabel}</T>
      </View>
      <Rule style={{ marginTop: 2 }} />
    </View>
  );
}

/** Highlights staff names inside the factual summary line. */
export function SummaryText({ text, names, size = 16, c = color.secondary }: { text: string; names: string[]; size?: number; c?: string }) {
  const re = new RegExp(`(${names.join('|')})`, 'g');
  const parts = names.length ? text.split(re) : [text];
  return (
    <T v="body" size={size} line={size * 1.45} c={c}>
      {parts.map((part, i) => (names.includes(part) ? <T key={i} v="body" size={size} line={size * 1.45} medium c={color.ink}>{part}</T> : part))}
    </T>
  );
}
