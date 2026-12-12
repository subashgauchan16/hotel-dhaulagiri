'use client';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { formatMoney, type CurrencyCode, RATES } from '@dhaulagiri/core';

const Ctx = createContext<{ currency: CurrencyCode; setCurrency: (c: CurrencyCode) => void; money: (npr: number) => string }>({
  currency: 'NPR', setCurrency: () => {}, money: n => formatMoney(n),
});
export const useCurrency = () => useContext(Ctx);

export function Providers({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>('NPR');
  useEffect(() => {
    try { const s = localStorage.getItem('hd-cur') as CurrencyCode | null; if (s && RATES[s]) setCurrencyState(s); } catch {}
  }, []);
  const value = useMemo(() => ({
    currency,
    setCurrency: (c: CurrencyCode) => { setCurrencyState(c); try { localStorage.setItem('hd-cur', c); } catch {} },
    money: (npr: number) => formatMoney(npr, currency),
  }), [currency]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
