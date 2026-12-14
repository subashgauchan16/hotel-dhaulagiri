import { useState } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Circle, G, Path } from 'react-native-svg';
import { HERITAGE_TILE } from '@dhaulagiri/tokens';
import type { TierId } from '@dhaulagiri/core';
import { h } from '@/lib/theme';

/** The woven band, drawn from the shared tile. `size` is its thickness; it repeats along its length. */
export function HeritageBand({ size = 14, vertical = false, style }: { size?: number; vertical?: boolean; style?: StyleProp<ViewStyle> }) {
  const [len, setLen] = useState(0);
  const { w, h: th, shapes } = HERITAGE_TILE, scale = size / th, step = w * scale, count = len ? Math.ceil(len / step) : 0;
  return (
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" onLayout={e => setLen(vertical ? e.nativeEvent.layout.height : e.nativeEvent.layout.width)}
      style={[{ overflow: 'hidden', backgroundColor: h.crimson }, vertical ? { width: size, alignSelf: 'stretch' } : { height: size, alignSelf: 'stretch' }, style]}>
      {count > 0 && (
        <Svg width={vertical ? size : count * step} height={vertical ? count * step : size} viewBox={vertical ? `0 0 ${th} ${count * w}` : `0 0 ${count * w} ${th}`}>
          <G transform={vertical ? 'matrix(0 1 1 0 0 0)' : undefined}>
            {Array.from({ length: count }, (_, i) => <G key={i} transform={`translate(${i * w} 0)`}>{shapes.map((s, k) => <Path key={k} d={s.d} fill={h[s.fill]} />)}</G>)}
          </G>
        </Svg>)}
    </View>
  );
}

/** A small separator: a rule, three woven diamonds, a rule. */
export function Ornament({ style }: { style?: StyleProp<ViewStyle> }) {
  return (
    <View style={style} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Svg width={120} height={14} viewBox="0 0 120 14">
        <Path d="M0 7h40M80 7h40" stroke={h.charcoal} strokeWidth={1} opacity={0.45} />
        <Path d="M60 1l6 6-6 6-6-6z" fill={h.crimson} /><Path d="M60 4.4l2.6 2.6-2.6 2.6-2.6-2.6z" fill={h.ivory} />
        <Path d="M49 3.5l3.5 3.5-3.5 3.5-3.5-3.5zM71 3.5l3.5 3.5-3.5 3.5-3.5-3.5z" fill={h.forest} />
      </Svg>
    </View>
  );
}

/** Arrival is a doorway, friendship is tea shared, family is one plate for everyone. */
export function TierIcon({ tier, color, size = 30 }: { tier: TierId; color: string; size?: number }) {
  const p = { fill: 'none', stroke: color, strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      {tier === 'pahuna' && (<><Path d="M9 27V12a7 7 0 0 1 14 0v15" {...p} /><Path d="M5 27h22" {...p} /><Path d="M13 27V13.5a3 3 0 0 1 3-3h3.4V27" {...p} /><Path d="M16.6 19.4h.1" {...p} strokeWidth={2.2} /></>)}
      {tier === 'saathi' && (<><Path d="M5 15h10v3.5a5 5 0 0 1-10 0z" {...p} /><Path d="M17 15h10v3.5a5 5 0 0 1-10 0z" {...p} /><Path d="M4 27h24" {...p} /><Path d="M9 7c-1.3 1.7 1.3 2.6 0 4.4M22 7c-1.3 1.7 1.3 2.6 0 4.4" {...p} /></>)}
      {tier === 'pariwar' && (<><Circle cx={16} cy={16} r={12} {...p} /><Circle cx={16} cy={18.5} r={4.2} {...p} /><Circle cx={9.6} cy={12.4} r={2.2} {...p} /><Circle cx={16} cy={9} r={2.2} {...p} /><Circle cx={22.4} cy={12.4} r={2.2} {...p} /></>)}
    </Svg>
  );
}

export function Check({ size = 16 }: { size?: number }) {
  return <Svg width={size} height={size} viewBox="0 0 16 16"><Circle cx={8} cy={8} r={8} fill={h.forest} /><Path d="M4.6 8.2l2.3 2.3 4.5-4.7" fill="none" stroke={h.ivory} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" /></Svg>;
}
