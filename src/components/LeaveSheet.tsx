import React from 'react';
import { View } from 'react-native';
import { T } from '@/design/T';
import { Button, Eyebrow, Rule, Gap } from '@/design/primitives';
import { color } from '@/design/tokens';
import { useStore } from '@/domain/store';
import { personById } from '@/domain/selectors';
import { useUI } from './ui';

function Row({ k, v }: { k: string; v: string }) {
  return (
    <>
      <View style={{ flexDirection: 'row', paddingVertical: 12, gap: 16 }}>
        <T v="ops" c={color.secondary} style={{ width: 92 }}>{k}</T>
        <T v="ops" style={{ flex: 1 }}>{v}</T>
      </View>
      <Rule />
    </>
  );
}

export function LeaveSheetBody({ id }: { id: string }) {
  const { state, dispatch } = useStore();
  const { closeSheet, showToast } = useUI();
  const req = state.leave.find((l) => l.id === id);
  const who = req && personById(state, req.personId);
  if (!req || !who) return null;
  const day = req.dateLabel.split(' ')[0];
  const fridayLunchNote = `${who.name} cooks lunch, so ${day}'s lunch will need another plan.`;

  const decide = (status: 'approved' | 'declined') => {
    dispatch({ type: 'leave', id, status });
    closeSheet();
    showToast(
      status === 'approved' ? `${req.short} off approved for ${who.name}.` : `Request declined. ${who.name} has been told.`,
      () => dispatch({ type: 'leave', id, status: 'pending' }),
    );
  };

  return (
    <View>
      <Eyebrow>Leave request</Eyebrow>
      <Gap h={8} />
      <T v="editorial" size={32} line={34}>
        {who.name} has requested{'\n'}
        <T v="editorial" size={32} line={34} italic>{req.dateLabel.split(' ')[0]} off.</T>
      </T>
      <Gap h={20} />
      <Rule />
      <Row k="Date" v={req.dateLabel} />
      <Row k="Reason" v={req.reason} />
      <Row k="Requested" v={req.requestedAt} />
      <Row k="This month" v="One day of leave taken so far" />
      <Row k="Effect" v={fridayLunchNote} />
      <Gap h={20} />
      <View style={{ gap: 10 }}>
        <Button label={`Approve ${day} off`} onPress={() => decide('approved')} />
        <Button label="Decline" variant="outline" onPress={() => decide('declined')} />
      </View>
      <Gap h={8} />
      <T v="meta" c={color.secondary} align="center">{who.name} is notified straight away. You can undo this for a few seconds.</T>
      <Gap h={8} />
    </View>
  );
}
