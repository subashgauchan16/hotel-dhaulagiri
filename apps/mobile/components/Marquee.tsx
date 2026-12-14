import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, StyleSheet, View } from 'react-native';
import { T } from '@/components/ui';
import { color, space } from '@/lib/theme';

/** A moving band of short phrases. Stops when the phone asks for reduced motion. */
export function Marquee({ items }: { items: { text: string; ne?: boolean }[] }) {
  const x = useRef(new Animated.Value(0)).current;
  const [w, setW] = useState(0);
  const [still, setStill] = useState(false);
  useEffect(() => { AccessibilityInfo.isReduceMotionEnabled().then(setStill).catch(() => {}); }, []);
  useEffect(() => {
    if (!w || still) return;
    x.setValue(0);
    const loop = Animated.loop(Animated.timing(x, { toValue: -w, duration: w * 22, easing: Easing.linear, useNativeDriver: true }));
    loop.start(); return () => loop.stop();
  }, [w, still, x]);
  const run = (key: string, hidden: boolean) => (
    <View key={key} style={st.run} onLayout={hidden ? undefined : e => setW(e.nativeEvent.layout.width)} accessibilityElementsHidden={hidden} importantForAccessibility={hidden ? 'no-hide-descendants' : 'auto'}>
      {items.map((it, i) => <View key={i} style={st.item}><T v={it.ne ? 'nepali' : 'title'} style={it.ne ? st.ne : st.en}>{it.text}</T><T style={st.star}>✦</T></View>)}
    </View>);
  return <View style={st.band}><Animated.View style={[st.track, { transform: [{ translateX: x }] }]}>{run('a', false)}{run('b', true)}</Animated.View></View>;
}
const st = StyleSheet.create({
  band: { overflow: 'hidden', marginHorizontal: -space.lg, marginTop: space.xl, paddingVertical: 10, borderTopWidth: StyleSheet.hairlineWidth, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: color.burgundy },
  track: { flexDirection: 'row', alignSelf: 'flex-start' },
  run: { flexDirection: 'row' },
  item: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 7 },
  en: { fontSize: 28, lineHeight: 34 }, ne: { fontSize: 24, lineHeight: 34, color: color.gold },
  star: { color: color.rose, fontSize: 12 },
});
