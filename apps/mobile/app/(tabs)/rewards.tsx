import { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, Easing, Image, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { IS_DEMO, REWARDS, TIERS, rewardState, services, withVisits, type Member, type TierId } from '@dhaulagiri/core';
import { HeritageBand, Ornament } from '@/components/rewards/HeritagePattern';
import { MembershipCard } from '@/components/rewards/MembershipCard';
import { MembershipCelebration } from '@/components/rewards/MembershipCelebration';
import { MembershipJourney } from '@/components/rewards/MembershipJourney';
import { RewardCard } from '@/components/rewards/RewardCard';
import { VisitProgress } from '@/components/rewards/VisitProgress';
import { media } from '@/lib/media';
import { tap } from '@/lib/state';
import { h, hfonts } from '@/lib/theme';

type Load = { status: 'loading' } | { status: 'none'; reason: string } | { status: 'ready'; member: Member };
const ORDER = { available: 0, locked: 1, redeemed: 2 } as const;
const HOW = [
  ['Come as you are.', 'Eat with us or stay the night. Each time you come back is a visit.'],
  ['The card keeps count.', 'Five visits make you Saathi, a friend. Fifteen make you Pariwar, family.'],
  ['We say thank you.', 'Rewards open along the way. Show your card and they are yours.'],
] as const;

/** Rewards, in the Thakali heritage look: the card, the visits, the journey and what each visit brings. */
export default function Rewards() {
  const { width } = useWindowDimensions();
  const [load, setLoad] = useState<Load>({ status: 'loading' });
  const [visits, setVisits] = useState<number | null>(null);
  const [preview, setPreview] = useState<TierId | null>(null);
  const [cele, setCele] = useState<TierId | null>(null);
  const [focused, setFocused] = useState(false);
  const lastTier = useRef<TierId | null>(null), scroller = useRef<React.ComponentRef<typeof ScrollView>>(null), cardY = useRef(0);
  const rise = useRef(new Animated.Value(0)).current;
  useFocusEffect(useCallback(() => { setFocused(true); return () => setFocused(false); }, []));
  useEffect(() => { Animated.timing(rise, { toValue: 1, duration: 800, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start(); }, [rise]);
  useEffect(() => { let live = true; services.loyalty.member().then(r => { if (live) setLoad(r.ok ? { status: 'ready', member: r.data } : { status: 'none', reason: r.code === 'not_connected' ? 'Membership is not connected yet.' : 'We could not read your membership just now.' }); }); return () => { live = false; }; }, []);

  const base = load.status === 'ready' ? load.member : null;
  const member = base ? (visits === null ? base : withVisits(base, visits)) : null;
  useEffect(() => {
    if (!member) return;
    const before = lastTier.current; lastTier.current = member.tier;
    if (before && before !== member.tier && TIERS.findIndex(t => t.id === member.tier) > TIERS.findIndex(t => t.id === before)) setCele(member.tier);
  }, [member]);
  const done = useCallback(() => setCele(null), []);
  const cardW = Math.min(width - 40, 440);
  const step = (d: number) => { if (!member) return; tap(); setPreview(null); setVisits(Math.max(0, Math.min(20, member.visits + d))); };
  const rows = member ? REWARDS.map(r => ({ r, s: rewardState(r, member) })).sort((a, b) => ORDER[a.s.state] - ORDER[b.s.state] || a.r.stamps - b.r.stamps) : [];

  return (
    <SafeAreaView style={st.screen} edges={['top']}>
      {focused && <StatusBar style="dark" />}
      <HeritageBand size={10} />
      <ScrollView ref={scroller} contentContainerStyle={st.pad} showsVerticalScrollIndicator={false}>
        <View>
          <Image source={media('rewards-village.webp')} resizeMode="contain" style={[st.art, { width: Math.min(width * 0.82, 380), height: Math.min(width * 0.82, 380) * 0.672 }]} accessibilityLabel="Pen drawing of stone houses in a Mustang village below a snow mountain." />
          <Animated.View style={{ gap: 12, paddingTop: 36, opacity: rise, transform: [{ translateY: rise.interpolate({ inputRange: [0, 1], outputRange: [16, 0] }) }] }}>
            <Text style={st.kicker}>Rewards at Hotel Dhaulagiri</Text>
            <Text style={st.h1} accessibilityRole="header">Guest, then friend, then family.</Text>
            <Text style={st.ne}>पाहुना · साथी · परिवार</Text>
            <Ornament />
            <Text style={st.lede}>We count visits, not money. Come back, and the card changes with you.</Text>
          </Animated.View>
        </View>

        {load.status === 'loading' && <View style={[st.skel, { width: cardW, height: cardW / 1.6 }]} accessibilityLabel="Loading your card" />}
        {load.status === 'none' && (
          <View style={{ gap: 12, marginTop: 32 }}>
            <View style={[st.none, { width: cardW, height: cardW / 1.6 }]}><Text style={[st.lede, { color: h.mute }]}>Hotel Dhaulagiri</Text></View>
            <Text style={st.h2} accessibilityRole="header">Your card starts with your first visit.</Text>
            <Text style={st.body}>{load.reason} Come and eat with us, or stay a night, and ask our staff for a card.</Text>
            <Pressable onPress={() => router.push('/stay')} accessibilityRole="button" style={st.btn}><Text style={st.btnText}>See rooms</Text></Pressable>
          </View>)}

        {member && base && (<>
          <View style={{ marginTop: 32, alignItems: 'center' }} onLayout={e => { cardY.current = e.nativeEvent.layout.y; }}>
            {cele && <MembershipCelebration tier={TIERS.find(t => t.id === cele)!} onDone={done} />}
            <MembershipCard key={preview ?? member.tier} member={member} design={preview ?? undefined} width={cardW} />
            {preview && preview !== member.tier && <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}><Text style={st.small}>Showing the {TIERS.find(t => t.id === preview)!.name} card.</Text><Pressable onPress={() => setPreview(null)} accessibilityRole="button" hitSlop={8} style={{ minHeight: 36, justifyContent: 'center' }}><Text style={st.link}>Back to yours</Text></Pressable></View>}
          </View>

          <View style={{ marginTop: 24 }}><VisitProgress visits={member.visits} /></View>

          {IS_DEMO && (
            <View style={st.demo}>
              <Text style={st.small}><Text style={{ fontFamily: hfonts.uiBold }}>Demonstration member.</Text> Not a real guest. Membership opens when sign-in is connected. Try a visit to watch the card change:</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Pressable onPress={() => step(-1)} disabled={member.visits === 0} accessibilityRole="button" accessibilityLabel="One visit fewer" style={[st.round, member.visits === 0 && { opacity: 0.3 }]}><Text style={st.roundText}>−</Text></Pressable>
                <Text style={st.count} accessibilityLiveRegion="polite">{member.visits} visits</Text>
                <Pressable onPress={() => step(1)} disabled={member.visits === 20} accessibilityRole="button" accessibilityLabel="One more visit" style={[st.round, member.visits === 20 && { opacity: 0.3 }]}><Text style={st.roundText}>+</Text></Pressable>
                {visits !== null && visits !== base.visits && <Pressable onPress={() => { setVisits(null); setPreview(null); }} accessibilityRole="button" hitSlop={8} style={{ minHeight: 44, justifyContent: 'center', marginLeft: 6 }}><Text style={st.link}>Reset</Text></Pressable>}
              </View>
            </View>)}

          <View style={{ marginTop: 40 }}>
            <MembershipJourney visits={member.visits} previewTier={preview ?? member.tier} onPreview={t => { setPreview(t === member.tier ? null : t); scroller.current?.scrollTo({ y: Math.max(0, cardY.current - 12), animated: true }); }} />
          </View>

          <View style={{ marginTop: 48, gap: 8 }}>
            <Ornament />
            <Text style={st.h2} accessibilityRole="header">Your rewards</Text>
            <Text style={st.body}>Small thanks for coming back. Nothing to buy and no points to chase.</Text>
            <View style={{ gap: 28, marginTop: 16 }}>{rows.map(({ r, s }) => <RewardCard key={r.id} reward={r} state={s} stamps={member.stamps} />)}</View>
            {rows.length === 0 && <Text style={st.body}>No rewards are set yet. They will appear here when the hotel adds them.</Text>}
            <Text style={[st.fine, { marginTop: 16 }]}>These rewards are samples until the hotel confirms them.</Text>
          </View>

          <View style={{ marginTop: 48, gap: 8 }}>
            <Text style={st.h2} accessibilityRole="header">Where you have been</Text>
            {member.history.length === 0 ? <Text style={st.body}>Your visits will be listed here.</Text> : member.history.map(v => (
              <View key={v.date} style={st.hist}><Text style={[st.status, { width: 60 }]}>{v.kind}</Text><Text style={[st.body, { flex: 1 }]}>{v.note}</Text><Text style={st.fine}>{v.date}</Text></View>))}
          </View>

          <View style={{ marginTop: 48, gap: 16 }}>
            <Ornament />
            <Text style={st.h2} accessibilityRole="header">How it works</Text>
            {HOW.map(([title, text], i) => <View key={title} style={{ flexDirection: 'row', gap: 14 }}><Text style={st.howNo}>{i + 1}</Text><View style={{ flex: 1 }}><Text style={st.howTitle}>{title}</Text><Text style={st.body}>{text}</Text></View></View>)}
          </View>
        </>)}

        <HeritageBand size={14} style={{ marginHorizontal: -20, marginTop: 40 }} />
        <Text style={[st.fine, { marginTop: 16 }]}>The village and mountain drawings and the tea picture were made with AI. The woven band is our own pattern, drawn in the manner of Himalayan weaving.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
const st = StyleSheet.create({
  screen: { flex: 1, backgroundColor: h.ivory },
  pad: { paddingHorizontal: 20, paddingBottom: 40 },
  art: { position: 'absolute', right: -36, top: 0, opacity: 0.4 },
  kicker: { fontFamily: hfonts.uiMedium, fontSize: 11.5, letterSpacing: 1.6, textTransform: 'uppercase', color: h.forest },
  h1: { fontFamily: hfonts.display, fontSize: 44, lineHeight: 45, letterSpacing: -1.4, color: h.charcoal, maxWidth: 300 },
  ne: { fontFamily: hfonts.nepali, fontSize: 25, lineHeight: 38, color: h.crimson },
  lede: { fontFamily: hfonts.displayRegular, fontSize: 18, lineHeight: 26, color: h.ink, maxWidth: 320 },
  h2: { fontFamily: hfonts.display, fontSize: 30, lineHeight: 34, letterSpacing: -0.6, color: h.charcoal },
  body: { fontFamily: hfonts.ui, fontSize: 15, lineHeight: 22, color: h.ink },
  small: { fontFamily: hfonts.ui, fontSize: 13.5, lineHeight: 20, color: h.ink },
  fine: { fontFamily: hfonts.ui, fontSize: 12.5, lineHeight: 18, color: h.mute },
  status: { fontFamily: hfonts.uiBold, fontSize: 11, lineHeight: 16, letterSpacing: 1, textTransform: 'uppercase', color: h.forest },
  link: { fontFamily: hfonts.uiMedium, fontSize: 13, color: h.crimson, textDecorationLine: 'underline' },
  btn: { alignSelf: 'flex-start', minHeight: 44, paddingHorizontal: 20, borderRadius: 6, backgroundColor: h.forest, justifyContent: 'center' }, btnText: { fontFamily: hfonts.uiMedium, fontSize: 14, color: h.ivory },
  skel: { marginTop: 32, borderRadius: 14, backgroundColor: 'rgba(34,35,33,0.08)', alignSelf: 'center' },
  none: { borderRadius: 14, borderWidth: 1.5, borderStyle: 'dashed', borderColor: 'rgba(34,35,33,0.35)', alignItems: 'center', justifyContent: 'center', alignSelf: 'center' },
  demo: { marginTop: 32, paddingVertical: 16, gap: 10, borderTopWidth: StyleSheet.hairlineWidth, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(34,35,33,0.3)' },
  round: { width: 44, height: 44, borderRadius: 22, borderWidth: 1, borderColor: 'rgba(34,35,33,0.3)', alignItems: 'center', justifyContent: 'center' }, roundText: { fontFamily: hfonts.uiMedium, fontSize: 20, lineHeight: 24, color: h.charcoal },
  count: { minWidth: 78, textAlign: 'center', fontFamily: hfonts.uiBold, fontSize: 14, color: h.charcoal },
  hist: { flexDirection: 'row', alignItems: 'baseline', gap: 12, paddingVertical: 10, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: 'rgba(34,35,33,0.25)' },
  howNo: { fontFamily: hfonts.display, fontSize: 30, lineHeight: 34, color: h.crimson, width: 26 }, howTitle: { fontFamily: hfonts.display, fontSize: 20, lineHeight: 26, color: h.charcoal },
});
