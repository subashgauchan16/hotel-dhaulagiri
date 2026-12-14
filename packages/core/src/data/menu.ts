import type { MenuCategory, MenuItem } from '../types.ts';

export const CATEGORIES: MenuCategory[] = [
  { id: 'thali', name: 'Thakali thali', nameNe: 'थकाली थाली' },
  { id: 'plates', name: 'Plates to share', nameNe: 'खाजा' },
  { id: 'drinks', name: 'Drinks', nameNe: 'पेय' },
];

const PLATE = [
  { name: 'Bhat', gloss: 'Steamed rice, the centre of the plate' }, { name: 'Dal', gloss: 'Lentil soup, poured over the rice' },
  { name: 'Tarkari', gloss: 'Vegetable curry' }, { name: 'Saag', gloss: 'Wilted greens' },
  { name: 'Achar', gloss: 'Tomato pickle' }, { name: 'Papad', gloss: 'Crisp lentil wafer' },
  { name: 'Salad', gloss: 'Cucumber, carrot and onion' }, { name: 'Dahi', gloss: 'Curd, to finish' },
];

/** Prices marked 'confirmed' were given by the owner (thalis; and on 14 Dec 2026 chicken chilli, momo, fried chicken, fries, ramen,
 *  sadheko bhatmas, soft drinks and raksi). Everything marked 'sample' still needs confirming. Descriptions of the newer
 *  items are plain placeholders for the owner to reword. */
