import { z } from 'zod';
import type { BookingQuote, BookingRequest, RoomType } from './types.ts';
import { ROOM_TYPES } from './data/rooms.ts';

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use a date like 2026-12-24');

export const bookingRequestSchema = z.object({
  roomType: z.enum(['single', 'twin', 'triple', 'group']),
  room: z.number().int(),
  checkIn: isoDate,
  checkOut: isoDate,
  guests: z.number().int().min(1, 'At least one guest'),
  name: z.string().trim().min(2, 'Add your name'),
  phone: z.string().trim().min(6, 'Add a phone number so the hotel can reply'),
});

export function nightsBetween(checkIn: string, checkOut: string): number {
  return Math.round((Date.parse(checkOut + 'T00:00:00Z') - Date.parse(checkIn + 'T00:00:00Z')) / 86_400_000);
}
export function roomTypeOf(room: number): RoomType | undefined { return ROOM_TYPES.find(t => t.rooms.includes(room)); }

export function quote(req: Pick<BookingRequest, 'roomType' | 'checkIn' | 'checkOut'>): BookingQuote | null {
  const t = ROOM_TYPES.find(x => x.id === req.roomType);
  const nights = nightsBetween(req.checkIn, req.checkOut);
  if (!t || !(nights > 0)) return null;
  return { nights, nightlyNpr: t.priceNpr, totalNpr: t.priceNpr * nights };
}

/** Returns a list of plain-language problems; empty means the request can be sent to the hotel. */
export function validateBooking(input: unknown): string[] {
  const parsed = bookingRequestSchema.safeParse(input);
  if (!parsed.success) return parsed.error.issues.map(i => i.message);
  const r = parsed.data, t = ROOM_TYPES.find(x => x.id === r.roomType)!;
  const problems: string[] = [];
  if (nightsBetween(r.checkIn, r.checkOut) < 1) problems.push('Check out must be after check in');
  if (!t.rooms.includes(r.room)) problems.push(`Room ${r.room} is not a ${t.name.toLowerCase()} room`);
  if (r.guests > t.sleeps) problems.push(`A ${t.name.toLowerCase()} room sleeps up to ${t.sleeps}`);
  return problems;
}

export function bookingMessage(r: BookingRequest): string {
  const t = ROOM_TYPES.find(x => x.id === r.roomType)!, q = quote(r)!;
  return [
    'Booking request for Hotel Dhaulagiri, Pokhara',
    `Name: ${r.name}`, `Phone: ${r.phone}`,
    `Room: ${r.room} (${t.name}, ${t.beds} bed${t.beds > 1 ? 's' : ''})`, `Guests: ${r.guests}`,
    `Check in: ${r.checkIn}`, `Check out: ${r.checkOut} (${q.nights} night${q.nights > 1 ? 's' : ''})`,
    `Estimated total: Rs ${q.totalNpr.toLocaleString('en')}`,
  ].join('\n');
}
