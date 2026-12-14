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

/** Thali prices are confirmed by the owner. Everything marked 'sample' needs confirming before launch. */
export const MENU: MenuItem[] = [
  { slug: 'veg-thali', category: 'thali', name: 'Veg Thakali Thali', nameNe: 'शाकाहारी थाली', diet: 'veg', priceNpr: 300, priceStatus: 'confirmed', listing: 'confirmed',
    blurb: 'Rice, dal, seasonal vegetable curries, saag, pickles, papad and curd. No meat, nothing missing.', image: 'thali-veg.jpg', model: null, parts: PLATE, allergens: 'unconfirmed', accent: '#2f7a45' },
  { slug: 'chicken-thali', category: 'thali', name: 'Chicken Thakali Thali', nameNe: 'कुखुराको थाली', diet: 'non-veg', priceNpr: 450, priceStatus: 'confirmed', listing: 'confirmed',
    blurb: 'The full set, with a bowl of kukhura ko masu: chicken curry to spoon over the rice.', image: 'thali-chicken.jpg', model: null, parts: [...PLATE, { name: 'Kukhura ko masu', gloss: 'Chicken curry' }], allergens: 'unconfirmed', accent: '#b9661c' },
  { slug: 'mutton-thali', category: 'thali', name: 'Mutton Thakali Thali', nameNe: 'खसीको थाली', diet: 'non-veg', priceNpr: 550, priceStatus: 'confirmed', listing: 'confirmed',
    blurb: 'The full set, with khasi ko masu: the mutton curry a Thakali kitchen is judged by.', image: 'thali-mutton.jpg', model: null, parts: [...PLATE, { name: 'Khasi ko masu', gloss: 'Mutton curry' }], allergens: 'unconfirmed', accent: '#8e1d25' },
  { slug: 'chicken-chilli', category: 'plates', name: 'Chicken Chilli', nameNe: 'चिकेन चिल्ली', diet: 'non-veg', priceNpr: 350, priceStatus: 'sample', listing: 'confirmed',
    blurb: 'Fried chicken tossed with peppers, onion and green chilli.', image: 'chilli.jpg', model: null, allergens: 'unconfirmed', accent: '#a3232b' },
  { slug: 'momo', category: 'plates', name: 'Momo', nameNe: 'मःमः', diet: 'non-veg', priceNpr: 250, priceStatus: 'sample', listing: 'sample',
    blurb: 'Steamed dumplings with tomato achar.', image: null, model: null, allergens: 'unconfirmed', accent: '#c9a561' },
  { slug: 'gorkha-strong', category: 'drinks', name: 'Gorkha Strong', nameNe: 'गोर्खा स्ट्रङ', diet: 'drink', priceNpr: 550, priceStatus: 'sample', listing: 'confirmed',
    blurb: '650 ml bottle, served cold.', image: 'gorkha.webp', cutout: true, model: null, allergens: 'unconfirmed', accent: '#8f6f33' },
  { slug: 'tuborg', category: 'drinks', name: 'Tuborg', nameNe: 'टुबोर्ग', diet: 'drink', priceNpr: 500, priceStatus: 'sample', listing: 'confirmed',
    blurb: 'Premium lager, served cold.', image: 'tuborg.webp', cutout: true, model: null, allergens: 'unconfirmed', accent: '#2f7a45' },
  { slug: 'milk-tea', category: 'drinks', name: 'Chiya', nameNe: 'चिया', diet: 'drink', priceNpr: 50, priceStatus: 'sample', listing: 'sample',
    blurb: 'Nepali milk tea.', image: null, model: null, allergens: 'unconfirmed', accent: '#6b4a34' },
];
export const itemBySlug = (slug: string) => MENU.find(m => m.slug === slug);
/** The dish the hotel is known for, used as the lead picture. */
export const SIGNATURE_SLUG = 'mutton-thali';
