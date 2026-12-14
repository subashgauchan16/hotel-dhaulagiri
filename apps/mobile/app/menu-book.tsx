import { useRef, useState } from 'react';
import { Animated, FlatList, Pressable, StyleSheet, useWindowDimensions, View, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { CATEGORIES, GREETING, MENU, type MenuCategory } from '@dhaulagiri/core';
import { DhakaStrip, Pill, T, Tag } from '@/components/ui';
import { tap, useApp } from '@/lib/state';
import { color, fonts, radius, space } from '@/lib/theme';

type Leaf = { id: string; cat?: MenuCategory };
const LEAVES: Leaf[] = [{ id: 'cover' }, ...CATEGORIES.map(c => ({ id: c.id, cat: c })), { id: 'end' }];

/** The menu as a book: swipe or tap to turn the page. */
export default function MenuBook() {
  const { width, height } = useWindowDimensions();
  const { money } = useApp();
  const x = useRef(new Animated.Value(0)).current;
  const list = useRef<FlatList<Leaf>>(null);
  const [page, setPage] = useState(0);
  const last = LEAVES.length - 1;
  const to = (p: number) => { const n = Math.max(0, Math.min(last, p)); list.current?.scrollToOffset({ offset: n * width, animated: true }); setPage(n); };
  const onEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => { const p = Math.round(e.nativeEvent.contentOffset.x / width); if (p !== page) { tap(); setPage(p); } };
  const leafW = Math.min(width - space.lg * 2, 460), leafH = Math.min(height - 230, leafW * 1.5);
  return (
    <SafeAreaView style={st.screen} edges={['top', 'bottom']}>
      <View style={st.head}>
        <Pressable accessibilityRole="button" accessibilityLabel="Close the menu book" onPress={() => (router.canGoBack() ? router.back() : router.replace('/dining'))} hitSlop={10} style={{ minHeight: 36, justifyContent: 'center' }}><T v="label">Close</T></Pressable>
        <T v="label" style={{ color: color.gold }}>{`Page ${page + 1} of ${LEAVES.length}`}</T>
      </View>
      <Animated.FlatList ref={list} data={LEAVES} keyExtractor={(l: Leaf) => l.id} horizontal pagingEnabled showsHorizontalScrollIndicator={false} onMomentumScrollEnd={onEnd} scrollEventThrottle={16}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x } } }], { useNativeDriver: true })}
        getItemLayout={(_: unknown, index: number) => ({ length: width, offset: width * index, index })}
        renderItem={({ item, index }: { item: Leaf; index: number }) => {
          const range = [(index - 1) * width, index * width, (index + 1) * width];
          const turn = { transform: [{ perspective: 1200 }, { rotateY: x.interpolate({ inputRange: range, outputRange: ['50deg', '0deg', '-50deg'] }) }, { scale: x.interpolate({ inputRange: range, outputRange: [0.9, 1, 0.9] }) }] };
          return (
            <View style={{ width, alignItems: 'center', justifyContent: 'center' }}>
              <Animated.View style={[st.leaf, item.id === 'cover' && st.cover, { width: leafW, height: leafH }, turn]}>
                {item.id === 'cover' && (<>
                  <DhakaStrip />
                  <T v="nepali" style={{ fontSize: 19, textAlign: 'center' }}>{GREETING.devanagari} · खाना खानुभयो?</T>
                  <T v="display" style={{ fontSize: 62, lineHeight: 64, textAlign: 'center' }}>The menu</T>
                  <T v="label" style={{ textAlign: 'center', color: color.ivoryDim }}>Hotel Dhaulagiri · Pure Thakali kitchen</T>
                  <Pill kind="fill" label="Open the menu" onPress={() => to(1)} style={{ alignSelf: 'center' }} />
                  <DhakaStrip />
                </>)}
                {item.cat && (<>
                  <View><T v="display" style={[st.ink, { fontSize: 38, lineHeight: 40 }]}>{item.cat.name}</T><T v="nepali" style={st.inkNe}>{item.cat.nameNe}</T></View>
                  {MENU.filter(m => m.category === item.cat!.id).map(m => (
                    <Pressable key={m.slug} accessibilityRole="button" accessibilityLabel={`${m.name}, ${money(m.priceNpr)}${m.priceStatus === 'sample' ? ', sample price' : ''}. Details`} onPress={() => router.push(`/dish/${m.slug}`)} style={{ gap: 2 }}>
                      <View style={st.line}><T v="title" style={[st.ink, { fontSize: 22, lineHeight: 24, flexShrink: 1 }]}>{m.name}</T><View style={st.dots} /><T style={[st.ink, { fontFamily: fonts.labelBold, fontSize: 18 }]}>{money(m.priceNpr)}</T></View>
                      <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}><T v="nepali" style={st.inkNe}>{m.nameNe}</T>{m.priceStatus === 'sample' && <Tag dark>Sample price</Tag>}{m.listing === 'sample' && <Tag dark>Proposed</Tag>}</View>
                      <T style={[st.ink, { fontSize: 13, lineHeight: 18, opacity: 0.72 }]} numberOfLines={2}>{m.blurb}</T>
                    </Pressable>))}
                </>)}
                {item.id === 'end' && (<>
                  <T v="display" style={[st.ink, { fontSize: 40, lineHeight: 42 }]}>Make it yours</T>
                  <T style={[st.ink, { fontSize: 15, lineHeight: 22 }]}>Start from a thali and add what you like, or keep a table for tonight.</T>
                  <Pill kind="solid" label="Build your thali" onPress={() => router.replace('/build')} />
                  <Pill kind="dark" label="Book a table" onPress={() => router.replace('/table')} />
                  <T v="nepali" style={st.inkNe}>फेरि भेटौंला।</T>
                </>)}
              </Animated.View>
            </View>);
        }} />
      <View style={st.foot}>
        <Pill label="Back" onPress={() => to(page - 1)} style={[{ flex: 1 }, page === 0 && { opacity: 0.3 }]} />
        <Pill kind="fill" label={page === last ? 'Close' : 'Turn page'} onPress={() => (page === last ? router.back() : to(page + 1))} style={{ flex: 2 }} />
      </View>
    </SafeAreaView>
  );
}
const st = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.oxbloodDeep },
  head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: space.lg, paddingVertical: space.md },
  leaf: { backgroundColor: color.ivory, borderRadius: radius.lg, borderTopLeftRadius: 6, borderBottomLeftRadius: 6, padding: space.xl, gap: space.lg, borderLeftWidth: 10, borderLeftColor: '#d9cdb8', shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 22, shadowOffset: { width: 0, height: 16 }, elevation: 10, overflow: 'hidden' },
  cover: { backgroundColor: color.oxblood, borderLeftColor: color.burgundy, justifyContent: 'center', gap: space.xl },
  ink: { color: color.charcoal }, inkNe: { color: '#8a3a28', fontSize: 14, lineHeight: 20 },
  line: { flexDirection: 'row', alignItems: 'flex-end', gap: 8 },
  dots: { flex: 1, minWidth: 12, borderBottomWidth: 2, borderStyle: 'dotted', borderColor: 'rgba(33,18,15,0.35)', marginBottom: 5 },
  foot: { flexDirection: 'row', gap: space.md, paddingHorizontal: space.lg, paddingBottom: space.md },
});
