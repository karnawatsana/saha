import React from 'react';
import { Text, View } from 'react-native';
import { color, font } from './tokens';

/**
 * saha.  — lowercase Newsreader Medium, tightly tracked, with a vermilion full stop.
 * The final period is pulled in by ~0.04em so it reads as part of the word
 * (a full stop that closes the thought), not as punctuation floating after it.
 */
export function Wordmark({ size = 28, c = color.ink, accent = color.vermilion }: { size?: number; c?: string; accent?: string }) {
  return (
    <View accessible accessibilityRole="header" accessibilityLabel="saha">
      <Text
        allowFontScaling={false}
        style={{ fontFamily: font.serifMedium, fontSize: size, lineHeight: size * 1.05, letterSpacing: -size * 0.035, color: c, includeFontPadding: false }}
      >
        saha
        <Text style={{ color: accent, letterSpacing: 0, marginLeft: -size * 0.04 }}>.</Text>
      </Text>
    </View>
  );
}
