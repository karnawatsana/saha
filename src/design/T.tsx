import React from 'react';
import { Text, TextProps, TextStyle, StyleSheet } from 'react-native';
import { color, font, type, TypeVariant } from './tokens';
import { useI18n } from '@/i18n';

export type TProps = TextProps & {
  v?: TypeVariant;
  /** force serif/sans regardless of variant default */
  serif?: boolean;
  italic?: boolean;
  medium?: boolean;
  c?: string;
  size?: number;
  line?: number;
  track?: number;
  align?: TextStyle['textAlign'];
  upper?: boolean;
  tabular?: boolean;
};

/**
 * The one text primitive. Chooses Newsreader/Geist — or the Noto Devanagari
 * pair for Hindi and Marathi — and compensates line-height for Devanagari.
 * Display sizes cap at 1.25× system text scaling so layouts never break.
 */
export function T({
  v = 'body', serif, italic, medium, c = color.ink, size, line, track, align, upper, tabular,
  style, children, maxFontSizeMultiplier, ...rest
}: TProps) {
  const { lang } = useI18n();
  const spec = type[v] as { size: number; line: number; track: number; serif: boolean; medium?: boolean };
  const isSerif = serif ?? spec.serif;
  const isMedium = medium ?? spec.medium ?? false;
  const dev = lang !== 'en';
  let family: string;
  if (dev) family = isSerif ? (isMedium ? font.deSerifMedium : font.deSerif) : (isMedium ? font.deSansMedium : font.deSans);
  else if (isSerif) family = italic ? (isMedium ? font.serifMediumItalic : font.serifItalic) : (isMedium ? font.serifMedium : font.serif);
  else family = isMedium ? font.sansMedium : font.sans;
  const fs = size ?? spec.size;
  const base: TextStyle = {
    fontFamily: family,
    fontSize: fs,
    lineHeight: dev ? Math.max(line ?? spec.line, fs * (fs >= 28 ? 1.3 : 1.45)) : (line ?? spec.line),
    letterSpacing: dev ? 0 : (track ?? spec.track),
    color: c,
    textAlign: align,
    ...(upper ? { textTransform: 'uppercase' } : null),
    ...(tabular ? { fontVariant: ['tabular-nums'] } : null),
    ...(dev && italic ? { fontStyle: 'normal' } : null),
  };
  const big = fs >= 28;
  return (
    <Text
      allowFontScaling
      maxFontSizeMultiplier={maxFontSizeMultiplier ?? (big ? 1.2 : 1.5)}
      style={[base, style]}
      {...rest}
    >
      {children}
    </Text>
  );
}

export const hairline = StyleSheet.hairlineWidth > 0.5 ? StyleSheet.hairlineWidth : 1;
