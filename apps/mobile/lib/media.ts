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
