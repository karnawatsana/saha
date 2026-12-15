import React from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { T } from '@/design/T';
import { Eyebrow, Gap, Rule, Screen, Tap, TextLink } from '@/design/primitives';
import { color } from '@/design/tokens';
import { useStore } from '@/domain/store';
import { useUI } from '@/components/ui';
import { LANGS } from '@/i18n';
import type { TodayDirection } from '@/domain/types';

const items: [string, string][] = [
  ['Deliveries', 'Packages, collectors and handover codes'],
  ['Recipes', 'The household’s private library'],
  ['Residences', 'Pune home and any others'],
  ['Expenses', 'Household spending'],
  ['Vehicles', 'Cars, service dates and drivers'],
  ['Service directory', 'Plumber, electrician, tailor'],
  ['Documents', 'Agreements, warranties, IDs'],
];

export default function More() {
  const { state: s, dispatch, reset } = useStore();
  const ui = useUI();
  return (
    <Screen>
      <T v="title" accessibilityRole="header" style={{ marginTop: 8 }}>More</T>
      <Gap h={20} />
      {items.map(([k, v]) => (
        <View key={k}>
          <Rule />
          <Tap onPress={() => ui.showToast(`${k} arrives in a later iteration.`)} accessibilityLabel={`${k}. ${v}. Coming soon`} style={{ minHeight: 64, justifyContent: 'center', paddingVertical: 8 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <T v="lede" size={23} line={27}>{k}</T>
              <T v="micro" upper c={color.secondary}>Soon</T>
            </View>
            <T v="ops" c={color.secondary}>{v}</T>
          </Tap>
        </View>
      ))}
      <Rule />

      <View style={{ marginTop: 40 }}>
        <Eyebrow>Language</Eyebrow>
        <Gap h={8} />
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {LANGS.map((l) => {
            const on = s.lang === l.code;
            return (
              <Tap key={l.code} onPress={() => dispatch({ type: 'lang', lang: l.code })} accessibilityState={{ selected: on }} accessibilityLabel={l.label} style={{ flex: 1, minHeight: 48, justifyContent: 'center', alignItems: 'center', borderRadius: 6, borderWidth: 1, borderColor: color.ink, backgroundColor: on ? color.ink : 'transparent' }}>
                <T v="ops" medium={on} c={on ? color.chalk : color.ink}>{on ? '✓ ' : ''}{l.native}</T>
              </Tap>
            );
          })}
        </View>
      </View>

      <View style={{ marginTop: 40 }}>
        <Eyebrow>Development</Eyebrow>
        <Gap h={4} />
        <T v="meta" c={color.secondary}>Temporary tools for design review.</T>
        <Gap h={8} />
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {(['A', 'B', 'C'] as TodayDirection[]).map((d) => {
            const on = s.direction === d;
            return (
              <Tap key={d} onPress={() => { dispatch({ type: 'direction', d }); router.navigate('/today'); }} accessibilityState={{ selected: on }} accessibilityLabel={`Today direction ${d}`} style={{ flex: 1, minHeight: 48, justifyContent: 'center', alignItems: 'center', borderRadius: 6, borderWidth: 1, borderColor: color.ink, backgroundColor: on ? color.ink : 'transparent' }}>
                <T v="ops" medium c={on ? color.chalk : color.ink}>Today {d}</T>
              </Tap>
            );
          })}
        </View>
        <View style={{ flexDirection: 'row', gap: 24 }}>
          <TextLink label="Reset demo data" onPress={async () => { await reset(); ui.showToast('Demo data restored.'); }} />
          <TextLink label="Replay welcome" onPress={async () => { await reset(); router.replace('/welcome'); }} />
        </View>
      </View>

      <View style={{ marginTop: 40 }}>
        <T v="micro" upper c={color.secondary}>saha. 0.1 · demo</T>
        <T v="meta" c={color.secondary} style={{ marginTop: 6, maxWidth: 300 }}>
          Pune home is a fictional household. Saha will never request, store or share banking, UPI, login or account-recovery OTPs.
        </T>
      </View>
    </Screen>
  );
}
