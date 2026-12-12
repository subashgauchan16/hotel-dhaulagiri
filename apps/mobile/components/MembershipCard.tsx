import { useEffect, useRef } from 'react';
import { Animated, Easing, PanResponder, StyleSheet, Text, View, AccessibilityInfo } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { TIERS, type Member } from '@dhaulagiri/core';
import { color, fonts, motion } from '@/lib/theme';
import { DhakaStrip } from './ui';

/** Burgundy card, gold detailing, and a foil sheen that sweeps across. Drag it to tilt. */
export function MembershipCard({ member }: { member: Member }) {
  const tier = TIERS.find(t => t.id === member.tier)!;
  const tilt = useRef(new Animated.ValueXY()).current;
  const sheen = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    let loop: Animated.CompositeAnimation | undefined;
    AccessibilityInfo.isReduceMotionEnabled().then(reduce => {
      if (reduce) return;
      loop = Animated.loop(Animated.sequence([Animated.delay(1800), Animated.timing(sheen, { toValue: 1, duration: 1600, easing: Easing.inOut(Easing.quad), useNativeDriver: true }), Animated.timing(sheen, { toValue: 0, duration: 0, useNativeDriver: true })]));
      loop.start();
    });
    return () => loop?.stop();
  }, [sheen]);
  const pan = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderMove: (_, g) => tilt.setValue({ x: Math.max(-60, Math.min(60, g.dx)), y: Math.max(-40, Math.min(40, g.dy)) }),
    onPanResponderRelease: () => Animated.spring(tilt, { toValue: { x: 0, y: 0 }, useNativeDriver: true, ...motion.springSoft }).start(),
  })).current;
  const rotateY = tilt.x.interpolate({ inputRange: [-60, 60], outputRange: ['-14deg', '14deg'] });
  const rotateX = tilt.y.interpolate({ inputRange: [-40, 40], outputRange: ['10deg', '-10deg'] });
  return (
    <Animated.View {...pan.panHandlers} accessible accessibilityRole="image" accessibilityLabel={`${tier.name} membership card for ${member.name}, ${member.visits} visits`}
      style={[st.card, { transform: [{ perspective: 900 }, { rotateX }, { rotateY }] }]}>
      <LinearGradient colors={['#6a1a25', color.oxblood, '#2a080d']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
      <View style={st.row}><Text style={st.eyebrow}>Hotel Dhaulagiri</Text><Text style={st.ne}>{tier.nameNe}</Text></View>
      <View><Text style={st.tier}>{tier.name}</Text><Text style={st.meaning}>{tier.meaning}</Text></View>
      <View><DhakaStrip /><View style={st.row}><Text style={st.eyebrow}>{member.name}</Text><Text style={st.eyebrow}>{member.id}</Text></View></View>
      <Animated.View pointerEvents="none" style={[st.sheen, { transform: [{ translateX: sheen.interpolate({ inputRange: [0, 1], outputRange: [-260, 420] }) }, { rotate: '18deg' }] }]}>
        <LinearGradient colors={['#fff0', '#ffe9b855', '#fff0']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={StyleSheet.absoluteFill} />
      </Animated.View>
    </Animated.View>
  );
}
const st = StyleSheet.create({
  card: { aspectRatio: 1.586, borderRadius: 16, overflow: 'hidden', padding: 18, justifyContent: 'space-between', borderWidth: 1, borderColor: color.gold + '99' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  eyebrow: { fontFamily: fonts.label, fontSize: 12, letterSpacing: 2.2, textTransform: 'uppercase', color: color.ivory },
  ne: { fontFamily: fonts.nepali, fontSize: 19, color: color.gold },
  tier: { fontFamily: fonts.display, fontSize: 52, lineHeight: 54, color: color.gold, letterSpacing: -1 },
  meaning: { fontFamily: fonts.label, fontSize: 11, letterSpacing: 2.6, textTransform: 'uppercase', color: color.ivoryDim },
  sheen: { position: 'absolute', top: -60, bottom: -60, width: 110 },
});
