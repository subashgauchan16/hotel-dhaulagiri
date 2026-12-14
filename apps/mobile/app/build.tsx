import { useEffect, useRef, useState } from 'react';
import { Animated, Image, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { router } from 'expo-router';
import { THALI_BASES, THALI_EXTRAS, thaliNote, thaliTotal, type ExtraPicks, type ThaliExtra } from '@dhaulagiri/core';
import { DemoNote, Pill, Screen, Stepper, T, Tag } from '@/components/ui';
import { media } from '@/lib/media';
import { tap, useApp } from '@/lib/state';
import { color, fonts, radius, space } from '@/lib/theme';

function Bowl({ extra, n, angle, size }: { extra: ThaliExtra; n: number; angle: number; size: number }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => { Animated.spring(v, { toValue: n ? 1 : 0, useNativeDriver: true, tension: 150, friction: 8 }).start(); }, [n, v]);
  const r = size * 0.47, b = size * 0.21;
  return (
    <Animated.View pointerEvents="none" style={[st.bowl, { width: b, height: b, borderRadius: b / 2, backgroundColor: extra.tint, left: size / 2 + r * Math.cos(angle) - b / 2, top: size / 2 + r * Math.sin(angle) - b / 2, opacity: v, transform: [{ scale: v }] }]}>
      {n > 1 ? <View style={st.count}><T style={st.countText}>{n}</T></View> : null}
    </Animated.View>);
}

