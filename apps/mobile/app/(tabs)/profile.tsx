import { useState } from 'react';
import { Linking, Pressable, StyleSheet, Switch, View } from 'react-native';
import { router } from 'expo-router';
import { CURRENCIES, DEMO_MEMBER, HOTEL } from '@dhaulagiri/core';
import { DemoNote, Pill, Screen, Section, T } from '@/components/ui';
import { tap, useApp } from '@/lib/state';
import { color, radius, space } from '@/lib/theme';

function Choice<V extends string>({ options, value, onChange }: { options: { value: V; label: string }[]; value: V; onChange(v: V): void }) {
  return <View style={st.choice}>{options.map(o => (
    <Pressable key={o.value} accessibilityRole="button" accessibilityState={{ selected: o.value === value }} onPress={() => { tap(); onChange(o.value); }} style={[st.opt, o.value === value && { backgroundColor: color.ivory, borderColor: color.ivory }]}>
      <T v="label" style={o.value === value ? { color: color.charcoal } : undefined}>{o.label}</T></Pressable>))}</View>;
}
const Row = ({ label, value }: { label: string; value: string }) => <View style={st.row}><T v="dim">{label}</T><T>{value}</T></View>;

export default function Profile() {
  const { currency, setCurrency, lang, setLang, requests, basket, setIntroSeen } = useApp();
  const [offers, setOffers] = useState(true); const [bookings, setBookings] = useState(true);
  return (
    <Screen>
      <T v="display">{DEMO_MEMBER.name}</T>
      <T v="dim">Member {DEMO_MEMBER.id}</T>
      <DemoNote>Demonstration profile. Sign-in, saved details and history are not connected yet, and nothing here is stored after you close the app.</DemoNote>

      <Section title="Language" ne="भाषा"><Choice options={[{ value: 'en', label: 'English' }, { value: 'ne', label: 'नेपाली' }]} value={lang} onChange={setLang} /><T v="dim">Nepali currently changes the tab names and greetings. Full translation is still to do.</T></Section>
      <Section title="Show prices in"><Choice options={CURRENCIES.map(c => ({ value: c.code, label: c.label }))} value={currency} onChange={setCurrency} /><T v="dim">You always pay in Nepali rupees. Other currencies are estimates.</T></Section>

      <Section title="Reservations and orders">
        <Row label="Room requests this session" value={String(requests.length)} />
        <Row label="Items in basket" value={String(basket.reduce((s, l) => s + l.qty, 0))} />
        <Row label="Order history" value="Not connected" />
      </Section>

      <Section title="Notifications">
        <View style={st.row}><T>Booking updates</T><Switch value={bookings} onValueChange={setBookings} trackColor={{ true: color.gold, false: color.burgundy }} accessibilityLabel="Booking updates" /></View>
        <View style={st.row}><T>Seasonal offers</T><Switch value={offers} onValueChange={setOffers} trackColor={{ true: color.gold, false: color.burgundy }} accessibilityLabel="Seasonal offers" /></View>
        <T v="dim">These switches are a preview. Notifications are not connected.</T>
      </Section>

      <Section title="Privacy and security"><T v="dim">The app keeps nothing on a server yet. When accounts are connected, this is where you will download or delete your data and manage sign-in.</T></Section>

      <Section title="Help">
        <T>{HOTEL.address.join(', ')}</T>
        {HOTEL.phones.map(p => <Pill key={p.tel} label={`Call ${p.label}`} onPress={() => Linking.openURL(`tel:${p.tel}`).catch(() => {})} />)}
        <Pill label="Open in maps" onPress={() => Linking.openURL(HOTEL.mapsUrl).catch(() => {})} />
        <Pill kind="ivory" label="Replay the introduction" onPress={() => { setIntroSeen(false); router.push('/onboarding'); }} />
      </Section>
    </Screen>
  );
}
const st = StyleSheet.create({
  choice: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  opt: { borderWidth: 1, borderColor: color.ivoryDim, borderRadius: radius.pill, paddingVertical: 10, paddingHorizontal: 14 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: space.sm, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: color.burgundy },
});