export const MENU: MenuItem[] = [
  { slug: 'veg-thali', category: 'thali', name: 'Veg Thakali Thali', nameNe: 'शाकाहारी थाली', diet: 'veg', priceNpr: 300, priceStatus: 'confirmed', listing: 'confirmed',
    blurb: 'Rice, dal, seasonal vegetable curries, saag, pickles, papad and curd. No meat, nothing missing.', image: 'thali-veg.jpg', model: null, parts: PLATE, allergens: 'unconfirmed', accent: '#2f7a45' },
  { slug: 'chicken-thali', category: 'thali', name: 'Chicken Thakali Thali', nameNe: 'कुखुराको थाली', diet: 'non-veg', priceNpr: 450, priceStatus: 'confirmed', listing: 'confirmed',
    blurb: 'The full set, with a bowl of kukhura ko masu: chicken curry to spoon over the rice.', image: 'thali-chicken.jpg', model: null, parts: [...PLATE, { name: 'Kukhura ko masu', gloss: 'Chicken curry' }], allergens: 'unconfirmed', accent: '#b9661c' },
  { slug: 'mutton-thali', category: 'thali', name: 'Mutton Thakali Thali', nameNe: 'खसीको थाली', diet: 'non-veg', priceNpr: 550, priceStatus: 'confirmed', listing: 'confirmed',
    blurb: 'The full set, with khasi ko masu: the mutton curry a Thakali kitchen is judged by.', image: 'thali-mutton.jpg', model: null, parts: [...PLATE, { name: 'Khasi ko masu', gloss: 'Mutton curry' }], allergens: 'unconfirmed', accent: '#8e1d25' },
  { slug: 'chicken-chilli', category: 'plates', name: 'Chicken Chilli', nameNe: 'चिकेन चिल्ली', diet: 'non-veg', priceNpr: 350, priceStatus: 'confirmed', listing: 'confirmed',
    blurb: 'Fried chicken tossed with peppers, onion and green chilli.', image: 'chilli.jpg', model: null, allergens: 'unconfirmed', accent: '#a3232b' },
  { slug: 'chicken-momo', category: 'plates', name: 'Chicken Momo', nameNe: 'कुखुराको मःमः', diet: 'non-veg', priceNpr: 120, priceStatus: 'confirmed', listing: 'confirmed',
    blurb: 'Steamed chicken dumplings with tomato achar.', image: null, model: null, allergens: 'unconfirmed', accent: '#b9661c' },
  { slug: 'veg-momo', category: 'plates', name: 'Veg Momo', nameNe: 'भेज मःमः', diet: 'veg', priceNpr: 110, priceStatus: 'confirmed', listing: 'confirmed',
    blurb: 'Steamed vegetable dumplings with tomato achar.', image: null, model: null, allergens: 'unconfirmed', accent: '#2f7a45' },
  { slug: 'fried-chicken', category: 'plates', name: 'Fried Chicken', nameNe: 'फ्राइड चिकेन', diet: 'non-veg', priceNpr: 280, priceStatus: 'confirmed', listing: 'confirmed',
    blurb: 'Chicken fried crisp, served hot.', image: null, model: null, allergens: 'unconfirmed', accent: '#b9661c' },
  { slug: 'french-fries', category: 'plates', name: 'French Fries', nameNe: 'फ्रेन्च फ्राइज', diet: 'veg', priceNpr: 290, priceStatus: 'confirmed', listing: 'confirmed',
    blurb: 'A plate of hot fried potato chips.', image: null, model: null, allergens: 'unconfirmed', accent: '#c9a561' },
  { slug: 'ramen-noodles', category: 'plates', name: 'Ramen Noodles, meat and egg', nameNe: 'रामेन नुडल्स, मासु र अण्डा', diet: 'non-veg', priceNpr: 180, priceStatus: 'confirmed', listing: 'confirmed',
    blurb: 'Noodles with meat and egg. In soup or dry: tell us which.', image: null, model: null, allergens: 'unconfirmed', accent: '#b9661c' },
  { slug: 'ramen-meat', category: 'plates', name: 'Ramen Noodles, meat', nameNe: 'रामेन नुडल्स, मासु', diet: 'non-veg', priceNpr: 140, priceStatus: 'confirmed', listing: 'confirmed',
    blurb: 'Noodles with meat. In soup or dry: tell us which.', image: null, model: null, allergens: 'unconfirmed', accent: '#b9661c' },
  { slug: 'ramen-egg', category: 'plates', name: 'Ramen Noodles, egg', nameNe: 'रामेन नुडल्स, अण्डा', diet: 'egg', priceNpr: 120, priceStatus: 'confirmed', listing: 'confirmed',
    blurb: 'Noodles with egg. In soup or dry: tell us which.', image: null, model: null, allergens: 'unconfirmed', accent: '#c9a561' },
  { slug: 'sadheko-bhatmas', category: 'plates', name: 'Sadheko Bhatmas', nameNe: 'साँधेको भटमास', diet: 'veg', priceNpr: 150, priceStatus: 'confirmed', listing: 'confirmed',
    blurb: 'Roasted soybeans tossed with onion, chilli and spices. Good with a drink.', image: null, model: null, allergens: 'unconfirmed', accent: '#2f7a45' },
  { slug: 'gorkha-strong', category: 'drinks', name: 'Gorkha Strong', nameNe: 'गोर्खा स्ट्रङ', diet: 'drink', priceNpr: 550, priceStatus: 'sample', listing: 'confirmed',
    blurb: '650 ml bottle, served cold.', image: 'gorkha.webp', cutout: true, model: null, allergens: 'unconfirmed', accent: '#8f6f33' },
  { slug: 'tuborg', category: 'drinks', name: 'Tuborg', nameNe: 'टुबोर्ग', diet: 'drink', priceNpr: 500, priceStatus: 'sample', listing: 'confirmed',
    blurb: 'Premium lager, served cold.', image: 'tuborg.webp', cutout: true, model: null, allergens: 'unconfirmed', accent: '#2f7a45' },
  { slug: 'milk-tea', category: 'drinks', name: 'Chiya', nameNe: 'चिया', diet: 'drink', priceNpr: 50, priceStatus: 'sample', listing: 'confirmed',
    blurb: 'Nepali milk tea.', image: null, model: null, allergens: 'unconfirmed', accent: '#6b4a34' },
  { slug: 'cola', category: 'drinks', name: 'Cola', nameNe: 'कोला', diet: 'drink', priceNpr: 80, priceStatus: 'confirmed', listing: 'confirmed',
    blurb: 'One bottle, served cold.', image: null, model: null, allergens: 'unconfirmed', accent: '#6b4a34' },
  { slug: 'fanta', category: 'drinks', name: 'Fanta', nameNe: 'फ्यान्टा', diet: 'drink', priceNpr: 80, priceStatus: 'confirmed', listing: 'confirmed',
    blurb: 'One bottle, served cold.', image: null, model: null, allergens: 'unconfirmed', accent: '#b9661c' },
  { slug: 'sprite', category: 'drinks', name: 'Sprite', nameNe: 'स्प्राइट', diet: 'drink', priceNpr: 80, priceStatus: 'confirmed', listing: 'confirmed',
    blurb: 'One bottle, served cold.', image: null, model: null, allergens: 'unconfirmed', accent: '#2f7a45' },
  { slug: 'raksi-glass', category: 'drinks', name: 'Local Raksi, glass', nameNe: 'स्थानीय रक्सी, गिलास', diet: 'drink', priceNpr: 110, priceStatus: 'confirmed', listing: 'confirmed',
    blurb: 'Local raksi made in our own house, by the glass.', image: null, model: null, allergens: 'unconfirmed', accent: '#8f6f33' },
  { slug: 'raksi-bottle', category: 'drinks', name: 'Local Raksi, bottle', nameNe: 'स्थानीय रक्सी, बोतल', diet: 'drink', priceNpr: 200, priceStatus: 'confirmed', listing: 'confirmed',
    blurb: 'Local raksi made in our own house, one bottle.', image: null, model: null, allergens: 'unconfirmed', accent: '#8f6f33' },
];
export const itemBySlug = (slug: string) => MENU.find(m => m.slug === slug);
/** The dish the hotel is known for, used as the lead picture. */
export const SIGNATURE_SLUG = 'mutton-thali';
