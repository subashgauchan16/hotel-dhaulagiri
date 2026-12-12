import { useEffect, useMemo, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import qrcode from 'qrcode-generator';
import { T } from '@/components/ui';
import { color, fonts, radius, space } from '@/lib/theme';

/** A stamp card: one circle per stamp, filled ones pop in one after another. */
export function StampCard({ stamps, total = 10, goal }: { stamps: number; total?: number; goal: string }) {
  const pops = useRef(Array.from({ length: total }, () => new Animated.Value(0))).current;
  useEffect(() => { Animated.stagger(70, pops.slice(0, stamps).map(v => Animated.spring(v, { toValue: 1, useNativeDriver: true, tension: 140, friction: 9 }))).start(); }, [pops, stamps]);
  return (
    <View style={st.card} accessible accessibilityLabel={`Stamp card: ${Math.min(stamps, total)} of ${total} stamps. ${goal}`}>
      <View style={st.rowBetween}><T v="label" style={st.dark}>Thali stamps</T><T style={st.count}>{Math.min(stamps, total)}/{total}</T></View>
      <View style={st.grid}>
        {pops.map((v, i) => (
          <View key={i} style={st.slot}>
            {i < stamps
              ? <Animated.View style={[st.stamp, { transform: [{ scale: v }], opacity: v }]}><View style={st.plate}><View style={st.rice} /></View></Animated.View>
              : <T style={st.slotNo}>{i + 1}</T>}
            {i === total - 1 && i >= stamps ? <View style={st.gift} /> : null}
          </View>))}
      </View>
      <T style={[st.dark, { fontSize: 13.5, lineHeight: 19 }]}>{goal}</T>
    </View>);
}

/** A QR code drawn from plain squares. `value` is what a scanner reads. */
export function QrCode({ value, size = 168 }: { value: string; size?: number }) {
  const cells = useMemo(() => { const q = qrcode(0, 'M'); q.addData(value); q.make(); const n = q.getModuleCount(); return Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => q.isDark(r, c))); }, [value]);
  const unit = Math.floor(size / cells.length);
  return (
    <View style={st.qrPad} accessible accessibilityRole="image" accessibilityLabel={`QR code for ${value}`}>
      {cells.map((row, r) => <View key={r} style={{ flexDirection: 'row' }}>{row.map((on, c) => <View key={c} style={{ width: unit, height: unit, backgroundColor: on ? color.charcoal : '#fff' }} />)}</View>)}
    </View>);
}

/** A reward ticket with notched sides, shown when a reward has enough stamps. */
export function Coupon({ title, detail, note }: { title: string; detail: string; note: string }) {
  return (
    <View style={st.coupon} accessible accessibilityLabel={`Reward unlocked: ${title}. ${detail}. ${note}`}>
      <View style={[st.notch, { left: -11 }]} /><View style={[st.notch, { right: -11 }]} />
      <T v="nepali" style={{ color: color.oxblood, fontSize: 15, lineHeight: 20 }}>बधाई छ!</T>
      <T v="title" style={[st.dark, { fontSize: 28, lineHeight: 30 }]}>Congratulations</T>
      <T style={[st.dark, { fontFamily: fonts.labelBold, fontSize: 19 }]}>{title}</T>
      <T style={[st.dark, { fontSize: 13.5, lineHeight: 19 }]}>{detail}</T>
      <View style={st.tear} />
      <View style={st.bars}>{Array.from({ length: 34 }, (_, i) => <View key={i} style={{ width: [1, 3, 2, 1, 4, 2][i % 6], height: 34, backgroundColor: color.charcoal, marginRight: [2, 1, 3, 2, 1, 2][i % 6] }} />)}</View>
      <T v="label" style={{ color: color.earth, fontSize: 10, textAlign: 'center' }}>{note}</T>
    </View>);
}

const st = StyleSheet.create({
  card: { backgroundColor: color.ivory, borderRadius: radius.lg, padding: space.lg, gap: space.md },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  dark: { color: color.charcoal },
  count: { fontFamily: fonts.labelBold, fontSize: 20, color: color.oxblood },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'space-between' },
  slot: { width: '17%', aspectRatio: 1, borderRadius: 999, borderWidth: 1.5, borderStyle: 'dashed', borderColor: color.stone, alignItems: 'center', justifyContent: 'center' },
  slotNo: { fontFamily: fonts.label, fontSize: 14, color: color.stone },
  stamp: { position: 'absolute', top: -1.5, left: -1.5, right: -1.5, bottom: -1.5, borderRadius: 999, backgroundColor: color.oxblood, alignItems: 'center', justifyContent: 'center' },
  plate: { width: '58%', aspectRatio: 1, borderRadius: 999, borderWidth: 2, borderColor: color.gold, alignItems: 'center', justifyContent: 'center' },
  rice: { width: '46%', aspectRatio: 1, borderRadius: 999, backgroundColor: color.ivory },
  gift: { position: 'absolute', top: -4, right: -4, width: 14, height: 14, borderRadius: 7, backgroundColor: color.rose, borderWidth: 2, borderColor: color.ivory },
  qrPad: { alignSelf: 'center', backgroundColor: '#fff', padding: 12, borderRadius: radius.md },
  coupon: { backgroundColor: color.ivory, borderRadius: radius.lg, padding: space.lg, gap: 6, alignItems: 'center', marginTop: space.lg },
  notch: { position: 'absolute', top: '58%', width: 22, height: 22, borderRadius: 11, backgroundColor: color.oxbloodDeep },
  tear: { alignSelf: 'stretch', borderTopWidth: 1.5, borderStyle: 'dashed', borderColor: color.stone, marginVertical: space.sm },
  bars: { flexDirection: 'row', alignItems: 'center' },
});
