/**
 * Service interfaces the apps code against, plus mock implementations.
 * To go live, write Supabase-backed classes with the same interfaces and swap them in `services`.
 * Mocks never pretend an action really happened: payments, auth and confirmations return `not_connected`.
 */
import type { BookingRequest, DayRevenue, InventoryItem, Member, MenuItem, Order, OrderLine, Reservation, Result, RoomType } from './types.ts';
import { MENU } from './data/menu.ts';
import { ROOM_TYPES, ALL_ROOMS } from './data/rooms.ts';
import { DEMO_MEMBER } from './data/membership.ts';
import { DEMO_INVENTORY, DEMO_OCCUPIED, DEMO_ORDERS, DEMO_RESERVATIONS, DEMO_REVENUE } from './data/demo.ts';
import { validateBooking } from './booking.ts';

const ok = <T,>(data: T): Result<T> => ({ ok: true, data });
const notConnected = (what: string): Result<never> => ({ ok: false, code: 'not_connected', error: `${what} is not connected yet. This is a demonstration.` });

export interface AuthService { currentMember(): Promise<Result<Member>>; signIn(phone: string): Promise<Result<Member>> }
export interface MenuService { list(): Promise<Result<MenuItem[]>>; get(slug: string): Promise<Result<MenuItem>> }
export interface RoomService {
  types(): Promise<Result<RoomType[]>>;
  /** Rooms free for the dates. The mock knows nothing about real bookings. */
  availability(checkIn: string, checkOut: string): Promise<Result<{ free: number[]; source: 'demo' | 'live' }>>;
  request(req: BookingRequest): Promise<Result<Reservation>>;
}
export interface OrderService { place(lines: OrderLine[], mode: Order['mode']): Promise<Result<Order>>; list(): Promise<Result<Order[]>> }
export interface LoyaltyService { member(): Promise<Result<Member>>; redeem(rewardId: string): Promise<Result<{ code: string }>> }
export interface PaymentService { pay(provider: 'esewa' | 'khalti' | 'cash', amountNpr: number): Promise<Result<{ reference: string }>> }
export interface NotificationService { send(to: string, message: string): Promise<Result<true>> }
export interface InventoryService { list(): Promise<Result<InventoryItem[]>> }
export interface AnalyticsService { revenue(): Promise<Result<DayRevenue[]>> }

export const mockAuth: AuthService = {
  currentMember: async () => ok(DEMO_MEMBER),
  signIn: async () => notConnected('Sign-in'),
};
export const mockMenu: MenuService = {
  list: async () => ok(MENU),
  get: async slug => { const m = MENU.find(x => x.slug === slug); return m ? ok(m) : { ok: false, code: 'not_found', error: 'That dish is not on the menu.' }; },
};
export const mockRooms: RoomService = {
  types: async () => ok(ROOM_TYPES),
  availability: async () => ok({ free: ALL_ROOMS.filter(r => !DEMO_OCCUPIED.includes(r)), source: 'demo' as const }),
  request: async req => {
    const problems = validateBooking(req);
    if (problems.length) return { ok: false, code: 'invalid', error: problems.join('. ') };
    // A request is recorded locally only. It is NOT a confirmed reservation.
    return ok({ ...req, id: 'REQ-' + req.room + '-' + req.checkIn, status: 'requested', createdAt: new Date().toISOString() });
  },
};
export const mockOrders: OrderService = {
  place: async () => notConnected('Ordering'),
  list: async () => ok(DEMO_ORDERS),
};
export const mockLoyalty: LoyaltyService = { member: async () => ok(DEMO_MEMBER), redeem: async () => notConnected('Reward redemption') };
export const mockPayments: PaymentService = { pay: async () => notConnected('Payment') };
export const mockNotifications: NotificationService = { send: async () => notConnected('Notifications') };
export const mockInventory: InventoryService = { list: async () => ok(DEMO_INVENTORY) };
export const mockAnalytics: AnalyticsService = { revenue: async () => ok(DEMO_REVENUE) };
export const mockReservations = { list: async (): Promise<Result<Reservation[]>> => ok(DEMO_RESERVATIONS) };

/** The one place to swap mocks for production services. */
export const services = {
  auth: mockAuth, menu: mockMenu, rooms: mockRooms, orders: mockOrders, loyalty: mockLoyalty,
  payments: mockPayments, notifications: mockNotifications, inventory: mockInventory, analytics: mockAnalytics, reservations: mockReservations,
};
export const IS_DEMO = true;
