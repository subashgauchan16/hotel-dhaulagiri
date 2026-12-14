import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { TIERS, nextTier, type Member, type TierId } from '@dhaulagiri/core';
import { QrCode } from '@/components/Loyalty';
import { media } from '@/lib/media';
import { tap } from '@/lib/state';
import { h, hfonts } from '@/lib/theme';
import { HeritageBand } from './HeritagePattern';

const MATERIAL: Record<TierId, { colors: [string, string, ...string[]]; locations?: [number, number, ...number[]]; ink: string; mountain: string; mountainOpacity: number }> = {
  pahuna: { colors: ['#FBF7EE', '#EDE5D3'], ink: h.charcoal, mountain: 'rewards-mountain-dark.webp', mountainOpacity: 0.42 },
  saathi: { colors: ['#386A50', h.forestDeep], ink: h.ivory, mountain: 'rewards-mountain-light.webp', mountainOpacity: 0.6 },
  pariwar: { colors: ['#A2323B', h.crimsonDeep, h.charcoal, '#151614'], locations: [0, 0.72, 0.72, 1], ink: h.ivory, mountain: 'rewards-mountain-light.webp', mountainOpacity: 0.5 },
};
const sinceText = (since: string) => { const [y, m] = since.split('-').map(Number); return y && m ? `${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][m - 1]} ${y}` : since; };

function Material({ tier, u }: { tier: TierId; u: number }) {
  const m = MATERIAL[tier];
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <LinearGradient colors={m.colors} locations={m.locations} start={{ x: 0.2, y: 0 }} end={{ x: tier === 'pariwar' ? 0.2 : 0.8, y: 1 }} style={StyleSheet.absoluteFill} />
      <Image source={media(m.mountain)} resizeMode="contain" accessibilityIgnoresInvertColors style={{ position: 'absolute', top: 5 * u, right: 3.5 * u, width: 46 * u, height: 14 * u, opacity: m.mountainOpacity }} />
      {tier === 'pariwar' && <HeritageBand size={1.8 * u} style={{ position: 'absolute', left: 0, right: 0, top: '72%', marginTop: -0.9 * u }} />}
      <LinearGradient colors={['rgba(255,255,255,0.16)', 'rgba(255,255,255,0)', 'rgba(0,0,0,0.14)']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
    </View>
  );
}

/**
 * The membership card. `design` picks which tier's card is drawn: the member's own by default, or another
 * tier's when previewing. Tap it to turn it over; the back carries the member number and a code for staff.
 */
