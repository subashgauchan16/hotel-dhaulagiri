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
  /** Cut-out on a transparent background, the plate's or bottle's own edge as the outline. Base name: sizes are added by the build.
   *  Two items may share one picture (veg and chicken momo look the same from outside). */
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
  /** Showcase only: how tall it stands beside the others (a beer bottle is 1). Plates leave this out. */
  stageScale?: number;
  /** Showcase only: served hot, so a little steam rises from it. */
  steam?: boolean;
}

const thali = (slug: string, original: string, alt: string, what: string): FoodAssetSet => ({
  slug, original, isolated: `food/${slug}`, hero: `food/${slug}-1400.webp`, thumbnail: `food/${slug}-200.webp`, depthMap: null, video: null, model: null, focus: [50, 52], alt, steam: true,
  approval: 'provisional-generated',
  note: `${what} Background removed and the cropped parts of the plate rim rebuilt with AI from the existing picture; the food and its arrangement were kept. Replace with a cut-out of the real plate, shot from the same three-quarter angle.`,
});

/** A cut-out made in this project. 'edit': made from an existing picture, keeping the dish. 'text': generated from a written description, with no source photograph. */
const cut = (slug: string, original: string | null, alt: string, made: 'edit' | 'text', extra: { stageScale?: number; steam?: boolean; unbranded?: boolean; top?: number; picture?: string } = {}): FoodAssetSet => ({
  slug, original, isolated: `food/${extra.picture ?? slug}`, hero: `food/${extra.picture ?? slug}-${extra.top ?? 1400}.webp`, thumbnail: `food/${extra.picture ?? slug}-200.webp`, depthMap: null, video: null, model: null, focus: [50, 52], alt,
  approval: 'provisional-generated', ...(extra.stageScale ? { stageScale: extra.stageScale } : {}), ...(extra.steam ? { steam: true } : {}),
  note: (made === 'edit'
    ? 'Background removed with AI from the existing picture; the dish and its arrangement were kept.'
    : 'Generated with AI from a written description at the owner\'s request. There is no source photograph, so the plating, vessel and portion are a guess.')
    + (extra.unbranded ? ' Shown as a plain unlabelled bottle on purpose: brand labels were not generated.' : '')
    + (extra.picture ? ' Shares one picture with the other kinds of this dish, so it does not show what is different about this one.' : '')
    + ' Replace with a cut-out of the real item.',
});

export const FOOD_ASSETS: FoodAssetSet[] = [
  thali('chicken-thali', 'thali-chicken.jpg', 'Chicken Thakali thali on a steel plate: rice in the middle, chicken curry, dal, vegetables, greens, papad, salad and pickles around it.', 'Benchmark dish.'),
  thali('mutton-thali', 'thali-mutton.jpg', 'Mutton Thakali thali on a steel plate: rice in the middle, dark mutton curry, dal, vegetables, greens, papad, salad and pickles around it.', ''),
  thali('veg-thali', 'thali-veg.jpg', 'Veg Thakali thali on a steel plate: rice in the middle, potato curry, dal, vegetables, greens, papad, salad and pickles around it.', ''),
  cut('chicken-chilli', 'chilli.jpg', 'Chicken chilli on a speckled ceramic plate: glazed fried chicken with red and green peppers, onion and green chilli.', 'edit'),
  cut('chicken-momo', null, 'Steamed momo dumplings in a ring on a steel plate with a bowl of tomato achar.', 'text', { picture: 'momo' }),
  cut('veg-momo', null, 'Steamed momo dumplings in a ring on a steel plate with a bowl of tomato achar.', 'text', { picture: 'momo' }),
  cut('fried-chicken', null, 'Crisp golden fried chicken pieces on a steel plate with rings of raw onion.', 'text'),
  cut('french-fries', null, 'A pile of golden french fries on a steel plate.', 'text'),
  cut('ramen-noodles', null, 'A cream bowl of wavy noodles in golden broth with spring onion, carrot and cabbage.', 'text', { steam: true }),
  cut('ramen-meat', null, 'A cream bowl of wavy noodles in golden broth with spring onion, carrot and cabbage.', 'text', { steam: true, picture: 'ramen-noodles' }),
  cut('ramen-egg', null, 'A cream bowl of wavy noodles in golden broth with spring onion, carrot and cabbage.', 'text', { steam: true, picture: 'ramen-noodles' }),
  cut('sadheko-bhatmas', null, 'Roasted soybeans tossed with red onion, green chilli and coriander in a small steel bowl.', 'text'),
  cut('milk-tea', 'chiya.jpg', 'A hammered brass cup of milk tea.', 'edit', { top: 964, stageScale: 0.5, steam: true }),
  cut('raksi-glass', null, 'A small clear glass of clear raksi.', 'text', { top: 724, stageScale: 0.5 }),
  cut('raksi-bottle', null, 'A plain corked glass bottle of clear raksi.', 'text', { top: 730, stageScale: 0.86 }),
  { slug: 'gorkha-strong', original: 'gorkha.webp', isolated: 'food/gorkha-strong', hero: 'food/gorkha-strong-262.webp', thumbnail: 'food/gorkha-strong-200.webp', depthMap: null, video: null, model: null, focus: [50, 50], alt: 'A bottle of Gorkha Strong beer.', approval: 'owner-supplied', stageScale: 1,
    note: 'Existing cut-out bottle, used as it is so its label stays exactly as supplied. Low resolution (900 px tall): replace with a photograph of the real bottle.' },
  { slug: 'tuborg', original: 'tuborg.webp', isolated: 'food/tuborg', hero: 'food/tuborg-246.webp', thumbnail: 'food/tuborg-200.webp', depthMap: null, video: null, model: null, focus: [50, 50], alt: 'A bottle of Tuborg beer.', approval: 'owner-supplied', stageScale: 1,
    note: 'Existing cut-out bottle, used as it is so its label stays exactly as supplied. Low resolution (900 px tall): replace with a photograph of the real bottle.' },
  cut('cola', null, 'A plain glass bottle of dark cola, cold, with no label.', 'text', { top: 410, stageScale: 0.86, unbranded: true }),
  cut('fanta', null, 'A plain glass bottle of orange soda, cold, with no label.', 'text', { top: 409, stageScale: 0.86, unbranded: true }),
  cut('sprite', null, 'A plain glass bottle of clear lemon-lime soda, cold, with no label.', 'text', { top: 411, stageScale: 0.86, unbranded: true }),
];
export const foodAssets = (slug: string): FoodAssetSet | undefined => FOOD_ASSETS.find(a => a.slug === slug);
export const APPROVAL_LABEL: Record<AssetApproval, string> = { 'provisional-generated': 'Provisional (generated)', 'owner-supplied': 'Sent by owner', approved: 'Approved photograph', missing: 'Missing' };
