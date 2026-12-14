import type { DayRevenue, InventoryItem, Member, Order, Reservation, StaffMember } from '../types.ts';

/** DEMONSTRATION DATA for the dashboard prototype. None of it is real trading data. */
export const DEMO_TODAY = '2026-12-12';
export const DEMO_ORDERS: Order[] = [
  { id: 'O-1041', mode: 'dine-in', table: 'Cabin 1', lines: [{ slug: 'mutton-thali', qty: 4 }, { slug: 'gorkha-strong', qty: 2 }], status: 'cooking', placedAt: '12:42' },
  { id: 'O-1042', mode: 'dine-in', table: 'T3', lines: [{ slug: 'veg-thali', qty: 2 }], status: 'new', placedAt: '12:51' },
  { id: 'O-1043', mode: 'takeaway', lines: [{ slug: 'chicken-chilli', qty: 1 }, { slug: 'chicken-momo', qty: 2 }], status: 'ready', placedAt: '12:30', customer: 'Demo Guest' },
  { id: 'O-1040', mode: 'dine-in', table: 'T1', lines: [{ slug: 'chicken-thali', qty: 3 }, { slug: 'tuborg', qty: 3 }], status: 'served', placedAt: '12:10' },
  { id: 'O-1039', mode: 'dine-in', table: 'T5', lines: [{ slug: 'chicken-thali', qty: 2 }], status: 'paid', placedAt: '11:48' },
];
export const DEMO_RESERVATIONS: Reservation[] = [
  { id: 'R-208', roomType: 'group', room: 208, checkIn: '2026-12-12', checkOut: '2026-12-14', guests: 5, name: 'Demo trekking group', phone: '98XXXXXXXX', status: 'confirmed', createdAt: '2026-12-08' },
  { id: 'R-203', roomType: 'twin', room: 203, checkIn: '2026-12-11', checkOut: '2026-12-12', guests: 2, name: 'Demo couple', phone: '98XXXXXXXX', status: 'checked-in', createdAt: '2026-12-05' },
  { id: 'R-301', roomType: 'single', room: 301, checkIn: '2026-12-12', checkOut: '2026-12-13', guests: 1, name: 'Demo traveller', phone: '98XXXXXXXX', status: 'requested', createdAt: '2026-12-11' },
  { id: 'R-306', roomType: 'triple', room: 306, checkIn: '2026-12-10', checkOut: '2026-12-13', guests: 3, name: 'Demo family', phone: '98XXXXXXXX', status: 'checked-in', createdAt: '2026-12-01' },
  { id: 'R-401', roomType: 'twin', room: 401, checkIn: '2026-12-13', checkOut: '2026-12-16', guests: 2, name: 'Demo guests', phone: '98XXXXXXXX', status: 'confirmed', createdAt: '2026-12-09' },
];
export const DEMO_OCCUPIED = [203, 205, 206, 302, 306, 308];
export const DEMO_REVENUE: DayRevenue[] = [
  { date: '2026-12-06', diningNpr: 41200, roomsNpr: 15400 }, { date: '2026-12-07', diningNpr: 36800, roomsNpr: 13200 },
  { date: '2026-12-08', diningNpr: 29500, roomsNpr: 11000 }, { date: '2026-12-09', diningNpr: 33100, roomsNpr: 12500 },
  { date: '2026-12-10', diningNpr: 38900, roomsNpr: 16700 }, { date: '2026-12-11', diningNpr: 52300, roomsNpr: 19900 },
  { date: '2026-12-12', diningNpr: 18700, roomsNpr: 14900 },
];
export const DEMO_INVENTORY: InventoryItem[] = [
  { id: 'rice', name: 'Rice', unit: 'kg', onHand: 85, reorderAt: 40 }, { id: 'dal', name: 'Black lentils', unit: 'kg', onHand: 12, reorderAt: 15 },
  { id: 'mutton', name: 'Mutton', unit: 'kg', onHand: 9, reorderAt: 8 }, { id: 'chicken', name: 'Chicken', unit: 'kg', onHand: 22, reorderAt: 10 },
  { id: 'ghee', name: 'Ghee', unit: 'kg', onHand: 4, reorderAt: 5 }, { id: 'gorkha', name: 'Gorkha Strong', unit: 'bottles', onHand: 48, reorderAt: 24 },
  { id: 'tuborg', name: 'Tuborg', unit: 'bottles', onHand: 20, reorderAt: 24 },
];
export const DEMO_STAFF: StaffMember[] = [
  { id: 's1', name: 'Owner (demo)', role: 'owner', can: ['Everything'] },
  { id: 's2', name: 'Manager (demo)', role: 'manager', can: ['Prices', 'Reservations', 'Reports', 'Staff rota'] },
  { id: 's3', name: 'Reception (demo)', role: 'reception', can: ['Reservations', 'Check-in and check-out'] },
  { id: 's4', name: 'Kitchen (demo)', role: 'kitchen', can: ['Kitchen orders', 'Stock counts'] },
  { id: 's5', name: 'Service (demo)', role: 'service', can: ['Take orders', 'Mark served and paid'] },
];
export const DEMO_CUSTOMERS: Member[] = [
  { id: 'HD-0001', name: 'Demo Guest', since: '2026-03', visits: 7, stamps: 7, tier: 'saathi', history: [] },
  { id: 'HD-0002', name: 'Demo Regular', since: '2025-10', visits: 19, stamps: 4, tier: 'pariwar', history: [] },
  { id: 'HD-0003', name: 'Demo Visitor', since: '2026-12', visits: 1, stamps: 1, tier: 'pahuna', history: [] },
];
