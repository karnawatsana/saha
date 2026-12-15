import React, { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { T } from '@/design/T';
import { Button, Eyebrow, Gap, Glyph, Rule, Screen, Tap, TextLink } from '@/design/primitives';
import { color } from '@/design/tokens';
import { useStore } from '@/domain/store';
import { approvedLeave, dishLines, meal } from '@/domain/selectors';
import { DEMO, slotLabel, slotTime } from '@/domain/seed';
import type { MealSlot } from '@/domain/types';

const slots: MealSlot[] = ['breakfast', 'lunch', 'snacks', 'dinner'];

export default function Plan() {
  const { state: s } = useStore();
  const [tab, setTab] = useState<'meals' | 'tasks' | 'routines'>('meals');
  const kavitaOff = !!approvedLeave(s, 'kavita');
  const planned = slots.filter((k) => !!meal(s, 'tomorrow', k)?.dishes.length).length;

  return (
    <Screen>
      <T v="title" accessibilityRole="header" style={{ marginTop: 8 }}>Plan</T>
      <View style={{ flexDirection: 'row', gap: 22, marginTop: 14 }} accessibilityRole="tablist">
        {(['meals', 'tasks', 'routines'] as const).map((k) => {
          const on = tab === k;
          return (
            <Tap key={k} onPress={() => setTab(k)} accessibilityRole="tab" accessibilityState={{ selected: on }} style={{ minHeight: 44, justifyContent: 'center', borderBottomWidth: 2, borderBottomColor: on ? color.ink : 'transparent' }}>
              <T v="ops" medium={on} c={on ? color.ink : color.secondary} style={{ textTransform: 'capitalize' }}>{k}</T>
            </Tap>
          );
        })}
      </View>
      <Rule />

      {tab === 'meals' ? (
        <View>
          <View style={{ marginTop: 28 }}>
            <Eyebrow>Today · {DEMO.todayShort}</Eyebrow>
            <Gap h={8} />
            <Tap onPress={() => router.push({ pathname: '/meal', params: { day: 'today', slot: 'lunch' } })}>
              <T v="editorial" size={30} line={33}>{dishLines(meal(s, 'today', 'lunch'))[0]}</T>
              <T v="editorial" size={30} line={33} italic>{dishLines(meal(s, 'today', 'lunch'))[1]}</T>
            </Tap>
            <T v="ops" c={color.secondary} style={{ marginTop: 6 }}>Lunch · {slotTime.lunch} · {meal(s, 'today', 'lunch')?.status === 'shared' ? 'Menu shared with Kavita' : 'Not shared'}</T>
          </View>

          <View style={{ marginTop: 36 }}>
            <Eyebrow>Tomorrow · {DEMO.tomorrowShort}</Eyebrow>
            <Gap h={4} />
            {slots.map((k) => {
              const m = meal(s, 'tomorrow', k);
              return (
                <View key={k}>
                  <Rule />
                  <Tap
                    onPress={() => router.push({ pathname: '/meal', params: { day: 'tomorrow', slot: k } })}
                    accessibilityLabel={`${slotLabel[k]}, ${m?.dishes.length ? m.dishes.join(', ') : 'not planned'}`}
                    style={{ flexDirection: 'row', minHeight: 64, alignItems: 'center', gap: 16, paddingVertical: 10 }}
                  >
                    <T v="ops" tabular c={color.secondary} style={{ width: 62 }}>{slotTime[k]}</T>
                    <View style={{ flex: 1 }}>
                      <T v="lede" size={21} line={24}>{slotLabel[k]}</T>
                      <T v="ops" c={m?.dishes.length ? color.ink : color.secondary}>{m?.dishes.length ? m.dishes.join(', ') : 'Not planned'}</T>
                    </View>
                    {m?.status === 'shared' ? <T v="meta" medium>Shared</T> : null}
                  </Tap>
                </View>
              );
            })}
            <Rule />
          </View>
          <Gap h={20} />
          <Button label={planned ? 'Continue planning' : 'Plan tomorrow'} arrow onPress={() => router.push({ pathname: '/meal', params: { day: 'tomorrow' } })} />

          {kavitaOff ? (
            <View style={{ marginTop: 32 }}>
              <Eyebrow>Later this week</Eyebrow>
              <Gap h={4} />
              <Rule />
              <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center', minHeight: 64 }}>
                <Glyph kind="attention" size={8} />
                <View style={{ flex: 1 }}>
                  <T v="body" medium>Friday 18 Dec has no cook.</T>
                  <T v="ops" c={color.secondary}>Kavita’s leave is approved. Plan lunch yourself or arrange cover.</T>
                </View>
              </View>
              <Rule />
            </View>
          ) : null}
        </View>
      ) : (
        <View style={{ paddingTop: 40 }}>
          <T v="editorial" size={30} line={33} style={{ textTransform: 'none' }}>{tab === 'tasks' ? 'Tasks, with a name beside each.' : 'The rhythms of the house.'}</T>
          <Gap h={10} />
          <T v="body" c={color.secondary}>
            {tab === 'tasks'
              ? 'Daily and recurring tasks, cleaning checklists and the person responsible for each will live here.'
              : 'Morning, evening and weekly routines, shared with the people who carry them out.'}
          </T>
          <Gap h={12} />
          <T v="micro" upper c={color.secondary}>Foundation layout · next iteration</T>
        </View>
      )}
    </Screen>
  );
}
