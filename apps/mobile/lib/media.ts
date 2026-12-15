import { foodAssets } from '@dhaulagiri/core';

/** Central media lives in /assets/media at the repository root; Metro bundles it from there. */
const MEDIA: Record<string, number> = {
  'street.jpg': require('../../../assets/media/street.jpg'),
  'room.jpg': require('../../../assets/media/room.jpg'),
  'plate.jpg': require('../../../assets/media/plate.jpg'),
  'thali-veg.jpg': require('../../../assets/media/thali-veg.jpg'),
  'thali-chicken.jpg': require('../../../assets/media/thali-chicken.jpg'),
  'thali-mutton.jpg': require('../../../assets/media/thali-mutton.jpg'),
  'chilli.jpg': require('../../../assets/media/chilli.jpg'),
  'gorkha.webp': require('../../../assets/media/gorkha.webp'),
  'tuborg.webp': require('../../../assets/media/tuborg.webp'),
  'room-1.jpg': require('../../../assets/media/room-1.jpg'),
  'room-2.jpg': require('../../../assets/media/room-2.jpg'),
  'room-3.jpg': require('../../../assets/media/room-3.jpg'),
  'room-5.jpg': require('../../../assets/media/room-5.jpg'),
  'cabin-friends.jpg': require('../../../assets/media/cabin-friends.jpg'),
  'ad.jpg': require('../../../assets/media/ad.jpg'),
  'chiya.jpg': require('../../../assets/media/chiya.jpg'),
  'rewards-village.webp': require('../../../assets/media/rewards-village.webp'),
  'rewards-mountain-dark.webp': require('../../../assets/media/rewards-mountain-dark.webp'),
  'rewards-mountain-light.webp': require('../../../assets/media/rewards-mountain-light.webp'),
  'story-1.jpg': require('../../../assets/media/story-1.jpg'),
  'story-2.jpg': require('../../../assets/media/story-2.jpg'),
  'story-3.jpg': require('../../../assets/media/story-3.jpg'),
  'story-4.jpg': require('../../../assets/media/story-4.jpg'),
  'story-5.jpg': require('../../../assets/media/story-5.jpg'),
  'story-6.jpg': require('../../../assets/media/story-6.jpg'),
};
export const media = (name: string | null) => (name ? MEDIA[name] : undefined);
/** The family advert film. */
export const advertFilm: number = require('../../../assets/media/ad.mp4');

/** Isolated food and drink pictures (transparent background), made by scripts/make-food-assets.py. */
const FOOD: Record<string, { src: number; ratio: number }> = {
  'chicken-chilli': { src: require('../../../assets/media/food/chicken-chilli-800.webp'), ratio: 2001/1873 },
  'chicken-thali': { src: require('../../../assets/media/food/chicken-thali-800.webp'), ratio: 2033/1442 },
  'cola': { src: require('../../../assets/media/food/cola-400.webp'), ratio: 410/1332 },
  'fanta': { src: require('../../../assets/media/food/fanta-400.webp'), ratio: 409/1332 },
  'french-fries': { src: require('../../../assets/media/food/french-fries-800.webp'), ratio: 1879/1398 },
  'fried-chicken': { src: require('../../../assets/media/food/fried-chicken-800.webp'), ratio: 1995/1499 },
  'gorkha-strong': { src: require('../../../assets/media/food/gorkha-strong-262.webp'), ratio: 262/895 },
  'milk-tea': { src: require('../../../assets/media/food/milk-tea-800.webp'), ratio: 964/997 },
  'momo': { src: require('../../../assets/media/food/momo-800.webp'), ratio: 1915/1513 },
  'mutton-thali': { src: require('../../../assets/media/food/mutton-thali-800.webp'), ratio: 2048/1566 },
  'raksi-bottle': { src: require('../../../assets/media/food/raksi-bottle-400.webp'), ratio: 730/1848 },
  'raksi-glass': { src: require('../../../assets/media/food/raksi-glass-400.webp'), ratio: 724/985 },
  'ramen-noodles': { src: require('../../../assets/media/food/ramen-noodles-800.webp'), ratio: 1888/1622 },
  'sadheko-bhatmas': { src: require('../../../assets/media/food/sadheko-bhatmas-800.webp'), ratio: 1554/1414 },
  'sprite': { src: require('../../../assets/media/food/sprite-400.webp'), ratio: 411/1332 },
  'tuborg': { src: require('../../../assets/media/food/tuborg-246.webp'), ratio: 246/892 },
  'veg-thali': { src: require('../../../assets/media/food/veg-thali-800.webp'), ratio: 2021/1440 },
};
/** The cut-out picture for a menu item, with its width-to-height ratio; undefined when it has none. Two items may share one. */
export const foodPic = (slug: string) => FOOD[foodAssets(slug)?.isolated?.replace('food/', '') ?? slug];
