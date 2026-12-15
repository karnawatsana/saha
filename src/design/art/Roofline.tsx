import React from 'react';
import Svg, { Circle, Line, Polyline } from 'react-native-svg';
import { color } from '../tokens';

/** Three saw-tooth roofs against a lichen disc — a quiet architectural mark for the Today opening. */
export function Roofline({ width = 110, height = 98 }: { width?: number; height?: number }) {
  const ink = color.ink;
  return (
    <Svg width={width} height={height} viewBox="0 0 110 98" role="img" accessibilityLabel="Line drawing of three roofs">
      <Circle cx={66} cy={40} r={40} fill={color.lichen} />
      <Polyline points="14,92 14,34 30,16 30,92" fill="none" stroke={ink} strokeWidth={1.4} strokeLinejoin="round" />
      <Polyline points="30,92 30,34 46,16 46,92" fill="none" stroke={ink} strokeWidth={1.4} strokeLinejoin="round" />
      <Polyline points="46,92 46,34 62,16 62,92" fill="none" stroke={ink} strokeWidth={1.4} strokeLinejoin="round" />
      <Line x1={4} y1={92} x2={106} y2={92} stroke={ink} strokeWidth={1.4} />
    </Svg>
  );
}
