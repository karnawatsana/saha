import React, { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useUI } from './ui';
import { T } from '@/design/T';
import { Tap } from '@/design/primitives';
import { color, layout } from '@/design/tokens';

export function Toast({ lifted, extra = 0 }: { lifted: boolean; extra?: number }) {
  const { toast, hideToast } = useUI();
  const inset = useSafeAreaInsets();
  const reduce = useReducedMotion();
  const p = useSharedValue(0);
  useEffect(() => { p.value = withTiming(toast ? 1 : 0, { duration: reduce ? 0 : 220 }); }, [toast, reduce, p]);
  const st = useAnimatedStyle(() => ({ opacity: p.value, transform: [{ translateY: (1 - p.value) * 12 }] }));
  if (!toast) return null;
  return (
    <Animated.View
      pointerEvents="box-none"
      accessibilityLiveRegion="polite"
      style={[{ position: 'absolute', left: 16, right: 16, bottom: inset.bottom + (lifted ? layout.tabBar + 12 : 16) + extra, zIndex: 80 }, st]}
    >
      <View style={{ backgroundColor: color.ink, borderRadius: 8, paddingLeft: 16, paddingRight: 8, minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <T v="ops" c={color.chalk} style={{ flex: 1, paddingVertical: 12 }}>{toast.message}</T>
        {toast.undo ? (
          <Tap onPress={() => { toast.undo?.(); hideToast(); }} style={{ minHeight: 44, justifyContent: 'center', paddingHorizontal: 12 }}>
            <T v="ops" medium c={color.chalk} style={{ textDecorationLine: 'underline' }}>Undo</T>
          </Tap>
        ) : null}
      </View>
    </Animated.View>
  );
}
