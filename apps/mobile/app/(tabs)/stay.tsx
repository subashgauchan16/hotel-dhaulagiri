import { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, Share, StyleSheet, TextInput, View } from 'react-native';
import { AMENITIES, FLOORS, HOTEL, ROOM_TYPES, bookingMessage, quote, roomTypeOf, services, type BookingRequest, type RoomTypeId } from '@dhaulagiri/core';
import { DemoNote, Pill, Price, Screen, Section, T, Tag } from '@/components/ui';
import { media } from '@/lib/media';
import { tap, useApp } from '@/lib/state';
import { color, fonts, radius, space } from '@/lib/theme';

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const shift = (day: string, n: number) => iso(new Date(Date.parse(day + 'T12:00:00') + n * 864e5));

function Stepper({ label, value, onMinus, onPlus }: { label: string; value: string; onMinus(): void; onPlus(): void }) {
  return (
    <View style={st.stepper}><T v="label" style={{ color: color.ivoryDim }}>{label}</T>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.md }}>
        <Pressable accessibilityRole="button" accessibilityLabel={`${label}: earlier or fewer`} onPress={() => { tap(); onMinus(); }} style={st.step}><T>−</T></Pressable>
        <T style={{ fontFamily: fonts.labelBold, fontSize: 18, minWidth: 104, textAlign: 'center' }}>{value}</T>
        <Pressable accessibilityRole="button" accessibilityLabel={`${label}: later or more`} onPress={() => { tap(); onPlus(); }} style={st.step}><T>+</T></Pressable>
      </View></View>);
}

