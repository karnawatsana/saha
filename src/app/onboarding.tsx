import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, Check } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { T } from '@/design/T';
import { Button, Eyebrow, Gap, Initial, Rule, Tap } from '@/design/primitives';
import { color, font, MARGIN } from '@/design/tokens';
import { LANGS, Lang, useI18n, useT } from '@/i18n';
import { useStore } from '@/domain/store';
import { family, staff } from '@/domain/selectors';

/** Three quiet steps: a name, a language, a look at the demo household. */
export default function Onboarding() {
  const t = useT();
  const { lang } = useI18n();
  const inset = useSafeAreaInsets();
  const { state, dispatch } = useStore();
  const [step, setStep] = useState(0);
  const [name, setName] = useState(state.household.name);
  const [city, setCity] = useState(state.household.city);
  const total = 3;

  const next = () => {
    if (step < total - 1) setStep(step + 1);
    else {
      dispatch({ type: 'onboard', name, city, lang });
      router.replace('/today');
    }
  };
  const back = () => (step === 0 ? router.back() : setStep(step - 1));
  const display = name.trim() || 'Your home';

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: color.chalk }}>
      <View style={{ flex: 1, paddingTop: Math.max(inset.top, 12), paddingHorizontal: MARGIN }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 44 }}>
          <Tap onPress={back} accessibilityLabel={t('onb.back')} style={{ width: 44, height: 44, marginLeft: -10, alignItems: 'center', justifyContent: 'center' }}>
            <ArrowLeft size={22} color={color.ink} strokeWidth={1.5} />
          </Tap>
          <T v="meta" tabular c={color.secondary}>{step + 1} {t('onb.step')} {total}</T>
        </View>
        <View style={{ flexDirection: 'row', gap: 6, marginTop: 4 }} accessibilityElementsHidden>
          {Array.from({ length: total }).map((_, i) => (
            <View key={i} style={{ flex: 1, height: 2, backgroundColor: i <= step ? color.ink : color.rule }} />
          ))}
        </View>

        <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: 36, paddingBottom: 24 }}>
          {step === 0 ? (
            <View>
              <T v="title" accessibilityRole="header">{t('onb.nameQ1')}</T>
              <T v="title" italic>{t('onb.nameQ2')}</T>
              <Gap h={36} />
              <T v="meta" c={color.secondary}>Household name</T>
              <TextInput
                value={name} onChangeText={setName} accessibilityLabel="Household name" placeholder="Pune home" placeholderTextColor={color.rule}
                autoCapitalize="words" returnKeyType="next"
                style={{ fontFamily: font.serif, fontSize: 36, letterSpacing: -0.8, color: color.ink, paddingVertical: 8, borderBottomWidth: 1.5, borderBottomColor: color.ink, outlineStyle: 'none' as any }}
              />
              <Gap h={28} />
              <T v="meta" c={color.secondary}>City</T>
              <TextInput
                value={city} onChangeText={setCity} accessibilityLabel="City" placeholder="Pune" placeholderTextColor={color.rule}
                autoCapitalize="words" returnKeyType="done" onSubmitEditing={next}
                style={{ fontFamily: font.sans, fontSize: 18, color: color.ink, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: color.rule, outlineStyle: 'none' as any }}
              />
              <Gap h={20} />
              <T v="ops" c={color.secondary}>You can add more residences later. Each one keeps its own people, plans and menus.</T>
            </View>
          ) : null}

          {step === 1 ? (
            <View>
              <T v="title" accessibilityRole="header">{t('onb.langQ1')}</T>
              <T v="title" italic>{t('onb.langQ2')}</T>
              <Gap h={28} />
              <Rule />
              {LANGS.map((l) => {
                const on = lang === l.code;
                return (
                  <View key={l.code}>
                    <Tap
                      onPress={() => dispatch({ type: 'lang', lang: l.code as Lang })}
                      accessibilityRole="radio" accessibilityState={{ selected: on }} accessibilityLabel={`${l.label}, ${l.native}`}
                      style={{ minHeight: 76, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
                    >
                      <View>
                        <T serif size={34} line={42} track={-0.6} c={color.ink} style={{ fontFamily: l.code === 'en' ? font.serif : font.deSerif }}>{l.native}</T>
                        <T v="meta" c={color.secondary} style={{ fontFamily: font.sans }}>{l.label}</T>
                      </View>
                      <View style={{ width: 28, height: 28, borderRadius: 14, borderWidth: 1.25, borderColor: color.ink, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? color.ink : 'transparent' }}>
                        {on ? <Check size={16} color={color.chalk} strokeWidth={2} /> : null}
                      </View>
                    </Tap>
                    <Rule />
                  </View>
                );
              })}
              <Gap h={16} />
              <T v="ops" c={color.secondary}>Hindi and Marathi are shown with Noto Devanagari. Your team can each choose their own language later.</T>
            </View>
          ) : null}

          {step === 2 ? (
            <View>
              <T v="title" accessibilityRole="header">{display}</T>
              <T v="title" italic>{t('onb.doneA')}</T>
              <Gap h={28} />
              <Eyebrow>Family</Eyebrow>
              <Gap h={4} />
              {family(state).map((p) => (
                <View key={p.id}>
                  <Rule />
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 56 }}>
                    <Initial name={p.name} size={36} tone="outline" />
                    <T v="lede" size={22} style={{ flex: 1 }}>{p.name}</T>
                    <T v="ops" c={color.secondary}>{p.admin ? 'Administrator' : p.role}</T>
                  </View>
                </View>
              ))}
              <Rule />
              <Gap h={24} />
              <Eyebrow>Household team</Eyebrow>
              <Gap h={4} />
              {staff(state).map((p) => (
                <View key={p.id}>
                  <Rule />
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 56 }}>
                    <Initial name={p.name} size={36} />
                    <T v="lede" size={22} style={{ flex: 1 }}>{p.name}</T>
                    <T v="ops" c={color.secondary}>{p.role}</T>
                  </View>
                </View>
              ))}
              <Rule />
              <Gap h={20} />
              <T v="ops" c={color.secondary}>
                Demo content: everyone here is fictional, and everything stays on this device. Saha never asks for banking, UPI or login OTPs.
              </T>
            </View>
          ) : null}
        </ScrollView>

        <View style={{ paddingBottom: Math.max(inset.bottom, 20), paddingTop: 8 }}>
          <Button label={step === total - 1 ? t('onb.open') : t('onb.next')} arrow onPress={next} disabled={step === 0 && !name.trim()} />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
