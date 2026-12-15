import React, { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { T } from '@/design/T';
import { Eyebrow, Gap, Glyph, Initial, Rule, Screen, Tap, TextLink } from '@/design/primitives';
import { color } from '@/design/tokens';
import { useStore } from '@/domain/store';
import { useUI } from '@/components/ui';
import { family, pendingLeave, presenceLine, presenceOf, staff } from '@/domain/selectors';
import { DEMO } from '@/domain/seed';
import { fmtTime } from '@/domain/format';
import { useT } from '@/i18n';
import type { Person } from '@/domain/types';

type Tab = 'team' | 'family' | 'vendors';
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
function pattern(p: Person) {
  const sc = p.schedule;
  if (!sc) return '';
  const d = sc.days;
  const span = d.length === 7 ? 'Every day' : d.length === 6 && !d.includes(6) ? 'Mon–Sat' : d.map((i) => days[i]).join(', ');
  return `${span} · ${fmtTime(sc.start)} – ${fmtTime(sc.end)}`;
}

export default function People() {
  const t = useT();
  const { state: s, dispatch } = useStore();
  const ui = useUI();
  const [tab, setTab] = useState<Tab>('team');
  const pending = pendingLeave(s);

  const tabs: { k: Tab; label: string }[] = [
    { k: 'team', label: 'Household team' },
    { k: 'family', label: 'Family' },
    { k: 'vendors', label: 'Vendors' },
  ];

  return (
    <Screen>
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 8 }}>
        <T v="title" accessibilityRole="header">{t('people.title')}</T>
        <TextLink label="+ Invite" onPress={() => ui.openSheet({ type: 'person' })} accessibilityLabel="Invite someone" style={{ paddingBottom: 4 }} />
      </View>
      <View style={{ flexDirection: 'row', gap: 22, marginTop: 14 }} accessibilityRole="tablist">
        {tabs.map((x) => {
          const on = tab === x.k;
          return (
            <Tap key={x.k} onPress={() => setTab(x.k)} accessibilityRole="tab" accessibilityState={{ selected: on }} style={{ minHeight: 44, justifyContent: 'center', borderBottomWidth: 2, borderBottomColor: on ? color.ink : 'transparent' }}>
              <T v="ops" medium={on} c={on ? color.ink : color.secondary}>{x.label}</T>
            </Tap>
          );
        })}
      </View>
      <Rule />

      {tab === 'team' ? (
        <View>
          {staff(s).map((p, i) => {
            const pr = presenceOf(s, p.id);
            const lv = pending.find((l) => l.personId === p.id);
            return (
              <View key={p.id}>
                <View style={{ paddingVertical: 14 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Tap
                      onPress={() => router.push({ pathname: '/person/[id]', params: { id: p.id } })}
                      accessibilityLabel={`${p.name}, ${p.role}. ${presenceLine(pr)}`}
                      style={{ flex: 1, flexDirection: 'row', gap: 14, alignItems: 'center' }}
                    >
                      <Initial name={p.name} size={52} />
                      <View style={{ flex: 1 }}>
                        <T v="lede" size={26} line={29}>{p.name}</T>
                        <T v="ops" c={color.secondary}>{p.duty ?? p.role} · {p.invited ? 'Invitation pending' : presenceLine(pr)}</T>
                        {p.schedule ? <T v="meta" c={color.secondary} style={{ marginTop: 2 }}>{pattern(p)}</T> : null}
                      </View>
                    </Tap>
                  </View>
                  {pr.state === 'expected' ? (
                    <View style={{ marginLeft: 66, minHeight: 36, justifyContent: 'center', alignItems: 'flex-start' }}>
                      <TextLink label="Mark here" onPress={() => { dispatch({ type: 'arrive', id: p.id }); ui.showToast(`${p.name} marked as here at ${fmtTime(DEMO.now)}.`); }} accessibilityLabel={`Mark ${p.name} as arrived`} />
                    </View>
                  ) : null}
                  {lv ? (
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 6, marginLeft: 66, minHeight: 36 }}>
                      <Glyph kind="attention" size={8} />
                      <T v="ops" medium style={{ flex: 1 }}>Requested {lv.short} off</T>
                      <TextLink label="Review" arrow size={13} onPress={() => ui.openSheet({ type: 'leave', id: lv.id })} accessibilityLabel={`Review ${p.name}'s leave request`} />
                    </View>
                  ) : null}
                </View>
                {i < staff(s).length - 1 ? <Rule /> : null}
              </View>
            );
          })}
          <Rule />
          <Gap h={14} />
          <T v="meta" c={color.secondary}>Attendance is a shared record for the household, not surveillance. Everyone sees their own.</T>
        </View>
      ) : null}

      {tab === 'family' ? (
        <View>
          {family(s).map((p, i, a) => (
            <View key={p.id}>
              <View style={{ flexDirection: 'row', gap: 14, alignItems: 'center', paddingVertical: 14 }}>
                <Initial name={p.name} size={52} tone="outline" />
                <View style={{ flex: 1 }}>
                  <T v="lede" size={26} line={29}>{p.name}{p.admin ? <T v="ops" c={color.secondary}>  You</T> : null}</T>
                  <T v="ops" c={color.secondary}>{p.admin ? 'Household administrator' : p.role} · {p.language}</T>
                </View>
              </View>
              {i < a.length - 1 ? <Rule /> : null}
            </View>
          ))}
          <Rule />
        </View>
      ) : null}

      {tab === 'vendors' ? (
        <View style={{ paddingVertical: 36 }}>
          <T v="editorial" size={28} line={31}>No vendors yet.</T>
          <Gap h={8} />
          <T v="body" c={color.secondary}>The plumber, the electrician, the tailor everyone calls. Add them once and Pune home will always know.</T>
          <Gap h={8} />
          <TextLink label="Invite someone" arrow onPress={() => ui.openSheet({ type: 'person' })} />
        </View>
      ) : null}
    </Screen>
  );
}
