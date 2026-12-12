import { createContext, useContext, useMemo, useState } from 'react';
import { Platform } from 'react-native';
import * as Haptics from 'expo-haptics';
import { formatMoney, type BookingRequest, type CurrencyCode, type Lang, type OrderLine } from '@dhaulagiri/core';

interface AppState {
  currency: CurrencyCode; setCurrency(c: CurrencyCode): void; money(npr: number): string;
  lang: Lang; setLang(l: Lang): void;
  introSeen: boolean; setIntroSeen(v: boolean): void;
  basket: OrderLine[]; add(slug: string): void; remove(slug: string): void; clear(): void;
  requests: BookingRequest[]; addRequest(r: BookingRequest): void;
}
const Ctx = createContext<AppState | null>(null);
export const useApp = () => { const v = useContext(Ctx); if (!v) throw new Error('AppProvider missing'); return v; };

/** A light tap. Silent on web and on devices without a haptic engine. */
export function tap() { if (Platform.OS !== 'web') Haptics.selectionAsync().catch(() => {}); }

/** In-memory only: nothing persists between launches until storage and a backend are connected. */
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrency] = useState<CurrencyCode>('NPR');
  const [lang, setLang] = useState<Lang>('en');
  const [introSeen, setIntroSeen] = useState(false);
  const [basket, setBasket] = useState<OrderLine[]>([]);
  const [requests, setRequests] = useState<BookingRequest[]>([]);
  const value = useMemo<AppState>(() => ({
    currency, setCurrency, money: n => formatMoney(n, currency), lang, setLang, introSeen, setIntroSeen,
    basket,
    add: slug => { tap(); setBasket(b => (b.some(l => l.slug === slug) ? b.map(l => (l.slug === slug ? { ...l, qty: l.qty + 1 } : l)) : [...b, { slug, qty: 1 }])); },
    remove: slug => setBasket(b => b.flatMap(l => (l.slug !== slug ? [l] : l.qty > 1 ? [{ ...l, qty: l.qty - 1 }] : []))),
    clear: () => setBasket([]),
    requests, addRequest: r => setRequests(x => [r, ...x]),
  }), [currency, lang, introSeen, basket, requests]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
