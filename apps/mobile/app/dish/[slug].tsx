import { useEffect, useRef } from 'react';
import { Animated, Easing, Image, PanResponder, StyleSheet, View, AccessibilityInfo } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { itemBySlug } from '@dhaulagiri/core';
import { DemoNote, Pill, Price, Screen, Section, T, Tag } from '@/components/ui';
import { foodPic, media } from '@/lib/media';
import { useApp } from '@/lib/state';
import { color, motion, radius, space } from '@/lib/theme';

export default function Dish() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const item = itemBySlug(String(slug));
  const { add } = useApp();
  const bob = useRef(new Animated.Value(0)).current, tilt = useRef(new Animated.ValueXY()).current;
  useEffect(() => {
    let loop: Animated.CompositeAnimation | undefined;
    AccessibilityInfo.isReduceMotionEnabled().then(r => { if (r) return; loop = Animated.loop(Animated.sequence([Animated.timing(bob, { toValue: 1, duration: 3000, easing: Easing.inOut(Easing.sin), useNativeDriver: true }), Animated.timing(bob, { toValue: 0, duration: 3000, easing: Easing.inOut(Easing.sin), useNativeDriver: true })])); loop.start(); });
    return () => loop?.stop();
  }, [bob]);
  const pan = useRef(PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 6,
    onPanResponderMove: (_, g) => tilt.setValue({ x: Math.max(-70, Math.min(70, g.dx)), y: 0 }),
    onPanResponderRelease: () => Animated.spring(tilt, { toValue: { x: 0, y: 0 }, useNativeDriver: true, ...motion.springSoft }).start(),
  })).current;
  const cut = item ? foodPic(item.slug) : undefined;
  if (!item) return <Screen><T v="display">Not on the menu</T><T v="dim">That dish could not be found.</T><Pill label="Back to the menu" onPress={() => router.back()} style={{ marginTop: space.lg }} /></Screen>;
  return (
    <Screen>
      <Pill label="Close" onPress={() => router.back()} style={{ alignSelf: 'flex-start' }} />
      <View style={[st.stage, { backgroundColor: item.accent + '55' }]} {...pan.panHandlers}>
        <Animated.View style={{ width: '100%', alignItems: 'center', transform: [{ perspective: 800 }, { translateY: bob.interpolate({ inputRange: [0, 1], outputRange: [0, -8] }) }, { rotateY: tilt.x.interpolate({ inputRange: [-70, 70], outputRange: ['-16deg', '16deg'] }) }] }}>
          {cut ? <Image source={cut.src} style={cut.ratio < 0.9 ? st.cutout : { width: '92%', aspectRatio: cut.ratio }} resizeMode="contain" accessibilityLabel={`${item.name}: ${item.blurb}`} />
            : item.image ? <Image source={media(item.image)} style={item.cutout ? st.cutout : st.photo} resizeMode={item.cutout ? 'contain' : 'cover'} accessibilityLabel={`${item.name}: ${item.blurb}`} />
            : <View style={st.missing}><T v="label">Photo needed</T></View>}
        </Animated.View>
        <T v="label" style={st.note}>{cut ? 'Provisional picture' : item.image ? 'Photograph' : 'Placeholder'} · no 3D model yet</T>
      </View>
      <T v="nepali" style={{ marginTop: space.lg }}>{item.nameNe}</T>
      <T v="display">{item.name}</T>
      <View style={{ marginTop: space.sm }}><Price npr={item.priceNpr} status={item.priceStatus} size={30} /></View>
      <T style={{ marginTop: space.md }}>{item.blurb}</T>
      {item.listing === 'sample' && <View style={{ alignSelf: 'flex-start', marginTop: space.sm }}><Tag label="Proposed item" /></View>}
      <Pill kind="fill" label="Add to basket" onPress={() => { add(item.slug); router.back(); }} style={{ marginTop: space.lg }} />
      {item.parts && <Section title={`On the plate (${item.parts.length})`}>{item.parts.map((p, i) => <View key={p.name} style={st.part}><T v="label" style={{ color: color.gold, width: 28 }}>{String(i + 1).padStart(2, '0')}</T><View style={{ flex: 1 }}><T v="title" style={{ fontSize: 19 }}>{p.name}</T><T v="dim">{p.gloss}</T></View></View>)}</Section>}
      <DemoNote>{`${item.diet === 'veg' ? 'No meat or fish on this plate.' : item.diet === 'egg' ? 'Contains egg. No meat.' : item.diet === 'drink' ? 'A drink.' : item.diet === 'ask' ? 'Please ask our staff whether this dish contains meat or egg.' : 'Contains meat.'} Allergen details are not yet confirmed by the kitchen. Please ask our staff.`}</DemoNote>
    </Screen>
  );
}
const st = StyleSheet.create({
  stage: { marginTop: space.lg, borderRadius: radius.lg, paddingVertical: space.xl, alignItems: 'center', justifyContent: 'center', minHeight: 260 },
  photo: { width: 300, height: 225, borderRadius: radius.lg },
  cutout: { width: '60%', height: 300 },
  missing: { width: '70%', aspectRatio: 4 / 3, borderWidth: 1, borderStyle: 'dashed', borderColor: color.ivoryDim, borderRadius: radius.lg, alignItems: 'center', justifyContent: 'center' },
  note: { position: 'absolute', left: 10, bottom: 8, fontSize: 9, opacity: 0.6 },
  part: { flexDirection: 'row', gap: space.sm, paddingVertical: 6 },
});