export function MembershipCard({ member, design, width }: { member: Member; design?: TierId; width: number }) {
  const own = member.tier, shown = design ?? own, preview = shown !== own;
  const tier = TIERS.find(t => t.id === shown)!, ownTier = TIERS.find(t => t.id === own)!, nt = nextTier(member.visits);
  const m = MATERIAL[shown], ink = m.ink, u = width / 100, height = width / 1.6;
  const [flipped, setFlipped] = useState(false);
  const flip = useRef(new Animated.Value(0)).current, enter = useRef(new Animated.Value(0)).current, bar = useRef(new Animated.Value(0)).current;
  const pct = nt ? (member.visits - ownTier.fromVisits) / (nt.tier.fromVisits - ownTier.fromVisits) : 1;
  useEffect(() => { AccessibilityInfo.isReduceMotionEnabled().then(r => { if (r) enter.setValue(1); else Animated.timing(enter, { toValue: 1, duration: 900, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start(); }).catch(() => enter.setValue(1)); }, [enter]);
  useEffect(() => { Animated.timing(bar, { toValue: pct, duration: 800, easing: Easing.out(Easing.cubic), useNativeDriver: false }).start(); }, [bar, pct]);
  const turn = () => { tap(); const to = flipped ? 0 : 1; setFlipped(!flipped); Animated.spring(flip, { toValue: to, useNativeDriver: true, tension: 60, friction: 10 }).start(); };
  const strip = (shown === 'pariwar' ? 11 : 9) * u, padL = strip + 5.6 * u;
  const t = (size: number, extra?: object) => [{ color: ink, fontSize: size * u, lineHeight: size * u * 1.12 }, extra];
  return (
    <View style={{ alignItems: 'center', gap: 6 }}>
      <Pressable onPress={turn} accessibilityRole="button" accessibilityLabel={`${tier.name} membership card for ${member.name}, number ${member.id}. ${preview ? `A preview: this card comes from ${tier.fromVisits} visits.` : `${member.visits} visits. ${nt ? `${nt.visitsToGo} more to ${nt.tier.name}.` : 'You are family.'}`} ${flipped ? 'Showing the back.' : ''}`} accessibilityHint="Turns the card over">
        <Animated.View style={{ width, height, opacity: enter, transform: [{ translateY: enter.interpolate({ inputRange: [0, 1], outputRange: [26, 0] }) }, { rotate: enter.interpolate({ inputRange: [0, 1], outputRange: ['-2.5deg', '0deg'] }) }] }}>
          <Animated.View style={[st.face, { borderRadius: 3.2 * u, transform: [{ perspective: 1200 }, { rotateY: flip.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] }) }] }]}>
            <View style={[st.clip, { borderRadius: 3.2 * u }]}>
              <Material tier={shown} u={u} />
              <HeritageBand vertical size={strip} style={{ position: 'absolute', left: 0, top: 0, bottom: 0 }} />
              <View style={{ flex: 1, paddingTop: 5.2 * u, paddingRight: 5.6 * u, paddingBottom: 4.4 * u, paddingLeft: padL, justifyContent: 'space-between' }}>
                <View><Text style={t(4.5, { fontFamily: hfonts.display })}>Hotel Dhaulagiri</Text><Text style={t(2.15, { fontFamily: hfonts.uiMedium, letterSpacing: 0.25 * u, textTransform: 'uppercase', opacity: 0.8 })}>Pure Thakali · Pokhara</Text></View>
                <View><Text style={t(6, { fontFamily: hfonts.display })} numberOfLines={1}>{member.name}</Text><Text style={t(2.7, { fontFamily: hfonts.uiMedium, letterSpacing: 0.35 * u, opacity: 0.85 })}>{member.id}</Text></View>
                <View style={[{ flexDirection: 'row', alignItems: 'baseline', gap: 2.2 * u, marginLeft: -5.6 * u, marginRight: -5.6 * u, paddingHorizontal: 5.6 * u, paddingVertical: 1.5 * u }, shown === 'saathi' && { backgroundColor: 'rgba(0,0,0,0.2)' }, shown === 'pahuna' && { borderTopWidth: 1, borderBottomWidth: 1, borderColor: 'rgba(153,45,53,0.55)' }, shown === 'pariwar' && { marginBottom: 6 * u }]}>
                  <Text style={t(7.6, { fontFamily: hfonts.display })}>{tier.name}</Text><Text style={t(3.9, { fontFamily: hfonts.displayItalic, opacity: 0.9 })}>{tier.meaning}</Text>
                  <Text style={[t(4.2, { fontFamily: hfonts.nepali, marginLeft: 'auto', lineHeight: 6.4 * u }), shown === 'pahuna' && { color: h.crimson }]}>{tier.nameNe}</Text>
                </View>
                <View style={{ gap: 1.4 * u }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <Text style={t(3, { fontFamily: hfonts.ui })}>{preview ? 'From ' : ''}<Text style={{ fontFamily: hfonts.display, fontSize: 5.4 * u }}>{preview ? tier.fromVisits : member.visits}</Text> visit{(preview ? tier.fromVisits : member.visits) === 1 ? '' : 's'}</Text>
                    <Text style={t(3, { fontFamily: hfonts.ui, opacity: 0.92 })}>{preview ? 'A preview of this card' : nt ? <>{nt.visitsToGo} more to <Text style={{ fontFamily: hfonts.displayItalic, fontSize: 3.4 * u }}>{nt.tier.name}</Text></> : 'Always welcome'}</Text>
                  </View>
                  {!preview && <View style={{ height: Math.max(2, 0.7 * u), borderRadius: 99, backgroundColor: ink === h.ivory ? 'rgba(242,237,225,0.22)' : 'rgba(34,35,33,0.16)', overflow: 'hidden' }}><Animated.View style={{ height: '100%', backgroundColor: ink, borderRadius: 99, width: bar.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }} /></View>}
                </View>
              </View>
            </View>
          </Animated.View>
          <Animated.View pointerEvents="none" style={[st.face, st.back, { borderRadius: 3.2 * u, transform: [{ perspective: 1200 }, { rotateY: flip.interpolate({ inputRange: [0, 1], outputRange: ['180deg', '360deg'] }) }] }]}>
            <View style={[st.clip, { borderRadius: 3.2 * u }]}>
              <Material tier={shown === 'pariwar' ? 'saathi' : shown} u={u} />
              <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 5 * u, paddingHorizontal: 6 * u, paddingBottom: 4.2 * u }}>
                <QrCode value={`hotel-dhaulagiri:demo-member:${member.id}`} size={30 * u} />
                <View style={{ flex: 1, gap: 1.6 * u }}>
                  <Text style={[t(4.2, { fontFamily: hfonts.display }), shown === 'pariwar' && { color: h.ivory }]}>Hotel Dhaulagiri</Text>
                  <Text style={[t(7.4, { fontFamily: hfonts.display, letterSpacing: 0.2 * u }), shown === 'pariwar' && { color: h.ivory }]}>{member.id}</Text>
                  <Text style={[t(2.9, { fontFamily: hfonts.ui, lineHeight: 4.3 * u, opacity: 0.92 }), shown === 'pariwar' && { color: h.ivory }]}>Member since {sinceText(member.since)}. Show this card to our staff when you visit.</Text>
                  <Text style={[t(2.3, { fontFamily: hfonts.uiMedium, opacity: 0.75 }), shown === 'pariwar' && { color: h.ivory }]}>Demonstration code</Text>
                </View>
              </View>
              <HeritageBand size={4.2 * u} style={{ position: 'absolute', left: 0, right: 0, bottom: 0 }} />
            </View>
          </Animated.View>
        </Animated.View>
      </Pressable>
      <Pressable onPress={turn} accessibilityRole="button" hitSlop={8} style={{ minHeight: 40, justifyContent: 'center' }}><Text style={st.link}>{flipped ? 'Turn back to the front' : 'Turn the card over'}</Text></Pressable>
    </View>
  );
}
const st = StyleSheet.create({
  face: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backfaceVisibility: 'hidden', shadowColor: '#222321', shadowOpacity: 0.4, shadowRadius: 20, shadowOffset: { width: 0, height: 16 }, elevation: 10, backgroundColor: h.ivory },
  back: {},
  clip: { flex: 1, overflow: 'hidden' },
  link: { fontFamily: hfonts.uiMedium, fontSize: 13, color: h.crimson, textDecorationLine: 'underline' },
});
