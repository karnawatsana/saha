import React from 'react';
import { View } from 'react-native';
import { T } from '@/design/T';
import { Button, Eyebrow, Gap, Glyph, Initial, Rule, Screen, Tap, TextLink } from '@/design/primitives';
import { Thali } from '@/design/art/Thali';
import { Roofline } from '@/design/art/Roofline';
import { photos } from '@/design/photos';
import { Image } from 'react-native';
import { Ticks } from '@/design/Ticks';
import { color, radius } from '@/design/tokens';
import { fmtTime } from '@/domain/format';
import { DEMO } from '@/domain/seed';
import { presenceLine } from '@/domain/selectors';
import { Masthead, SummaryText, useToday } from './shared';
import { useI18n, useT } from '@/i18n';
import { useWindowDimensions } from 'react-native';

/** Direction A — The Domestic Journal. Expressive, open, typographic; one column, read top to bottom like a page. */
export function TodayA() {
  const d = useToday();
  const t = useT();
  const { lang } = useI18n();
  const { width } = useWindowDimensions();
  const colW = Math.min(width, 480) - 48;
  const narrow = width < 380;
  const present = d.team.filter(({ pr }) => pr.state !== 'leave');
  const onLeave = d.team.filter(({ pr }) => pr.state === 'leave');
  const [l1, l2] = d.lunchLines;
  return (
    <Screen contentStyle={{ paddingBottom: 150 }}>
      <Masthead />

      {/* Opening */}
      <View style={{ marginTop: 14 }} accessibilityRole="header">
        <View style={{ position: 'absolute', right: -4, top: 6 }} pointerEvents="none"><Roofline width={104} height={93} /></View>
        <T v="display" size={lang === 'en' ? 60 : 48} line={lang === 'en' ? 56 : 56}>{t('today.at')}</T>
        <T v="display" size={lang === 'en' ? 60 : 48} line={lang === 'en' ? 56 : 56} italic style={{ marginLeft: Math.round(colW / 4) }}>{t('today.today')}</T>
      </View>
      <View style={{ marginTop: 14, paddingRight: 24 }}>
        <SummaryText text={d.summary.text} names={d.summary.names} />
      </View>

      {/* Exception */}
      <View style={{ marginTop: 20 }}>
        <Rule />
        {d.leaveLine ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 64 }}>
            <Glyph kind="attention" size={9} />
            <T v="body" medium style={{ flex: 1 }}>{d.leaveLine}</T>
            <TextLink label={t('today.review')} arrow onPress={d.review} accessibilityLabel={`Review leave request. ${d.leaveLine}`} />
          </View>
        ) : (
          <View style={{ minHeight: 52, justifyContent: 'center' }}>
            <T v="ops" c={color.secondary}>{t('today.nothing')}</T>
          </View>
        )}
        <Rule />
      </View>

      {/* People — an open list, no cards */}
      <View style={{ marginTop: 8 }}>
        {present.map(({ p, pr }, i) => (
          <View key={p.id}>
            <View style={{ flexDirection: 'row', alignItems: 'center', minHeight: 64 }}>
              <Tap onPress={() => d.openPerson(p.id)} accessibilityLabel={`${p.name}. ${p.duty}. ${presenceLine(pr)}`} style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 10 }}>
                <Initial name={p.name} size={40} photo={(photos as any)[p.id]} />
                <View style={{ flex: 1 }}>
                  <T v="lede" size={23} line={26}>{p.name}</T>
                  <T v="ops" c={color.secondary}>{p.duty} · {presenceLine(pr)}</T>
                </View>
              </Tap>
              {pr.state === 'expected' && !narrow ? (
                <TextLink label="Mark here" onPress={() => d.arrive(p.id, p.name)} accessibilityLabel={`Mark ${p.name} as arrived`} />
              ) : null}
            </View>
            {pr.state === 'expected' && narrow ? (
              <View style={{ marginLeft: 54, marginTop: -8 }}>
                <TextLink label="Mark here" onPress={() => d.arrive(p.id, p.name)} accessibilityLabel={`Mark ${p.name} as arrived`} />
              </View>
            ) : null}
            {i < present.length - 1 ? <Rule /> : null}
          </View>
        ))}
        {onLeave.map(({ p, pr }) => (
          <T key={p.id} v="meta" c={color.secondary} style={{ marginTop: 6 }}>
            {p.name} is on approved leave until {pr.state === 'leave' ? pr.until.split(' ')[0] : ''}.
          </T>
        ))}
      </View>

      {/* Kitchen — the meal is the hero: a split module, words left, image right */}
      <View style={{ marginTop: 40 }}>
        <View style={{ flexDirection: 'row', borderRadius: radius.md, overflow: 'hidden', backgroundColor: '#E4E6D9', minHeight: 300 }}>
          <View style={{ flex: 1.25, padding: 16, justifyContent: 'space-between' }}>
            <Eyebrow>{t('today.kitchen')} / Lunch</Eyebrow>
            <Tap onPress={d.editLunch} accessibilityLabel={`Lunch: ${d.lunchLines.join(' ')} Edit menu`} style={{ marginVertical: 12 }}>
              <T v="editorial" size={30} line={32} track={-0.6}>
                {l1} <T v="editorial" size={30} line={32} track={-0.6} italic>{l2}</T>
              </T>
            </Tap>
            <View>
              <T v="ops" c={color.secondary}>
                For {d.lunch?.servings ?? 4} people · {d.lunch?.status === 'shared' ? `Menu shared${d.lunch.sharedWith ? ' with ' + d.lunch.sharedWith : ''}` : 'Not yet shared'}
              </T>
              <TextLink label="Edit menu" onPress={d.editLunch} style={{ minHeight: 40 }} />
              <TextLink label={d.lunch?.status === 'shared' ? 'Share again' : 'Share the menu'} onPress={d.shareLunch} style={{ minHeight: 40 }} />
            </View>
          </View>
          <View style={{ flex: 1 }}>
            {photos.lunch ? (
              <Image source={photos.lunch} accessibilityLabel="Lunch" style={{ flex: 1, width: '100%' }} resizeMode="cover" />
            ) : (
              <>
                <Thali portrait width={colW * 0.44} height={300} />
                <T v="micro" c={color.ink} style={{ position: 'absolute', left: 8, bottom: 8, right: 8, opacity: 0.75, letterSpacing: 0 }}>Placeholder · photograph to come</T>
              </>
            )}
          </View>
        </View>
      </View>

      {/* Timeline */}
      <View style={{ marginTop: 32 }}>
        <Eyebrow>{t('today.next')}</Eyebrow>
        <Gap h={4} />
        {d.events.map((e, i) => (
          <View key={e.id}>
            <Rule />
            <View style={{ flexDirection: 'row', paddingVertical: 14, gap: 16 }}>
              <T v="ops" medium tabular style={{ width: 78, paddingTop: 3 }}>{fmtTime(e.at)}</T>
              <View style={{ flex: 1 }}>
                <T v="body" size={17} medium>{e.title}</T>
                <T v="ops" c={color.secondary}>
                  {e.who} · <T v="ops" c={e.otp ? color.vermilionText : color.secondary} medium={e.otp}>{e.note}</T>
                </T>
              </View>
            </View>
          </View>
        ))}
        <Rule />
      </View>

      {/* Tomorrow — the one dark moment */}
      <View style={{ marginTop: 40, backgroundColor: color.ink, borderRadius: radius.md, padding: 24, overflow: 'hidden' }}>
        <T v="micro" upper c={color.lichen}>Tomorrow · {DEMO.tomorrowShort}</T>
        <Gap h={10} />
        {lang === 'en' ? (
          <>
            <T v="editorial" size={34} line={36} c={color.chalk}>A head start on</T>
            <T v="editorial" size={34} line={36} c={color.chalk} italic>tomorrow.</T>
          </>
        ) : (
          <T v="editorial" size={30} line={34} c={color.chalk}>{t('today.headstart')}</T>
        )}
        <Gap h={10} />
        <T v="ops" c={color.inkSoft}>
          {d.tomorrowPlanned ? `${d.tomorrowPlanned} of 4 meals planned.` : 'No menu yet.'} Suresh is back; the full team is expected.
        </T>
        <Gap h={16} />
        <Ticks c={color.chalk} opacity={0.35} />
        <Gap h={16} />
        <Button dark label={t('today.planTomorrow')} arrow onPress={d.planTomorrow} />
      </View>
    </Screen>
  );
}
