import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Pressable, StyleSheet, Text, View } from 'react-native';
import type { Tier } from '@dhaulagiri/core';
import { h, hfonts } from '@/lib/theme';
import { HeritageBand } from './HeritagePattern';

const LINE: Record<string, string> = { pahuna: 'Welcome. You are our guest.', saathi: 'You are a friend of the house now.', pariwar: 'Welcome to the family.' };
const FALL = [h.crimson, h.forest, h.charcoal];

/** A quiet moment when the member reaches a new tier: the panel settles in and a few woven diamonds drift down. */
export function MembershipCelebration({ tier, onDone }: { tier: Tier; onDone(): void }) {
  const v = useRef(new Animated.Value(0)).current, fall = useRef(new Animated.Value(0)).current;
  const [still, setStill] = useState(false);
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setStill).catch(() => {});
    Animated.timing(v, { toValue: 1, duration: 600, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
    Animated.timing(fall, { toValue: 1, duration: 2600, delay: 250, easing: Easing.out(Easing.quad), useNativeDriver: true }).start();
    AccessibilityInfo.announceForAccessibility?.(`${tier.name}. ${LINE[tier.id]}`);
    const t = setTimeout(onDone, 5200); return () => clearTimeout(t);
  }, [tier.id, onDone, v, fall]);
  return (
    <Animated.View style={[st.panel, { opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [18, 0] }) }, { scale: v.interpolate({ inputRange: [0, 1], outputRange: [0.96, 1] }) }] }]}>
      <HeritageBand size={16} />
      {!still && <View style={StyleSheet.absoluteFill} pointerEvents="none">{Array.from({ length: 12 }, (_, i) => (
        <Animated.View key={i} style={{ position: 'absolute', top: 0, left: `${6 + i * 7.6}%`, width: i % 3 === 2 ? 6 : 9, height: i % 3 === 2 ? 6 : 9, backgroundColor: FALL[i % 3], opacity: fall.interpolate({ inputRange: [0, 0.15, 1], outputRange: [0, 0.9, 0] }), transform: [{ translateY: fall.interpolate({ inputRange: [0, 1], outputRange: [0, 150 + (i % 4) * 26] }) }, { rotate: fall.interpolate({ inputRange: [0, 1], outputRange: ['45deg', `${225 + i * 20}deg`] }) }] }} />))}</View>}
      <View style={{ alignItems: 'center', gap: 2, padding: 20 }}>
        <Text style={st.ne}>{tier.nameNe}</Text><Text style={st.name}>{tier.name}</Text><Text style={st.line}>{LINE[tier.id]}</Text>
        <Pressable onPress={onDone} accessibilityRole="button" hitSlop={8} style={{ minHeight: 40, justifyContent: 'center' }}><Text style={st.link}>Close</Text></Pressable>
      </View>
    </Animated.View>
  );
}
const st = StyleSheet.create({
  panel: { position: 'absolute', zIndex: 5, left: 12, right: 12, top: 18, backgroundColor: h.ivory, borderRadius: 6, overflow: 'hidden', shadowColor: '#222321', shadowOpacity: 0.5, shadowRadius: 28, shadowOffset: { width: 0, height: 18 }, elevation: 14 },
  ne: { fontFamily: hfonts.nepali, fontSize: 22, lineHeight: 32, color: h.crimson }, name: { fontFamily: hfonts.display, fontSize: 44, lineHeight: 48, letterSpacing: -1, color: h.charcoal },
  line: { fontFamily: hfonts.displayRegular, fontSize: 17, lineHeight: 24, color: h.ink, textAlign: 'center' },
  link: { fontFamily: hfonts.uiMedium, fontSize: 13, color: h.crimson, textDecorationLine: 'underline' },
});