export default function Stay() {
  const { money, addRequest, requests } = useApp();
  const today = iso(new Date());
  const [type, setType] = useState<RoomTypeId>('twin');
  const [room, setRoom] = useState<number | null>(null);
  const [checkIn, setIn] = useState(shift(today, 1)); const [checkOut, setOut] = useState(shift(today, 2));
  const [guests, setGuests] = useState(2); const [name, setName] = useState(''); const [phone, setPhone] = useState('');
  const [free, setFree] = useState<number[] | null>(null);
  const [error, setError] = useState(''); const [slip, setSlip] = useState('');
  useEffect(() => { setFree(null); services.rooms.availability(checkIn, checkOut).then(r => setFree(r.ok ? r.data.free : [])); }, [checkIn, checkOut]);
  const t = ROOM_TYPES.find(x => x.id === type)!, q = quote({ roomType: type, checkIn, checkOut });

  async function submit() {
    setSlip('');
    if (!room) return setError('Tap a room number first.');
    const req: BookingRequest = { roomType: type, room, checkIn, checkOut, guests, name, phone };
    const res = await services.rooms.request(req);
    if (!res.ok) return setError(res.error + '.');
    setError(''); addRequest(req); setSlip(bookingMessage(req));
  }

  return (
    <Screen>
      <T v="nepali">यहीँ बास बस्नुहोस्।</T>
      <T v="display">Stay the night.</T>
      <View style={st.amen}>{AMENITIES.map(a => <View key={a} style={st.amenChip}><T v="label" style={{ fontSize: 10 }}>{a}</T></View>)}</View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -space.lg, marginTop: space.lg }} contentContainerStyle={{ gap: space.md, paddingHorizontal: space.lg }}>
        {ROOM_TYPES.map(rt => (
          <Pressable key={rt.id} accessibilityRole="button" accessibilityState={{ selected: rt.id === type }} accessibilityLabel={`${rt.name}, ${rt.beds} beds`}
            onPress={() => { tap(); setType(rt.id); if (room && roomTypeOf(room)?.id !== rt.id) setRoom(null); if (guests > rt.sleeps) setGuests(rt.sleeps); }} style={[st.type, rt.id === type && { borderColor: color.gold }]}>
            <Image source={media(rt.image)} style={st.typeImg} resizeMode="cover" accessibilityIgnoresInvertColors />
            <View style={{ padding: space.md, gap: 2 }}><T v="title" style={{ fontSize: 21 }}>{rt.name}</T><T v="nepali" style={{ fontSize: 13 }}>{rt.nameNe}</T><T v="dim">{rt.beds} bed{rt.beds > 1 ? 's' : ''} · sleeps {rt.sleeps}</T><Price npr={rt.priceNpr} status="sample" size={19} /></View>
          </Pressable>))}
      </ScrollView>

      <Section title="Dates and guests">
        <Stepper label="Check in" value={checkIn} onMinus={() => { if (checkIn > today) setIn(shift(checkIn, -1)); }} onPlus={() => { const n = shift(checkIn, 1); setIn(n); if (checkOut <= n) setOut(shift(n, 1)); }} />
        <Stepper label="Check out" value={checkOut} onMinus={() => { if (shift(checkOut, -1) > checkIn) setOut(shift(checkOut, -1)); }} onPlus={() => setOut(shift(checkOut, 1))} />
        <Stepper label="Guests" value={String(guests)} onMinus={() => setGuests(g => Math.max(1, g - 1))} onPlus={() => setGuests(g => Math.min(t.sleeps, g + 1))} />
      </Section>

      <Section title={`Pick a ${t.name.toLowerCase()} room`}>
        {free === null ? <View style={st.skeleton} accessibilityLabel="Loading rooms" /> : FLOORS.map(f => (
          <View key={f.label} style={{ gap: space.sm }}><T v="label" style={{ color: color.ivoryDim }}>{f.label}</T>
            <View style={st.rooms}>{f.rooms.map(n => { const rt = roomTypeOf(n)!, off = rt.id !== type || !free.includes(n), on = n === room; return (
              <Pressable key={n} disabled={off} accessibilityRole="button" accessibilityState={{ selected: on, disabled: off }} accessibilityLabel={`Room ${n}, ${rt.beds} beds`} onPress={() => { tap(); setRoom(n); }}
                style={[st.rm, on && { backgroundColor: color.ivory }, off && { opacity: 0.28 }]}><T style={{ fontFamily: fonts.labelBold, fontSize: 16, color: on ? color.charcoal : color.ivory }}>{n}</T></Pressable>); })}</View></View>))}
        <T v="dim">Availability is demonstration data. The hotel confirms what is really free.</T>
      </Section>

      <Section title="Your details">
        <TextInput value={name} onChangeText={setName} placeholder="Your name" placeholderTextColor={color.stone} accessibilityLabel="Your name" autoComplete="name" style={st.input} />
        <TextInput value={phone} onChangeText={setPhone} placeholder="Phone or WhatsApp" placeholderTextColor={color.stone} accessibilityLabel="Phone or WhatsApp" keyboardType="phone-pad" autoComplete="tel" style={st.input} />
      </Section>

      <View style={st.sum}>
        <View style={{ flex: 1 }}><T v="dim">{q && room ? `Room ${room} · ${q.nights} night${q.nights > 1 ? 's' : ''} × ${money(t.priceNpr)}` : 'Pick a room to see the total'}</T>{q && room ? <Price npr={q.totalNpr} status="sample" size={30} /> : null}</View>
      </View>
      {error ? <T style={{ color: color.rose, marginTop: space.sm }} accessibilityRole="alert">{error}</T> : null}
      <Pill kind="fill" label="Create booking request" onPress={submit} style={{ marginTop: space.md }} />

      {slip ? (
        <View style={st.slip}><T style={{ color: color.charcoal }}>{slip}</T>
          <Pill kind="line" label="Share with the hotel" onPress={() => Share.share({ message: slip }).catch(() => {})} style={{ backgroundColor: color.oxblood, borderRadius: 999 }} />
          <T style={{ color: color.charcoal, fontSize: 13.5 }}>This is a request, not a confirmed booking. Nothing has been sent. Call the hotel: {HOTEL.phones.map(p => p.label).join(', ')}.</T></View>) : null}

      {requests.length > 0 && <Section title="Your requests">{requests.map(r => <View key={r.room + r.checkIn + r.checkOut} style={st.req}><T>Room {r.room} · {r.checkIn} to {r.checkOut}</T><Tag label="Requested" /></View>)}</Section>}
      <DemoNote>Room pictures are AI renderings. Prices and bed counts per room are samples until the hotel confirms them. Online payment is not connected.</DemoNote>
    </Screen>
  );
}
const st = StyleSheet.create({
  amen: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm, marginTop: space.md },
  amenChip: { borderWidth: 1, borderColor: color.ivoryDim, borderRadius: radius.pill, paddingVertical: 7, paddingHorizontal: 11 },
  type: { width: 210, borderRadius: radius.lg, overflow: 'hidden', backgroundColor: color.oxblood, borderWidth: 2, borderColor: 'transparent' },
  typeImg: { width: 210, height: 158 },
  stepper: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: color.burgundy, paddingVertical: space.sm },
  step: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: color.ivoryDim, alignItems: 'center', justifyContent: 'center' },
  skeleton: { height: 130, borderRadius: radius.md, backgroundColor: color.oxblood, opacity: 0.6 },
  rooms: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  rm: { minWidth: 58, alignItems: 'center', paddingVertical: 11, borderRadius: radius.md, borderWidth: 1, borderColor: color.ivoryDim },
  input: { borderWidth: 1, borderColor: color.burgundy, borderRadius: radius.md, paddingHorizontal: space.lg, paddingVertical: 12, color: color.ivory, fontSize: 16 },
  sum: { flexDirection: 'row', marginTop: space.xl, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: color.burgundy, paddingTop: space.lg },
  slip: { backgroundColor: color.ivory, borderRadius: radius.lg, padding: space.lg, gap: space.md, marginTop: space.lg },
  req: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: color.burgundy, borderRadius: radius.md, padding: space.md },
});
