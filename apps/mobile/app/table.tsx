import { useState } from 'react';
import { Image, Pressable, Share, StyleSheet, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { HOTEL, TABLES, TABLE_TIMES, tableMessage, validateTable, type TableRequest } from '@dhaulagiri/core';
import { DemoNote, Pill, Screen, Stepper, T, Tag } from '@/components/ui';
import { media } from '@/lib/media';
import { tap } from '@/lib/state';
import { color, fonts, radius, space } from '@/lib/theme';

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const DAYS = Array.from({ length: 7 }, (_, i) => { const d = new Date(Date.now() + i * 864e5); return { iso: iso(d), dow: i === 0 ? 'Today' : d.toLocaleDateString('en', { weekday: 'short' }), day: d.getDate() }; });

/** Choose a day, a time and a table on a plan of the room. Makes a request to send to the hotel; books nothing. */
export default function Table() {
  const [date, setDate] = useState(DAYS[0]!.iso);
  const [time, setTime] = useState<string>(TABLE_TIMES[4]);
  const [guests, setGuests] = useState(2);
  const [tableId, setTableId] = useState('');
  const [name, setName] = useState(''); const [phone, setPhone] = useState('');
  const [error, setError] = useState(''); const [slip, setSlip] = useState('');
  const picked = TABLES.find(t => t.id === tableId);
  const setG = (n: number) => { setGuests(n); setSlip(''); if (picked && picked.seats < n) setTableId(''); };
  function submit() {
    tap(); setSlip('');
    const req: TableRequest = { date, time, guests, tableId, name, phone };
    const problems = validateTable(req, DAYS[0]!.iso);
    if (problems.length) return setError(problems[0] + '.');
    setError(''); setSlip(tableMessage(req));
  }
  return (
    <Screen>
      <Pressable accessibilityRole="button" accessibilityLabel="Close" onPress={() => (router.canGoBack() ? router.back() : router.replace('/dining'))} hitSlop={10} style={{ minHeight: 32 }}><T v="label">Close</T></Pressable>
      <T v="nepali">एक्लै नआउनुहोस्।</T>
      <T v="display">Keep a table for us.</T>
      <Image source={media('cabin-friends.jpg')} style={st.photo} resizeMode="cover" accessibilityLabel="Friends eating together in the cabin beside reception." />

      <T v="label" style={st.lab}>Day</T>
      <View style={st.days}>{DAYS.map(d => { const on = d.iso === date; return (
        <Pressable key={d.iso} accessibilityRole="button" accessibilityState={{ selected: on }} accessibilityLabel={`${d.dow} ${d.day}`} onPress={() => { tap(); setDate(d.iso); setSlip(''); }} style={[st.day, on && st.on]}>
          <T v="label" style={[{ fontSize: 9 }, on && st.onText]}>{d.dow}</T><T style={[st.dayNo, on && st.onText]}>{d.day}</T></Pressable>); })}</View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm, marginTop: space.lg }}><T v="label" style={{ color: color.gold }}>Time</T><Tag>Sample sittings</Tag></View>
      <View style={st.times}>{TABLE_TIMES.map(t => { const on = t === time; return (
        <Pressable key={t} accessibilityRole="button" accessibilityState={{ selected: on }} onPress={() => { tap(); setTime(t); setSlip(''); }} style={[st.time, on && st.on]}><T style={[{ fontFamily: fonts.labelBold, fontSize: 16 }, on && st.onText]}>{t}</T></Pressable>); })}</View>

      <View style={st.guests}><View><T v="label" style={{ color: color.gold }}>Guests</T><T v="dim" style={{ fontSize: 12.5 }}>More than 8? Please call us.</T></View>
        <Stepper qty={guests} label="guest" onAdd={() => { tap(); setG(Math.min(8, guests + 1)); }} onRemove={() => setG(Math.max(1, guests - 1))} /></View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm, marginTop: space.lg }}><T v="label" style={{ color: color.gold }}>Pick a table</T><Tag>Sample floor plan</Tag></View>
      <View style={st.plan}>
        <T v="label" style={st.rec}>Reception</T><T v="label" style={st.door}>Door · Prithvi Chowk</T>
        {TABLES.map(t => { const small = t.seats < guests, on = t.id === tableId; return (
          <Pressable key={t.id} disabled={small} accessibilityRole="button" accessibilityState={{ selected: on, disabled: small }}
            accessibilityLabel={`${t.area === 'cabin' ? 'The cabin' : 'Table ' + t.label}, seats ${t.seats}${small ? ', too small for your group' : ''}`}
            onPress={() => { tap(); setTableId(t.id); setSlip(''); }}
            style={[st.seat, { left: `${t.x}%`, top: `${t.y}%`, width: `${t.w}%`, height: `${t.h}%` }, t.round && { borderRadius: 999 }, t.area === 'cabin' && st.cabin, small && st.small, on && st.seatOn]}>
            <T style={[st.seatName, on && { color: color.ivory }]}>{t.label}</T><T style={[st.seatSeats, on && { color: color.ivory }]}>{t.seats} seats</T>
          </Pressable>); })}
      </View>
      <T v="dim" style={{ fontSize: 12.5, marginTop: space.sm }}>This plan stands in for the real room. The cabin beside reception, with the TV, seats the biggest groups.</T>

      <TextInput value={name} onChangeText={setName} placeholder="Your name" placeholderTextColor={color.stone} accessibilityLabel="Your name" autoComplete="name" style={st.input} />
      <TextInput value={phone} onChangeText={setPhone} placeholder="Phone or WhatsApp" placeholderTextColor={color.stone} accessibilityLabel="Phone or WhatsApp" keyboardType="phone-pad" autoComplete="tel" style={st.input} />
      <T style={{ marginTop: space.md }}>{picked ? `${picked.area === 'cabin' ? 'The cabin' : 'Table ' + picked.label} · ${guests} guest${guests > 1 ? 's' : ''} · ${date} at ${time}` : 'Now pick a table.'}</T>
      {error ? <T accessibilityRole="alert" style={{ color: color.rose, marginTop: space.sm }}>{error}</T> : null}
      <Pill kind="fill" label="Create table request" onPress={submit} style={{ marginTop: space.md }} />
      {slip ? (
        <View style={st.slip}><T style={st.slipText} selectable>{slip}</T>
          <Pill kind="solid" label="Share with the hotel" onPress={() => { Share.share({ message: slip }).catch(() => {}); }} />
          <T style={[st.slipText, { fontSize: 13, opacity: 0.72 }]}>This is a request, not a confirmed table. Nothing has been sent. Call or message the hotel with it: {HOTEL.phones.map(p => p.label).join(', ')}.</T></View>) : null}
      <DemoNote>Tables, seats and sitting times are placeholders until the hotel gives the real ones.</DemoNote>
    </Screen>
  );
}
const st = StyleSheet.create({
  photo: { width: '100%', height: 150, borderRadius: radius.lg, marginTop: space.md },
  lab: { color: color.gold, marginTop: space.lg },
  days: { flexDirection: 'row', gap: 6, marginTop: space.sm },
  day: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: radius.md, borderWidth: 1, borderColor: color.burgundy, gap: 2 },
  dayNo: { fontFamily: fonts.labelBold, fontSize: 18, lineHeight: 20 },
  on: { backgroundColor: color.ivory, borderColor: color.ivory }, onText: { color: color.charcoal },
  times: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm, marginTop: space.sm },
  time: { paddingVertical: 11, paddingHorizontal: 16, borderRadius: radius.pill, borderWidth: 1, borderColor: color.burgundy },
  guests: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: space.lg },
  plan: { width: '100%', aspectRatio: 4 / 3, marginTop: space.sm, borderRadius: radius.lg, backgroundColor: '#efe5d3', borderWidth: 2, borderColor: color.gold },
  rec: { position: 'absolute', left: '8%', top: '47%', fontSize: 8, color: color.earth }, door: { position: 'absolute', bottom: 5, alignSelf: 'center', fontSize: 8, color: color.earth },
  seat: { position: 'absolute', alignItems: 'center', justifyContent: 'center', borderRadius: 10, backgroundColor: '#fff', borderWidth: 2, borderColor: color.oxblood },
  cabin: { backgroundColor: '#f6e3c4', borderWidth: 4 }, small: { opacity: 0.3, borderStyle: 'dashed' }, seatOn: { backgroundColor: color.oxblood },
  seatName: { color: color.charcoal, fontFamily: fonts.labelBold, fontSize: 14, lineHeight: 16 }, seatSeats: { color: color.charcoal, fontFamily: fonts.label, fontSize: 9, lineHeight: 11, opacity: 0.75 },
  input: { marginTop: space.md, borderWidth: 1, borderColor: color.burgundy, borderRadius: radius.md, paddingHorizontal: space.md, paddingVertical: 13, color: color.ivory, fontSize: 16, backgroundColor: color.oxblood },
  slip: { backgroundColor: color.ivory, borderRadius: radius.lg, padding: space.lg, gap: space.md, marginTop: space.lg },
  slipText: { color: color.charcoal, fontSize: 14.5, lineHeight: 22 },
});
