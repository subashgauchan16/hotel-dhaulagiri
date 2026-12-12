import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, StyleSheet, View } from 'react-native';
import { DEMO_MEMBER, REWARDS, TIERS, nextTier, services } from '@dhaulagiri/core';
import { Coupon, QrCode, StampCard } from '@/components/Loyalty';
import { MembershipCard } from '@/components/MembershipCard';
import { DemoNote, DhakaStrip, Pill, Screen, Section, T, Tag } from '@/components/ui';
import { tap } from '@/lib/state';
import { color, fonts, radius, space } from '@/lib/theme';

/** Counts up to the value once, on mount. */
function CountUp({ to }: { to: number }) {
  const [n, setN] = useState(0);
  useEffect(() => { const v = new Animated.Value(0); const id = v.addListener(({ value }) => setN(Math.round(value))); Animated.timing(v, { toValue: to, duration: 900, easing: Easing.out(Easing.cubic), useNativeDriver: false }).start(); return () => v.removeListener(id); }, [to]);
  return <T style={{ fontFamily: fonts.labelBold, fontSize: 44, lineHeight: 46, color: color.gold }}>{n}</T>;
}

export default function Rewards() {
  const m = DEMO_MEMBER, nt = nextTier(m.visits);
  const ready = REWARDS.filter(r => m.stamps >= r.stamps).sort((a, b) => b.stamps - a.stamps)[0];
  const next = REWARDS.filter(r => m.stamps < r.stamps).sort((a, b) => a.stamps - b.stamps)[0];
  const bar = useRef(new Animated.Value(0)).current;
  const [open, setOpen] = useState(false); const [notice, setNotice] = useState('');
  useEffect(() => { Animated.spring(bar, { toValue: Math.min(1, m.visits / 15), useNativeDriver: false, tension: 40, friction: 12 }).start(); }, [bar, m.visits]);
  return (
    <Screen>
      <T v="nepali">पाहुना · साथी · परिवार</T>
      <T v="display">Guest, then friend, then family.</T>
      <View style={{ marginTop: space.xl }}><MembershipCard member={m} /></View>
      <T v="dim" style={{ textAlign: 'center', marginTop: space.sm }}>Drag the card to tilt it.</T>

      <Pressable accessibilityRole="button" accessibilityState={{ expanded: open }} onPress={() => { tap(); setOpen(o => !o); }} style={st.box}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}><View><T v="label" style={{ color: color.ivoryDim }}>Visits</T><CountUp to={m.visits} /></View><T v="label">{open ? 'Hide card details' : 'Card details'}</T></View>
        <View style={st.track}><Animated.View style={[st.fill, { width: bar.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }]} /></View>
        <T v="dim">{nt ? `${nt.visitsToGo} more visits and you are ${nt.tier.name} (${nt.tier.meaning.toLowerCase()}).` : 'You are family.'}</T>
        {open && (<View style={{ gap: space.sm, marginTop: space.sm }}>
          <T>Member {m.id} · since {m.since} · {m.stamps} stamps</T>
          <QrCode value={`hotel-dhaulagiri:demo-member:${m.id}`} />
          <T v="dim" style={{ textAlign: 'center' }}>Demonstration code. Staff will scan your own code here once membership is connected.</T>
        </View>)}
      </Pressable>

      <View style={{ marginTop: space.lg }}>
        <StampCard stamps={m.stamps} goal={next ? `${next.stamps - m.stamps} more and you unlock: ${next.title}.` : 'Every reward is unlocked.'} />
      </View>
      {ready ? <Coupon title={ready.title} detail={ready.detail} note="Sample reward · not valid yet" /> : null}

      <View style={st.tiers}>{TIERS.map(t => <View key={t.id} style={[st.tier, t.id === m.tier && { borderColor: color.gold }]}><T v="nepali" style={{ fontSize: 14 }}>{t.nameNe}</T><T v="title" style={{ fontSize: 20 }}>{t.name}</T><T v="dim" style={{ fontSize: 12 }}>{t.fromVisits}+ visits</T></View>)}</View>
      <DhakaStrip />

      <Section title="What a stamp can become">
        {REWARDS.map(r => (
          <View key={r.id} style={st.reward}><T style={{ fontFamily: fonts.labelBold, fontSize: 26, color: color.gold, width: 36 }}>{r.stamps}</T>
            <View style={{ flex: 1 }}><T v="title" style={{ fontSize: 20 }}>{r.title}</T><T v="dim">{r.detail}</T></View>
            <Pill label={m.stamps >= r.stamps ? 'Redeem' : `${r.stamps - m.stamps} to go`} onPress={async () => { if (m.stamps < r.stamps) return; const res = await services.loyalty.redeem(r.id); setNotice(res.ok ? `Show code ${res.data.code}` : res.error); }} /></View>))}
        {notice ? <T style={{ color: color.rose }}>{notice}</T> : null}
        <Tag label="Sample rewards" />
      </Section>

      <Section title="Where you have been">
        {m.history.map(h => <View key={h.date} style={st.hist}><T v="label" style={{ color: color.gold, width: 64 }}>{h.kind}</T><T style={{ flex: 1 }}>{h.note}</T><T v="dim">{h.date}</T></View>)}
      </Section>
      <DemoNote>Demonstration: a sample member and sample rewards. Tiers follow visits, never money spent.</DemoNote>
    </Screen>
  );
}
const st = StyleSheet.create({
  box: { marginTop: space.xl, borderWidth: 1, borderColor: color.burgundy, borderRadius: radius.lg, padding: space.lg, gap: space.sm },
  track: { height: 6, borderRadius: 3, backgroundColor: color.burgundy, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: color.gold },
  qr: { height: 120, borderWidth: 1, borderStyle: 'dashed', borderColor: color.ivoryDim, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', padding: space.lg },
  tiers: { flexDirection: 'row', gap: space.sm, marginTop: space.lg },
  tier: { flex: 1, borderWidth: 1, borderColor: color.burgundy, borderRadius: radius.md, padding: space.md },
  reward: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: space.md, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: color.burgundy },
  hist: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: space.sm },
});
