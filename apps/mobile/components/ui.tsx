import { useRef } from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { Provenance } from '@dhaulagiri/core';
import { color, fonts, motion, radius, space } from '@/lib/theme';
import { tap, useApp } from '@/lib/state';

type Variant = 'display' | 'title' | 'body' | 'label' | 'nepali' | 'dim';
export function T({ v = 'body', style, children, ...rest }: { v?: Variant; style?: StyleProp<TextStyle>; children: React.ReactNode } & React.ComponentProps<typeof Text>) {
  return <Text {...rest} style={[s[v], style]}>{children}</Text>;
}

export function Screen({ children, scroll = true, footer, scrollRef }: { children: React.ReactNode; scroll?: boolean; footer?: React.ReactNode; scrollRef?: React.Ref<React.ComponentRef<typeof ScrollView>> }) {
  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      {scroll ? <ScrollView ref={scrollRef} contentContainerStyle={s.pad} showsVerticalScrollIndicator={false}>{children}</ScrollView> : children}
      {footer ? <View style={s.footer} pointerEvents="box-none">{footer}</View> : null}
    </SafeAreaView>
  );
}

/** Minus, count, plus: the count rolls up or down when it changes. */
export function Stepper({ qty, onAdd, onRemove, label }: { qty: number; onAdd(): void; onRemove(): void; label: string }) {
  const roll = useRef(new Animated.Value(0)).current;
  const last = useRef(qty);
  if (last.current !== qty) {
    roll.setValue(qty > last.current ? 10 : -10); last.current = qty;
    Animated.spring(roll, { toValue: 0, useNativeDriver: true, ...motion.spring }).start();
  }
  if (qty === 0) return (
    <Pressable accessibilityRole="button" accessibilityLabel={`Add ${label}`} onPress={onAdd} style={s.addBtn}><Text style={s.addPlus}>+</Text></Pressable>);
  return (
    <View style={s.stepper}>
      <Pressable accessibilityRole="button" accessibilityLabel={`Remove one ${label}`} onPress={() => { tap(); onRemove(); }} hitSlop={6} style={s.stepBtn}><Text style={s.stepSign}>−</Text></Pressable>
      <Animated.Text accessibilityLabel={`${qty} in basket`} style={[s.stepQty, { transform: [{ translateY: roll }] }]}>{qty}</Animated.Text>
      <Pressable accessibilityRole="button" accessibilityLabel={`Add another ${label}`} onPress={onAdd} hitSlop={6} style={s.stepBtn}><Text style={s.stepSign}>+</Text></Pressable>
    </View>);
}

/** A button that springs slightly under the finger. */
export function Pill({ label, onPress, kind = 'line', style }: { label: string; onPress(): void; kind?: 'line' | 'fill' | 'ivory' | 'solid' | 'dark'; style?: StyleProp<ViewStyle> }) {
  const scale = useRef(new Animated.Value(1)).current;
  const to = (v: number) => Animated.spring(scale, { toValue: v, useNativeDriver: true, ...motion.spring }).start();
  return (
    <Animated.View style={[{ transform: [{ scale }] }, style]}>
      <Pressable accessibilityRole="button" onPressIn={() => to(0.96)} onPressOut={() => to(1)} onPress={() => { tap(); onPress(); }}
        style={[s.pill, kind === 'fill' && { backgroundColor: color.rose, borderColor: color.rose }, kind === 'ivory' && { backgroundColor: color.ivory, borderColor: color.ivory }, kind === 'solid' && { backgroundColor: color.oxblood, borderColor: color.oxblood }, kind === 'dark' && { borderColor: color.charcoal }]}>
        <Text style={[s.pillText, (kind === 'fill' || kind === 'ivory' || kind === 'dark') && { color: color.charcoal }]}>{label}</Text>
      </Pressable>
    </Animated.View>
  );
}

export function Price({ npr, status = 'confirmed', size = 24, style }: { npr: number; status?: Provenance; size?: number; style?: StyleProp<TextStyle> }) {
  const { money } = useApp();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      <Text style={[s.price, { fontSize: size }, style]}>{money(npr)}</Text>
      {status === 'sample' && <Tag label="Sample price" />}
    </View>
  );
}
export function Tag({ label, children, dark }: { label?: string; children?: React.ReactNode; dark?: boolean }) { return <View style={[s.tag, dark && { borderColor: color.earth }]}><Text style={[s.tagText, dark && { color: color.earth }]}>{label ?? children}</Text></View>; }

