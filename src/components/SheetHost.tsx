import React from 'react';
import { View } from 'react-native';
import { Sheet } from './Sheet';
import { useUI } from './ui';
import { LeaveSheetBody } from './LeaveSheet';
import { PersonSheetBody } from './PersonSheet';
import { useStore } from '@/domain/store';
import { T } from '@/design/T';
import { Eyebrow, Gap, Rule, Tap } from '@/design/primitives';
import { color } from '@/design/tokens';

function HouseholdBody() {
  const { state } = useStore();
  const { closeSheet } = useUI();
  return (
    <View>
      <Eyebrow>Households</Eyebrow>
      <Gap h={8} />
      <Tap onPress={closeSheet} style={{ paddingVertical: 14 }}>
        <T v="editorial" size={30} line={32}>{state.household.name}</T>
        <T v="ops" c={color.secondary}>{state.household.city} · current · 3 family, 4 team</T>
      </Tap>
      <Rule />
      <View style={{ paddingVertical: 14, opacity: 0.6 }}>
        <T v="lede" size={22}>Add another residence</T>
        <T v="ops" c={color.secondary}>Coming in a later version.</T>
      </View>
      <Gap h={8} />
    </View>
  );
}

export function SheetHost() {
  const { sheet, closeSheet } = useUI();
  // keep last body while the sheet animates out
  const last = React.useRef(sheet);
  if (sheet) last.current = sheet;
  const s = sheet ?? last.current;
  return (
    <Sheet visible={!!sheet} onClose={closeSheet} label={s?.type === 'leave' ? 'Leave request' : s?.type === 'person' ? 'Invite someone' : 'Households'}>
      {s?.type === 'leave' ? <LeaveSheetBody id={s.id} /> : null}
      {s?.type === 'person' ? <PersonSheetBody /> : null}
      {s?.type === 'household' ? <HouseholdBody /> : null}
    </Sheet>
  );
}
