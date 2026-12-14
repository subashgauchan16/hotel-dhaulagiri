/** Shared domain types for the website, mobile app and dashboard. */
export type CurrencyCode = 'NPR' | 'USD' | 'GBP' | 'EUR' | 'INR';
export type Lang = 'en' | 'ne';

/** Where a figure came from, so the UI can label anything not confirmed by the hotel. */
export type Provenance = 'confirmed' | 'sample';

export type MenuCategoryId = 'thali' | 'plates' | 'drinks';
export interface MenuCategory { id: MenuCategoryId; name: string; nameNe: string }

export interface MenuItem {
  slug: string;
  category: MenuCategoryId;
  name: string;
  nameNe: string;
  blurb: string;
  priceNpr: number;
  priceStatus: Provenance;
  /** Whether the hotel has confirmed it serves this item. */
  listing: Provenance;
  /** 'egg': egg but no meat. 'ask': the kitchen has not yet said whether the dish contains meat. */
  diet: 'veg' | 'egg' | 'non-veg' | 'drink' | 'ask';
  /** Photo in assets/media, or null when a production photo is still needed. */
  image: string | null;
  /** Cut-out image with transparency (bottles), shown floating. */
  cutout?: boolean;
  /** Path to a GLB/GLTF model once one is produced. None exist yet. */
  model: string | null;
  /** What is on the plate. Thalis only. */
  parts?: { name: string; gloss: string }[];
  /** Allergens are unknown until the kitchen confirms them. Never guess. */
  allergens: 'unconfirmed' | string[];
  accent: string;
}

export type RoomTypeId = 'single' | 'twin' | 'triple' | 'group';
export interface RoomType {
  id: RoomTypeId; name: string; nameNe: string; beds: number; sleeps: number;
  priceNpr: number; priceStatus: Provenance; image: string; rooms: number[];
}
export const AMENITIES = ['Attached bathroom', 'Wi-Fi', 'TV'] as const;

export interface BookingRequest {
  roomType: RoomTypeId; room: number; checkIn: string; checkOut: string;
  guests: number; name: string; phone: string;
}
export interface BookingQuote { nights: number; nightlyNpr: number; totalNpr: number }

export type ReservationStatus = 'requested' | 'confirmed' | 'checked-in' | 'checked-out' | 'cancelled';
export interface Reservation extends BookingRequest { id: string; status: ReservationStatus; createdAt: string }

export type OrderStatus = 'new' | 'cooking' | 'ready' | 'served' | 'paid';
export interface OrderLine { slug: string; qty: number }
export interface Order {
  id: string; mode: 'dine-in' | 'takeaway'; table?: string; lines: OrderLine[];
  status: OrderStatus; placedAt: string; customer?: string;
}

export type TierId = 'pahuna' | 'saathi' | 'pariwar';
export interface Tier { id: TierId; name: string; nameNe: string; meaning: string; fromVisits: number }
export interface Reward {
  id: string; title: string; detail: string;
  /** Stamps needed. A stamp is earned on each visit, so this is shown to guests as visits. */
  stamps: number;
  /** Picture in assets/media and its description. */
  image?: string; imageAlt?: string;
}
export interface Member {
  id: string; name: string; since: string; visits: number; stamps: number; tier: TierId;
  /** Ids of rewards this member has already used. */
  redeemed?: string[];
  history: { date: string; kind: 'dining' | 'stay'; note: string }[];
}

export interface InventoryItem { id: string; name: string; unit: string; onHand: number; reorderAt: number }
export type StaffRole = 'owner' | 'manager' | 'reception' | 'kitchen' | 'service';
export interface StaffMember { id: string; name: string; role: StaffRole; can: string[] }

export interface DayRevenue { date: string; diningNpr: number; roomsNpr: number }

/** Every service call resolves to this, so screens always handle loading, empty and error. */
export type Result<T> = { ok: true; data: T } | { ok: false; error: string; code: 'not_connected' | 'invalid' | 'not_found' };
