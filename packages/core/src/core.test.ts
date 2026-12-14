import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatMoney, nightsBetween, quote, validateBooking, tierFor, nextTier, services, MENU, ALL_ROOMS, roomTypeOf, thaliTotal, thaliNote, THALI_EXTRAS, validateTable, tablesFor, tableMessage, REWARDS, DEMO_MEMBER, rewardState, journeyFraction, journeyMessage, withVisits } from './index.ts';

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
test('a built thali adds extras to the confirmed base price, capped per extra', () => {
  assert.equal(thaliTotal('veg-thali', {}), 300);
  assert.equal(thaliTotal('mutton-thali', { ghee: 1, papad: 99 }), 550 + 40 + 20 * 3);
  assert.equal(thaliTotal('chicken-thali', { dahi: 1 }, 2), (450 + 40) * 2);
  assert.equal(thaliTotal('nope', { ghee: 1 }), 0);
  assert.ok(THALI_EXTRAS.every(e => e.priceStatus === 'sample'));
  assert.match(thaliNote('veg-thali', { gundruk: 2 }), /Gundruk x2[^\n]*sample price\)\nEstimated total: Rs 380/);
});
test('table requests need a table big enough, a name and a phone', () => {
  const ok = { date: '2026-12-24', time: '19:00', guests: 4, tableId: 'T3', name: 'Test Guest', phone: '9800000000' };
  assert.deepEqual(validateTable(ok, '2026-12-14'), []);
  assert.ok(validateTable({ ...ok, guests: 6 }).some(m => /seats up to 4/.test(m)));
  assert.ok(validateTable({ ...ok, date: '2026-12-01' }, '2026-12-14').includes('That date has passed'));
  assert.ok(validateTable({ ...ok, name: '' }).length > 0);
  assert.ok(tablesFor(8).every(t => t.seats >= 8) && tablesFor(8).length === 1);
  assert.match(tableMessage({ ...ok, tableId: 'C1' }), /cabin beside reception/);
});
test('rewards are redeemed, available or locked by stamps, and the journey follows visits', () => {
  const r = (id: string) => REWARDS.find(x => x.id === id)!;
  assert.deepEqual(rewardState(r('tea'), DEMO_MEMBER), { state: 'redeemed' });
  assert.deepEqual(rewardState(r('late'), DEMO_MEMBER), { state: 'available' });
  assert.deepEqual(rewardState(r('thali'), DEMO_MEMBER), { state: 'locked', remaining: 3 });
  assert.deepEqual(rewardState(r('tea'), { stamps: 2 }), { state: 'locked', remaining: 1 });
  assert.deepEqual([0, 5, 10, 15, 40].map(journeyFraction), [0, 0.5, 0.75, 1, 1]);
  const later = withVisits(DEMO_MEMBER, 15);
  assert.deepEqual([later.visits, later.stamps, later.tier], [15, 15, 'pariwar']);
  assert.equal(withVisits(DEMO_MEMBER, 2).tier, 'pahuna');
  assert.match(journeyMessage(7), /8 more visits and you are Pariwar/);
  assert.match(journeyMessage(15), /You are family/);
});
