import React from 'react';
import { View } from 'react-native';
import { T } from '@/design/T';
import { Eyebrow, Gap, Glyph, Rule, Screen, Tap, TextLink } from '@/design/primitives';
import { color } from '@/design/tokens';
import { fmtTime } from '@/domain/format';
import { DEMO } from '@/domain/seed';
import { presenceWord } from '@/domain/selectors';
import { Masthead, useToday } from './shared';
import { useT } from '@/i18n';

type Row = { id: string; at: number; title: string; sub?: string; state: 'done' | 'next' | 'later'; action?: { label: string; on: () => void }; flag?: string };

/** Direction B — The Daily Agenda. One chronology, a team strip on the four-column grid, and a "now" rule. */
export function TodayB() {
  const d = useToday();
  const t = useT();
  const lunch = d.lunch;
  const kav = d.team.find(({ p }) => p.id === 'kavita');
  const rows: Row[] = [];
  d.team.forEach(({ p, pr }) => {
    if (pr.state === 'here' && pr.at < DEMO.now) rows.push({ id: 'in-' + p.id, at: pr.at, title: `${p.name} arrived`, sub: p.duty, state: 'done' });
    if (pr.state === 'expected') rows.push({ id: 'ex-' + p.id, at: pr.at, title: `${p.name} expected`, sub: p.duty, state: 'next', action: { label: 'Mark here', on: () => d.arrive(p.id, p.name) } });
  });
  d.events.forEach((e) => rows.push({ id: e.id, at: e.at, title: e.title, sub: `${e.who}`, flag: e.note, state: 'later' }));
  rows.push({
    id: 'lunch', at: 13 * 60 + 30, title: 'Lunch', state: 'later',
    sub: `${d.lunchLines.join(' ').replace(/\.$/, '')} · ${lunch?.servings ?? 4} people`,
    flag: lunch?.status === 'shared' ? 'Menu shared' : 'Not shared',
    action: { label: 'Edit', on: d.editLunch },
  });
  rows.sort((a, b) => a.at - b.at);
  const past = rows.filter((r) => r.at < DEMO.now);
  const next = rows.filter((r) => r.at >= DEMO.now);

  const Line = ({ r, first }: { r: Row; first?: boolean }) => (
    <View style={{ flexDirection: 'row', minHeight: 56, alignItems: 'stretch' }}>
      <View style={{ width: 66, paddingTop: 14 }}>
        <T v="ops" size={13} medium tabular c={r.state === 'done' ? color.secondary : color.ink}>{fmtTime(r.at)}</T>
      </View>
      <View style={{ width: 17, alignItems: 'center' }}>
        <View style={{ width: 1, flex: 1, backgroundColor: color.rule }} />
        <View style={{ position: 'absolute', top: 17 }}><Glyph kind={r.state === 'done' ? 'done' : 'expected'} size={8} c={r.state === 'done' ? color.secondary : color.ink} /></View>
      </View>
      <View style={{ flex: 1, paddingVertical: 11, paddingLeft: 10, flexDirection: 'row', gap: 8, alignItems: 'flex-start' }}>
        <View style={{ flex: 1 }}>
          <T v="body" size={15} line={20} medium c={r.state === 'done' ? color.secondary : color.ink}>{r.title}</T>
          <T v="meta" size={12.5} line={17} c={color.secondary}>
            {r.sub}{r.flag ? ' · ' : ''}{r.flag ? <T v="meta" size={12.5} line={17} medium c={r.flag === 'OTP needed' ? color.vermilionText : color.secondary}>{r.flag}</T> : null}
          </T>
        </View>
        {r.action ? <TextLink label={r.action.label} size={13} onPress={r.action.on} accessibilityLabel={`${r.action.label}: ${r.title}`} /> : null}
      </View>
    </View>
  );

  return (
    <Screen contentStyle={{ paddingBottom: 130 }}>
      <Masthead compact />
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 16 }} accessibilityRole="header">
        <T v="title" size={46} line={46}>Tuesday</T>
        <T v="ops" c={color.secondary} style={{ paddingBottom: 6 }}>{DEMO.todayShort.slice(4)} · {fmtTime(DEMO.now)}</T>
      </View>

      {/* team strip: four columns */}
      <View style={{ flexDirection: 'row', marginTop: 16, borderTopWidth: 1.5, borderTopColor: color.ink }}>
        {d.team.map(({ p, pr }) => (
          <Tap
            key={p.id}
            onPress={() => d.openPerson(p.id)}
            accessibilityLabel={`${p.name}, ${presenceWord(pr)}`}
            style={{ flex: 1, paddingTop: 10, paddingBottom: 12, minHeight: 64 }}
          >
            <T v="ops" medium>{p.name}</T>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 }}>
              <Glyph kind={pr.state === 'here' || pr.state === 'onDuty' ? 'here' : pr.state === 'leave' ? 'leave' : 'expected'} size={7} />
              <T v="meta" size={12} c={color.secondary}>{presenceWord(pr)}</T>
            </View>
          </Tap>
        ))}
      </View>
      <Rule />

      {/* attention line */}
      {d.leaveLine ? (
        <>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 52 }}>
            <Glyph kind="attention" size={8} />
            <T v="ops" medium style={{ flex: 1 }}>{d.leaveLine}</T>
            <TextLink label={t('today.review')} arrow size={13} onPress={d.review} accessibilityLabel={`Review leave request. ${d.leaveLine}`} />
          </View>
          <Rule />
        </>
      ) : (
        <>
          <View style={{ minHeight: 44, justifyContent: 'center' }}><T v="meta" c={color.secondary}>{t('today.nothing')}</T></View>
          <Rule />
        </>
      )}

      {/* chronology */}
      <View style={{ marginTop: 14 }}>
        {past.map((r) => <Line key={r.id} r={r} />)}
        <View style={{ flexDirection: 'row', alignItems: 'center', height: 26 }} accessibilityLabel={`Now, ${fmtTime(DEMO.now)}`}>
          <T v="micro" upper medium c={color.vermilionText} style={{ width: 66 }}>Now</T>
          <View style={{ flex: 1, height: 1.5, backgroundColor: color.vermilion }} />
        </View>
        {next.map((r) => <Line key={r.id} r={r} />)}
        <View style={{ flexDirection: 'row', minHeight: 56 }}>
          <View style={{ width: 66, paddingTop: 14 }}><T v="ops" size={13} medium tabular>Evening</T></View>
          <View style={{ width: 17, alignItems: 'center' }}>
            <View style={{ width: 1, height: 22, backgroundColor: color.rule }} />
            <View style={{ position: 'absolute', top: 17 }}><Glyph kind="expected" size={8} /></View>
          </View>
          <View style={{ flex: 1, paddingLeft: 10, paddingVertical: 11, flexDirection: 'row', alignItems: 'flex-start', gap: 8 }}>
            <View style={{ flex: 1 }}>
              <T v="body" size={15} line={20} medium>{t('today.planTomorrow')}</T>
              <T v="meta" size={12.5} line={17} c={color.secondary}>{d.tomorrowPlanned ? `${d.tomorrowPlanned} of 4 meals planned` : 'Menu not planned'} · {DEMO.tomorrowShort}</T>
            </View>
            <TextLink label="Plan" arrow size={13} onPress={d.planTomorrow} />
          </View>
        </View>
      </View>
    </Screen>
  );
}
