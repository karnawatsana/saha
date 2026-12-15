import React from 'react';
import { View, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Towers } from '@/design/art/Towers';
import { Wordmark } from '@/design/Wordmark';
import { T } from '@/design/T';
import { Button, Gap } from '@/design/primitives';
import { color, layout, MARGIN } from '@/design/tokens';
import { useI18n, useT } from '@/i18n';

/** Welcome — an engraved courtyard dissolving into the promise. */
export default function Welcome() {
  const t = useT();
  const { lang } = useI18n();
  const inset = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const W = Math.min(width, layout.maxWidth);
  const artH = Math.max(240, Math.min(height * 0.56, 430));
  const artW = artH * (300 / 340);
  const head = lang === 'en' ? Math.min(54, (W - 48) / 6.4) : 40;
  return (
    <View style={{ flex: 1, backgroundColor: color.chalk, paddingTop: Math.max(inset.top, 16), paddingBottom: Math.max(inset.bottom, 20), paddingHorizontal: MARGIN }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 40 }}>
        <Wordmark size={30} />
      </View>
      <Animated.View entering={FadeIn.duration(900)} style={{ alignItems: 'flex-end', marginTop: 4, marginRight: -8 }}>
        <Towers width={artW} height={artH} />
      </Animated.View>
      <View style={{ flex: 1 }} />
      <Animated.View entering={FadeInDown.delay(250).duration(600)} style={{ marginTop: -Math.round(artH * 0.12) }}>
        <T v="display" size={head} line={head * 0.98} track={-head * 0.035} accessibilityRole="header">{t('welcome.line1')}</T>
        <T v="display" size={head} line={head * 0.98} track={-head * 0.035} italic>{t('welcome.line2')}</T>
        <Gap h={14} />
        <T v="body" c={color.secondary} style={{ maxWidth: 290 }}>{t('welcome.sub')}</T>
      </Animated.View>
      <Gap h={24} />
      <Animated.View entering={FadeInDown.delay(450).duration(600)}>
        <Button label={t('welcome.cta')} arrow onPress={() => router.push('/onboarding')} />
        <T v="micro" c={color.secondary} align="center" style={{ marginTop: 14 }}>{t('welcome.demo')}</T>
      </Animated.View>
    </View>
  );
}
