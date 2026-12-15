import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, TextInput, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Check, ChevronDown, ChevronUp, Minus, Plus, X } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { T } from '@/design/T';
import { Button, Eyebrow, Gap, Rule, Tap, TextLink } from '@/design/primitives';
import { color, font, MARGIN } from '@/design/tokens';
import { useStore } from '@/domain/store';
import { useUI } from '@/components/ui';
import { meal as getMeal } from '@/domain/selectors';
import { DEMO, library, slotLabel, slotTime } from '@/domain/seed';
import { fmtTime } from '@/domain/format';
import type { Meal, MealDay, MealSlot } from '@/domain/types';

const slots: MealSlot[] = ['breakfast', 'lunch', 'snacks', 'dinner'];

/** Meal planning — choose dishes slot by slot, set servings, share with the cook. */
export default function MealPlanner() {
  const params = useLocalSearchParams<{ day?: string; slot?: string }>();
  const day: MealDay = params.day === 'today' ? 'today' : 'tomorrow';
  const { state: s, dispatch } = useStore();
  const ui = useUI();
  const inset = useSafeAreaInsets();
  const firstOpen = (params.slot as MealSlot) || slots.find((k) => !getMeal(s, day, k)?.dishes.length) || 'lunch';
  const [open, setOpen] = useState<MealSlot | null>(firstOpen);
  const [custom, setCustom] = useState('');

  const planned = slots.filter((k) => !!getMeal(s, day, k)?.dishes.length);
  const drafts = planned.filter((k) => getMeal(s, day, k)?.status !== 'shared');
  const allShared = planned.length > 0 && drafts.length === 0;
  const lastShared = planned.map((k) => getMeal(s, day, k)?.sharedAt ?? 0).sort((a, b) => b - a)[0];

  const write = (slot: MealSlot, m: Meal | null) => dispatch({ type: 'meal', day, slot, meal: m });
  const current = (slot: MealSlot): Meal => getMeal(s, day, slot) ?? { dishes: [], servings: 4, status: 'draft' };

  const toggle = (slot: MealSlot, dish: string) => {
    const m = current(slot);
    const has = m.dishes.includes(dish);
    const dishes = has ? m.dishes.filter((x) => x !== dish) : [...m.dishes, dish];
    write(slot, dishes.length ? { ...m, dishes, status: 'draft' } : null);
  };
  const servings = (slot: MealSlot, delta: number) => {
    const m = current(slot);
    write(slot, { ...m, servings: Math.min(12, Math.max(1, m.servings + delta)), status: m.dishes.length ? 'draft' : m.status });
  };
  const addCustom = (slot: MealSlot) => {
    const v = custom.trim();
    if (!v) return;
    const m = current(slot);
    if (!m.dishes.includes(v)) write(slot, { ...m, dishes: [...m.dishes, v], status: 'draft' });
    setCustom('');
  };
  const share = () => {
    planned.forEach((k) => {
      const m = current(k);
      write(k, { ...m, status: 'shared', sharedWith: 'Kavita', sharedAt: DEMO.now });
    });
    ui.showToast(`${day === 'today' ? 'Today’s' : 'Tomorrow’s'} menu shared with Kavita.`);
  };
  const close = () => (router.canGoBack() ? router.back() : router.replace('/today'));

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: color.chalk }}>
      <View style={{ flex: 1 }}>
        <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: Math.max(inset.top, 8), paddingHorizontal: MARGIN, paddingBottom: 170 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 44 }}>
            <Eyebrow>{day === 'today' ? DEMO.todayLabel : DEMO.tomorrowLabel}</Eyebrow>
            <Tap onPress={close} accessibilityLabel="Close" style={{ width: 44, height: 44, marginRight: -10, alignItems: 'center', justifyContent: 'center' }}>
              <X size={22} color={color.ink} strokeWidth={1.5} />
            </Tap>
          </View>
          <T v="title" size={46} line={46} accessibilityRole="header" style={{ marginTop: 8 }}>{day === 'today' ? 'Today’s' : 'Plan'}</T>
          <T v="title" size={46} line={46} italic>{day === 'today' ? 'menu.' : 'tomorrow.'}</T>
          <Gap h={12} />
          <T v="ops" c={color.secondary} style={{ maxWidth: 300 }} accessibilityLiveRegion="polite">
            {allShared
              ? `Shared with Kavita at ${fmtTime(lastShared)}. She sees it before she arrives.`
              : planned.length
                ? `${planned.length} of 4 planned. ${drafts.length} not yet shared with Kavita.`
                : 'Choose from the household’s recipes, or add your own.'}
          </T>
          <Gap h={20} />

          {slots.map((k) => {
            const m = getMeal(s, day, k);
            const isOpen = open === k;
            const lib = library[k];
            const extras = (m?.dishes ?? []).filter((d) => !lib.includes(d));
            const options = [...extras, ...lib];
            return (
              <View key={k}>
                <Rule strong={false} />
                <Tap
                  onPress={() => setOpen(isOpen ? null : k)}
                  accessibilityState={{ expanded: isOpen }}
                  accessibilityLabel={`${slotLabel[k]}, ${slotTime[k]}. ${m?.dishes.length ? m.dishes.join(', ') : 'Not planned'}`}
                  style={{ flexDirection: 'row', alignItems: 'center', minHeight: 72, gap: 14, paddingVertical: 12 }}
                >
                  <T v="ops" tabular c={color.secondary} style={{ width: 62 }}>{slotTime[k]}</T>
                  <View style={{ flex: 1 }}>
                    <T v="lede" size={26} line={28}>{slotLabel[k]}</T>
                    <T v="ops" c={m?.dishes.length ? color.ink : color.secondary} numberOfLines={isOpen ? 1 : 2}>
                      {m?.dishes.length ? m.dishes.join(', ') : 'Not planned'}
                    </T>
                  </View>
                  {m?.dishes.length ? <T v="meta" medium c={color.secondary}>{m.status === 'shared' ? 'Shared' : 'Draft'}</T> : null}
                  {isOpen ? <ChevronUp size={18} color={color.ink} strokeWidth={1.5} /> : <ChevronDown size={18} color={color.ink} strokeWidth={1.5} />}
                </Tap>

                {isOpen ? (
                  <View style={{ paddingBottom: 18 }}>
                    {options.map((dish) => {
                      const on = !!m?.dishes.includes(dish);
                      return (
                        <Tap
                          key={dish}
                          onPress={() => toggle(k, dish)}
                          accessibilityRole="checkbox"
                          accessibilityState={{ checked: on }}
                          accessibilityLabel={dish}
                          style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 48, paddingLeft: 76, paddingRight: 4 }}
                        >
                          <T v="lede" size={20} line={24} medium={on} c={on ? color.ink : color.secondary}>{dish}</T>
                          <View style={{ width: 24, height: 24, borderRadius: 4, borderWidth: 1.25, borderColor: on ? color.ink : color.rule, backgroundColor: on ? color.ink : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
                            {on ? <Check size={15} color={color.chalk} strokeWidth={2.25} /> : null}
                          </View>
                        </Tap>
                      );
                    })}
                    {/* add own dish */}
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 76, marginTop: 6, borderBottomWidth: 1, borderBottomColor: color.rule }}>
                      <TextInput
                        value={custom}
                        onChangeText={setCustom}
                        placeholder="Add a dish"
                        placeholderTextColor={color.secondary}
                        accessibilityLabel={`Add a dish to ${slotLabel[k]}`}
                        returnKeyType="done"
                        onSubmitEditing={() => addCustom(k)}
                        style={{ flex: 1, fontFamily: font.sans, fontSize: 15, color: color.ink, minHeight: 48, outlineStyle: 'none' as any }}
                      />
                      <TextLink label="Add" onPress={() => addCustom(k)} />
                    </View>
                    {/* servings */}
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 76, marginTop: 14, gap: 12 }}>
                      <T v="ops" c={color.secondary} style={{ flex: 1 }}>For {m?.servings ?? 4} people</T>
                      <Tap onPress={() => servings(k, -1)} accessibilityLabel="Fewer people" style={{ width: 44, height: 44, borderRadius: 6, borderWidth: 1, borderColor: color.ink, alignItems: 'center', justifyContent: 'center' }}>
                        <Minus size={18} color={color.ink} strokeWidth={1.5} />
                      </Tap>
                      <Tap onPress={() => servings(k, 1)} accessibilityLabel="More people" style={{ width: 44, height: 44, borderRadius: 6, borderWidth: 1, borderColor: color.ink, alignItems: 'center', justifyContent: 'center' }}>
                        <Plus size={18} color={color.ink} strokeWidth={1.5} />
                      </Tap>
                    </View>
                  </View>
                ) : null}
              </View>
            );
          })}
          <Rule />
        </ScrollView>

        <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: color.chalk, borderTopWidth: 1, borderTopColor: color.rule, paddingHorizontal: MARGIN, paddingTop: 12, paddingBottom: Math.max(inset.bottom, 16) }}>
          <Button
            label={allShared ? 'Shared with Kavita' : drafts.length ? `Share with Kavita` : 'Choose a dish to share'}
            arrow={!allShared}
            disabled={!drafts.length}
            onPress={share}
            accessibilityLabel={allShared ? 'Menu shared with Kavita' : 'Share menu with Kavita'}
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
