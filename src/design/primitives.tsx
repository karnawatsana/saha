import React from 'react';
import { Image, Pressable, PressableProps, StyleProp, View, ViewStyle, ScrollView, ScrollViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowRight, ArrowUpRight } from 'lucide-react-native';
import { T, TProps, hairline } from './T';
import { color, layout, MARGIN, radius } from './tokens';

export function Rule({ c = color.rule, style, strong }: { c?: string; style?: StyleProp<ViewStyle>; strong?: boolean }) {
  return <View style={[{ height: strong ? 1.5 : hairline, backgroundColor: strong ? color.ink : c }, style]} />;
}

export const Gap = ({ h = 8, w }: { h?: number; w?: number }) => <View style={{ height: h, width: w }} />;

/** Page scroller with safe-area handling and room for the tab bar. */
export function Screen({
  children, tab = true, pad = true, contentStyle, ...rest
}: ScrollViewProps & { tab?: boolean; pad?: boolean; contentStyle?: StyleProp<ViewStyle> }) {
  const inset = useSafeAreaInsets();
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: color.chalk }}
      contentContainerStyle={[
        {
          paddingTop: Math.max(inset.top, 12),
          paddingHorizontal: pad ? MARGIN : 0,
          paddingBottom: (tab ? layout.tabBar + inset.bottom : inset.bottom) + 32,
        },
        contentStyle,
      ]}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      contentInsetAdjustmentBehavior="never"
      {...rest}
    >
      {children}
    </ScrollView>
  );
}

type PressProps = Omit<PressableProps, 'style'> & { style?: StyleProp<ViewStyle>; children?: React.ReactNode };
/** Pressable with a quiet pressed state. */
export function Tap({ style, children, ...rest }: PressProps) {
  return (
    <Pressable
      accessibilityRole="button"
      style={({ pressed }) => [style, pressed && { opacity: 0.55 }]}
      {...rest}
    >
      {children}
    </Pressable>
  );
}

export function Button({
  label, onPress, variant = 'primary', arrow, disabled, dark, style, accessibilityLabel,
}: {
  label: string; onPress?: () => void; variant?: 'primary' | 'outline' | 'quiet'; arrow?: boolean;
  disabled?: boolean; dark?: boolean; style?: StyleProp<ViewStyle>; accessibilityLabel?: string;
}) {
  const primary = variant === 'primary';
  const fg = dark ? (primary ? color.ink : color.chalk) : primary ? color.chalk : color.ink;
  const bg = primary ? (dark ? color.chalk : color.ink) : 'transparent';
  const bd = variant === 'outline' ? (dark ? color.chalk : color.ink) : 'transparent';
  return (
    <Tap
      onPress={onPress}
      disabled={disabled}
      accessibilityLabel={accessibilityLabel ?? label}
      style={[
        {
          minHeight: 52, borderRadius: 6, backgroundColor: bg, borderWidth: 1, borderColor: bd,
          flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10,
          paddingHorizontal: 20, opacity: disabled ? 0.4 : 1,
        },
        style,
      ]}
    >
      <T v="body" medium c={fg}>{label}</T>
      {arrow ? <ArrowRight size={18} color={fg} strokeWidth={1.5} /> : null}
    </Tap>
  );
}

/** Underlined text action — the default secondary action in Saha. */
export function TextLink({
  label, onPress, c = color.ink, arrow, up, size = 14, accessibilityLabel, style,
}: {
  label: string; onPress?: () => void; c?: string; arrow?: boolean; up?: boolean; size?: number;
  accessibilityLabel?: string; style?: StyleProp<ViewStyle>;
}) {
  return (
    <Tap
      onPress={onPress}
      accessibilityLabel={accessibilityLabel ?? label}
      hitSlop={{ top: 12, bottom: 12, left: 8, right: 8 }}
      style={[{ minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 6 }, style]}
    >
      <T v="ops" size={size} medium c={c} style={{ textDecorationLine: 'underline', textDecorationColor: c }}>{label}</T>
      {arrow ? <ArrowRight size={size + 2} color={c} strokeWidth={1.5} /> : null}
      {up ? <ArrowUpRight size={size + 2} color={c} strokeWidth={1.5} /> : null}
    </Tap>
  );
}

/** Small state glyph. Always paired with words — colour is never the only signal. */
export function Glyph({ kind, size = 9, c = color.ink }: { kind: 'here' | 'expected' | 'leave' | 'attention' | 'done'; size?: number; c?: string }) {
  const s = size;
  if (kind === 'here' || kind === 'done')
    return <View style={{ width: s, height: s, borderRadius: s / 2, backgroundColor: c }} />;
  if (kind === 'expected')
    return <View style={{ width: s, height: s, borderRadius: s / 2, borderWidth: 1.25, borderColor: c }} />;
  if (kind === 'leave')
    return <View style={{ width: s + 2, height: 1.5, backgroundColor: c }} />;
  return <View style={{ width: s, height: s, backgroundColor: color.vermilion, transform: [{ rotate: '45deg' }] }} />;
}

/** Refined initial. Honest portraits will replace these when photographs exist. */
export function Initial({ name, size = 44, tone = 'lichen', dark, photo }: { name: string; size?: number; tone?: 'lichen' | 'mineral' | 'outline'; dark?: boolean; photo?: import('react-native').ImageSourcePropType }) {
  if (photo) return <Image source={photo} accessibilityIgnoresInvertColors style={{ width: size, height: size, borderRadius: radius.sm + 2 }} />;
  const bg = tone === 'lichen' ? color.lichen : tone === 'mineral' ? color.mineral : 'transparent';
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no"
      style={{
        width: size, height: size, borderRadius: radius.sm + 2, backgroundColor: bg,
        borderWidth: tone === 'outline' ? 1 : 0, borderColor: dark ? color.chalk : color.ink,
        alignItems: 'center', justifyContent: 'center',
      }}
    >
      <T serif italic size={size * 0.5} line={size * 0.6} c={dark ? color.chalk : color.ink} track={0}>{name.charAt(0)}</T>
    </View>
  );
}

export function Eyebrow(props: TProps) {
  return <T v="micro" upper c={color.secondary} {...props} />;
}
