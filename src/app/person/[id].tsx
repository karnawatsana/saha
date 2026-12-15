import React from 'react';
import { View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { T } from '@/design/T';
import { Button, Eyebrow, Gap, Glyph, Rule, Screen, Tap, TextLink } from '@/design/primitives';
import { color } from '@/design/tokens';
import { useStore } from '@/domain/store';
import { useUI } from '@/components/ui';
import { personById, presenceLine, presenceOf } from '@/domain/selectors';
import { DEMO } from '@/domain/seed';
import { fmtTime, rupees } from '@/domain/format';
import type { DayCell } from '@/domain/types';

const dayInitials = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

function Cell({ kind }: { kind: DayCell }) {
  if (kind === 'present') return <View style={{ width: 14, height: 14, backgroundColor: color.ink }} />;
  if (kind === 'absent') return <View style={{ width: 14, height: 14, borderWidth: 1.5, borderColor: color.ink }} />;
  if (kind === 'leave') return <View style={{ width: 14, height: 1.5, backgroundColor: color.ink }} />;
  return <View style={{ width: 3, height: 3, borderRadius: 2, backgroundColor: color.secondary }} />;
}

export default function Profile() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { state: s, dispatch } = useStore();
  const ui = useUI();
  const inset = useSafeAreaInsets();
  const p = personById(s, String(id));
  if (!p) return null;
  const pr = presenceOf(s, p.id);
  const reqs = s.leave.filter((l) => l.personId === p.id);
  const pend = reqs.find((l) => l.status === 'pending');
  const appr = reqs.find((l) => l.status === 'approved');
  const fridayOff = !!appr; // demo: the seeded request is for Friday
  const sc = p.schedule;

  return (
    <View style={{ flex: 1 }}>
      <Screen tab={false} contentStyle={{ paddingTop: Math.max(inset.top, 8) }}>
        <Tap onPress={() => (router.canGoBack() ? router.back() : router.replace('/people'))} accessibilityLabel="Back" style={{ width: 44, height: 44, marginLeft: -10, justifyContent: 'center', alignItems: 'center' }}>
          <ArrowLeft size={22} color={color.ink} strokeWidth={1.5} />
        </Tap>

        {/* Opening */}
        <Eyebrow style={{ marginTop: 12 }}>{p.role}{p.since ? ` · with Pune home since ${p.since}` : ''}</Eyebrow>
        <T v="display" size={72} line={70} track={-2.6} style={{ marginTop: 6 }} accessibilityRole="header">{p.name}</T>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 14 }}>
          <Glyph kind={pr.state === 'here' || pr.state === 'onDuty' ? 'here' : pr.state === 'leave' ? 'leave' : 'expected'} />
          <T v="body" medium>{p.invited ? 'Invitation pending' : presenceLine(pr)}</T>
        </View>
        {pr.state === 'expected' ? (
          <View style={{ marginTop: 14 }}>
            <Button variant="outline" label={`Mark ${p.name} as here`} onPress={() => { dispatch({ type: 'arrive', id: p.id }); ui.showToast(`${p.name} marked as here at ${fmtTime(DEMO.now)}.`); }} />
          </View>
        ) : null}

        {/* Leave */}
        {pend || appr ? (
          <View style={{ marginTop: 28 }}>
            <Rule />
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 64 }}>
              <Glyph kind={pend ? 'attention' : 'done'} />
              <View style={{ flex: 1 }}>
                <T v="body" medium>{pend ? `Requested ${pend.dateLabel.split(' ')[0]} off.` : `${appr!.dateLabel.split(' ')[0]} off, approved.`}</T>
                <T v="meta" c={color.secondary}>{(pend ?? appr)!.dateLabel} · {(pend ?? appr)!.reason}</T>
              </View>
              {pend ? <TextLink label="Review" arrow onPress={() => ui.openSheet({ type: 'leave', id: pend.id })} /> : null}
            </View>
            <Rule />
          </View>
        ) : null}

        {/* Working week */}
        {sc ? (
          <View style={{ marginTop: 32 }}>
            <Eyebrow>This week</Eyebrow>
            <Gap h={12} />
            <View style={{ flexDirection: 'row' }}>
              {dayInitials.map((d, i) => {
                const works = sc.days.includes(i);
                const isToday = i === DEMO.weekdayIndex;
                const off = fridayOff && i === 4;
                return (
                  <View key={i} style={{ flex: 1, alignItems: 'center' }} accessible accessibilityLabel={`${dayNames[i]}: ${off ? 'on leave' : works ? 'working' : 'off'}${isToday ? ', today' : ''}`}>
                    <T v="meta" medium={isToday} c={isToday ? color.ink : color.secondary}>{d}</T>
                    <View style={{ height: 44, justifyContent: 'center', marginTop: 8 }}>
                      {off ? (
                        <View style={{ width: 14, height: 1.5, backgroundColor: color.ink }} />
                      ) : works ? (
                        <View style={{ width: 14, height: 44, backgroundColor: isToday ? color.ink : color.lichen }} />
                      ) : (
                        <View style={{ width: 3, height: 3, borderRadius: 2, backgroundColor: color.secondary }} />
                      )}
                    </View>
                    <View style={{ height: 2, width: 14, marginTop: 6, backgroundColor: isToday ? color.vermilion : 'transparent' }} />
                  </View>
                );
              })}
            </View>
            <Gap h={10} />
            <T v="ops" c={color.secondary}>
              {sc.days.length === 7 ? 'Every day' : 'Monday to Saturday'} · {fmtTime(sc.start)} – {fmtTime(sc.end)}
              {fridayOff ? '. Friday is approved leave.' : ''}
            </T>
          </View>
        ) : null}

        {/* Attendance */}
        {p.history ? (
          <View style={{ marginTop: 32 }}>
            <Eyebrow>Last seven days</Eyebrow>
            <Gap h={14} />
            <View style={{ flexDirection: 'row' }}>
              {p.history.map((h, i) => (
                <View key={i} style={{ flex: 1, alignItems: 'center', height: 20, justifyContent: 'center' }} accessible accessibilityLabel={`${h === 'present' ? 'Present' : h === 'absent' ? 'Absent' : h === 'leave' ? 'On leave' : 'Day off'}`}>
                  <Cell kind={h} />
                </View>
              ))}
            </View>
            <Gap h={10} />
            <T v="meta" c={color.secondary}>
              ■ Present {p.history.filter((x) => x === 'present').length}   — Leave {p.history.filter((x) => x === 'leave').length}   · Day off {p.history.filter((x) => x === 'off').length}
            </T>
          </View>
        ) : null}

        {/* Pay */}
        {p.pay ? (
          <View style={{ marginTop: 32 }}>
            <Eyebrow>Pay</Eyebrow>
            <Gap h={4} />
            {[
              ['Salary', `${rupees(p.pay.monthly)} a month`],
              ['Paid', p.pay.paidOn],
              ['Advance', p.pay.advance ? `${rupees(p.pay.advance)} outstanding` : 'None'],
            ].map(([k, v]) => (
              <View key={k}>
                <Rule />
                <View style={{ flexDirection: 'row', minHeight: 48, alignItems: 'center' }}>
                  <T v="ops" c={color.secondary} style={{ width: 96 }}>{k}</T>
                  <T v="ops" style={{ flex: 1 }}>{v}</T>
                </View>
              </View>
            ))}
            <Rule />
            {p.pay.note ? <T v="meta" c={color.secondary} style={{ marginTop: 8 }}>{p.pay.note}</T> : null}
          </View>
        ) : null}

        {/* Contact */}
        {p.phone ? (
          <View style={{ marginTop: 28 }}>
            <Eyebrow>Contact</Eyebrow>
            <Gap h={4} />
            <T v="ops">{p.phone} · {p.language}</T>
            <View style={{ flexDirection: 'row', gap: 24 }}>
              <TextLink label="Call" onPress={() => ui.showToast('Calling is simulated in this demo.')} />
              <TextLink label="Message" onPress={() => ui.showToast('Messaging arrives in a later iteration.')} />
            </View>
          </View>
        ) : null}
        <T v="micro" c={color.secondary} style={{ marginTop: 20 }}>DEMO · FICTIONAL PROFILE</T>
      </Screen>
    </View>
  );
}
