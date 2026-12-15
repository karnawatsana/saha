import React from 'react';
import Svg, { Circle, G, Line, Rect, Path } from 'react-native-svg';
import { color } from '../tokens';

/**
 * Temporary placeholder for kitchen photography: a top-down still life drawn
 * as architectural plan — one plate, three bowls, hatched fills.
 * Replace with an observational photograph of the actual meal.
 */
export function Thali({ width = 320, height = 200, portrait = false, ink = color.ink, ground = color.lichen, paper = color.chalk }: { width?: number; height?: number; portrait?: boolean; ink?: string; ground?: string; paper?: string }) {
  const hatch = (cx: number, cy: number, r: number, n = 9, a = 0) => {
    const out: React.ReactNode[] = [];
    for (let i = -n; i <= n; i++) {
      const off = (i / n) * r;
      const h = Math.sqrt(Math.max(r * r - off * off, 0));
      out.push(<Line key={i} x1={cx + off} y1={cy - h} x2={cx + off} y2={cy + h} stroke={ink} strokeWidth={0.8} transform={`rotate(${a} ${cx} ${cy})`} />);
    }
    return out;
  };
  if (portrait) {
    return (
      <Svg width={width} height={height} viewBox="0 0 160 300" preserveAspectRatio="xMidYMid slice" role="img" accessibilityLabel="Plan-view illustration of a plate with two bowls">
        <Rect width={160} height={300} fill={ground} />
        <Circle cx={80} cy={96} r={64} fill={paper} stroke={ink} strokeWidth={1.4} />
        <Circle cx={80} cy={96} r={51} fill="none" stroke={ink} strokeWidth={0.8} />
        <G>{hatch(66, 100, 26, 11, 20)}</G>
        <Circle cx={66} cy={100} r={26} fill="none" stroke={ink} strokeWidth={1.1} />
        {[0, 1, 2, 3, 4].map((i) => (
          <Path key={i} d={`M${92 + i * 4} ${72 + i * 7} q 9 4 12 12`} stroke={ink} strokeWidth={1.6} fill="none" strokeLinecap="round" />
        ))}
        <Circle cx={52} cy={230} r={34} fill={paper} stroke={ink} strokeWidth={1.4} />
        <Circle cx={52} cy={230} r={26} fill={color.vermilion} opacity={0.9} />
        <Circle cx={52} cy={230} r={26} fill="none" stroke={ink} strokeWidth={0.8} />
        <Circle cx={116} cy={246} r={26} fill={paper} stroke={ink} strokeWidth={1.4} />
        <G>{hatch(116, 246, 19, 7, 0)}</G>
      </Svg>
    );
  }
  return (
    <Svg width={width} height={height} viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" role="img" accessibilityLabel="Plan-view illustration of a plate with three bowls">
      <Rect width={320} height={200} fill={ground} />
      {/* table edge */}
      <Line x1={0} y1={176} x2={320} y2={176} stroke={ink} strokeWidth={0.8} opacity={0.35} />
      {/* plate */}
      <Circle cx={118} cy={96} r={72} fill={paper} stroke={ink} strokeWidth={1.4} />
      <Circle cx={118} cy={96} r={58} fill="none" stroke={ink} strokeWidth={0.8} />
      {/* rice mound, hatched */}
      <G>{hatch(100, 100, 30, 12, 20)}</G>
      <Circle cx={100} cy={100} r={30} fill="none" stroke={ink} strokeWidth={1.1} />
      {/* bhindi: short strokes */}
      {[0, 1, 2, 3, 4].map((i) => (
        <Path key={i} d={`M${142 + i * 5} ${70 + i * 8} q 10 4 14 14`} stroke={ink} strokeWidth={1.6} fill="none" strokeLinecap="round" />
      ))}
      {/* bowls */}
      <Circle cx={236} cy={62} r={34} fill={paper} stroke={ink} strokeWidth={1.4} />
      <Circle cx={236} cy={62} r={26} fill={color.vermilion} opacity={0.9} />
      <Circle cx={236} cy={62} r={26} fill="none" stroke={ink} strokeWidth={0.8} />
      <Circle cx={252} cy={146} r={30} fill={paper} stroke={ink} strokeWidth={1.4} />
      <G>{hatch(252, 146, 22, 8, 0)}</G>
      <Circle cx={196} cy={158} r={14} fill={paper} stroke={ink} strokeWidth={1.2} />
    </Svg>
  );
}