/** Pick a thali, add extras, watch the plate fill and the total add up. Writes a note; orders nothing. */
export default function Build() {
  const { width } = useWindowDimensions();
  const { money } = useApp();
  const [base, setBase] = useState(THALI_BASES[1]!.slug);
  const [picks, setPicks] = useState<ExtraPicks>({});
  const [plates, setPlates] = useState(1);
  const [note, setNote] = useState('');
  const b = THALI_BASES.find(x => x.slug === base)!;
  const size = Math.min(width * 0.62, 290);
  const change = (id: string, d: number, max: number) => { setNote(''); setPicks(p => ({ ...p, [id]: Math.max(0, Math.min(max, (p[id] ?? 0) + d)) })); };
  const spin = useRef(new Animated.Value(1)).current;
  useEffect(() => { spin.setValue(0); Animated.spring(spin, { toValue: 1, useNativeDriver: true, tension: 60, friction: 9 }).start(); }, [base, spin]);
  const total = thaliTotal(base, picks, plates);
  return (
    <Screen footer={
      <View style={st.bar}><View style={{ flex: 1 }}><T v="label" style={{ color: color.charcoal, fontSize: 10 }}>{plates} plate{plates > 1 ? 's' : ''} · estimate</T><T style={st.total}>{money(total)}</T></View>
        <Pressable accessibilityRole="button" onPress={() => { tap(); setNote(thaliNote(base, picks, plates)); }} style={st.cta}><T v="label" style={{ color: color.ivory }}>Write my note</T></Pressable></View>}>
      <Pressable accessibilityRole="button" accessibilityLabel="Close" onPress={() => (router.canGoBack() ? router.back() : router.replace('/dining'))} hitSlop={10} style={{ minHeight: 32 }}><T v="label">Close</T></Pressable>
      <T v="nepali">आफ्नै थाली बनाउनुहोस्</T>
      <T v="display">Set your own plate.</T>

      <View style={{ alignItems: 'center', marginVertical: size * 0.14 }} accessible accessibilityRole="image" accessibilityLabel={`${b.name} with ${THALI_EXTRAS.filter(e => picks[e.id]).map(e => e.name.toLowerCase()).join(', ') || 'no extras yet'}`}>
        <View style={[st.plate, { width: size, height: size, borderRadius: size / 2 }]}>
          <Animated.Image source={media(b.image)} resizeMode="cover" style={{ width: size * 0.86, height: size * 0.86, borderRadius: size, opacity: spin, transform: [{ rotate: spin.interpolate({ inputRange: [0, 1], outputRange: ['-30deg', '0deg'] }) }, { scale: spin.interpolate({ inputRange: [0, 1], outputRange: [0.88, 1] }) }] }} />
          {THALI_EXTRAS.map((e, i) => <Bowl key={e.id} extra={e} n={picks[e.id] ?? 0} size={size} angle={(-90 + i * (360 / THALI_EXTRAS.length)) * Math.PI / 180} />)}
        </View>
      </View>

      <T v="label" style={{ color: color.gold }}>1 · Start with a thali</T>
      <View style={st.bases}>
        {THALI_BASES.map(t => { const on = t.slug === base; return (
          <Pressable key={t.slug} accessibilityRole="button" accessibilityState={{ selected: on }} accessibilityLabel={`${t.name}, ${money(t.priceNpr)}`} onPress={() => { tap(); setBase(t.slug); setNote(''); }} style={[st.base, on && st.baseOn]}>
            <Image source={media(t.image)} style={st.baseImg} resizeMode="cover" accessibilityIgnoresInvertColors />
            <T v="title" style={[{ fontSize: 20, lineHeight: 22 }, on && { color: color.charcoal }]}>{t.name.split(' ')[0]}</T>
            <T style={[{ fontFamily: fonts.labelBold, fontSize: 14 }, on && { color: color.charcoal }]}>{money(t.priceNpr)}</T>
          </Pressable>); })}
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm, marginTop: space.xl, flexWrap: 'wrap' }}><T v="label" style={{ color: color.gold }}>2 · Add extras</T><Tag>Proposed · sample prices</Tag></View>
      {THALI_EXTRAS.map(e => (
        <View key={e.id} style={st.extra}>
          <View style={[st.dot, { backgroundColor: e.tint }]} />
          <View style={{ flex: 1 }}><T v="title" style={{ fontSize: 20, lineHeight: 23 }}>{e.name}</T><T v="nepali" style={{ fontSize: 13, lineHeight: 18 }}>{e.nameNe} · {money(e.priceNpr)}</T><T v="dim" style={{ fontSize: 12.5, lineHeight: 17 }}>{e.gloss}</T></View>
          <Stepper qty={picks[e.id] ?? 0} label={e.name} onAdd={() => { tap(); change(e.id, 1, e.max); }} onRemove={() => change(e.id, -1, e.max)} />
        </View>))}

      <View style={[st.extra, { borderBottomWidth: 0 }]}><View style={{ flex: 1 }}><T v="title" style={{ fontSize: 20 }}>Plates</T><T v="dim" style={{ fontSize: 12.5 }}>The same thali for each person</T></View>
        <Stepper qty={plates} label="plate" onAdd={() => { tap(); setPlates(Math.min(8, plates + 1)); setNote(''); }} onRemove={() => { setPlates(Math.max(1, plates - 1)); setNote(''); }} /></View>

      {note ? <View style={st.slip}><T style={st.slipText} selectable>{note}</T><T style={[st.slipText, { opacity: 0.7, fontSize: 13 }]}>Nothing has been ordered or sent. Show this note to our staff at the table.</T></View> : null}
      <DemoNote>Thali prices are the hotel's. The extras and their prices are proposals until the kitchen confirms them.</DemoNote>
      <View style={{ height: 80 }} />
    </Screen>
  );
}
const st = StyleSheet.create({
  plate: { backgroundColor: '#b98a36', borderWidth: 6, borderColor: '#e3c574', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.6, shadowRadius: 24, shadowOffset: { width: 0, height: 18 }, elevation: 12 },
  bowl: { position: 'absolute', borderWidth: 4, borderColor: '#caa04a', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 6, shadowOffset: { width: 0, height: 4 } },
  count: { backgroundColor: color.oxblood, borderRadius: 999, minWidth: 22, paddingHorizontal: 6, paddingVertical: 2, alignItems: 'center' },
  countText: { color: color.ivory, fontFamily: fonts.labelBold, fontSize: 13, lineHeight: 16 },
  bases: { flexDirection: 'row', gap: space.sm, marginTop: space.md },
  base: { flex: 1, alignItems: 'center', gap: 4, padding: space.md, borderRadius: radius.lg, borderWidth: 1, borderColor: color.burgundy, backgroundColor: color.oxblood },
  baseOn: { backgroundColor: color.ivory, borderColor: color.ivory },
  baseImg: { width: 64, height: 64, borderRadius: 32 },
  extra: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: space.md, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: color.burgundy },
  dot: { width: 16, height: 16, borderRadius: 8, borderWidth: 2, borderColor: '#caa04a' },
  bar: { flexDirection: 'row', alignItems: 'center', gap: space.md, backgroundColor: color.rose, borderRadius: radius.pill, paddingVertical: 8, paddingLeft: space.lg, paddingRight: 8, shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 12, shadowOffset: { width: 0, height: 6 }, elevation: 8 },
  total: { color: color.charcoal, fontFamily: fonts.labelBold, fontSize: 22, lineHeight: 24 },
  cta: { backgroundColor: color.oxblood, borderRadius: radius.pill, paddingHorizontal: 18, minHeight: 44, justifyContent: 'center' },
  slip: { backgroundColor: color.ivory, borderRadius: radius.lg, padding: space.lg, gap: space.sm, marginTop: space.lg },
  slipText: { color: color.charcoal, fontSize: 14.5, lineHeight: 22 },
});
