import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { services, type Reward, type RewardState } from '@dhaulagiri/core';
import { media } from '@/lib/media';
import { tap } from '@/lib/state';
import { h, hfonts } from '@/lib/theme';

const visitsText = (n: number) => `${n} visit${n === 1 ? '' : 's'}`;

/** One reward, led by its picture. It can be ready, still locked, or already enjoyed. */
export function RewardCard({ reward, state, stamps }: { reward: Reward; state: RewardState; stamps: number }) {
  const [open, setOpen] = useState(false); const [answer, setAnswer] = useState(''); const [busy, setBusy] = useState(false);
  const status = state.state === 'locked' ? `${state.remaining} more visit${state.remaining === 1 ? '' : 's'}` : state.state === 'available' ? 'Ready for you' : 'Enjoyed';
  async function use() {
    tap(); setBusy(true); const res = await services.loyalty.redeem(reward.id); setBusy(false);
    setAnswer(res.ok ? `Your code is ${res.data.code}. Show it to our staff.` : 'Redeeming is not connected yet, so nothing has been used. For now, show your card to our staff.');
  }
  return (
    <View style={st.row}>
      <View style={st.imgWrap}>
        {reward.image ? <Image source={media(reward.image)} resizeMode="cover" style={st.img} accessibilityLabel={reward.imageAlt} /> : <View style={[st.img, { alignItems: 'center', justifyContent: 'center' }]}><Text style={st.detail}>Photo to come</Text></View>}
        {state.state === 'locked' && <View style={st.veil} />}
        <View style={st.need}><Text style={st.needText}>{visitsText(reward.stamps)}</Text></View>
        {state.state === 'redeemed' && <View style={st.stamp} accessibilityElementsHidden importantForAccessibility="no-hide-descendants"><Text style={st.stampText}>Enjoyed</Text><Text style={st.stampNe}>धन्यवाद</Text></View>}
      </View>
      <View style={{ flex: 1, gap: 3 }}>
        <Text style={[st.status, state.state === 'available' && { color: h.crimson }, state.state === 'redeemed' && { color: h.forest }]}>{status}</Text>
        <Text style={[st.title, state.state === 'redeemed' && { color: h.ink }]} accessibilityRole="header">{reward.title}</Text>
        <Text style={st.detail}>{reward.detail}</Text>
        {state.state === 'locked' && <View style={st.bar} accessibilityRole="progressbar" accessibilityLabel={`${stamps} of ${reward.stamps} visits`}><View style={{ height: '100%', width: `${Math.min(100, (stamps / reward.stamps) * 100)}%`, backgroundColor: h.forest, borderRadius: 99 }} /></View>}
        <View style={st.actions}>
          {state.state === 'available' && <Pressable onPress={use} disabled={busy} accessibilityRole="button" style={({ pressed }) => [st.btn, (pressed || busy) && { opacity: 0.75 }]}><Text style={st.btnText}>{busy ? 'One moment' : 'Use this reward'}</Text></Pressable>}
          <Pressable onPress={() => { tap(); setOpen(o => !o); }} accessibilityRole="button" accessibilityState={{ expanded: open }} hitSlop={6} style={{ minHeight: 44, justifyContent: 'center' }}><Text style={st.link}>{open ? 'Hide details' : 'Details'}</Text></Pressable>
        </View>
        {answer ? <Text style={st.detail} accessibilityLiveRegion="polite">{answer}</Text> : null}
        {open && (
          <View style={{ marginTop: 4 }}>
            {([['Unlocks at', visitsText(reward.stamps)], ['You have', visitsText(stamps)], ['Status', state.state === 'redeemed' ? 'Already enjoyed' : state.state === 'available' ? 'Ready when you are' : `${visitsText(state.remaining)} to go`]] as const).map(([k, v]) => (
              <View key={k} style={st.dl}><Text style={[st.detail, { color: h.mute }]}>{k}</Text><Text style={[st.detail, { fontFamily: hfonts.uiMedium, color: h.charcoal }]}>{v}</Text></View>))}
            <Text style={[st.detail, { marginTop: 8 }]}>{state.state === 'locked' ? 'Keep coming back. It opens by itself when you get there.' : state.state === 'available' ? 'Show your card to our staff when you order or check in.' : 'Thank you for coming back to us.'}</Text>
          </View>)}
      </View>
    </View>
  );
}
const st = StyleSheet.create({
  row: { flexDirection: 'row', gap: 16, alignItems: 'flex-start' },
  imgWrap: { width: 112, height: 112, borderRadius: 4, overflow: 'hidden', backgroundColor: h.ivoryDeep },
  img: { width: '100%', height: '100%' },
  veil: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(242,237,225,0.42)' },
  need: { position: 'absolute', left: 0, top: 8, backgroundColor: h.ivory, paddingVertical: 5, paddingLeft: 8, paddingRight: 10, borderTopRightRadius: 3, borderBottomRightRadius: 3 },
  needText: { fontFamily: hfonts.uiBold, fontSize: 12, color: h.charcoal },
  stamp: { position: 'absolute', right: 6, bottom: 6, alignItems: 'center', paddingHorizontal: 9, paddingTop: 6, paddingBottom: 4, borderWidth: 2, borderColor: h.ivory, borderRadius: 4, backgroundColor: 'rgba(49,92,70,0.86)', transform: [{ rotate: '-7deg' }] },
  stampText: { fontFamily: hfonts.uiBold, fontSize: 10.5, letterSpacing: 1.4, textTransform: 'uppercase', color: h.ivory }, stampNe: { fontFamily: hfonts.nepali, fontSize: 11, lineHeight: 16, color: h.ivory },
  status: { fontFamily: hfonts.uiBold, fontSize: 11.5, lineHeight: 16, letterSpacing: 1, textTransform: 'uppercase', color: h.mute },
  title: { fontFamily: hfonts.display, fontSize: 23, lineHeight: 27, letterSpacing: -0.4, color: h.charcoal },
  detail: { fontFamily: hfonts.ui, fontSize: 14, lineHeight: 20, color: h.ink },
  bar: { height: 3, borderRadius: 99, backgroundColor: 'rgba(34,35,33,0.14)', overflow: 'hidden', marginTop: 8, maxWidth: 220 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 16, marginTop: 4 },
  btn: { minHeight: 44, paddingHorizontal: 18, borderRadius: 6, backgroundColor: h.forest, alignItems: 'center', justifyContent: 'center' },
  btnText: { fontFamily: hfonts.uiMedium, fontSize: 14, color: h.ivory },
  link: { fontFamily: hfonts.uiMedium, fontSize: 13, color: h.crimson, textDecorationLine: 'underline' },
  dl: { flexDirection: 'row', justifyContent: 'space-between', gap: 12, paddingVertical: 8, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: 'rgba(34,35,33,0.25)' },
});
