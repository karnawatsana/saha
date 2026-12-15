import React, { useMemo } from 'react';
import Svg, { Defs, G, Line, LinearGradient, Polygon, Rect, Stop } from 'react-native-svg';
import { color } from '../tokens';

/**
 * "Courtyard" — an engraved study of four residential blocks.
 * Front faces are drawn as vertical hairlines that dissolve toward the base;
 * side faces are solid ink; roofs are open outlines. A single vermilion
 * window is the only colour: one light on, someone is home.
 */
type Block = { x: number; w: number; top: number; bottom: number; d: number; step?: number; slope?: boolean };

const blocks: Block[] = [
  { x: 118, w: 70, top: 70, bottom: 330, d: 26, step: 2.1, slope: true },
  { x: 40, w: 66, top: 132, bottom: 330, d: 24, step: 2.4 },
  { x: 198, w: 64, top: 160, bottom: 330, d: 26, step: 2.4 },
  { x: 100, w: 70, top: 214, bottom: 330, d: 24, step: 2.8 },
];

export function Towers({ width = 300, height = 340, ink = color.ink, bg = color.chalk }: { width?: number; height?: number; ink?: string; bg?: string }) {
  const parts = useMemo(() => blocks.map((b, i) => {
    const k = 0.5; // iso rise
    const front = { x: b.x, y: b.top, w: b.w, h: b.bottom - b.top };
    const sideTop = b.top;
    const lines: number[] = [];
    for (let x = b.x + 1.5; x < b.x + b.w; x += b.step ?? 2.4) lines.push(x);
    const dy = b.d * k;
    const roof = b.slope
      ? `${b.x},${b.top} ${b.x + b.w * 0.5},${b.top - 22} ${b.x + b.w + b.d},${b.top - dy - 22} ${b.x + b.w + b.d},${b.top - dy} ${b.x + b.w},${b.top}`
      : `${b.x},${b.top} ${b.x + b.w},${b.top} ${b.x + b.w + b.d},${b.top - dy} ${b.x + b.d},${b.top - dy}`;
    const side = `${b.x + b.w},${sideTop} ${b.x + b.w + b.d},${sideTop - dy} ${b.x + b.w + b.d},${b.bottom - dy} ${b.x + b.w},${b.bottom}`;
    return { b, i, front, lines, roof, side };
  }), []);

  return (
    <Svg width={width} height={height} viewBox="0 0 300 340" accessibilityLabel="Engraved illustration of four residential blocks" role="img">
      <Defs>
        {blocks.map((b, i) => (
          <React.Fragment key={i}>
            <LinearGradient id={`fade${i}`} gradientUnits="userSpaceOnUse" x1="0" y1={b.top} x2="0" y2={b.bottom}>
              <Stop offset="0" stopColor={ink} stopOpacity="1" />
              <Stop offset="0.6" stopColor={ink} stopOpacity="0.7" />
              <Stop offset="1" stopColor={ink} stopOpacity="0" />
            </LinearGradient>
            <LinearGradient id={`side${i}`} gradientUnits="userSpaceOnUse" x1="0" y1={b.top} x2="0" y2={b.bottom}>
              <Stop offset="0" stopColor={ink} stopOpacity="1" />
              <Stop offset="0.5" stopColor={ink} stopOpacity="0.8" />
              <Stop offset="1" stopColor={ink} stopOpacity="0" />
            </LinearGradient>
          </React.Fragment>
        ))}
      </Defs>
      {parts.map(({ b, i, lines, roof, side }) => (
        <G key={i}>
          <Rect x={b.x} y={b.top} width={b.w} height={b.bottom - b.top} fill={bg} />
          {lines.map((x, j) => (
            <Line key={j} x1={x} y1={b.top} x2={x} y2={b.bottom} stroke={`url(#fade${i})`} strokeWidth={1} />
          ))}
          <Polygon points={side} fill={`url(#side${i})`} />
          <Polygon points={roof} fill={bg} stroke={ink} strokeWidth={1.4} strokeLinejoin="round" />
        </G>
      ))}
      {/* the one lit window */}
      <Rect x={146} y={150} width={7} height={11} fill={color.vermilion} />
    </Svg>
  );
}
