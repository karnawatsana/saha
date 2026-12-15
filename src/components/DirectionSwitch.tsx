import React from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { T } from '@/design/T';
import { Tap } from '@/design/primitives';
import { color, layout } from '@/design/tokens';
import { useStore } from '@/domain/store';
import type { TodayDirection } from '@/domain/types';

const names: Record<TodayDirection, string> = { A: 'The Domestic Journal', B: 'The Daily Agenda', C: 'The Sculptural Home' };

/** DEV ONLY — temporary switch between the three Today explorations. */
export function DirectionSwitch() {
  const { state, dispatch } = useStore();
  const inset = useSafeAreaInsets();
  return (
    <View
      pointerEvents="box-none"
      style={{ position: 'absolute', left: 0, right: 0, bottom: layout.tabBar + inset.bottom + 10, alignItems: 'center', zIndex: 20 }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: color.ink, borderRadius: 24, paddingLeft: 14, paddingRight: 4, height: 44, gap: 4 }} accessibilityLabel="Development only: switch Today direction">
        <T v="micro" c={color.lichen} style={{ letterSpacing: 1 }}>DEV</T>
        <T v="meta" c={color.chalk} style={{ width: 128, marginLeft: 6 }} numberOfLines={1}>{names[state.direction]}</T>
        {(['A', 'B', 'C'] as TodayDirection[]).map((d) => {
          const on = state.direction === d;
          return (
            <Tap
              key={d}
              onPress={() => dispatch({ type: 'direction', d })}
              accessibilityLabel={`Direction ${d}, ${names[d]}`}
              accessibilityState={{ selected: on }}
              style={{ width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? color.chalk : 'transparent' }}
            >
              <T v="ops" medium c={on ? color.ink : color.chalk}>{d}</T>
            </Tap>
          );
        })}
      </View>
    </View>
  );
}
