import { z } from 'zod';

/**
 * Tables for "book a table". This floor plan is a SAMPLE: the real number of tables, their seats and
 * the opening hours have not been given by the hotel. Only the cabin beside reception is known to exist.
 */
export interface DiningTable { id: string; label: string; area: 'cabin' | 'dining'; seats: number; x: number; y: number; w: number; h: number; round?: boolean }

/** Positions are percentages of the plan's width and height. */
export const TABLES: DiningTable[] = [
  { id: 'C1', label: 'Cabin', area: 'cabin', seats: 8, x: 6, y: 12, w: 34, h: 30 },
  { id: 'T1', label: 'T1', area: 'dining', seats: 2, x: 52, y: 12, w: 14, h: 16, round: true },
  { id: 'T2', label: 'T2', area: 'dining', seats: 2, x: 76, y: 12, w: 14, h: 16, round: true },
  { id: 'T3', label: 'T3', area: 'dining', seats: 4, x: 50, y: 40, w: 18, h: 18 },
  { id: 'T4', label: 'T4', area: 'dining', seats: 4, x: 74, y: 40, w: 18, h: 18 },
  { id: 'T5', label: 'T5', area: 'dining', seats: 6, x: 8, y: 62, w: 30, h: 20 },
  { id: 'T6', label: 'T6', area: 'dining', seats: 4, x: 50, y: 68, w: 18, h: 18 },
  { id: 'T7', label: 'T7', area: 'dining', seats: 4, x: 74, y: 68, w: 18, h: 18 },
];
export const TABLES_STATUS = 'sample' as const;
/** Sample sittings. The hotel has not given its opening hours. */
export const TABLE_TIMES = ['11:30', '12:30', '13:30', '18:00', '19:00', '20:00'] as const;

export interface TableRequest { date: string; time: string; guests: number; tableId: string; name: string; phone: string }

const schema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Pick a date'),
  time: z.string().regex(/^\d{2}:\d{2}$/, 'Pick a time'),
  guests: z.number().int().min(1, 'At least one guest').max(8, 'For more than 8 people, please call us'),
  tableId: z.string().min(1, 'Pick a table'),
  name: z.string().trim().min(2, 'Add your name'),
  phone: z.string().trim().min(6, 'Add a phone number so the hotel can reply'),
});

export const tablesFor = (guests: number) => TABLES.filter(t => t.seats >= guests);

export function validateTable(input: unknown, today?: string): string[] {
  const parsed = schema.safeParse(input);
  if (!parsed.success) return parsed.error.issues.map(i => i.message);
  const r = parsed.data, t = TABLES.find(x => x.id === r.tableId);
  const problems: string[] = [];
  if (!t) problems.push('Pick a table');
  else if (r.guests > t.seats) problems.push(`${t.label} seats up to ${t.seats}`);
  if (today && r.date < today) problems.push('That date has passed');
  return problems;
}

export function tableMessage(r: TableRequest): string {
  const t = TABLES.find(x => x.id === r.tableId);
  return [
    'Table request for Hotel Dhaulagiri, Pokhara',
    `Name: ${r.name}`, `Phone: ${r.phone}`,
    `Date: ${r.date} at ${r.time}`, `Guests: ${r.guests}`,
    `Table: ${t ? (t.area === 'cabin' ? 'The cabin beside reception' : `${t.label} (seats ${t.seats})`) : r.tableId}`,
  ].join('\n');
}
