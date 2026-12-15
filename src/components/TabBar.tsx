import React from 'react';
import { View } from 'react-native';
import type { BottomTabBarProps } from 'expo-router/build/layouts/Tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CalendarRange, Ellipsis, MessageSquare, Sun, Users } from 'lucide-react-native';
import { T } from '@/design/T';
import { Tap } from '@/design/primitives';
import { color, layout } from '@/design/tokens';
import { useT } from '@/i18n';
import { useStore } from '@/domain/store';
import { pendingLeave } from '@/domain/selectors';

const tabs = {
  today: { key: 'nav.today', Icon: Sun },
  people: { key: 'nav.people', Icon: Users },
  plan: { key: 'nav.plan', Icon: CalendarRange },
  inbox: { key: 'nav.inbox', Icon: MessageSquare },
  more: { key: 'nav.more', Icon: Ellipsis },
} as const;

/**
 * Icon + label, deliberately quiet. Active state is carried by three signals —
 * ink colour, medium weight and a short vermilion rule above the icon —
 * so it never depends on colour alone.
 */
export function TabBar({ state, emitter, navigateToTab }: BottomTabBarProps) {
  const inset = useSafeAreaInsets();
  const t = useT();
  const { state: s } = useStore();
  const unread = pendingLeave(s).length;
  return (
    <View
      accessibilityRole="tablist"
      style={{
        position: 'absolute', left: 0, right: 0, bottom: 0, height: layout.tabBar + inset.bottom, paddingBottom: inset.bottom,
        backgroundColor: color.chalk, borderTopWidth: 1, borderTopColor: color.rule, flexDirection: 'row',
      }}
    >
      {state.routes.map((route, i) => {
        const def = tabs[route.name as keyof typeof tabs];
        if (!def) return null;
        const active = state.index === i;
        const c = active ? color.ink : color.secondary;
        const label = t(def.key);
        const count = route.name === 'inbox' ? unread : 0;
        return (
          <Tap
            key={route.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            accessibilityLabel={count ? `${label}, ${count} waiting` : label}
            onPress={() => {
              const e = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
              if (!active && !e.defaultPrevented) navigateToTab(route.key);
            }}
            style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 4 }}
          >
            <View style={{ position: 'absolute', top: -1, width: 20, height: 2, backgroundColor: active ? color.vermilion : 'transparent' }} />
            <View>
              <def.Icon size={22} color={c} strokeWidth={active ? 1.75 : 1.4} />
              {count ? (
                <T v="micro" medium c={color.vermilionText} style={{ position: 'absolute', top: -6, right: -10 }}>{count}</T>
              ) : null}
            </View>
            <T v="micro" size={11} track={0.1} medium={active} c={c}>{label}</T>
          </Tap>
        );
      })}
    </View>
  );
}
