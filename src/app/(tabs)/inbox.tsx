import React from 'react';
import { View } from 'react-native';
import { T } from '@/design/T';
import { Eyebrow, Gap, Glyph, Rule, Screen, TextLink } from '@/design/primitives';
import { color } from '@/design/tokens';
import { useStore } from '@/domain/store';
import { useUI } from '@/components/ui';
import { personById } from '@/domain/selectors';

export default function Inbox() {
  const { state: s, dispatch } = useStore();
  const ui = useUI();
  const open = s.leave.filter((l) => l.status === 'pending');
  const done = s.leave.filter((l) => l.status !== 'pending');
  const updates = [
    ['8:52 am', 'Ramesh accepted the airport pickup.'],
    ['8:50 am', 'Kavita opened today’s lunch menu.'],
    ['8:05 am', 'Sunita arrived.'],
  ];
  return (
    <Screen>
      <T v="title" accessibilityRole="header" style={{ marginTop: 8 }}>Inbox</T>
      <Gap h={20} />
      <Eyebrow>Requests</Eyebrow>
      <Gap h={4} />
      <Rule />
      {open.length === 0 ? (
        <View style={{ minHeight: 64, justifyContent: 'center' }}><T v="ops" c={color.secondary}>Nothing needs your attention.</T></View>
      ) : (
        open.map((l) => {
          const who = personById(s, l.personId);
          return (
            <View key={l.id} style={{ flexDirection: 'row', gap: 12, alignItems: 'center', minHeight: 72 }}>
              <Glyph kind="attention" size={9} />
              <View style={{ flex: 1 }}>
                <T v="body" medium>{who?.name} has requested {l.dateLabel.split(' ')[0]} off.</T>
                <T v="meta" c={color.secondary}>{l.requestedAt}</T>
              </View>
              <TextLink label="Review" arrow onPress={() => ui.openSheet({ type: 'leave', id: l.id })} />
            </View>
          );
        })
      )}
      <Rule />
      {done.map((l) => {
        const who = personById(s, l.personId);
        return (
          <View key={l.id}>
            <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center', minHeight: 64 }}>
              <Glyph kind="done" size={8} c={color.secondary} />
              <View style={{ flex: 1 }}>
                <T v="ops" medium>{who?.name} · {l.short} off · {l.status === 'approved' ? 'Approved' : 'Declined'}</T>
              </View>
              <TextLink label="Undo" onPress={() => dispatch({ type: 'leave', id: l.id, status: 'pending' })} accessibilityLabel={`Undo decision on ${who?.name}'s leave`} />
            </View>
            <Rule />
          </View>
        );
      })}

      <View style={{ marginTop: 36 }}>
        <Eyebrow>Updates</Eyebrow>
        <Gap h={4} />
        {updates.map(([time, text]) => (
          <View key={time}>
            <Rule />
            <View style={{ flexDirection: 'row', minHeight: 52, alignItems: 'center', gap: 16 }}>
              <T v="ops" tabular c={color.secondary} style={{ width: 62 }}>{time}</T>
              <T v="ops" style={{ flex: 1 }}>{text}</T>
            </View>
          </View>
        ))}
        <Rule />
      </View>
      <View style={{ marginTop: 36 }}>
        <T v="editorial" size={26} line={29}>Conversations, voice notes and photographs arrive next.</T>
        <T v="micro" upper c={color.secondary} style={{ marginTop: 10 }}>Foundation layout · next iteration</T>
      </View>
    </Screen>
  );
}
