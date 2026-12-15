import { useEffect, useMemo, useRef, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { CATEGORIES, itemBySlug, services, type MenuCategoryId, type MenuItem } from '@dhaulagiri/core';
import { DemoNote, Pill, Price, Screen, Stepper, T, Tag } from '@/components/ui';
import { Deals } from '@/components/Deals';
import { foodPic, media } from '@/lib/media';
import { tap, useApp } from '@/lib/state';
import { color, fonts, radius, space } from '@/lib/theme';

export default function Dining() {
  const { basket, add, remove, clear, money } = useApp();
  const [items, setItems] = useState<MenuItem[] | null>(null);
  const [failed, setFailed] = useState('');
  const [cat, setCat] = useState<MenuCategoryId | 'all'>('all');
  const [q, setQ] = useState('');
  const [mode, setMode] = useState<'dine-in' | 'takeaway'>('dine-in');
  const [notice, setNotice] = useState('');
  useEffect(() => { services.menu.list().then(r => (r.ok ? setItems(r.data) : setFailed(r.error))); }, []);
  const shown = useMemo(() => (items ?? []).filter(i => (cat === 'all' || i.category === cat) && (i.name + i.nameNe + i.blurb).toLowerCase().includes(q.trim().toLowerCase())), [items, cat, q]);
  const scroller = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const count = basket.reduce((n, l) => n + l.qty, 0);
  const qtyOf = (slug: string) => basket.find(l => l.slug === slug)?.qty ?? 0;
  const total = basket.reduce((s, l) => s + (itemBySlug(l.slug)?.priceNpr ?? 0) * l.qty, 0);

  return (
    <Screen scrollRef={scroller} footer={count > 0 ? (
      <Pressable accessibilityRole="button" accessibilityLabel={`View basket, ${count} items, ${money(total)}`} onPress={() => { tap(); scroller.current?.scrollToEnd({ animated: true }); }} style={st.bar}>
        <View style={st.badge}><T style={st.badgeText}>{count}</T></View>
        <T v="label" style={{ color: color.charcoal, flex: 1, fontSize: 14 }}>View basket</T>
        <T style={{ color: color.charcoal, fontFamily: fonts.labelBold, fontSize: 18 }}>{money(total)}</T>
      </Pressable>) : null}>
      <T v="nepali">खाना खानुभयो?</T>
      <T v="display">The menu</T>
      <View style={st.ways}>
        {([['Menu book', 'मेनु', '/menu-book'], ['Build your thali', 'आफ्नै थाली', '/build'], ['Book a table', 'टेबल', '/table']] as const).map(([label, ne, href]) => (
          <Pressable key={href} accessibilityRole="button" accessibilityLabel={label} onPress={() => { tap(); router.push(href); }} style={st.way}>
            <T v="nepali" style={{ fontSize: 12, lineHeight: 16, color: color.oxblood }}>{ne}</T><T v="title" style={{ color: color.charcoal, fontSize: 19, lineHeight: 21 }}>{label}</T><T style={{ color: color.oxblood, fontSize: 16 }}>→</T>
          </Pressable>))}
      </View>
      <Deals />
      <TextInput value={q} onChangeText={setQ} placeholder="Search dishes" placeholderTextColor={color.stone} accessibilityLabel="Search dishes" style={st.search} returnKeyType="search" />
      <View style={st.chips}>
        {[{ id: 'all' as const, name: 'All' }, ...CATEGORIES].map(c => (
          <Pressable key={c.id} accessibilityRole="button" accessibilityState={{ selected: cat === c.id }} onPress={() => { tap(); setCat(c.id); }} style={[st.chip, cat === c.id && st.chipOn]}>
            <T v="label" style={cat === c.id ? { color: color.charcoal } : undefined}>{c.name}</T>
          </Pressable>))}
      </View>

      {failed ? <T style={{ marginTop: space.xl }}>The menu could not be loaded. {failed}</T> : null}
      {items === null && !failed ? [0, 1, 2].map(i => <View key={i} style={st.skeleton} />) : null}
      {items && shown.length === 0 ? <T v="dim" style={{ marginTop: space.xl }}>Nothing matches “{q}”. Try a different word.</T> : null}

      {shown.map(i => (
        <View key={i.slug} style={st.item}>
          <Pressable accessibilityRole="button" accessibilityLabel={`${i.name}, details`} onPress={() => router.push(`/dish/${i.slug}`)} style={st.thumbWrap}>
            {foodPic(i.slug) ? <Image source={foodPic(i.slug)!.src} style={st.thumb} resizeMode="contain" accessibilityIgnoresInvertColors /> : i.image ? <Image source={media(i.image)} style={st.thumb} resizeMode="cover" accessibilityIgnoresInvertColors /> : <View style={[st.thumb, st.noPhoto]}><T v="label" style={{ fontSize: 9 }}>Photo needed</T></View>}
          </Pressable>
          <View style={{ flex: 1, gap: 2 }}>
            <T v="title" style={{ fontSize: 21, lineHeight: 24 }}>{i.name}</T>
            <T v="nepali" style={{ fontSize: 13, lineHeight: 18 }}>{i.nameNe}</T>
            <Price npr={i.priceNpr} status={i.priceStatus} size={19} />
            {i.listing === 'sample' && <View style={{ alignSelf: 'flex-start' }}><Tag label="Proposed item" /></View>}
          </View>
          <Stepper qty={qtyOf(i.slug)} label={i.name} onAdd={() => add(i.slug)} onRemove={() => remove(i.slug)} />
        </View>))}

      {basket.length > 0 && (
        <View style={st.basket}>
          <T v="label" style={{ color: color.charcoal }}>Your basket</T>
          {basket.map(l => { const it = itemBySlug(l.slug)!; return (
            <View key={l.slug} style={st.line}><T style={st.dark}>{l.qty} × {it.name}</T>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.md }}><T style={st.dark}>{money(it.priceNpr * l.qty)}</T>
                <Pressable accessibilityRole="button" accessibilityLabel={`Remove one ${it.name}`} onPress={() => remove(l.slug)} hitSlop={10}><T style={[st.dark, { fontSize: 20 }]}>−</T></Pressable></View></View>); })}
          <View style={st.modes}>{(['dine-in', 'takeaway'] as const).map(m => (
            <Pressable key={m} accessibilityRole="button" accessibilityState={{ selected: mode === m }} onPress={() => { tap(); setMode(m); }} style={[st.mode, mode === m && { backgroundColor: color.oxblood }]}>
              <T v="label" style={{ color: mode === m ? color.ivory : color.charcoal }}>{m === 'dine-in' ? 'Eat here' : 'Take away'}</T></Pressable>))}</View>
          <View style={st.line}><T v="title" style={st.dark}>Total</T><T v="title" style={st.dark}>{money(total)}</T></View>
          <Pill kind="line" label="Send order" style={{ borderRadius: 999, backgroundColor: color.oxblood }} onPress={async () => { const r = await services.orders.place(basket, mode); setNotice(r.ok ? 'Sent.' : r.error + ' Show this basket to our staff to order.'); }} />
          {notice ? <T style={[st.dark, { fontSize: 13.5 }]}>{notice}</T> : null}
          <Pressable accessibilityRole="button" onPress={() => { clear(); setNotice(''); }}><T v="label" style={{ color: color.earth, textAlign: 'center' }}>Empty basket</T></Pressable>
        </View>)}

      <DemoNote>Ordering and table booking are not connected yet. Allergen details are not confirmed: please ask our staff.</DemoNote>
    </Screen>
  );
}
const st = StyleSheet.create({
  search: { marginTop: space.lg, borderWidth: 1, borderColor: color.burgundy, borderRadius: radius.md, paddingHorizontal: space.lg, paddingVertical: 12, color: color.ivory, fontSize: 16 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm, marginTop: space.md },
  chip: { borderWidth: 1, borderColor: color.ivoryDim, borderRadius: radius.pill, paddingVertical: 9, paddingHorizontal: 14 },
  chipOn: { backgroundColor: color.ivory, borderColor: color.ivory },
  skeleton: { height: 92, borderRadius: radius.md, backgroundColor: color.oxblood, marginTop: space.md, opacity: 0.6 },
  item: { flexDirection: 'row', alignItems: 'center', gap: space.md, padding: space.md, marginTop: space.md, borderRadius: radius.lg, backgroundColor: color.oxblood, borderWidth: 1, borderColor: color.burgundy },
  ways: { flexDirection: 'row', gap: space.sm, marginTop: space.md, marginBottom: space.md },
  way: { flex: 1, backgroundColor: color.ivory, borderRadius: radius.lg, padding: space.md, gap: 2, minHeight: 96, justifyContent: 'space-between' },
  bar: { flexDirection: 'row', alignItems: 'center', gap: space.md, backgroundColor: color.rose, borderRadius: radius.pill, paddingVertical: 12, paddingHorizontal: space.lg, shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 12, shadowOffset: { width: 0, height: 6 }, elevation: 8 },
  badge: { minWidth: 26, height: 26, borderRadius: 13, backgroundColor: color.oxblood, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 },
  badgeText: { color: color.ivory, fontFamily: fonts.labelBold, fontSize: 14, lineHeight: 16 },
  thumbWrap: { borderRadius: radius.md, overflow: 'hidden' },
  thumb: { width: 92, height: 72, backgroundColor: '#163B2B' },
  noPhoto: { alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderStyle: 'dashed', borderColor: color.ivoryDim, borderRadius: radius.md },
  basket: { backgroundColor: color.ivory, borderRadius: radius.lg, padding: space.lg, gap: space.md, marginTop: space.xl },
  line: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  dark: { color: color.charcoal },
  modes: { flexDirection: 'row', gap: space.sm },
  mode: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: radius.pill, borderWidth: 1, borderColor: color.oxblood },
});
