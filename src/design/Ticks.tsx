import React from 'react';
import { View } from 'react-native';
import { color } from './tokens';

/** A hairline scale — borrowed from instrument dials, used as quiet texture. */
export function Ticks({ n = 41, height = 18, c = color.ink, opacity = 0.5, major = 5 }: { n?: number; height?: number; c?: string; opacity?: number; major?: number }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height, opacity }} accessibilityElementsHidden importantForAccessibility="no">
      {Array.from({ length: n }).map((_, i) => (
        <View key={i} style={{ width: 1, height: i % major === 0 ? height : height * 0.55, backgroundColor: c }} />
      ))}
    </View>
  );
}
