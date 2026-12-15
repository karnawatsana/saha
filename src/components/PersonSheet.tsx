import React, { useState } from 'react';
import { TextInput, View } from 'react-native';
import { T } from '@/design/T';
import { Button, Eyebrow, Gap, Tap } from '@/design/primitives';
import { color, font } from '@/design/tokens';
import { useStore } from '@/domain/store';
import { useUI } from './ui';
import type { Person } from '@/domain/types';

const roles = ['Cook', 'Housekeeper', 'Driver', 'Gardener', 'Nanny', 'Caregiver', 'Family member'];

export function PersonSheetBody() {
  const { dispatch } = useStore();
  const { closeSheet, showToast } = useUI();
  const [name, setName] = useState('');
  const [role, setRole] = useState('Cook');
  const ok = name.trim().length > 1;
  const send = () => {
    const kind: Person['kind'] = role === 'Family member' ? 'family' : 'staff';
    const first = name.trim().split(' ')[0];
    dispatch({ type: 'addPerson', person: { id: 'p' + Date.now(), name: first, role, kind, invited: true, duty: role } });
    closeSheet();
    showToast(`Invitation ready for ${first}. In this demo, nothing is actually sent.`);
  };
  return (
    <View>
      <Eyebrow>Invite someone</Eyebrow>
      <Gap h={8} />
      <T v="editorial" size={32} line={34}>Add to <T v="editorial" size={32} line={34} italic>your household.</T></T>
      <Gap h={20} />
      <T v="meta" c={color.secondary}>Name</T>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="First name"
        placeholderTextColor={color.secondary}
        autoCapitalize="words"
        accessibilityLabel="Name"
        returnKeyType="done"
        style={{ fontFamily: font.serif, fontSize: 28, color: color.ink, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: color.ink, outlineStyle: 'none' as any }}
      />
      <Gap h={20} />
      <T v="meta" c={color.secondary}>Role</T>
      <Gap h={8} />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {roles.map((r) => {
          const on = r === role;
          return (
            <Tap
              key={r}
              onPress={() => setRole(r)}
              accessibilityState={{ selected: on }}
              style={{ minHeight: 44, paddingHorizontal: 14, justifyContent: 'center', borderRadius: 6, borderWidth: 1, borderColor: color.ink, backgroundColor: on ? color.ink : 'transparent' }}
            >
              <T v="ops" c={on ? color.chalk : color.ink} medium={on}>{on ? '✓ ' : ''}{r}</T>
            </Tap>
          );
        })}
      </View>
      <Gap h={24} />
      <Button label="Prepare invitation" disabled={!ok} onPress={send} />
      <Gap h={8} />
    </View>
  );
}
