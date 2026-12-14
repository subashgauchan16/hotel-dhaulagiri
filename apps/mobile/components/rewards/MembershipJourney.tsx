import { useEffect, useRef } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text, View } from 'react-native';
import { TIERS, journeyFraction, journeyMessage, tierFor, type Tier, type TierId } from '@dhaulagiri/core';
import { tap } from '@/lib/state';
import { h, hfonts } from '@/lib/theme';
import { Check, TierIcon } from './HeritagePattern';

type Status = 'done' | 'current' | 'next';

/** One stage of the journey. `seg` is how much of the path to the next stage has been walked; null for the last. */
function TierMilestone({ tier, status, seg, toGo, previewing, onPreview }: { tier: Tier; status: Status; seg: number | null; toGo: number; previewing: boolean; onPreview(): void }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => { if (seg !== null) Animated.timing(v, { toValue: seg, duration: 900, delay: 200, easing: Easing.out(Easing.cubic), useNativeDriver: false }).start(); }, [seg, v]);
  const statusText = status === 'done' ? 'Reached' : status === 'current' ? 'You are here' : `${toGo} visit${toGo === 1 ? '' : 's'} to go`;
  return (
    <View style={st.ms}>
      <View style={{ alignItems: 'center' }}>
        <View style={[st.icon, status === 'done' && { borderColor: h.forest }, status === 'current' && st.iconNow]}>
          <TierIcon tier={tier.id} color={status === 'current' ? h.ivory : status === 'done' ? h.forest : h.mute} />
          {status === 'done' && <View style={st.check}><Check /></View>}
        </View>
        {seg !== null && <View style={st.path}><Animated.View style={{ width: 2, backgroundColor: h.forest, height: v.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }} /></View>}
      </View>
      <View style={{ flex: 1, gap: 2, paddingBottom: seg === null ? 0 : 28 }} accessible accessibilityLabel={`${tier.name}, ${tier.meaning}. ${tier.fromVisits === 0 ? 'From your first visit' : `From ${tier.fromVisits} visits`}. ${statusText}.`}>
        <Text style={[st.name, status === 'next' && { color: h.ink }]}>{tier.name}  <Text style={st.ne}>{tier.nameNe}</Text></Text>
        <Text style={st.mean}><Text style={{ fontFamily: hfonts.displayItalic, fontSize: 16 }}>{tier.meaning}</Text> · {tier.fromVisits === 0 ? 'from your first visit' : `from ${tier.fromVisits} visits`}</Text>
        <Text style={[st.status, status === 'current' && { color: h.crimson }, status === 'done' && { color: h.forest }]}>{statusText}</Text>
        <Pressable onPress={() => { tap(); onPreview(); }} accessibilityRole="button" accessibilityState={{ selected: previewing }} hitSlop={6} style={{ minHeight: 36, justifyContent: 'center', alignSelf: 'flex-start' }}><Text style={st.link}>{previewing ? 'Showing this card' : 'See this card'}</Text></Pressable>
      </View>
    </View>
  );
}

/** The three stages as one connected path, filled as far as the member has come. */
export function MembershipJourney({ visits, previewTier, onPreview }: { visits: number; previewTier: TierId; onPreview(t: TierId): void }) {
  const at = TIERS.findIndex(t => t.id === tierFor(visits).id), along = journeyFraction(visits) * (TIERS.length - 1);
  return (
    <View style={{ gap: 20 }}>
      <Text style={st.h2} accessibilityRole="header">Your journey with us</Text>
      <View>{TIERS.map((t, i) => <TierMilestone key={t.id} tier={t} status={i < at ? 'done' : i === at ? 'current' : 'next'} seg={i === TIERS.length - 1 ? null : Math.max(0, Math.min(1, along - i))} toGo={Math.max(0, t.fromVisits - visits)} previewing={previewTier === t.id} onPreview={() => onPreview(t.id)} />)}</View>
      <Text style={st.msg} accessibilityLiveRegion="polite">{journeyMessage(visits)}</Text>
    </View>
  );
}
const st = StyleSheet.create({
  h2: { fontFamily: hfonts.display, fontSize: 30, lineHeight: 34, letterSpacing: -0.6, color: h.charcoal },
  ms: { flexDirection: 'row', gap: 16 },
  icon: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', backgroundColor: h.ivory, borderWidth: 1.5, borderColor: 'rgba(34,35,33,0.26)', zIndex: 1 },
  iconNow: { backgroundColor: h.forest, borderColor: h.forest, shadowColor: h.forest, shadowOpacity: 0.35, shadowRadius: 8, shadowOffset: { width: 0, height: 0 }, elevation: 4 },
  check: { position: 'absolute', right: -3, bottom: -3 },
  path: { flex: 1, width: 2, backgroundColor: 'rgba(34,35,33,0.16)', minHeight: 20 },
  name: { fontFamily: hfonts.display, fontSize: 24, lineHeight: 30, color: h.charcoal }, ne: { fontFamily: hfonts.nepali, fontSize: 16, color: h.crimson },
  mean: { fontFamily: hfonts.ui, fontSize: 14, lineHeight: 20, color: h.ink },
  status: { fontFamily: hfonts.uiBold, fontSize: 11.5, lineHeight: 18, letterSpacing: 1, textTransform: 'uppercase', color: h.mute },
  link: { fontFamily: hfonts.uiMedium, fontSize: 13, color: h.crimson, textDecorationLine: 'underline' },
  msg: { fontFamily: hfonts.displayItalic, fontSize: 20, lineHeight: 28, color: h.ink },
});