/** A Dhaka-textile band built from plain views: a row of small diamonds. Divider use only. */
export function DhakaStrip({ tint = color.gold }: { tint?: string }) {
  return (
    <View style={s.strip} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {Array.from({ length: 15 }, (_, i) => <View key={i} style={[s.diamond, { borderColor: tint, backgroundColor: i % 2 ? 'transparent' : color.rose + '88' }]} />)}
    </View>
  );
}
export function DemoNote({ children }: { children: string }) { return <View style={s.demo}><Text style={s.demoText}>{children}</Text></View>; }
export function Section({ title, ne, children }: { title: string; ne?: string; children: React.ReactNode }) {
  return <View style={{ gap: space.md, marginTop: space.xl }}><View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 8 }}><T v="title">{title}</T>{ne && <T v="nepali" style={{ fontSize: 14 }}>{ne}</T>}</View>{children}</View>;
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.oxbloodDeep },
  pad: { padding: space.lg, paddingBottom: 120 },
  display: { fontFamily: fonts.display, fontSize: 40, lineHeight: 42, color: color.ivory, letterSpacing: -1 },
  title: { fontFamily: fonts.display, fontSize: 26, lineHeight: 30, color: color.ivory },
  body: { fontSize: 15.5, lineHeight: 23, color: color.ivory },
  dim: { fontSize: 13.5, lineHeight: 19, color: color.ivoryDim },
  label: { fontFamily: fonts.label, fontSize: 12, letterSpacing: 2.4, textTransform: 'uppercase', color: color.ivory },
  nepali: { fontFamily: fonts.nepali, fontSize: 18, lineHeight: 26, color: color.gold },
  pill: { borderWidth: 1, borderColor: color.ivory, borderRadius: radius.pill, minHeight: 46, paddingVertical: 12, paddingHorizontal: 20, alignItems: 'center', justifyContent: 'center' },
  footer: { position: 'absolute', left: space.lg, right: space.lg, bottom: space.md },
  addBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: color.rose, alignItems: 'center', justifyContent: 'center' },
  addPlus: { fontFamily: fonts.display, color: color.charcoal, fontSize: 26, lineHeight: 28 },
  stepper: { flexDirection: 'row', alignItems: 'center', height: 44, borderRadius: 22, backgroundColor: color.ivory, paddingHorizontal: 4, overflow: 'hidden' },
  stepBtn: { width: 34, height: 36, alignItems: 'center', justifyContent: 'center' },
  stepSign: { fontFamily: fonts.labelBold, fontSize: 22, lineHeight: 24, color: color.oxblood },
  stepQty: { minWidth: 20, textAlign: 'center', fontFamily: fonts.labelBold, fontSize: 18, color: color.charcoal, fontVariant: ['tabular-nums'] },
  pillText: { fontFamily: fonts.label, fontSize: 13, letterSpacing: 2.2, textTransform: 'uppercase', color: color.ivory },
  price: { fontFamily: fonts.labelBold, color: color.ivory, fontVariant: ['tabular-nums'] },
  tag: { borderWidth: 1, borderStyle: 'dashed', borderColor: color.ivoryDim, borderRadius: 4, paddingHorizontal: 6, paddingVertical: 3 },
  tagText: { fontFamily: fonts.label, fontSize: 10, letterSpacing: 1.4, textTransform: 'uppercase', color: color.ivoryDim },
  strip: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', height: 16, overflow: 'hidden', marginVertical: space.lg, paddingHorizontal: 4 },
  diamond: { width: 9, height: 9, borderWidth: 1, transform: [{ rotate: '45deg' }] },
  demo: { borderWidth: 1, borderStyle: 'dashed', borderColor: color.gold, borderRadius: radius.md, padding: space.md, marginTop: space.md },
  demoText: { color: color.gold, fontSize: 13, lineHeight: 18 },
});
