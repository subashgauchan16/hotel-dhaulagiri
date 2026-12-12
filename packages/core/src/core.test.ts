import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatMoney, nightsBetween, quote, validateBooking, tierFor, nextTier, services, MENU, ALL_ROOMS, roomTypeOf } from './index.ts';

test('money formats NPR whole and GBP to pence', () => {
  assert.equal(formatMoney(300), 'Rs 300');
  assert.equal(formatMoney(5000), 'Rs 5,000');
  assert.equal(formatMoney(193, 'GBP'), '£1.00');
});
test('nights and quote', () => {
  assert.equal(nightsBetween('2026-12-24', '2026-12-27'), 3);
  assert.deepEqual(quote({ roomType: 'twin', checkIn: '2026-12-24', checkOut: '2026-12-27' }), { nights: 3, nightlyNpr: 2200, totalNpr: 6600 });
  assert.equal(quote({ roomType: 'twin', checkIn: '2026-12-27', checkOut: '2026-12-24' }), null);
});
test('booking validation catches wrong room, too many guests, bad dates', () => {
  const base = { roomType: 'twin' as const, room: 203, checkIn: '2026-12-24', checkOut: '2026-12-26', guests: 2, name: 'Test Guest', phone: '9800000000' };
  assert.deepEqual(validateBooking(base), []);
  assert.ok(validateBooking({ ...base, room: 208 }).length === 1);
  assert.ok(validateBooking({ ...base, guests: 3 }).length === 1);
  assert.ok(validateBooking({ ...base, checkOut: '2026-12-24' }).length === 1);
  assert.ok(validateBooking({ ...base, name: '' }).length === 1);
});
test('17 rooms, every one has a type, two five-bed rooms', () => {
  assert.equal(ALL_ROOMS.length, 17);
  assert.ok(ALL_ROOMS.every(r => roomTypeOf(r)));
  assert.equal(ALL_ROOMS.filter(r => roomTypeOf(r)!.id === 'group').length, 2);
});
test('tiers follow visits', () => {
  assert.equal(tierFor(0).id, 'pahuna'); assert.equal(tierFor(7).id, 'saathi'); assert.equal(tierFor(15).id, 'pariwar');
  assert.equal(nextTier(7)!.visitsToGo, 8); assert.equal(nextTier(20), null);
});
test('thali prices are the confirmed ones', () => {
  const p = (s: string) => MENU.find(m => m.slug === s)!;
  assert.deepEqual([p('veg-thali').priceNpr, p('chicken-thali').priceNpr, p('mutton-thali').priceNpr], [300, 450, 550]);
  assert.ok(['veg-thali', 'chicken-thali', 'mutton-thali'].every(s => p(s).priceStatus === 'confirmed'));
});
test('mocks never fake payments, orders or sign-in', async () => {
  for (const r of [await services.payments.pay('esewa', 300), await services.orders.place([{ slug: 'veg-thali', qty: 1 }], 'dine-in'), await services.auth.signIn('98')])
    assert.ok(!r.ok && r.code === 'not_connected');
  const req = await services.rooms.request({ roomType: 'twin', room: 203, checkIn: '2026-12-24', checkOut: '2026-12-26', guests: 2, name: 'Test Guest', phone: '9800000000' });
  assert.ok(req.ok && req.data.status === 'requested');
});
