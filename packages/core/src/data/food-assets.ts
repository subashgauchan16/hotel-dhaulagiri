/**
 * One record of pictures per menu item, kept apart from layout and animation, so a photograph can be replaced
 * without touching a page. The website and the dashboard's media library both read this list.
 * File names are relative to assets/media. Isolated masters are in assets/source/food/<slug>.
 */
/** provisional-generated: made or reworked with AI from an existing picture; to be replaced by the photo shoot.
 *  owner-supplied: sent by the owner, not yet checked as final. approved: a real photograph the owner has approved. */
export type AssetApproval = 'provisional-generated' | 'owner-supplied' | 'approved' | 'missing';
export interface FoodAssetSet {
  /** Menu item slug. */
  slug: string;
  /** The original picture the others were derived from. */
  original: string | null;
  /** Cut-out on a transparent background, the plate's or bottle's own edge as the outline. Base name: sizes are added by the build. */
  isolated: string | null;
  /** Largest picture for the showcase. */
  hero: string | null;
  /** Small picture for cards and pickers. */
  thumbnail: string | null;
  /** Optional: greyscale depth map for parallax. */
  depthMap: string | null;
  /** Optional: short pre-rendered film of the dish. */
  video: string | null;
  /** Optional: GLB model, for true 3D. */
  model: string | null;
  /** Where the eye should stay when the picture is cropped: percent from the left, percent from the top. */
  focus: [number, number];
  alt: string;
  approval: AssetApproval;
  /** What was done to make it, and what the real photograph should be. */
  note: string;
}

const thali = (slug: string, original: string, alt: string, what: string): FoodAssetSet => ({
  slug, original, isolated: `food/${slug}`, hero: `food/${slug}-1400.webp`, thumbnail: `food/${slug}-200.webp`, depthMap: null, video: null, model: null, focus: [50, 52], alt,
  approval: 'provisional-generated',
  note: `${what} Background removed and the cropped parts of the plate rim rebuilt with AI from the existing picture; the food and its arrangement were kept. Replace with a cut-out of the real plate, shot from the same three-quarter angle.`,
});

export const FOOD_ASSETS: FoodAssetSet[] = [
  thali('chicken-thali', 'thali-chicken.jpg', 'Chicken Thakali thali on a steel plate: rice in the middle, chicken curry, dal, vegetables, greens, papad, salad and pickles around it.', 'Benchmark dish.'),
  thali('mutton-thali', 'thali-mutton.jpg', 'Mutton Thakali thali on a steel plate: rice in the middle, dark mutton curry, dal, vegetables, greens, papad, salad and pickles around it.', ''),
  thali('veg-thali', 'thali-veg.jpg', 'Veg Thakali thali on a steel plate: rice in the middle, potato curry, dal, vegetables, greens, papad, salad and pickles around it.', ''),
  { slug: 'chicken-chilli', original: 'chilli.jpg', isolated: null, hero: 'chilli.jpg', thumbnail: 'chilli.jpg', depthMap: null, video: null, model: null, focus: [50, 50], alt: 'A plate of chicken chilli.', approval: 'owner-supplied',
    note: 'Not yet isolated. Next: cut-out from this picture, same angle and light as the thalis.' },
  { slug: 'momo', original: null, isolated: null, hero: null, thumbnail: null, depthMap: null, video: null, model: null, focus: [50, 50], alt: '', approval: 'missing',
    note: 'No picture exists. A real photograph is needed, or approval to generate a provisional one.' },
  { slug: 'gorkha-strong', original: 'gorkha.webp', isolated: 'gorkha.webp', hero: 'gorkha.webp', thumbnail: 'gorkha.webp', depthMap: null, video: null, model: null, focus: [50, 50], alt: 'A bottle of Gorkha Strong.', approval: 'owner-supplied',
    note: 'Existing cut-out bottle. Next: condensation, contact shadow and the same light as the food.' },
  { slug: 'tuborg', original: 'tuborg.webp', isolated: 'tuborg.webp', hero: 'tuborg.webp', thumbnail: 'tuborg.webp', depthMap: null, video: null, model: null, focus: [50, 50], alt: 'A bottle of Tuborg.', approval: 'owner-supplied',
    note: 'Existing cut-out bottle. Next: condensation, contact shadow and the same light as the food.' },
  { slug: 'milk-tea', original: 'chiya.jpg', isolated: null, hero: 'chiya.jpg', thumbnail: 'chiya.jpg', depthMap: null, video: null, model: null, focus: [45, 60], alt: 'A brass cup of milk tea steaming on a wooden table.', approval: 'provisional-generated',
    note: 'AI picture made earlier for the rewards page; not yet shown on the menu. Next: isolated cup with steam, then the real cup the hotel serves.' },
];
export const foodAssets = (slug: string): FoodAssetSet | undefined => FOOD_ASSETS.find(a => a.slug === slug);
export const APPROVAL_LABEL: Record<AssetApproval, string> = { 'provisional-generated': 'Provisional (generated)', 'owner-supplied': 'Sent by owner', approved: 'Approved photograph', missing: 'Missing' };
