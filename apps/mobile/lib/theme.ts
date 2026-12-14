import { color, heritage, radius, space, motion } from '@dhaulagiri/tokens';

/** Font family names as registered in app/_layout.tsx. */
export const fonts = { display: 'InstrumentSerif_400Regular', displayItalic: 'InstrumentSerif_400Regular_Italic', label: 'BarlowCondensed_500Medium', labelBold: 'BarlowCondensed_600SemiBold', nepali: 'Mukta_600SemiBold' } as const;
export { color, radius, space, motion };

/** Heritage look for the Rewards tab: palette from the tokens, fonts as registered in app/_layout.tsx. */
export const h = heritage;
export const hfonts = { display: 'Fraunces_500Medium', displayRegular: 'Fraunces_400Regular', displayItalic: 'Fraunces_400Regular_Italic', ui: 'Inter_400Regular', uiMedium: 'Inter_500Medium', uiBold: 'Inter_600SemiBold', nepali: 'NotoSerifDevanagari_600SemiBold' } as const;
