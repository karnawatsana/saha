import React, { useEffect, useRef, useState } from 'react';
import { Dimensions, KeyboardAvoidingView, PanResponder, Platform, Pressable, ScrollView, View } from 'react-native';
import Animated, { Easing, runOnJS, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { color, radius } from '@/design/tokens';

/**
 * Native-feeling bottom sheet: scrim, slide-up, drag-handle to dismiss,
 * keyboard-aware, honours reduced motion. Content scrolls if it outgrows 88% of the screen.
 */
export function Sheet({ visible, onClose, children, label }: { visible: boolean; onClose: () => void; children: React.ReactNode; label: string }) {
  const inset = useSafeAreaInsets();
  const reduce = useReducedMotion();
  const H = Dimensions.get('window').height;
  const y = useSharedValue(H);
  const scrim = useSharedValue(0);
  const [mounted, setMounted] = useState(visible);
  const dur = reduce ? 0 : 280;

  useEffect(() => {
    if (visible) {
      setMounted(true);
      y.value = withTiming(0, { duration: dur, easing: Easing.out(Easing.cubic) });
      scrim.value = withTiming(1, { duration: dur });
    } else if (mounted) {
      scrim.value = withTiming(0, { duration: dur });
      y.value = withTiming(H, { duration: dur, easing: Easing.in(Easing.cubic) }, (done) => {
        if (done) runOnJS(setMounted)(false);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  const startY = useRef(0);
  const pan = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: () => { startY.current = y.value; },
      onPanResponderMove: (_, g) => { y.value = Math.max(0, g.dy); },
      onPanResponderRelease: (_, g) => {
        if (g.dy > 90 || g.vy > 0.9) onCloseRef.current();
        else y.value = withTiming(0, { duration: 180 });
      },
    }),
  ).current;
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const sheetStyle = useAnimatedStyle(() => ({ transform: [{ translateY: y.value }] }));
  const scrimStyle = useAnimatedStyle(() => ({ opacity: scrim.value }));

  if (!mounted) return null;
  return (
    <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 50 }} pointerEvents="box-none">
      <Animated.View style={[{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(37,40,34,0.46)' }, scrimStyle]}>
        <Pressable style={{ flex: 1 }} onPress={onClose} accessibilityLabel="Close" accessibilityRole="button" />
      </Animated.View>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1, justifyContent: 'flex-end' }}
        pointerEvents="box-none"
      >
        <Animated.View
          accessibilityViewIsModal
          accessibilityLabel={label}
          style={[
            {
              backgroundColor: color.chalk, borderTopLeftRadius: radius.sheet, borderTopRightRadius: radius.sheet,
              maxHeight: H * 0.9, paddingBottom: Math.max(inset.bottom, 16),
              shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 24, shadowOffset: { width: 0, height: -6 },
            },
            sheetStyle,
          ]}
        >
          <View {...pan.panHandlers} style={{ alignItems: 'center', paddingTop: 10, paddingBottom: 6, height: 28 }} accessibilityElementsHidden>
            <View style={{ width: 36, height: 4, borderRadius: 2, backgroundColor: color.rule }} />
          </View>
          <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 8 }}>
            {children}
          </ScrollView>
        </Animated.View>
      </KeyboardAvoidingView>
    </View>
  );
}
