import { useRef, useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, useWindowDimensions, View, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { STORY, STORY_GUIDES, type StoryChapter } from '@dhaulagiri/core';
import { Pill, T } from '@/components/ui';
import { media } from '@/lib/media';
import { tap, useApp } from '@/lib/state';
import { color, radius, space } from '@/lib/theme';

/** Our story as a picture book: one chapter per page, in English, Nepali or both. */
export default function Story() {
  const { width } = useWindowDimensions();
  const { lang } = useApp();
  const [show, setShow] = useState<'both' | 'en' | 'ne'>(lang === 'ne' ? 'ne' : 'both');
  const [page, setPage] = useState(0);
  const list = useRef<FlatList<StoryChapter>>(null);
  const last = page === STORY.length - 1;
  const onEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => { const p = Math.round(e.nativeEvent.contentOffset.x / width); if (p !== page) { tap(); setPage(p); } };
  const to = (p: number) => { list.current?.scrollToOffset({ offset: p * width, animated: true }); setPage(p); };
  const imgW = Math.min(width - space.lg * 2, 520);
  return (
    <SafeAreaView style={st.screen} edges={['top', 'bottom']}>
      <View style={st.head}>
        <Pressable accessibilityRole="button" accessibilityLabel="Close our story" onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} hitSlop={10} style={st.close}><T v="label">Close</T></Pressable>
        <View style={st.langs} accessibilityRole="tablist">
          {([['both', 'Both'], ['en', 'English'], ['ne', 'नेपाली']] as const).map(([k, label]) => (
            <Pressable key={k} accessibilityRole="tab" accessibilityState={{ selected: show === k }} onPress={() => { tap(); setShow(k); }} style={[st.lang, show === k && st.langOn]}>
              <T v="label" style={[{ fontSize: 11 }, show === k && { color: color.charcoal }]}>{label}</T>
            </Pressable>))}
        </View>
      </View>
      <FlatList ref={list} data={STORY} keyExtractor={c => c.id} horizontal pagingEnabled showsHorizontalScrollIndicator={false} onMomentumScrollEnd={onEnd}
        getItemLayout={(_, index) => ({ length: width, offset: width * index, index })}
        renderItem={({ item, index }) => (
          <View style={{ width, paddingHorizontal: space.lg, alignItems: 'center' }}>
            <Image source={media(item.image)} accessibilityLabel={item.alt} style={{ width: imgW, height: imgW * 0.75, borderRadius: radius.lg }} resizeMode="cover" />
            <View style={{ width: imgW, gap: space.sm, marginTop: space.lg }}>
              <T v="label" style={{ color: color.gold }}>{`${STORY_GUIDES.en} · ${index + 1} of ${STORY.length}`}</T>
              {show !== 'en' && <T v="nepali" style={{ fontSize: 24, lineHeight: 32 }}>{item.title.ne}</T>}
              {show !== 'ne' && <T v="display" style={{ fontSize: 34, lineHeight: 36 }}>{item.title.en}</T>}
              {show !== 'ne' && <T style={{ fontSize: 16.5, lineHeight: 25 }}>{item.body.en}</T>}
              {show !== 'en' && <T style={st.ne}>{item.body.ne}</T>}
            </View>
          </View>)} />
      <View style={st.foot}>
        <View style={st.dots}>{STORY.map((c, i) => <View key={c.id} style={[st.dot, i === page && st.dotOn]} />)}</View>
        <View style={{ flexDirection: 'row', gap: space.md }}>
          {page > 0 && <Pill label="Back" onPress={() => to(page - 1)} style={{ flex: 1 }} />}
          <Pill kind="fill" label={last ? 'See the menu' : 'Next'} style={{ flex: 2 }} onPress={() => (last ? router.replace('/dining') : to(page + 1))} />
        </View>
      </View>
    </SafeAreaView>
  );
}
const st = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.oxbloodDeep },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: space.lg, paddingVertical: space.md },
  close: { minHeight: 36, justifyContent: 'center' },
  langs: { flexDirection: 'row', borderWidth: 1, borderColor: color.burgundy, borderRadius: radius.pill, padding: 3 },
  lang: { paddingVertical: 7, paddingHorizontal: 12, borderRadius: radius.pill },
  langOn: { backgroundColor: color.ivory },
  ne: { fontFamily: 'Mukta_600SemiBold', fontSize: 16.5, lineHeight: 27, color: color.ivoryDim },
  foot: { paddingHorizontal: space.lg, paddingBottom: space.md, gap: space.md },
  dots: { flexDirection: 'row', gap: 6, justifyContent: 'center' },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: color.ivory, opacity: 0.35 },
  dotOn: { width: 22, opacity: 1, backgroundColor: color.gold },
});
