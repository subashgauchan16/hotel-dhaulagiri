import { useMemo } from 'react';
import { View } from 'react-native';
import qrcode from 'qrcode-generator';

/** A QR code drawn from plain squares. `value` is what a scanner reads. */
export function QrCode({ value, size = 168 }: { value: string; size?: number }) {
  const cells = useMemo(() => { const q = qrcode(0, 'M'); q.addData(value); q.make(); const n = q.getModuleCount(); return Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => q.isDark(r, c))); }, [value]);
  const pad = Math.max(4, Math.round(size * 0.07)), unit = Math.max(1, Math.floor((size - pad * 2) / cells.length));
  return (
    <View style={{ backgroundColor: '#fff', padding: pad, borderRadius: 6 }} accessible accessibilityRole="image" accessibilityLabel={`QR code for ${value}`}>
      {cells.map((row, r) => <View key={r} style={{ flexDirection: 'row' }}>{row.map((on, c) => <View key={c} style={{ width: unit, height: unit, backgroundColor: on ? '#222321' : '#fff' }} />)}</View>)}
    </View>);
}
