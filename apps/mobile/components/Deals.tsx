import { useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { MENU, OFFERS, clock, offerDefaults, offerOpen, offerQuote, type Offer } from '@dhaulagiri/core';
import { T } from '@/components/ui';
import { foodPic } from '@/lib/media';
import { tap, useApp } from '@/lib/state';
import { h, hfonts } from '@/lib/theme';

const short = (slug: string) => (MENU.find(m => m.slug === slug)?.name ?? slug).replace(' Thakali Thali', '').replace(' Momo', '');

/** One meal deal: pick what goes in; see the true total crossed out, the deal price and the saving. */
function Deal({ offer }: { offer: Offer }) {
  const { money } = useApp();
  const [picks, setPicks] = useState(() => offerDefaults(offer));
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => { if (!offer.hours) return; const tick = () => setOpen(offerOpen(offer)); tick(); const t = setInterval(tick, 60000); return () => clearInterval(t); }, [offer]);
  const q = offerQuote(offer, picks);
  if (!q) return null;
  const seen = new Set<number>();
  const art = picks.map(s => foodPic(s)).filter((p): p is NonNullable<typeof p> => !!p && !seen.has(p.src) && !!seen.add(p.src)).slice(0, 3);
  return (
    <View style={st.card} accessible={false}>
      <View style={st.art}>
        <View style={st.off}><T style={st.offText}>{q.percentOff}% off</T></View>
        {art.map(p => <Image key={p.src} source={p.src} resizeMode="contain" accessibilityIgnoresInvertColors style={p.ratio < 0.9 ? { height: 112, width: 112 * p.ratio, marginHorizontal: 6 } : { height: 84, width: 84 * p.ratio, marginHorizontal: -6 }} />)}
      </View>
      <View style={st.body}>
        <T style={st.ne}>{offer.nameNe}</T>
        <T style={st.name}>{offer.name}</T>
        <T style={st.line}>{offer.line}</T>
        {offer.choices.map((c, ci) => c.options.length > 1 && (
          <View key={c.label} style={{ gap: 6 }}>
            <T style={st.label}>{c.label.toUpperCase()}</T>
            <View style={st.opts}>{c.options.map(s => { const on = picks[ci] === s; return (
              <Pressable key={s} accessibilityRole="button" accessibilityState={{ selected: on }} accessibilityLabel={`${c.label}: ${short(s)}`} onPress={() => { tap(); setPicks(v => v.map((x, k) => (k === ci ? s : x))); }} style={[st.opt, on && st.optOn]}>
                <T style={[st.optText, on && { color: h.white }]}>{short(s)}</T></Pressable>); })}</View>
          </View>))}
        {offer.hours && <T style={st.hours}><T style={st.hoursB}>{clock(offer.hours.from)} to {clock(offer.hours.to)}</T> only{open === null ? '' : open ? ' · on now at the hotel' : ' · not on at the moment'}</T>}
        <View style={st.priceRow} accessible accessibilityLabel={`Deal price ${money(q.dealNpr)}. Bought separately ${money(q.regularNpr)}. You save ${q.percentOff} percent.`}>
          <T style={st.was}>{money(q.regularNpr)}</T>
          <T style={st.now}>{money(q.dealNpr)}</T>
          <View style={st.pct}><T style={st.pctText}>Save {q.percentOff}%</T></View>
        </View>
        <T style={st.line}>That is {money(q.savingNpr)} less than buying them separately.{offer.status === 'sample' ? ' Proposed offer: not on sale yet.' : ''}</T>
      </View>
    </View>
  );
}

/** The meal deals. Tell the staff the name of the deal; nothing is ordered or charged in the app. */
export function Deals() {
  return (
    <View style={st.wrap}>
      <T style={st.kick}>MEAL DEALS</T>
      <T style={st.head}>Eat together, pay a little less.</T>
      {OFFERS.map(o => <Deal key={o.id} offer={o} />)}
      <T style={st.how}>Tell our staff the name of the deal when you order. The crossed-out price is what the same things cost bought separately today. Times are hotel time in Nepal.</T>
    </View>
  );
}

const st = StyleSheet.create({
  wrap: { marginTop: 20, marginHorizontal: -6, padding: 14, borderRadius: 10, backgroundColor: h.ivory, gap: 12 },
  kick: { fontFamily: hfonts.uiMedium, fontSize: 11, letterSpacing: 1.4, color: h.forest },
  head: { fontFamily: hfonts.display, fontSize: 26, lineHeight: 29, color: h.charcoal },
  card: { backgroundColor: h.white, borderRadius: 8, overflow: 'hidden' },
  art: { height: 132, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#163B2B', overflow: 'hidden' },
  off: { position: 'absolute', left: 10, top: 10, zIndex: 1, backgroundColor: h.crimson, borderRadius: 4, paddingVertical: 5, paddingHorizontal: 9 },
  offText: { fontFamily: hfonts.uiBold, fontSize: 14, color: h.white },
  body: { padding: 14, gap: 8 },
  ne: { fontFamily: hfonts.nepali, fontSize: 14, lineHeight: 20, color: h.crimson },
  name: { fontFamily: hfonts.display, fontSize: 23, lineHeight: 26, color: h.charcoal },
  line: { fontFamily: hfonts.ui, fontSize: 14, lineHeight: 20, color: h.ink },
  label: { fontFamily: hfonts.uiMedium, fontSize: 11, letterSpacing: 1, color: h.mute },
  opts: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  opt: { minHeight: 44, paddingHorizontal: 14, justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(34,35,33,.3)', borderRadius: 6 },
  optOn: { backgroundColor: h.forest, borderColor: h.forest },
  optText: { fontFamily: hfonts.uiMedium, fontSize: 14, color: h.charcoal },
  hours: { fontFamily: hfonts.ui, fontSize: 14, lineHeight: 20, color: h.ink },
  hoursB: { fontFamily: hfonts.uiBold, color: h.crimson },
  priceRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginTop: 2 },
  was: { fontFamily: hfonts.display, fontSize: 18, color: h.mute, textDecorationLine: 'line-through', textDecorationColor: h.crimson },
  now: { fontFamily: hfonts.display, fontSize: 36, lineHeight: 40, color: h.crimson },
  pct: { backgroundColor: 'rgba(22,59,43,.12)', borderRadius: 4, paddingVertical: 4, paddingHorizontal: 8 },
  pctText: { fontFamily: hfonts.uiBold, fontSize: 13, color: h.forest },
  how: { fontFamily: hfonts.ui, fontSize: 13, lineHeight: 19, color: h.ink },
});
