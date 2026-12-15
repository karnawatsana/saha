import React from 'react';
import { View, useWindowDimensions } from 'react-native';
import { ArrowRight } from 'lucide-react-native';
import { T } from '@/design/T';
import { Eyebrow, Gap, Screen, Tap } from '@/design/primitives';
import { Thali } from '@/design/art/Thali';
import { color, radius } from '@/design/tokens';
import { fmtTime } from '@/domain/format';
import { DEMO } from '@/domain/seed';
import { presenceLine } from '@/domain/selectors';
import { Masthead, SummaryText, useToday } from './shared';
import { useT } from '@/i18n';

const GAP = 8;
const H0 = 8 * 60, H1 = 18 * 60; // the day, to scale: 8 am → 6 pm

/**
 * Direction C — The Sculptural Home. The household as a facade of modules with different
 * proportions and materials. The tall lichen block is a scale drawing of the day.
 */
export function TodayC() {
  const d = useToday();
  const t = useT();
  const { width } = useWindowDimensions();
  const W = Math.min(width, 480) - 48;
  const left = Math.round((W - GAP) * 0.5);
  const right = W - GAP - left;
  const rowH = 276;
  const topH = 132;
  const botH = rowH - GAP - topH;

  // the scale
  const scaleH = rowH - 24 - 24 - 34; // padding + label area
  const y = (m: number) => ((Math.min(Math.max(m, H0), H1) - H0) / (H1 - H0)) * scaleH;
  const colsW = left - 24 - 22;
  const colW = colsW / d.team.length;
  const ticks = [8, 10, 12, 14, 16, 18];

  const pickup = d.events.find((e) => e.kind === 'trip');
  const otp = d.events.find((e) => e.otp);
  const label = d.team.map(({ p, pr }) => `${p.name}: ${presenceLine(pr)}`).join('. ');

  return (
    <Screen contentStyle={{ paddingBottom: 130 }}>
      <Masthead compact />
      <View style={{ marginTop: 12 }} accessibilityRole="header">
        <T v="title" size={44} line={46}>
          {t('today.at')} <T v="title" size={44} line={46} italic>{t('today.today')}</T>
        </T>
      </View>
      <View style={{ marginTop: 6, marginBottom: 14 }}>
        <SummaryText text={d.summary.text} names={d.summary.names} size={14} />
      </View>

      {/* Row 1 — tall scale + two stacked modules */}
      <View style={{ flexDirection: 'row', gap: GAP, height: rowH }}>
        <View
          accessible accessibilityLabel={`Who is here. ${label}`}
          style={{ width: left, height: rowH, backgroundColor: color.lichen, borderRadius: radius.sm, padding: 12, paddingTop: 12 }}
        >
          <T v="micro" upper c={color.ink} style={{ opacity: 0.75 }}>Who is here</T>
          <View style={{ flexDirection: 'row', marginTop: 12, height: scaleH }}>
            {/* axis */}
            <View style={{ width: 22 }}>
              {ticks.map((h) => (
                <T key={h} v="micro" size={10} c={color.ink} style={{ position: 'absolute', top: y(h * 60) - 6, opacity: 0.75 }}>{h > 12 ? h - 12 : h}</T>
              ))}
            </View>
            <View style={{ flex: 1, flexDirection: 'row' }}>
              {/* horizontal hairlines */}
              {ticks.map((h) => (
                <View key={h} style={{ position: 'absolute', left: 0, right: 0, top: y(h * 60), height: 1, backgroundColor: color.ink, opacity: 0.18 }} />
              ))}
              {d.team.map(({ p, pr }) => {
                const sc = p.schedule;
                const x0 = sc ? y(sc.start) : 0, x1 = sc ? y(sc.end) : 0;
                const arrived = pr.state === 'here' ? pr.at : pr.state === 'onDuty' ? (pr.at ?? sc?.start ?? 0) : null;
                const away = pr.state === 'leave';
                return (
                  <View key={p.id} style={{ width: colW, alignItems: 'center' }}>
                    {!away && sc ? (
                      <>
                        {/* scheduled span: hollow */}
                        <View style={{ position: 'absolute', top: x0, height: x1 - x0, width: 10, borderWidth: 1, borderColor: color.ink, borderRadius: 1 }} />
                        {/* time present: solid */}
                        {arrived !== null ? (
                          <View style={{ position: 'absolute', top: y(arrived), height: Math.max(y(DEMO.now) - y(arrived), 2), width: 10, backgroundColor: color.ink }} />
                        ) : null}
                      </>
                    ) : (
                      <View style={{ position: 'absolute', top: y(8 * 60 + 40), width: 10, height: 1.5, backgroundColor: color.ink }} />
                    )}
                  </View>
                );
              })}
              {/* now */}
              <View style={{ position: 'absolute', left: -6, right: 0, top: y(DEMO.now), height: 1.5, backgroundColor: color.vermilion }} />
            </View>
          </View>
          <View style={{ flexDirection: 'row', marginLeft: 22, marginTop: 6 }}>
            {d.team.map(({ p, pr }) => (
              <View key={p.id} style={{ width: colW, alignItems: 'center' }}>
                <T serif italic size={16} line={18} track={0}>{p.name.charAt(0)}</T>
                <T v="micro" size={9} c={color.ink} style={{ opacity: 0.75, letterSpacing: 0 }}>{pr.state === 'here' ? 'here' : pr.state === 'onDuty' ? 'duty' : pr.state === 'leave' ? 'leave' : 'soon'}</T>
              </View>
            ))}
          </View>
        </View>

        <View style={{ width: right, height: rowH, gap: GAP }}>
          {d.leaveLine ? (
            <Tap
              onPress={d.review}
              accessibilityLabel={`${d.leaveLine} Review`}
              style={{ height: topH, backgroundColor: color.ink, borderRadius: radius.sm, padding: 14, justifyContent: 'space-between' }}
            >
              <T serif size={22} line={25} c={color.chalk} track={-0.3}>{d.leaveLine}</T>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <View style={{ width: 8, height: 8, backgroundColor: color.vermilion, transform: [{ rotate: '45deg' }] }} />
                <T v="ops" medium c={color.chalk} style={{ textDecorationLine: 'underline' }}>{t('today.review')}</T>
                <ArrowRight size={16} color={color.chalk} strokeWidth={1.5} />
              </View>
            </Tap>
          ) : (
            <View style={{ height: topH, borderRadius: radius.sm, borderWidth: 1, borderColor: color.rule, padding: 14, justifyContent: 'flex-end' }}>
              <T v="ops" c={color.secondary}>{t('today.nothing')}</T>
            </View>
          )}
          <Tap
            onPress={d.editLunch}
            accessibilityLabel={`Lunch. ${d.lunchLines.join(' ')} Edit menu`}
            style={{ height: botH, backgroundColor: color.mineral, borderRadius: radius.sm, overflow: 'hidden' }}
          >
            <View style={{ padding: 14, paddingBottom: 0 }}>
              <T v="micro" upper c={color.ink} style={{ opacity: 0.75 }}>Lunch</T>
              <T serif size={19} line={22} track={-0.2} style={{ marginTop: 4 }}>{d.lunchLines.join(' ')}</T>
            </View>
            <T v="meta" size={11.5} c={color.ink} style={{ position: 'absolute', left: 14, bottom: 12 }}>
              {d.lunch?.servings ?? 4} people · {d.lunch?.status === 'shared' ? 'Menu shared' : 'Not shared'}
            </T>
          </Tap>
        </View>
      </View>

      {/* Row 2 — two outlined modules, different widths */}
      <View style={{ flexDirection: 'row', gap: GAP, marginTop: GAP }}>
        {pickup ? (
          <View style={{ flex: 1, borderWidth: 1, borderColor: color.ink, borderRadius: radius.sm, padding: 12, minHeight: 100, justifyContent: 'space-between' }}>
            <T v="ops" medium tabular>{fmtTime(pickup.at)}</T>
            <View>
              <T serif size={21} line={23} track={-0.3}>{pickup.title}</T>
              <T v="meta" c={color.secondary}>{pickup.who} · {pickup.note}</T>
            </View>
          </View>
        ) : null}
        {otp ? (
          <View style={{ flex: 1.15, borderWidth: 1, borderColor: color.ink, borderRadius: radius.sm, padding: 12, minHeight: 100, justifyContent: 'space-between' }}>
            <T v="ops" medium tabular>{fmtTime(otp.at)}</T>
            <View>
              <T serif size={21} line={23} track={-0.3}>Two deliveries</T>
              <T v="meta" c={color.secondary}>{otp.title} needs an OTP for {otp.who.split(' ')[0]}</T>
            </View>
          </View>
        ) : null}
      </View>

      {/* Row 3 — the signature slab */}
      <Tap
        onPress={d.planTomorrow}
        accessibilityLabel={`${t('today.headstart')} ${t('today.planTomorrow')}`}
        style={{ marginTop: GAP, backgroundColor: color.vermilion, borderRadius: radius.sm, padding: 16, minHeight: 92, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }}
      >
        <T serif size={28} line={30} c={color.chalk} track={-0.5} style={{ flex: 1 }}>
          A head start on <T serif italic size={28} line={30} c={color.chalk} track={-0.5}>tomorrow.</T>
        </T>
        <View style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
          <ArrowRight size={26} color={color.chalk} strokeWidth={1.4} />
        </View>
      </Tap>
    </Screen>
  );
}
