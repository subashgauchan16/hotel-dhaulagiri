import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Redirect, router } from 'expo-router';
import { DEMO_MEMBER, GREETING, MENU, SIGNATURE_SLUG, STORY_GUIDES, TIERS, nextTier, t } from '@dhaulagiri/core';
import { DemoNote, DhakaStrip, Pill, Price, Screen, Section, T } from '@/components/ui';
import { FamilyFilm } from '@/components/FamilyFilm';
import { Marquee } from '@/components/Marquee';
import { foodPic, media } from '@/lib/media';
import { useApp } from '@/lib/state';
import { color, radius, space } from '@/lib/theme';

export default function Home() {
  const { introSeen, requests, lang } = useApp();
  if (!introSeen) return <Redirect href="/onboarding" />;
  const m = DEMO_MEMBER, tier = TIERS.find(x => x.id === m.tier)!, nt = nextTier(m.visits);
  const featured = MENU.filter(i => i.category === 'thali');
  const sig = MENU.find(i => i.slug === SIGNATURE_SLUG)!;
  return (
    <Screen>
      <T v="nepali">{GREETING.devanagari} · {t('welcome', 'ne')}</T>
      <T v="display">{GREETING.latin}, {m.name.split(' ')[0]}.</T>
      <T v="dim" style={{ marginTop: 4 }}>{lang === 'ne' ? t('eaten', 'ne') : 'Have you eaten? Come in, you are home.'}</T>

      <Pressable accessibilityRole="button" accessibilityLabel={`${sig.name}, what we are known for. See the menu`} onPress={() => router.push('/dining')} style={st.hero}>
        <Image source={media(sig.image)} style={st.heroImg} resizeMode="cover" accessibilityIgnoresInvertColors />
        <View style={st.heroTag}><T v="label" style={{ color: '#8a3a28', fontSize: 9 }}>What we are known for</T><T v="title" style={{ color: color.charcoal, fontSize: 22, lineHeight: 24 }}>{sig.name}</T><Price npr={sig.priceNpr} size={19} style={{ color: color.charcoal }} /></View>
      </Pressable>

      <View style={st.quick}>
        <Pill kind="fill" label="Build your thali" onPress={() => router.push('/build')} style={{ flex: 1 }} />
        <Pill label="Book a table" onPress={() => router.push('/table')} style={{ flex: 1 }} />
      </View>
      <View style={[st.quick, { marginTop: space.sm }]}>
        <Pill label="Menu book" onPress={() => router.push('/menu-book')} style={{ flex: 1 }} />
        <Pill label="Rooms" onPress={() => router.push('/stay')} style={{ flex: 1 }} />
        <Pill label="My card" onPress={() => router.push('/rewards')} style={{ flex: 1 }} />
      </View>

      <Marquee items={[{ text: 'Pure Thakali' }, { text: 'शुद्ध थकाली खाना', ne: true }, { text: 'Cooked by our family' }, { text: 'आफ्नै घर जस्तो', ne: true }, { text: 'Prithvi Chowk, Pokhara' }]} />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -space.lg, marginTop: space.lg }} contentContainerStyle={{ gap: space.md, paddingHorizontal: space.lg }}>
        {(['street.jpg', 'thali-chicken.jpg', 'cabin-friends.jpg', 'thali-veg.jpg', 'chilli.jpg'] as const).map((g, i) => <Image key={g} source={media(g)} style={[st.shot, i % 2 === 1 && { marginTop: 22 }]} resizeMode="cover" accessibilityIgnoresInvertColors />)}
      </ScrollView>

      <Pressable accessibilityRole="button" accessibilityLabel="Our story: where Thakali food comes from" onPress={() => router.push('/story')} style={st.story}>
        <Image source={media('story-1.jpg')} style={st.storyImg} resizeMode="cover" accessibilityIgnoresInvertColors />
        <View style={{ flex: 1, gap: 2 }}>
          <T v="nepali" style={{ fontSize: 14, lineHeight: 20, color: color.oxblood }}>{STORY_GUIDES.ne}</T>
          <T v="title" style={{ color: color.charcoal, fontSize: 23, lineHeight: 25 }}>Where our food comes from</T>
          <T v="label" style={{ color: color.oxblood, marginTop: 4 }}>Read our story  →</T>
        </View>
      </Pressable>

      <Section title="Our family" ne="हाम्रो परिवार">
        <FamilyFilm />
      </Section>

      <Section title="Thakali thali" ne="थकाली थाली">
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: space.md }} style={{ marginHorizontal: -space.lg }} contentInset={{ left: space.lg, right: space.lg }}>
          <View style={{ width: space.lg - space.md }} />
          {featured.map(i => (
            <Pressable key={i.slug} accessibilityRole="button" accessibilityLabel={`${i.name}, details`} onPress={() => router.push(`/dish/${i.slug}`)} style={st.card}>
              <Image source={foodPic(i.slug)?.src ?? media(i.image)} style={[st.cardImg, { backgroundColor: '#163B2B' }]} resizeMode={foodPic(i.slug) ? 'contain' : 'cover'} accessibilityIgnoresInvertColors />
              <View style={{ padding: space.md, gap: 2 }}><T v="title" style={{ fontSize: 21 }}>{i.name.split(' ')[0]} Thali</T><T v="nepali" style={{ fontSize: 13 }}>{i.nameNe}</T><Price npr={i.priceNpr} size={20} /></View>
            </Pressable>
          ))}
          <View style={{ width: space.lg - space.md }} />
        </ScrollView>
      </Section>

      <DhakaStrip />

      <Section title="Your stay">
        {requests.length === 0
          ? <View style={st.empty}><T v="dim">No room requests yet.</T><Pill label="Find a room" onPress={() => router.push('/stay')} style={{ alignSelf: 'flex-start', marginTop: space.sm }} /></View>
          : requests.slice(0, 2).map(r => <View key={r.room + r.checkIn} style={st.row}><View><T>Room {r.room}</T><T v="dim">{r.checkIn} to {r.checkOut}</T></View><T v="label" style={{ color: color.gold }}>Requested</T></View>)}
      </Section>

      <Section title="Membership">
        <Pressable accessibilityRole="button" onPress={() => router.push('/rewards')} style={st.row}>
          <View><T v="nepali">{tier.nameNe}</T><T>{tier.name} · {m.visits} visits</T></View>
          <T v="dim">{nt ? `${nt.visitsToGo} to ${nt.tier.name}` : 'Family'}</T>
        </Pressable>
        <DemoNote>Demonstration: a sample member is shown until sign-in is connected.</DemoNote>
      </Section>

      <Section title="This season">
        <View style={st.offer}><T v="label" style={{ color: color.gold }}>Sample campaign</T><T v="title">Dashain and Tihar at the family table</T><T v="dim">Seasonal offers will appear here once the hotel sets them.</T></View>
      </Section>
    </Screen>
  );
}
const st = StyleSheet.create({
  hero: { marginTop: space.lg, borderRadius: radius.lg, overflow: 'hidden', aspectRatio: 4 / 3, justifyContent: 'flex-end' },
  heroImg: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, width: '100%', height: '100%' },
  heroShade: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(23,6,8,0.38)' },
  heroCopy: { padding: space.lg, gap: 6 },
  heroTag: { position: 'absolute', left: space.md, bottom: space.md, backgroundColor: color.ivory, borderRadius: radius.lg, paddingVertical: 10, paddingHorizontal: 14, gap: 2 },
  shot: { width: 150, height: 196, borderRadius: radius.lg },
  story: { flexDirection: 'row', alignItems: 'center', gap: space.md, marginTop: space.lg, backgroundColor: color.ivory, borderRadius: radius.lg, padding: space.md },
  storyImg: { width: 104, height: 78, borderRadius: radius.md },
  quick: { flexDirection: 'row', gap: space.sm, marginTop: space.lg },
  card: { width: 190, borderRadius: radius.lg, overflow: 'hidden', backgroundColor: color.oxblood, borderWidth: 1, borderColor: color.burgundy },
  cardImg: { width: 190, height: 142 },
  empty: { borderWidth: 1, borderColor: color.burgundy, borderRadius: radius.md, padding: space.lg },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: color.burgundy, borderRadius: radius.md, padding: space.lg },
  offer: { backgroundColor: color.oxblood, borderRadius: radius.lg, padding: space.lg, gap: 6 },
});
