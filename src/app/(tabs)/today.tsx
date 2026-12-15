import React, { useEffect } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useStore } from '@/domain/store';
import { TodayA } from '@/features/today/TodayA';
import { TodayB } from '@/features/today/TodayB';
import { TodayC } from '@/features/today/TodayC';
import { DirectionSwitch } from '@/components/DirectionSwitch';
import { color } from '@/design/tokens';
import type { TodayDirection } from '@/domain/types';

export default function Today() {
  const { state, dispatch } = useStore();
  const { d } = useLocalSearchParams<{ d?: string }>();
  useEffect(() => {
    const up = (d ?? '').toUpperCase();
    if ((up === 'A' || up === 'B' || up === 'C') && up !== state.direction) dispatch({ type: 'direction', d: up as TodayDirection });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [d]);
  const dir = state.direction;
  return (
    <View style={{ flex: 1, backgroundColor: color.chalk }}>
      {dir === 'A' ? <TodayA /> : dir === 'B' ? <TodayB /> : <TodayC />}
      <DirectionSwitch />
    </View>
  );
}
