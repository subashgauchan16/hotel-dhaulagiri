import { useRef, useState } from 'react';
import { Animated, FlatList, StyleSheet, useWindowDimensions, View, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { GREETING } from '@dhaulagiri/core';
import { Pill, T } from '@/components/ui';
import { media } from '@/lib/media';
import { tap, useApp } from '@/lib/state';
import { color, space } from '@/lib/theme';

type Slide = { img: string; ne: string; title: string; body: string };
const SLIDES: Slide[] = [
  { img: 'thali-mutton.jpg', ne: 'शुद्ध थकाली खाना', title: 'Discover authentic Thakali cuisine.', body: 'Dal, rice and the curries of Thak Khola, cooked by a Thakali family.' },
  { img: 'room.jpg', ne: 'आफ्नै घर जस्तो', title: 'Be looked after like family.', body: `${GREETING.latin} is how we say hello. You will hear it at the door.` },
  { img: 'room-2.jpg', ne: 'यहीँ बास बस्नुहोस्', title: 'Reserve your stay.', body: 'Seventeen rooms above the dining room, each with bathroom, Wi-Fi and TV.' },
  { img: 'plate.jpg', ne: 'पाहुना · साथी · परिवार', title: 'Be recognised for coming back.', body: 'Guest, then friend, then family. We count visits, not money.' },
  { img: 'cabin-friends.jpg', ne: 'एक्लै नआउनुहोस्', title: 'Join the Dhaulagiri table.', body: 'Bring everyone. There is room in the cabin.' },
];

export default function Onboarding() {
  const { width, height } = useWindowDimensions();
  const { setIntroSeen } = useApp();
  const x = useRef(new Animated.Value(0)).current;
  const list = useRef<FlatList<Slide>>(null);
  const [page, setPage] = useState(0);
  const done = () => { setIntroSeen(true); router.replace('/'); };
  const onEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => { const p = Math.round(e.nativeEvent.contentOffset.x / width); if (p !== page) { tap(); setPage(p); } };
  return (
    <View style={{ flex: 1, backgroundColor: color.oxbloodDeep }}>
      <Animated.FlatList ref={list} data={SLIDES} keyExtractor={(s: Slide) => s.title} horizontal pagingEnabled showsHorizontalScrollIndicator={false}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x } } }], { useNativeDriver: true })} onMomentumScrollEnd={onEnd} scrollEventThrottle={16}
        renderItem={({ item, index }: { item: Slide; index: number }) => {
          const range = [(index - 1) * width, index * width, (index + 1) * width];
          return (
            <View style={{ width, height, overflow: 'hidden' }}>
              <Animated.Image source={media(item.img)} resizeMode="cover" accessibilityIgnoresInvertColors
                style={[StyleSheet.absoluteFill, { width, height, opacity: 0.55, transform: [{ translateX: x.interpolate({ inputRange: range, outputRange: [-width * 0.25, 0, width * 0.25] }) }, { scale: 1.15 }] }]} />
              <View style={st.shade} />
              <Animated.View style={[st.copy, { opacity: x.interpolate({ inputRange: range, outputRange: [0, 1, 0] }), transform: [{ translateY: x.interpolate({ inputRange: range, outputRange: [30, 0, 30] }) }] }]}>
                <T v="label" style={{ color: color.gold }}>{`${index + 1} of ${SLIDES.length}`}</T>
                <T v="nepali" style={{ fontSize: 22 }}>{item.ne}</T>
                <T v="display">{item.title}</T>
                <T>{item.body}</T>
              </Animated.View>
            </View>);
        }} />
      <SafeAreaView edges={['bottom']} style={st.foot}>
        <View style={st.dots}>{SLIDES.map((s, i) => <View key={s.title} style={[st.dot, i === page && st.dotOn]} />)}</View>
        <View style={{ flexDirection: 'row', gap: space.md }}>
          <Pill label="Skip" onPress={done} style={{ flex: 1 }} />
          <Pill kind="fill" label={page === SLIDES.length - 1 ? 'Come in' : 'Next'} style={{ flex: 1 }}
            onPress={() => (page === SLIDES.length - 1 ? done() : list.current?.scrollToOffset({ offset: (page + 1) * width, animated: true }))} />
        </View>
      </SafeAreaView>
    </View>
  );
}
const st = StyleSheet.create({
  shade: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(23,6,8,0.45)' },
  copy: { position: 'absolute', left: space.xl, right: space.xl, bottom: 190, gap: space.md },
  foot: { position: 'absolute', left: space.xl, right: space.xl, bottom: space.lg, gap: space.lg },
  dots: { flexDirection: 'row', gap: 6 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: color.ivory, opacity: 0.35 },
  dotOn: { width: 22, opacity: 1 },
});
