import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import { TIERS, nextTier } from '@dhaulagiri/core';
import { h, hfonts } from '@/lib/theme';

function Bead({ on, mark, last, i }: { on: boolean; mark: boolean; last: boolean; i: number }) {
  const v = useRef(new Animated.Value(on ? 1 : 0)).current;
  useEffect(() => { Animated.timing(v, { toValue: on ? 1 : 0, duration: 350, delay: on ? i * 35 : 0, easing: Easing.out(Easing.back(2)), useNativeDriver: true }).start(); }, [on, i, v]);
  const size = mark ? 18 : 13;
  return (
    <View style={[{ width: size, height: size, borderRadius: size / 2, backgroundColor: 'rgba(34,35,33,0.14)' }, mark && { borderWidth: 2, borderColor: h.ivory, width: 22, height: 22, borderRadius: 11 }, mark && st.ring, mark && on && { shadowColor: last ? h.crimson : h.forest }]}>
      <Animated.View style={{ flex: 1, borderRadius: 99, backgroundColor: last ? h.crimson : h.forest, opacity: v, transform: [{ scale: v }] }} />
    </View>);
}

/** Visits so far, as a number and a row of beads, with what is left to the next tier. */
export function VisitProgress({ visits }: { visits: number }) {
  const top = TIERS[TIERS.length - 1]!.fromVisits, nt = nextTier(visits), marks = TIERS.map(t => t.fromVisits);
  const [n, setN] = useState(visits); const from = useRef(visits);
  useEffect(() => {
    const v = new Animated.Value(from.current); const id = v.addListener(({ value }) => setN(Math.round(value)));
    Animated.timing(v, { toValue: visits, duration: 600, easing: Easing.out(Easing.cubic), useNativeDriver: false }).start(() => { from.current = visits; setN(visits); });
    return () => v.removeListener(id);
  }, [visits]);
  return (
    <View style={{ gap: 14 }} accessible accessibilityRole="progressbar" accessibilityLabel={`${visits} visits. ${nt ? `${nt.visitsToGo} more to ${nt.tier.name}.` : 'You are family.'}`} accessibilityValue={{ min: 0, max: top, now: Math.min(visits, top) }}>
      <Text style={st.num}>{n}<Text style={st.unit}> visit{visits === 1 ? '' : 's'}</Text></Text>
      <View style={st.beads}>{Array.from({ length: top }, (_, i) => <Bead key={i} i={i} on={i < visits} mark={marks.includes(i + 1)} last={i === Math.min(visits, top) - 1} />)}</View>
      <Text style={st.next}>{nt ? <><Text style={{ fontFamily: hfonts.display }}>{nt.visitsToGo}</Text> more to <Text style={st.em}>{nt.tier.name}</Text>  <Text style={st.ne}>{nt.tier.nameNe}</Text></> : <>You are <Text style={st.em}>family</Text>. {visits} visits and counting.</>}</Text>
    </View>
  );
}
const st = StyleSheet.create({
  num: { fontFamily: hfonts.display, fontSize: 76, lineHeight: 78, letterSpacing: -3, color: h.charcoal },
  unit: { fontFamily: hfonts.displayRegular, fontSize: 28, letterSpacing: 0, color: h.ink },
  beads: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 6 },
  ring: { shadowColor: 'rgba(34,35,33,0.5)', shadowOpacity: 1, shadowRadius: 0.5, shadowOffset: { width: 0, height: 0 } },
  next: { fontFamily: hfonts.displayRegular, fontSize: 19, lineHeight: 26, color: h.ink },
  em: { fontFamily: hfonts.displayItalic, color: h.crimson }, ne: { fontFamily: hfonts.nepali, fontSize: 15, color: h.mute },
});
