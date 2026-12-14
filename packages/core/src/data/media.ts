/**
 * Every picture slot on the customer site, in one place: what is shown now, what it must say to a screen
 * reader, where the eye should land when it is cropped, and whether it is still provisional.
 * The dashboard's media library reads this list. When storage is connected, uploads replace `file` here.
 */
export type MediaCategory = 'homepage' | 'food' | 'beverages' | 'accommodation' | 'rewards' | 'heritage' | 'hotel' | 'brand';
/** provisional-ai: made with AI here, to be replaced by the photo shoot. owner-generated: a generated image the owner sent, also to be replaced. owner-supplied: a photograph the owner sent. illustration: drawn art that stays. */
export type MediaStatus = 'provisional-ai' | 'owner-generated' | 'owner-supplied' | 'illustration';
export interface MediaSlot {
  id: string; file: string; category: MediaCategory; alt: string;
  /** Where the eye should stay when the picture is cropped, as percentages from the left and top. */
  focus: [number, number];
  /** Shape the layout gives it on phone and on desktop. */
  aspect: { mobile: string; desktop: string };
  minWidth: number; status: MediaStatus; usedOn: string[];
  /** What the real photograph should show. */
  brief: string;
}

export const MEDIA: MediaSlot[] = [
  { id: 'home.hero', file: 'street.jpg', category: 'hotel', alt: 'Hotel Dhaulagiri at dusk, its blue signboard lit above the open door.', focus: [50, 42], aspect: { mobile: '9:16', desktop: '16:9' }, minWidth: 2400, status: 'provisional-ai', usedOn: ['/'],
    brief: 'The real front of the hotel at dusk with the signboard lit and the door open. Leave the lower third calm for the headline.' },
  { id: 'home.dining', file: 'thali-mutton.jpg', category: 'food', alt: 'A mutton Thakali thali: rice in the middle, ringed by dal, curries, greens, pickles and papad.', focus: [50, 50], aspect: { mobile: '4:3', desktop: '4:3' }, minWidth: 1800, status: 'owner-generated', usedOn: ['/', '/menu'],
    brief: 'A full thali from above at a slight angle on a timber table, warm side light, a Dhaka cloth at one edge.' },
  { id: 'home.stay', file: 'room-2.jpg', category: 'accommodation', alt: 'A twin room with two made beds and pale blue walls.', focus: [50, 55], aspect: { mobile: '4:3', desktop: '21:9' }, minWidth: 2400, status: 'provisional-ai', usedOn: ['/', '/rewards'],
    brief: 'A real room, wide, from the doorway in daylight with the beds made. Show only what the room has.' },
  { id: 'home.story', file: 'story-2.jpg', category: 'heritage', alt: 'Two picture-book guides on a ridge looking over a high valley with a river between two snow mountains.', focus: [50, 50], aspect: { mobile: '4:3', desktop: '4:3' }, minWidth: 1000, status: 'illustration', usedOn: ['/', '/story'],
    brief: 'Illustration. Could be joined by a family photograph from Thak Khola if the family has one.' },
  { id: 'home.find', file: 'cabin-friends.jpg', category: 'hotel', alt: 'Friends eating together in the cabin beside reception.', focus: [50, 45], aspect: { mobile: '4:3', desktop: '3:2' }, minWidth: 1600, status: 'owner-supplied', usedOn: ['/table', '/menu'],
    brief: 'Guests at the tables or in the cabin, with their agreement.' },
  { id: 'hotel.dining-room', file: 'room.jpg', category: 'hotel', alt: 'The dining room with its tables laid.', focus: [50, 50], aspect: { mobile: '3:4', desktop: '3:4' }, minWidth: 1600, status: 'provisional-ai', usedOn: ['/menu', '/journey'],
    brief: 'The real dining room, empty and laid, in evening light.' },
  { id: 'food.veg-thali', file: 'thali-veg.jpg', category: 'food', alt: 'Veg Thakali thali on a metal plate.', focus: [50, 50], aspect: { mobile: '4:3', desktop: '4:3' }, minWidth: 1800, status: 'owner-generated', usedOn: ['/menu', '/build'], brief: 'Same angle, plate and table as the other thalis so the three sit together.' },
  { id: 'food.chicken-thali', file: 'thali-chicken.jpg', category: 'food', alt: 'Chicken Thakali thali on a metal plate.', focus: [50, 50], aspect: { mobile: '4:3', desktop: '4:3' }, minWidth: 1800, status: 'owner-generated', usedOn: ['/menu', '/build', '/rewards'], brief: 'Same angle, plate and table as the other thalis.' },
  { id: 'food.chicken-chilli', file: 'chilli.jpg', category: 'food', alt: 'A plate of chicken chilli.', focus: [50, 50], aspect: { mobile: '4:3', desktop: '4:3' }, minWidth: 1600, status: 'owner-supplied', usedOn: ['/menu'], brief: 'On the same table and in the same light as the thalis.' },
  { id: 'drink.gorkha', file: 'gorkha.webp', category: 'beverages', alt: 'A bottle of Gorkha Strong.', focus: [50, 50], aspect: { mobile: '3:4', desktop: '3:4' }, minWidth: 900, status: 'owner-supplied', usedOn: ['/menu'], brief: 'The bottle and a poured glass on the hotel table.' },
  { id: 'drink.tuborg', file: 'tuborg.webp', category: 'beverages', alt: 'A bottle of Tuborg.', focus: [50, 50], aspect: { mobile: '3:4', desktop: '3:4' }, minWidth: 900, status: 'owner-supplied', usedOn: ['/menu'], brief: 'The bottle and a poured glass on the hotel table.' },
  { id: 'rewards.chiya', file: 'chiya.jpg', category: 'rewards', alt: 'A brass cup of milk tea steaming on a wooden table.', focus: [45, 60], aspect: { mobile: '1:1', desktop: '4:3' }, minWidth: 1400, status: 'provisional-ai', usedOn: ['/rewards'], brief: 'The cup the hotel really serves chiya in, steaming, on the hotel table.' },
  { id: 'rooms.single', file: 'room-1.jpg', category: 'accommodation', alt: 'Single room with one bed.', focus: [50, 55], aspect: { mobile: '4:3', desktop: '4:3' }, minWidth: 1800, status: 'provisional-ai', usedOn: ['/stay'], brief: 'A real single room from the doorway.' },
  { id: 'rooms.triple', file: 'room-3.jpg', category: 'accommodation', alt: 'Triple room with three beds.', focus: [50, 55], aspect: { mobile: '4:3', desktop: '4:3' }, minWidth: 1800, status: 'provisional-ai', usedOn: ['/stay'], brief: 'A real three-bed room from the doorway.' },
  { id: 'rooms.group', file: 'room-5.jpg', category: 'accommodation', alt: 'Group room with five beds.', focus: [50, 55], aspect: { mobile: '4:3', desktop: '4:3' }, minWidth: 1800, status: 'provisional-ai', usedOn: ['/stay'], brief: 'A real five-bed room from the doorway.' },
  { id: 'rewards.village', file: 'rewards-village.jpg', category: 'heritage', alt: 'Pen drawing of stone houses in a Mustang village below a snow mountain.', focus: [70, 40], aspect: { mobile: '3:2', desktop: '3:2' }, minWidth: 1000, status: 'illustration', usedOn: ['/rewards'], brief: 'Illustration, AI-made. A hand drawing by an artist the family chooses would replace it.' },
  { id: 'brand.dhaka-band', file: 'dhaka-band.webp', category: 'brand', alt: '', focus: [50, 50], aspect: { mobile: 'repeats', desktop: 'repeats' }, minWidth: 412, status: 'provisional-ai', usedOn: ['every page: header, footer', '/'],
    brief: 'Primary band, cut from the large strip of the approved prototype sheet. To replace: a flat, evenly lit photograph of a real Dhaka strip from Nepal, then run scripts/cut-dhaka.py.' },
  { id: 'brand.dhaka-trim', file: 'dhaka-trim.webp', category: 'brand', alt: '', focus: [50, 50], aspect: { mobile: 'repeats', desktop: 'repeats' }, minWidth: 440, status: 'provisional-ai', usedOn: ['/rewards', '/stay', '/table', '/build', '/'],
    brief: 'Thin trim 1 (stars and small diamonds), cut from the same sheet. Membership card, booking and form panels.' },
  { id: 'brand.dhaka-trim-b', file: 'dhaka-trim-b.webp', category: 'brand', alt: '', focus: [50, 50], aspect: { mobile: 'repeats', desktop: 'repeats' }, minWidth: 518, status: 'provisional-ai', usedOn: ['/menu'],
    brief: 'Thin trim 2 (stepped chevrons), cut from the same sheet. Menu section accents and the menu book cover.' },
  { id: 'brand.dhaka-trim-c', file: 'dhaka-trim-c.webp', category: 'brand', alt: '', focus: [50, 50], aspect: { mobile: 'repeats', desktop: 'repeats' }, minWidth: 564, status: 'provisional-ai', usedOn: ['/story'],
    brief: 'Thin trim 3 (eight-point stars), cut from the same sheet. Small content dividers.' },
  { id: 'brand.dhaka-motif', file: 'dhaka-motif.webp', category: 'brand', alt: '', focus: [50, 50], aspect: { mobile: '1:1', desktop: '1:1' }, minWidth: 192, status: 'provisional-ai', usedOn: ['every page: dividers, loading', '/rewards'],
    brief: 'The compact diamond between the stars of the large strip. Section marks, separators and the loading mark.' },
];
export const mediaSlot = (id: string): MediaSlot => { const m = MEDIA.find(x => x.id === id); if (!m) throw new Error(`Unknown media slot: ${id}`); return m; };
export const MEDIA_STATUS_LABEL: Record<MediaStatus, string> = { 'provisional-ai': 'Provisional (AI)', 'owner-generated': 'Generated image sent by owner', 'owner-supplied': 'Sent by owner', illustration: 'Illustration' };
