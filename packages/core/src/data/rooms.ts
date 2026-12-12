import type { RoomType } from '../types.ts';

/**
 * Rooms 201–208, 301–308 and 401 (17 rooms). Two are five-bed rooms: confirmed by the owner.
 * Which room number has how many beds, and every price, are SAMPLES until the hotel confirms.
 */
export const ROOM_TYPES: RoomType[] = [
  { id: 'single', name: 'Single', nameNe: 'एक जनाको कोठा', beds: 1, sleeps: 1, priceNpr: 1500, priceStatus: 'sample', image: 'room-1.jpg', rooms: [201, 202, 301, 302] },
  { id: 'twin', name: 'Twin', nameNe: 'दुई जनाको कोठा', beds: 2, sleeps: 2, priceNpr: 2200, priceStatus: 'sample', image: 'room-2.jpg', rooms: [203, 204, 205, 303, 304, 305, 401] },
  { id: 'triple', name: 'Triple', nameNe: 'तीन जनाको कोठा', beds: 3, sleeps: 3, priceNpr: 3000, priceStatus: 'sample', image: 'room-3.jpg', rooms: [206, 207, 306, 307] },
  { id: 'group', name: 'Five-bed group room', nameNe: 'पाँच जनाको कोठा', beds: 5, sleeps: 5, priceNpr: 5000, priceStatus: 'sample', image: 'room-5.jpg', rooms: [208, 308] },
];
export const FLOORS: { label: string; rooms: number[] }[] = [
  { label: '2nd floor', rooms: [201, 202, 203, 204, 205, 206, 207, 208] },
  { label: '3rd floor', rooms: [301, 302, 303, 304, 305, 306, 307, 308] },
  { label: '4th floor', rooms: [401] },
];
export const ALL_ROOMS = FLOORS.flatMap(f => f.rooms);
